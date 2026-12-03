import { useEffect, useState, useMemo } from 'react';
import { Calendar, Check, X, Save, Download, Search } from 'lucide-react';
import { studentService, branchService, attendanceService, notificationService } from '@/services';
import { Student, Branch, AttendanceRecord } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Form';
import { Badge } from '@/components/ui/Badge';
import { BarChart, StatCard } from '@/components/ui/Charts';
import { DataTable } from '@/components/ui/DataTable';
import { attendancePercentage, formatDate, exportToCSV, getInitials } from '@/utils';

export function AttendanceManagement() {
  const { user, hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [branchFilter, setBranchFilter] = useState('all');
  const [marks, setMarks] = useState<Record<string, 'present' | 'absent'>>({});
  const [saved, setSaved] = useState(false);
  const [view, setView] = useState<'mark' | 'report'>('mark');
  const [allAttendance, setAllAttendance] = useState<AttendanceRecord[]>([]);
  const [reportSearch, setReportSearch] = useState('');

  useEffect(() => {
    let all = studentService.getAll();
    if (hasRole('instructor') && user?.branchId) {
      all = all.filter((s) => s.branchId === user.branchId);
      setBranchFilter(user.branchId);
    }
    setStudents(all);
    setBranches(branchService.getAll());
  }, [user, hasRole]);

  const loadExisting = () => {
    const existing = attendanceService.getByDate(date);
    const map: Record<string, 'present' | 'absent'> = {};
    existing.forEach((r) => { map[r.studentId] = r.status; });
    setMarks(map);
  };

  useEffect(() => { loadExisting(); }, [date]);
  useEffect(() => { if (view === 'report') setAllAttendance(attendanceService.getAll()); }, [view]);

  const eligibleStudents = useMemo(() =>
    students.filter((s) => s.status === 'active' && (branchFilter === 'all' || s.branchId === branchFilter)),
    [students, branchFilter]);

  const markAll = (status: 'present' | 'absent') => {
    const map: Record<string, 'present' | 'absent'> = {};
    eligibleStudents.forEach((s) => { map[s.id] = status; });
    setMarks(map);
  };

  const toggle = (id: string, status: 'present' | 'absent') => {
    setMarks({ ...marks, [id]: status });
  };

  const handleSave = () => {
    const records = eligibleStudents
      .filter((s) => marks[s.id])
      .map((s) => ({ studentId: s.id, branchId: s.branchId, status: marks[s.id] }));
    attendanceService.bulkMark(records, date, user!.id);
    notificationService.add(`Attendance marked for ${formatDate(date)} - ${records.length} students`, 'attendance');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const isClassDay = (d: string) => {
    const day = new Date(d).getDay();
    return day === 3 || day === 6; // Wednesday = 3, Saturday = 6
  };

  const reportData = useMemo(() => {
    return students
      .filter((s) => !reportSearch || s.fullName.toLowerCase().includes(reportSearch.toLowerCase()) || s.id.toLowerCase().includes(reportSearch.toLowerCase()))
      .map((s) => {
        const records = attendanceService.getByStudent(s.id);
        return {
          student: s,
          total: records.length,
          present: records.filter((r) => r.status === 'present').length,
          absent: records.filter((r) => r.status === 'absent').length,
          pct: attendancePercentage(records),
        };
      });
  }, [students, reportSearch]);

  const monthlyData = useMemo(() => {
    const byMonth: Record<string, number> = {};
    allAttendance.forEach((a) => {
      const m = a.date.slice(0, 7);
      if (!byMonth[m]) byMonth[m] = 0;
      if (a.status === 'present') byMonth[m]++;
    });
    return Object.entries(byMonth).sort().slice(-6).map(([m, v]) => ({ label: m.slice(5), value: v }));
  }, [allAttendance]);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Attendance Management</h1>
          <p className="text-sm text-gray-400 mt-1">Mark and track attendance for Wednesday & Saturday classes</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setView('mark')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${view === 'mark' ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold hover:bg-white/5'}`}
          >
            Mark Attendance
          </button>
          <button
            onClick={() => setView('report')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${view === 'report' ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold hover:bg-white/5'}`}
          >
            Reports
          </button>
        </div>
      </div>

      {view === 'mark' ? (
        <>
          <Card className="mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="text-sm text-gray-300 font-medium block mb-1.5">Class Date</label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              {hasRole('master') && (
                <div>
                  <label className="text-sm text-gray-300 font-medium block mb-1.5">Branch</label>
                  <Select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
                    <option value="all">All Branches</option>
                    {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </Select>
                </div>
              )}
              <div className="flex items-center gap-2">
                {isClassDay(date) ? (
                  <Badge variant="success">Class Day</Badge>
                ) : (
                  <Badge variant="warning">Not a regular class day (Wed/Sat)</Badge>
                )}
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">{eligibleStudents.length} Students</h3>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => markAll('present')}><Check size={14} /> All Present</Button>
                <Button variant="secondary" size="sm" onClick={() => markAll('absent')}><X size={14} /> All Absent</Button>
              </div>
            </div>

            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto scrollbar-thin">
              {eligibleStudents.map((s) => (
                <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl glass hover:bg-white/5 transition-colors">
                  <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-black text-xs font-bold shrink-0">
                    {getInitials(s.fullName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{s.fullName}</div>
                    <div className="text-xs text-gray-500">{s.id} · {branches.find((b) => b.id === s.branchId)?.name}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggle(s.id, 'present')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        marks[s.id] === 'present'
                          ? 'bg-green-900/40 text-green-400 border border-green-700/50'
                          : 'text-gray-500 hover:text-green-400 border border-white/10'
                      }`}
                    >
                      <Check size={14} className="inline mr-1" /> Present
                    </button>
                    <button
                      onClick={() => toggle(s.id, 'absent')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        marks[s.id] === 'absent'
                          ? 'bg-red-900/40 text-red-400 border border-red-700/50'
                          : 'text-gray-500 hover:text-red-400 border border-white/10'
                      }`}
                    >
                      <X size={14} className="inline mr-1" /> Absent
                    </button>
                  </div>
                </div>
              ))}
              {eligibleStudents.length === 0 && (
                <p className="text-center text-gray-500 py-8 text-sm">No active students for this branch.</p>
              )}
            </div>
          </Card>

          {saved && (
            <div className="glass-card rounded-xl p-3 mb-4 border border-green-800/40 bg-green-900/20 animate-slide-up text-sm text-green-300 text-center">
              Attendance saved successfully!
            </div>
          )}

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={eligibleStudents.length === 0}>
              <Save size={16} /> Save Attendance
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <StatCard label="Total Records" value={allAttendance.length} icon={<Calendar size={24} />} />
            <StatCard label="Present Count" value={allAttendance.filter((a) => a.status === 'present').length} icon={<Check size={24} />} accent="#3CB371" />
            <StatCard label="Absent Count" value={allAttendance.filter((a) => a.status === 'absent').length} icon={<X size={24} />} accent="#E8852E" />
          </div>

          <Card className="mb-4">
            <h3 className="font-semibold text-white mb-4">Monthly Attendance Trend</h3>
            {monthlyData.length > 0 ? (
              <BarChart data={monthlyData} height={200} />
            ) : (
              <p className="text-center text-gray-500 py-8 text-sm">No data available</p>
            )}
          </Card>

          <Card className="mb-4">
            <div className="relative mb-4">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <Input value={reportSearch} onChange={(e) => setReportSearch(e.target.value)} placeholder="Search student..." className="pl-9" />
            </div>
          </Card>

          <Card className="p-0">
            <DataTable
              columns={[
                {
                  key: 'name', header: 'Student', sortable: true,
                  render: (r) => (
                    <div>
                      <div className="text-sm font-medium text-white">{r.student.fullName}</div>
                      <div className="text-xs text-gray-500">{r.student.id}</div>
                    </div>
                  ),
                },
                { key: 'present', header: 'Present', render: (r) => <Badge variant="success">{r.present}</Badge> },
                { key: 'absent', header: 'Absent', render: (r) => <Badge variant="danger">{r.absent}</Badge> },
                { key: 'total', header: 'Total', render: (r) => <span className="text-gray-400">{r.total}</span> },
                {
                  key: 'pct', header: 'Attendance %', sortable: true,
                  render: (r) => (
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className={`h-full rounded-full ${r.pct >= 75 ? 'bg-green-500' : r.pct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="text-sm text-white font-medium">{r.pct}%</span>
                    </div>
                  ),
                },
              ]}
              data={reportData}
              rowKey={(r) => r.student.id}
              pageSize={10}
            />
          </Card>

          <div className="flex justify-end mt-4">
            <Button variant="secondary" size="sm" onClick={() => exportToCSV('attendance_report.csv', reportData.map((r) => ({
              ID: r.student.id, Name: r.student.fullName, Present: r.present, Absent: r.absent, Total: r.total, Percentage: `${r.pct}%`,
            })))}>
              <Download size={16} /> Export Report
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
