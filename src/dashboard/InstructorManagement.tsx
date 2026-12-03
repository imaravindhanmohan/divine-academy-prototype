import { useEffect, useState } from 'react';
import { UserCog, Phone, Mail, MapPin, Trash2, Plus } from 'lucide-react';
import { studentService, branchService, userService, notificationService } from '@/services';
import { Student, Branch, User } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Field, Select } from '@/components/ui/Form';
import { Badge, BeltBadge } from '@/components/ui/Badge';
import { getInitials, calcAge } from '@/utils';

export function InstructorManagement() {
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [promoteOpen, setPromoteOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const load = () => {
    setStudents(studentService.getAll());
    setBranches(branchService.getAll());
  };

  useEffect(() => { load(); }, []);

  const instructors = students.filter((s) => s.isPromotedToInstructor);
  const eligibleStudents = students.filter((s) => s.status === 'active' && !s.isPromotedToInstructor && (s.currentBelt === 'Brown 1' || s.currentBelt === 'Brown 2' || s.currentBelt === 'Black 1'));

  const handlePromote = (student: Student, branchId: string) => {
    studentService.update(student.id, { isPromotedToInstructor: true });
    branchService.update(branchId, { instructorId: student.id });
    userService.add({
      username: student.id.toLowerCase(),
      password: 'instructor123',
      role: 'instructor',
      studentId: student.id,
      branchId,
    });
    notificationService.add(`${student.fullName} promoted to instructor for ${branches.find((b) => b.id === branchId)?.name}`, 'instructor');
    setPromoteOpen(false);
    load();
  };

  const handleRemove = (student: Student) => {
    if (!confirm(`Remove ${student.fullName} as instructor? They will remain a student.`)) return;
    studentService.update(student.id, { isPromotedToInstructor: false });
    branches.forEach((b) => {
      if (b.instructorId === student.id) branchService.update(b.id, { instructorId: undefined });
    });
    notificationService.add(`${student.fullName} removed from instructor role`, 'instructor');
    load();
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Instructor Management</h1>
          <p className="text-sm text-gray-400 mt-1">Every instructor is also a student. Promote senior students to instructors.</p>
        </div>
        <Button size="sm" onClick={() => setPromoteOpen(true)}><Plus size={16} /> Promote Student</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {instructors.length === 0 ? (
          <Card className="col-span-full text-center py-12">
            <UserCog className="text-gray-600 mx-auto mb-3" size={40} />
            <p className="text-gray-500">No instructors yet. Promote a senior student to get started.</p>
          </Card>
        ) : (
          instructors.map((inst) => {
            const branch = branches.find((b) => b.instructorId === inst.id);
            return (
              <Card key={inst.id} hover>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center text-black text-lg font-bold shrink-0">
                    {getInitials(inst.fullName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{inst.fullName}</h3>
                    <p className="text-xs text-gray-500">{inst.id}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <BeltBadge belt={inst.currentBelt} />
                      <Badge variant="gold">Instructor</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-sm text-gray-400 mb-4">
                  {branch && (
                    <div className="flex items-center gap-2"><MapPin size={14} className="text-gold/60" /> Assigned: <span className="text-white">{branch.name}</span></div>
                  )}
                  <div className="flex items-center gap-2"><Phone size={14} className="text-gold/60" /> {inst.parentContact || 'N/A'}</div>
                  <div className="flex items-center gap-2"><Mail size={14} className="text-gold/60" /> {inst.email || 'N/A'}</div>
                </div>
                <Button variant="danger" size="sm" className="w-full" onClick={() => handleRemove(inst)}>
                  <Trash2 size={14} /> Remove Instructor Role
                </Button>
              </Card>
            );
          })
        )}
      </div>

      <Card>
        <h3 className="font-semibold text-white mb-3">Eligible Students (Brown 1+)</h3>
        <div className="flex flex-col gap-2">
          {eligibleStudents.length === 0 ? (
            <p className="text-sm text-gray-500 py-4 text-center">No students eligible for instructor promotion yet.</p>
          ) : (
            eligibleStudents.map((s) => (
              <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl glass hover:bg-white/5 transition-colors">
                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-black text-xs font-bold">{getInitials(s.fullName)}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{s.fullName}</div>
                  <div className="text-xs text-gray-500">{s.id} · {calcAge(s.dob)} years</div>
                </div>
                <BeltBadge belt={s.currentBelt} />
                <Button size="sm" variant="secondary" onClick={() => { setSelectedStudent(s); setPromoteOpen(true); }}>
                  <UserCog size={14} /> Promote
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>

      {promoteOpen && selectedStudent && (
        <PromoteInstructorModal
          student={selectedStudent}
          branches={branches}
          onClose={() => { setPromoteOpen(false); setSelectedStudent(null); }}
          onPromote={handlePromote}
        />
      )}
      {promoteOpen && !selectedStudent && (
        <Modal open onClose={() => setPromoteOpen(false)} title="Select Student to Promote" size="md">
          <div className="flex flex-col gap-2">
            {eligibleStudents.map((s) => (
              <button key={s.id} onClick={() => setSelectedStudent(s)} className="flex items-center gap-3 p-3 rounded-xl glass hover:border-gold/30 transition-all text-left">
                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-black text-xs font-bold">{getInitials(s.fullName)}</div>
                <div className="flex-1"><div className="text-sm text-white">{s.fullName}</div><div className="text-xs text-gray-500">{s.id}</div></div>
                <BeltBadge belt={s.currentBelt} />
              </button>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

function PromoteInstructorModal({ student, branches, onClose, onPromote }: { student: Student; branches: Branch[]; onClose: () => void; onPromote: (s: Student, b: string) => void }) {
  const [branchId, setBranchId] = useState(student.branchId);
  return (
    <Modal open onClose={onClose} title={`Promote ${student.fullName} to Instructor`} size="sm">
      <div className="flex flex-col gap-4">
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-black font-bold">{getInitials(student.fullName)}</div>
          <div><div className="text-white font-medium">{student.fullName}</div><BeltBadge belt={student.currentBelt} /></div>
        </div>
        <p className="text-sm text-gray-400">This student will receive instructor login credentials (username: {student.id.toLowerCase()}, password: instructor123) and access to manage their assigned branch.</p>
        <Field label="Assign to Branch">
          <Select value={branchId} onChange={(e) => setBranchId(e.target.value)}>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </Select>
        </Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onPromote(student, branchId)}><UserCog size={16} /> Promote to Instructor</Button>
        </div>
      </div>
    </Modal>
  );
}
