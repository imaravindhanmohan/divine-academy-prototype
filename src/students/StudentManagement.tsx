import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Award, Download, Eye, Power, UserCog } from 'lucide-react';
import {
  studentService, branchService, notificationService, userService,
} from '@/services';
import { Student, Branch, BeltColor, BELTS, StudentStatus } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Field, Input, Select, Textarea } from '@/components/ui/Form';
import { Badge, BeltBadge } from '@/components/ui/Badge';
import { DataTable } from '@/components/ui/DataTable';
import { calcAge, formatDate, cn, exportToCSV, fileToDataUrl, getInitials } from '@/utils';
import { StudentDetailModal } from './StudentDetailModal';

export function StudentManagement() {
  const { user, hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [detailStudent, setDetailStudent] = useState<Student | null>(null);
  const [promoteModal, setPromoteModal] = useState<Student | null>(null);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [beltFilter, setBeltFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const load = () => {
    let all = studentService.getAll();
    if (hasRole('instructor') && user?.branchId) {
      all = all.filter((s) => s.branchId === user.branchId);
    }
    setStudents(all);
    setBranches(branchService.getAll());
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return students.filter((s) => {
      if (search && !s.fullName.toLowerCase().includes(search.toLowerCase()) && !s.id.toLowerCase().includes(search.toLowerCase())) return false;
      if (branchFilter !== 'all' && s.branchId !== branchFilter) return false;
      if (beltFilter !== 'all' && s.currentBelt !== beltFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      return true;
    });
  }, [students, search, branchFilter, beltFilter, statusFilter]);

  const handleSave = (data: Omit<Student, 'id' | 'createdAt'> & { photo?: string }) => {
    if (editStudent) {
      studentService.update(editStudent.id, data);
      notificationService.add(`Student ${data.fullName} updated`, 'student');
    } else {
      const newStudent = studentService.add(data);
      notificationService.add(`New student ${newStudent.fullName} (${newStudent.id}) added`, 'student');
    }
    setModalOpen(false);
    setEditStudent(null);
    load();
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete student ${name}? This cannot be undone.`)) {
      studentService.remove(id);
      notificationService.add(`Student ${name} deleted`, 'student');
      load();
    }
  };

  const toggleStatus = (student: Student) => {
    const newStatus: StudentStatus = student.status === 'active' ? 'inactive' : 'active';
    studentService.update(student.id, { status: newStatus });
    notificationService.add(`${student.fullName} ${newStatus === 'active' ? 'reactivated' : 'deactivated'}`, 'student');
    load();
  };

  const promoteInstructor = (student: Student) => {
    if (!confirm(`Promote ${student.fullName} to instructor for ${branches.find((b) => b.id === student.branchId)?.name}?`)) return;
    studentService.update(student.id, { isPromotedToInstructor: true });
    branchService.update(student.branchId, { instructorId: student.id });
    userService.add({
      username: student.id.toLowerCase(),
      password: 'instructor123',
      role: 'instructor',
      studentId: student.id,
      branchId: student.branchId,
    });
    notificationService.add(`${student.fullName} promoted to instructor`, 'instructor');
    load();
  };

  const handlePromoteBelt = (student: Student, newBelt: BeltColor, note: string) => {
    studentService.promoteBelt(student.id, newBelt, note);
    notificationService.add(`${student.fullName} promoted to ${newBelt} belt`, 'belt');
    setPromoteModal(null);
    load();
  };

  const handleExport = () => {
    exportToCSV('students.csv', filtered.map((s) => ({
      ID: s.id, Name: s.fullName, Gender: s.gender, Age: calcAge(s.dob),
      Branch: branches.find((b) => b.id === s.branchId)?.name, Belt: s.currentBelt,
      Status: s.status, Joined: s.joiningDate,
    })));
  };

  const canManage = hasRole('master', 'instructor');
  const isMaster = hasRole('master');

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Student Management</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} students</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={handleExport}><Download size={16} /> Export</Button>
          {canManage && (
            <Button size="sm" onClick={() => { setEditStudent(null); setModalOpen(true); }}>
              <Plus size={16} /> Add Student
            </Button>
          )}
        </div>
      </div>

      <Card className="mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or ID..." className="pl-9" />
          </div>
          <Select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
            <option value="all">All Branches</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </Select>
          <Select value={beltFilter} onChange={(e) => setBeltFilter(e.target.value)}>
            <option value="all">All Belts</option>
            {BELTS.map((b) => <option key={b} value={b}>{b}</option>)}
          </Select>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden">
        <DataTable
          columns={[
            {
              key: 'fullName', header: 'Student', sortable: true,
              render: (s: Student) => (
                <div className="flex items-center gap-3">
                  {s.photo ? (
                    <img src={s.photo} alt={s.fullName} className="w-9 h-9 rounded-lg object-cover" />
                  ) : (
                    <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-black text-xs font-bold">
                      {getInitials(s.fullName)}
                    </div>
                  )}
                  <div>
                    <div className="font-medium text-white">{s.fullName}</div>
                    <div className="text-xs text-gray-500">{s.id}</div>
                  </div>
                </div>
              ),
            },
            { key: 'age', header: 'Age', render: (s: Student) => <span>{calcAge(s.dob)} yrs</span> },
            { key: 'branch', header: 'Branch', render: (s: Student) => <span>{branches.find((b) => b.id === s.branchId)?.name || '-'}</span> },
            { key: 'currentBelt', header: 'Belt', render: (s: Student) => <BeltBadge belt={s.currentBelt} /> },
            {
              key: 'status', header: 'Status',
              render: (s: Student) => <Badge variant={s.status === 'active' ? 'success' : 'danger'}>{s.status}</Badge>,
            },
            {
              key: 'actions', header: 'Actions',
              render: (s: Student) => (
                <div className="flex items-center gap-1">
                  <button onClick={() => setDetailStudent(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-gold hover:bg-white/5 transition-all" title="View">
                    <Eye size={16} />
                  </button>
                  {canManage && (
                    <>
                      <button onClick={() => { setEditStudent(s); setModalOpen(true); }} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-white/5 transition-all" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => setPromoteModal(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-gold hover:bg-white/5 transition-all" title="Promote Belt">
                        <Award size={16} />
                      </button>
                      <button onClick={() => toggleStatus(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-yellow-400 hover:bg-white/5 transition-all" title={s.status === 'active' ? 'Deactivate' : 'Reactivate'}>
                        <Power size={16} />
                      </button>
                      {isMaster && !s.isPromotedToInstructor && (
                        <button onClick={() => promoteInstructor(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-white/5 transition-all" title="Make Instructor">
                          <UserCog size={16} />
                        </button>
                      )}
                      {isMaster && (
                        <button onClick={() => handleDelete(s.id, s.fullName)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 transition-all" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </>
                  )}
                </div>
              ),
            },
          ]}
          data={filtered}
          rowKey={(s) => s.id}
          onRowClick={(s) => setDetailStudent(s)}
          pageSize={10}
        />
      </Card>

      {modalOpen && (
        <StudentFormModal
          student={editStudent}
          branches={branches}
          onClose={() => { setModalOpen(false); setEditStudent(null); }}
          onSave={handleSave}
        />
      )}

      {detailStudent && (
        <StudentDetailModal
          student={detailStudent}
          branches={branches}
          onClose={() => setDetailStudent(null)}
        />
      )}

      {promoteModal && (
        <PromoteBeltModal
          student={promoteModal}
          onClose={() => setPromoteModal(null)}
          onPromote={handlePromoteBelt}
        />
      )}
    </div>
  );
}

function StudentFormModal({
  student, branches, onClose, onSave,
}: {
  student: Student | null;
  branches: Branch[];
  onClose: () => void;
  onSave: (data: Omit<Student, 'id' | 'createdAt'>) => void;
}) {
  const [form, setForm] = useState<Omit<Student, 'id' | 'createdAt'>>({
    photo: student?.photo || '',
    fullName: student?.fullName || '',
    gender: student?.gender || 'male',
    dob: student?.dob || '',
    parentName: student?.parentName || '',
    parentContact: student?.parentContact || '',
    alternateContact: student?.alternateContact || '',
    email: student?.email || '',
    address: student?.address || '',
    branchId: student?.branchId || branches[0]?.id || '',
    joiningDate: student?.joiningDate || new Date().toISOString().slice(0, 10),
    currentBelt: student?.currentBelt || 'White',
    notes: student?.notes || '',
    status: student?.status || 'active',
  });

  const handlePhoto = async (file: File) => {
    const dataUrl = await fileToDataUrl(file);
    setForm({ ...form, photo: dataUrl });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <Modal open onClose={onClose} title={student ? 'Edit Student' : 'Add New Student'} size="lg">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gold/20 flex items-center justify-center shrink-0">
            {form.photo ? (
              <img src={form.photo} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="text-gray-600 text-xs text-center">No Photo</div>
            )}
          </div>
          <div>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass border border-gold/20 text-sm text-gold hover:border-gold/40 cursor-pointer transition-all">
              Upload Photo
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handlePhoto(e.target.files[0])} />
            </label>
            {form.photo && (
              <button type="button" onClick={() => setForm({ ...form, photo: '' })} className="ml-2 text-xs text-red-400 hover:text-red-300">Remove</button>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name"><Input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></Field>
          <Field label="Gender">
            <Select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value as Student['gender'] })}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Select>
          </Field>
          <Field label="Date of Birth"><Input required type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Parent Name"><Input value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} /></Field>
          <Field label="Parent Contact"><Input value={form.parentContact} onChange={(e) => setForm({ ...form, parentContact: e.target.value })} /></Field>
          <Field label="Alternate Contact"><Input value={form.alternateContact} onChange={(e) => setForm({ ...form, alternateContact: e.target.value })} /></Field>
          <Field label="Branch">
            <Select value={form.branchId} onChange={(e) => setForm({ ...form, branchId: e.target.value })}>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </Select>
          </Field>
          <Field label="Joining Date"><Input type="date" value={form.joiningDate} onChange={(e) => setForm({ ...form, joiningDate: e.target.value })} /></Field>
          <Field label="Current Belt">
            <Select value={form.currentBelt} onChange={(e) => setForm({ ...form, currentBelt: e.target.value as BeltColor })}>
              {BELTS.map((b) => <option key={b} value={b}>{b}</option>)}
            </Select>
          </Field>
        </div>
        <Field label="Address"><Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
        <Field label="Notes"><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
        <Field label="Status">
          <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as StudentStatus })}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </Field>

        <div className="flex gap-3 justify-end mt-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">{student ? 'Save Changes' : 'Add Student'}</Button>
        </div>
      </form>
    </Modal>
  );
}

function PromoteBeltModal({
  student, onClose, onPromote,
}: {
  student: Student;
  onClose: () => void;
  onPromote: (student: Student, belt: BeltColor, note: string) => void;
}) {
  const currentIdx = BELTS.indexOf(student.currentBelt);
  const nextBelts = BELTS.filter((_, i) => i > currentIdx);
  const [belt, setBelt] = useState<BeltColor>(nextBelts[0] || student.currentBelt);
  const [note, setNote] = useState('');

  return (
    <Modal open onClose={onClose} title={`Promote ${student.fullName}`} size="sm">
      <div className="flex flex-col gap-4">
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <BeltBadge belt={student.currentBelt} />
          <span className="text-gold text-xl">→</span>
          <BeltBadge belt={belt} />
        </div>
        <Field label="Promote To">
          <Select value={belt} onChange={(e) => setBelt(e.target.value as BeltColor)}>
            {nextBelts.length === 0 && <option value={student.currentBelt}>Already at highest belt</option>}
            {nextBelts.map((b) => <option key={b} value={b}>{b}</option>)}
          </Select>
        </Field>
        <Field label="Note (optional)">
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Reason for promotion..." />
        </Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onPromote(student, belt, note)} disabled={nextBelts.length === 0}>
            <Award size={16} /> Promote
          </Button>
        </div>
      </div>
    </Modal>
  );
}
