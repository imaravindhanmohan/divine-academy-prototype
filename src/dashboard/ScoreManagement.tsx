import { useEffect, useState, useMemo } from 'react';
import { Trophy, Plus, Trash2, Download, Search, Award } from 'lucide-react';
import { studentService, branchService, scoreService, notificationService } from '@/services';
import { Student, Branch, ScoreRecord } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Field, Input, Select, Textarea } from '@/components/ui/Form';
import { Badge, BeltBadge } from '@/components/ui/Badge';
import { BarChart, StatCard } from '@/components/ui/Charts';
import { DataTable } from '@/components/ui/DataTable';
import { avgScore, formatDate, exportToCSV, getInitials, cn } from '@/utils';

export function ScoreManagement() {
  const { user, hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [scores, setScores] = useState<ScoreRecord[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'add' | 'rankings'>('rankings');

  const load = () => {
    let allStudents = studentService.getAll();
    if (hasRole('instructor') && user?.branchId) {
      allStudents = allStudents.filter((s) => s.branchId === user.branchId);
    }
    setStudents(allStudents);
    setBranches(branchService.getAll());
    setScores(scoreService.getAll());
  };

  useEffect(() => { load(); }, [user, hasRole]);

  const rankings = useMemo(() => {
    return students
      .filter((s) => s.status === 'active')
      .map((s) => {
        const sScores = scoreService.getByStudent(s.id);
        return {
          student: s,
          scores: sScores,
          avg: avgScore(sScores),
          best: sScores.length ? Math.max(...sScores.map((x) => x.total)) : 0,
          count: sScores.length,
        };
      })
      .filter((r) => !search || r.student.fullName.toLowerCase().includes(search.toLowerCase()) || r.student.id.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => b.avg - a.avg || b.best - a.best);
  }, [students, scores, search]);

  const recentScores = useMemo(() =>
    [...scores].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20),
    [scores]);

  const chartData = useMemo(() => {
    const byDate: Record<string, number> = {};
    scores.forEach((s) => {
      if (!byDate[s.date]) byDate[s.date] = 0;
      byDate[s.date] += s.total;
    });
    return Object.entries(byDate).sort().slice(-8).map(([d, v]) => ({ label: d.slice(5), value: Math.round(v) }));
  }, [scores]);

  const handleAdd = (data: { studentId: string; date: string; attendance: number; technique: number; discipline: number; effort: number; fitness: number; note: string }) => {
    scoreService.add({
      studentId: data.studentId,
      date: data.date,
      attendance: data.attendance,
      technique: data.technique,
      discipline: data.discipline,
      effort: data.effort,
      fitness: data.fitness,
      note: data.note,
    });
    const student = students.find((s) => s.id === data.studentId);
    notificationService.add(`Score added for ${student?.fullName}`, 'score');
    setModalOpen(false);
    load();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this score record?')) {
      scoreService.remove(id);
      load();
    }
  };

  const handleExport = () => {
    exportToCSV('scores.csv', scores.map((s) => ({
      Student: students.find((st) => st.id === s.studentId)?.fullName || s.studentId,
      Date: s.date, Attendance: s.attendance, Technique: s.technique, Discipline: s.discipline,
      Effort: s.effort, Fitness: s.fitness, Total: s.total,
    })));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Scoring System</h1>
          <p className="text-sm text-gray-400 mt-1">Performance scoring: Attendance(5) + Technique(2) + Discipline(1) + Effort(1) + Fitness(1) = 10</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={handleExport}><Download size={16} /> Export</Button>
          {hasRole('master', 'instructor') && (
            <Button size="sm" onClick={() => setModalOpen(true)}><Plus size={16} /> Add Score</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Scores" value={scores.length} icon={<Trophy size={24} />} />
        <StatCard label="Average Score" value={avgScore(scores).toFixed(1)} icon={<Award size={24} />} accent="#F5D67A" />
        <StatCard label="Top Score" value={scores.length ? Math.max(...scores.map((s) => s.total)) : 0} icon={<Trophy size={24} />} accent="#3CB371" />
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setView('rankings')} className={cn('px-4 py-2 text-sm font-medium rounded-lg transition-all', view === 'rankings' ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold hover:bg-white/5')}>Rankings</button>
        <button onClick={() => setView('add')} className={cn('px-4 py-2 text-sm font-medium rounded-lg transition-all', view === 'add' ? 'bg-gold/15 text-gold border border-gold/30' : 'text-gray-400 hover:text-gold hover:bg-white/5')}>Recent Scores</button>
      </div>

      {view === 'rankings' ? (
        <>
          <Card className="mb-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student..." className="pl-9" />
            </div>
          </Card>
          <Card className="p-0">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gold/10">
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Rank</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Student</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Belt</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Avg Score</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Best</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Records</th>
                  </tr>
                </thead>
                <tbody>
                  {rankings.map((r, i) => (
                    <tr key={r.student.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4">
                        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold', i === 0 ? 'gold-gradient text-black' : i < 3 ? 'bg-gold/20 text-gold' : 'bg-white/10 text-gray-400')}>
                          {i + 1}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-black text-xs font-bold">{getInitials(r.student.fullName)}</div>
                          <div>
                            <div className="text-sm font-medium text-white">{r.student.fullName}</div>
                            <div className="text-xs text-gray-500">{r.student.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4"><BeltBadge belt={r.student.currentBelt} /></td>
                      <td className="py-3 px-4"><span className="text-lg font-bold text-gold">{r.avg.toFixed(1)}</span></td>
                      <td className="py-3 px-4"><Badge variant="gold">{r.best}/10</Badge></td>
                      <td className="py-3 px-4 text-gray-400 text-sm">{r.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      ) : (
        <>
          <Card className="mb-4">
            <h3 className="font-semibold text-white mb-4">Score Trend</h3>
            {chartData.length > 0 ? <BarChart data={chartData} height={200} /> : <p className="text-center text-gray-500 py-8 text-sm">No data available</p>}
          </Card>
          <Card className="p-0">
            <DataTable
              columns={[
                { key: 'date', header: 'Date', sortable: true, render: (s: ScoreRecord) => formatDate(s.date) },
                { key: 'student', header: 'Student', render: (s: ScoreRecord) => {
                  const st = students.find((x) => x.id === s.studentId);
                  return <span className="text-white">{st?.fullName || s.studentId}</span>;
                }},
                { key: 'attendance', header: 'Att(5)', render: (s: ScoreRecord) => <span className="text-gold">{s.attendance}</span> },
                { key: 'technique', header: 'Tech(2)', render: (s: ScoreRecord) => <span className="text-gold">{s.technique}</span> },
                { key: 'discipline', header: 'Dis(1)', render: (s: ScoreRecord) => <span className="text-gold">{s.discipline}</span> },
                { key: 'effort', header: 'Eff(1)', render: (s: ScoreRecord) => <span className="text-gold">{s.effort}</span> },
                { key: 'fitness', header: 'Fit(1)', render: (s: ScoreRecord) => <span className="text-gold">{s.fitness}</span> },
                { key: 'total', header: 'Total', render: (s: ScoreRecord) => <Badge variant="gold">{s.total}/10</Badge> },
                { key: 'actions', header: '', render: (s: ScoreRecord) => hasRole('master', 'instructor') ? (
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 transition-all"><Trash2 size={14} /></button>
                ) : null },
              ]}
              data={recentScores}
              rowKey={(s) => s.id}
              pageSize={10}
            />
          </Card>
        </>
      )}

      {modalOpen && <AddScoreModal students={students.filter((s) => s.status === 'active')} branches={branches} onClose={() => setModalOpen(false)} onAdd={handleAdd} />}
    </div>
  );
}

function AddScoreModal({ students, branches, onClose, onAdd }: { students: Student[]; branches: Branch[]; onClose: () => void; onAdd: (d: any) => void }) {
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [attendance, setAttendance] = useState(5);
  const [technique, setTechnique] = useState(2);
  const [discipline, setDiscipline] = useState(1);
  const [effort, setEffort] = useState(1);
  const [fitness, setFitness] = useState(1);
  const [note, setNote] = useState('');

  const total = attendance + technique + discipline + effort + fitness;

  const ScoreInput = ({ label, value, max, set }: { label: string; value: number; max: number; set: (v: number) => void }) => (
    <Field label={`${label} (max ${max})`}>
      <div className="flex items-center gap-2">
        <input type="range" min={0} max={max} value={value} onChange={(e) => set(Number(e.target.value))} className="flex-1 accent-[#D4AF37]" />
        <span className="text-gold font-bold text-sm w-8 text-center">{value}</span>
      </div>
    </Field>
  );

  return (
    <Modal open onClose={onClose} title="Add Performance Score" size="md">
      <form onSubmit={(e) => { e.preventDefault(); onAdd({ studentId, date, attendance, technique, discipline, effort, fitness, note }); }} className="flex flex-col gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Student">
            <Select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
              {students.map((s) => <option key={s.id} value={s.id}>{s.fullName} ({s.id})</option>)}
            </Select>
          </Field>
          <Field label="Date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        </div>
        <div className="glass rounded-xl p-4 flex flex-col gap-3">
          <ScoreInput label="Attendance" value={attendance} max={5} set={setAttendance} />
          <ScoreInput label="Technique" value={technique} max={2} set={setTechnique} />
          <ScoreInput label="Discipline" value={discipline} max={1} set={setDiscipline} />
          <ScoreInput label="Effort" value={effort} max={1} set={setEffort} />
          <ScoreInput label="Fitness" value={fitness} max={1} set={setFitness} />
        </div>
        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-gold/10 border border-gold/20">
          <span className="text-sm text-gray-300">Total Score</span>
          <span className="text-2xl font-bold gold-text-gradient">{total}/10</span>
        </div>
        <Field label="Note (optional)"><Textarea value={note} onChange={(e) => setNote(e.target.value)} /></Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Add Score</Button>
        </div>
      </form>
    </Modal>
  );
}
