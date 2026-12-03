import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, MapPin, Phone, Calendar, Users } from 'lucide-react';
import { branchService, studentService, notificationService } from '@/services';
import { Branch } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Field, Input, Textarea } from '@/components/ui/Form';

export function BranchManagement() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editBranch, setEditBranch] = useState<Branch | null>(null);

  const load = () => setBranches(branchService.getAll());
  useEffect(() => { load(); }, []);

  const handleSave = (data: Omit<Branch, 'id'>) => {
    if (editBranch) {
      branchService.update(editBranch.id, data);
      notificationService.add(`Branch ${data.name} updated`, 'branch');
    } else {
      branchService.add(data);
      notificationService.add(`New branch ${data.name} added`, 'branch');
    }
    setModalOpen(false);
    setEditBranch(null);
    load();
  };

  const handleDelete = (id: string, name: string) => {
    const count = studentService.getByBranch(id).length;
    if (count > 0) {
      alert(`Cannot delete ${name}: ${count} students are assigned to this branch. Reassign students first.`);
      return;
    }
    if (confirm(`Delete branch ${name}?`)) {
      branchService.remove(id);
      notificationService.add(`Branch ${name} deleted`, 'branch');
      load();
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Branch Management</h1>
          <p className="text-sm text-gray-400 mt-1">Manage academy branches across Chennai</p>
        </div>
        <Button size="sm" onClick={() => { setEditBranch(null); setModalOpen(true); }}><Plus size={16} /> Add Branch</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {branches.map((b) => {
          const count = studentService.getByBranch(b.id).filter((s) => s.status === 'active').length;
          const instructor = studentService.getByBranch(b.id).find((s) => s.isPromotedToInstructor);
          return (
            <Card key={b.id} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center"><MapPin className="text-gold" size={24} /></div>
                  <div><h3 className="font-semibold text-white">{b.name}</h3><p className="text-xs text-gold">{count} Students</p></div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setEditBranch(b); setModalOpen(true); }} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-white/5 transition-all"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(b.id, b.name)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 transition-all"><Trash2 size={16} /></button>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <div className="flex items-start gap-2"><MapPin size={14} className="text-gold/60 mt-0.5 shrink-0" /><span>{b.address}</span></div>
                <div className="flex items-center gap-2"><Phone size={14} className="text-gold/60" /><span>{b.contact}</span></div>
                <div className="flex items-start gap-2"><Calendar size={14} className="text-gold/60 mt-0.5 shrink-0" /><span>{b.schedule}</span></div>
                {instructor && <div className="flex items-center gap-2"><Users size={14} className="text-gold/60" /><span>Instructor: <span className="text-white">{instructor.fullName}</span></span></div>}
              </div>
            </Card>
          );
        })}
      </div>

      {modalOpen && <BranchFormModal branch={editBranch} onClose={() => { setModalOpen(false); setEditBranch(null); }} onSave={handleSave} />}
    </div>
  );
}

function BranchFormModal({ branch, onClose, onSave }: { branch: Branch | null; onClose: () => void; onSave: (d: Omit<Branch, 'id'>) => void }) {
  const [form, setForm] = useState<Omit<Branch, 'id'>>({
    name: branch?.name || '',
    instructorId: branch?.instructorId,
    address: branch?.address || '',
    contact: branch?.contact || '',
    schedule: branch?.schedule || '',
  });
  return (
    <Modal open onClose={onClose} title={branch ? 'Edit Branch' : 'Add Branch'} size="md">
      <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="flex flex-col gap-4">
        <Field label="Branch Name"><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Address"><Textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
        <Field label="Contact"><Input required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></Field>
        <Field label="Schedule"><Textarea required value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} /></Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">{branch ? 'Save Changes' : 'Add Branch'}</Button>
        </div>
      </form>
    </Modal>
  );
}
