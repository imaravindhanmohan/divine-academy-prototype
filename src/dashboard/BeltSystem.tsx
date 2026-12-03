import { useEffect, useState, useMemo } from 'react';
import { Award, Search, History } from 'lucide-react';
import { studentService, branchService } from '@/services';
import { Student, Branch, BeltColor, BELTS } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { BeltBadge, Badge } from '@/components/ui/Badge';
import { Input, Select } from '@/components/ui/Form';
import { Modal } from '@/components/ui/Modal';
import { beltColorHex, beltOrder, formatDate, nextBelt } from '@/utils';

export function BeltSystem() {
  const { user, hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [historyStudent, setHistoryStudent] = useState<Student | null>(null);

  useEffect(() => {
    let all = studentService.getAll();
    if (hasRole('instructor') && user?.branchId) all = all.filter((s) => s.branchId === user.branchId);
    setStudents(all);
    setBranches(branchService.getAll());
  }, [user, hasRole]);

  const filtered = useMemo(() =>
    students.filter((s) => {
      if (search && !s.fullName.toLowerCase().includes(search.toLowerCase()) && !s.id.toLowerCase().includes(search.toLowerCase())) return false;
      if (branchFilter !== 'all' && s.branchId !== branchFilter) return false;
      return true;
    }), [students, search, branchFilter]);

  const beltCounts = useMemo(() => {
    return BELTS.map((belt) => ({
      belt,
      count: filtered.filter((s) => s.currentBelt === belt).length,
    }));
  }, [filtered]);

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Belt System</h1>
        <p className="text-sm text-gray-400 mt-1">View belt progression and promote students</p>
      </div>

      {/* Belt Ladder */}
      <Card className="mb-6">
        <h3 className="font-semibold text-white mb-4">Belt Progression Ladder</h3>
        <div className="flex flex-wrap gap-3">
          {BELTS.map((belt, i) => (
            <div key={belt} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1">
                <div className="px-4 py-2 rounded-lg border-2 flex items-center gap-2 transition-all hover:scale-105"
                  style={{ borderColor: beltColorHex(belt), backgroundColor: `${beltColorHex(belt)}15` }}>
                  <div className="w-6 h-2.5 rounded-full" style={{ backgroundColor: beltColorHex(belt) }} />
                  <span className="text-xs font-medium text-white">{belt}</span>
                  <Badge variant="gold" className="ml-1">{beltCounts[i].count}</Badge>
                </div>
              </div>
              {i < BELTS.length - 1 && <span className="text-gold/40">→</span>}
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <Card className="mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students..." className="pl-9" />
          </div>
          <Select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
            <option value="all">All Branches</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </Select>
        </div>
      </Card>

      {/* Student Belt List */}
      <Card className="p-0">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/10">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Student</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Current Belt</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Next Belt</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Progress</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => {
                const next = nextBelt(s.currentBelt);
                const progress = ((beltOrder(s.currentBelt) + 1) / BELTS.length) * 100;
                return (
                  <tr key={s.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium text-white">{s.fullName}</div>
                      <div className="text-xs text-gray-500">{s.id}</div>
                    </td>
                    <td className="py-3 px-4"><BeltBadge belt={s.currentBelt} /></td>
                    <td className="py-3 px-4">{next ? <BeltBadge belt={next} /> : <span className="text-xs text-gray-500">Max level</span>}</td>
                    <td className="py-3 px-4">
                      <div className="w-32 h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full gold-gradient rounded-full transition-all" style={{ width: `${progress}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">{Math.round(progress)}%</span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => setHistoryStudent(s)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-gold hover:bg-gold/10 transition-all"
                      >
                        <History size={14} /> History
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {historyStudent && (
        <BeltHistoryModal student={historyStudent} onClose={() => setHistoryStudent(null)} />
      )}
    </div>
  );
}

function BeltHistoryModal({ student, onClose }: { student: Student; onClose: () => void }) {
  const history = studentService.getBeltHistory(student.id);
  return (
    <Modal open onClose={onClose} title={`Belt History - ${student.fullName}`} size="sm">
      <div className="flex flex-col gap-2">
        {history.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">No belt history yet.</p>
        ) : (
          <div className="relative pl-6">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-gold/20" />
            {history.map((h) => (
              <div key={h.id} className="relative mb-4">
                <div className="absolute -left-4 top-1.5 w-3 h-3 rounded-full gold-gradient" />
                <div className="glass rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <BeltBadge belt={h.fromBelt as never} />
                    <span className="text-gold text-xs">→</span>
                    <BeltBadge belt={h.toBelt} />
                  </div>
                  <div className="text-xs text-gray-400">{formatDate(h.date)}</div>
                  {h.note && <div className="text-xs text-gray-500 mt-1">{h.note}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
