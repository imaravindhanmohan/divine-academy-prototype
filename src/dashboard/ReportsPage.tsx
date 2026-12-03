import { useEffect, useState, useMemo } from 'react';
import { FileBarChart, Users, TrendingUp, Award, Download, MapPin } from 'lucide-react';
import { studentService, branchService, attendanceService, scoreService } from '@/services';
import { Student, Branch } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatCard, BarChart, LineChart, DonutChart } from '@/components/ui/Charts';
import { BeltBadge, Badge } from '@/components/ui/Badge';
import { DataTable } from '@/components/ui/DataTable';
import { beltColorHex, attendancePercentage, avgScore, calcAge, exportToCSV, monthName } from '@/utils';
import { BELTS } from '@/types';

export function ReportsPage() {
  const { user, hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [tab, setTab] = useState<'student' | 'branch' | 'academy'>('academy');

  useEffect(() => {
    let all = studentService.getAll();
    if (hasRole('instructor') && user?.branchId) all = all.filter((s) => s.branchId === user.branchId);
    setStudents(all);
    setBranches(branchService.getAll());
  }, [user, hasRole]);

  const activeStudents = students.filter((s) => s.status === 'active');

  const academyStats = useMemo(() => ({
    total: students.length,
    active: activeStudents.length,
    inactive: students.filter((s) => s.status === 'inactive').length,
    avgAttendance: attendancePercentage(attendanceService.getAll()),
    avgScore: avgScore(scoreService.getAll()),
  }), [students, activeStudents]);

  const beltData = useMemo(() => BELTS.map((b) => ({
    label: b, value: activeStudents.filter((s) => s.currentBelt === b).length, color: beltColorHex(b),
  })).filter((d) => d.value > 0), [activeStudents]);

  const branchData = useMemo(() => branches.map((b) => ({
    label: b.name.slice(0, 4),
    value: students.filter((s) => s.branchId === b.id && s.status === 'active').length,
  })), [branches, students]);

  const growthData = useMemo(() => {
    const months: { label: string; value: number }[] = [];
    const now = new Date();
    for (let i = 7; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const count = students.filter((s) => new Date(s.joiningDate) <= new Date(d.getFullYear(), d.getMonth() + 1, 0)).length;
      months.push({ label: monthName(d.getMonth()), value: count });
    }
    return months;
  }, [students]);

  const studentReports = useMemo(() => students.map((s) => {
    const att = attendanceService.getByStudent(s.id);
    const sc = scoreService.getByStudent(s.id);
    return {
      student: s,
      attendancePct: attendancePercentage(att),
      avgScore: avgScore(sc),
      beltProgress: ((BELTS.indexOf(s.currentBelt) + 1) / BELTS.length * 100).toFixed(0),
    };
  }), [students]);

  const handleExportStudents = () => {
    exportToCSV('student_reports.csv', studentReports.map((r) => ({
      ID: r.student.id, Name: r.student.fullName, Belt: r.student.currentBelt,
      Attendance: `${r.attendancePct}%`, AvgScore: r.avgScore.toFixed(1),
      BeltProgress: `${r.beltProgress}%`, Status: r.student.status,
    })));
  };

  const handleExportBranches = () => {
    exportToCSV('branch_reports.csv', branches.map((b) => {
      const bs = studentService.getByBranch(b.id);
      return {
        Branch: b.name, TotalStudents: bs.length,
        ActiveStudents: bs.filter((s) => s.status === 'active').length,
        AvgAttendance: `${attendancePercentage(attendanceService.getByBranch(b.id))}%`,
      };
    }));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Reports & Analytics</h1>
          <p className="text-sm text-gray-400 mt-1">Comprehensive academy performance insights</p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => tab === 'student' ? handleExportStudents() : handleExportBranches()}>
          <Download size={16} /> Export {tab === 'student' ? 'Students' : 'Branches'}
        </Button>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { key: 'academy', label: 'Academy Report' },
          { key: 'branch', label: 'Branch Reports' },
          { key: 'student', label: 'Student Reports' },
        ].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key as any)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${tab === t.key ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold hover:bg-white/5'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'academy' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <StatCard label="Total Students" value={academyStats.total} icon={<Users size={24} />} />
            <StatCard label="Active" value={academyStats.active} icon={<Users size={24} />} accent="#3CB371" />
            <StatCard label="Branches" value={branches.length} icon={<MapPin size={24} />} accent="#4A90D9" />
            <StatCard label="Avg Attendance" value={`${academyStats.avgAttendance}%`} icon={<TrendingUp size={24} />} accent="#F5D67A" />
            <StatCard label="Avg Score" value={academyStats.avgScore.toFixed(1)} icon={<Award size={24} />} accent="#D4AF37" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2"><h3 className="font-semibold text-white mb-4">Student Growth Trend</h3><LineChart data={growthData} height={250} /></Card>
            <Card><h3 className="font-semibold text-white mb-4">Belt Distribution</h3><DonutChart data={beltData} size={160} /></Card>
          </div>
          <Card><h3 className="font-semibold text-white mb-4">Branch Comparison</h3><BarChart data={branchData} height={200} /></Card>
        </div>
      )}

      {tab === 'branch' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((b) => {
            const bs = studentService.getByBranch(b.id);
            const active = bs.filter((s) => s.status === 'active').length;
            const attPct = attendancePercentage(attendanceService.getByBranch(b.id));
            return (
              <Card key={b.id}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center"><MapPin className="text-gold" size={24} /></div>
                  <div><h3 className="font-semibold text-white">{b.name}</h3><p className="text-xs text-gray-500">{bs.length} total students</p></div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="glass rounded-lg p-3 text-center"><div className="text-xl font-bold text-gold">{active}</div><div className="text-xs text-gray-400">Active</div></div>
                  <div className="glass rounded-lg p-3 text-center"><div className="text-xl font-bold text-gold">{attPct}%</div><div className="text-xs text-gray-400">Attendance</div></div>
                  <div className="glass rounded-lg p-3 text-center"><div className="text-xl font-bold text-gold">{avgScore(scoreService.getAll().filter((s) => bs.some((st) => st.id === s.studentId))).toFixed(1)}</div><div className="text-xs text-gray-400">Avg Score</div></div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'student' && (
        <Card className="p-0">
          <DataTable
            columns={[
              { key: 'name', header: 'Student', sortable: true, render: (r) => <div><div className="text-white font-medium">{r.student.fullName}</div><div className="text-xs text-gray-500">{r.student.id}</div></div> },
              { key: 'belt', header: 'Belt', render: (r) => <BeltBadge belt={r.student.currentBelt} /> },
              { key: 'attendancePct', header: 'Attendance', sortable: true, render: (r) => (
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 rounded-full bg-white/10 overflow-hidden"><div className={`h-full rounded-full ${r.attendancePct >= 75 ? 'bg-green-500' : r.attendancePct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${r.attendancePct}%` }} /></div>
                  <span className="text-sm text-white">{r.attendancePct}%</span>
                </div>
              )},
              { key: 'avgScore', header: 'Avg Score', sortable: true, render: (r) => <Badge variant="gold">{r.avgScore.toFixed(1)}</Badge> },
              { key: 'beltProgress', header: 'Belt Progress', render: (r) => (
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full gold-gradient rounded-full" style={{ width: `${r.beltProgress}%` }} /></div>
                  <span className="text-sm text-white">{r.beltProgress}%</span>
                </div>
              )},
              { key: 'status', header: 'Status', render: (r) => <Badge variant={r.student.status === 'active' ? 'success' : 'danger'}>{r.student.status}</Badge> },
            ]}
            data={studentReports}
            rowKey={(r) => r.student.id}
            pageSize={10}
          />
        </Card>
      )}
    </div>
  );
}
