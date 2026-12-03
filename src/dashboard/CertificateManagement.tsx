import { useEffect, useState, useRef } from 'react';
import { ScrollText, Plus, Printer, Award, Calendar } from 'lucide-react';
import { studentService, certificateService, notificationService } from '@/services';
import { Student, Certificate, BeltColor } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Field, Select, Input } from '@/components/ui/Form';
import { Badge, BeltBadge } from '@/components/ui/Badge';
import { formatDate, getInitials } from '@/utils';

export function CertificateManagement() {
  const { hasRole } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewCert, setViewCert] = useState<{ cert: Certificate; student: Student } | null>(null);

  const load = () => {
    setStudents(studentService.getAll());
    const all = certificateService.getAll();
    setCertificates(all);
  };
  useEffect(() => { load(); }, []);

  const handleAdd = (data: { studentId: string; type: Certificate['type']; title: string; date: string }) => {
    certificateService.add(data);
    const s = students.find((x) => x.id === data.studentId);
    notificationService.add(`Certificate issued: ${data.title} for ${s?.fullName}`, 'belt');
    setModalOpen(false);
    load();
  };

  const canManage = hasRole('master', 'instructor');

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Certificates</h1>
          <p className="text-sm text-gray-400 mt-1">Generate and manage student certificates</p>
        </div>
        {canManage && <Button size="sm" onClick={() => setModalOpen(true)}><Plus size={16} /> Issue Certificate</Button>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certificates.length === 0 ? (
          <Card className="col-span-full text-center py-12">
            <ScrollText className="text-gray-600 mx-auto mb-3" size={40} />
            <p className="text-gray-500">No certificates issued yet.</p>
          </Card>
        ) : (
          certificates.map((cert) => {
            const student = students.find((s) => s.id === cert.studentId);
            if (!student) return null;
            return (
              <Card key={cert.id} hover onClick={() => setViewCert({ cert, student })}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
                    <Award className="text-gold" size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{cert.title}</h3>
                    <p className="text-xs text-gray-500">{student.fullName} ({student.id})</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="gold" className="capitalize">{cert.type.replace('_', ' ')}</Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} /> {formatDate(cert.date)}</span>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {modalOpen && <IssueCertModal students={students.filter((s) => s.status === 'active')} onClose={() => setModalOpen(false)} onAdd={handleAdd} />}
      {viewCert && <CertificateView cert={viewCert.cert} student={viewCert.student} onClose={() => setViewCert(null)} />}
    </div>
  );
}

function IssueCertModal({ students, onClose, onAdd }: { students: Student[]; onClose: () => void; onAdd: (d: any) => void }) {
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [type, setType] = useState<Certificate['type']>('participation');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  return (
    <Modal open onClose={onClose} title="Issue Certificate" size="md">
      <form onSubmit={(e) => { e.preventDefault(); onAdd({ studentId, type, title, date }); }} className="flex flex-col gap-4">
        <Field label="Student">
          <Select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
            {students.map((s) => <option key={s.id} value={s.id}>{s.fullName} ({s.id})</option>)}
          </Select>
        </Field>
        <Field label="Certificate Type">
          <Select value={type} onChange={(e) => setType(e.target.value as Certificate['type'])}>
            <option value="participation">Participation</option>
            <option value="achievement">Achievement</option>
            <option value="belt_promotion">Belt Promotion</option>
          </Select>
        </Field>
        <Field label="Title"><Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Orange Belt Promotion Certificate" /></Field>
        <Field label="Date"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Issue Certificate</Button>
        </div>
      </form>
    </Modal>
  );
}

function CertificateView({ cert, student, onClose }: { cert: Certificate; student: Student; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const content = ref.current?.innerHTML;
    const win = window.open('', '_blank');
    if (!win || !content) return;
    win.document.write(`
      <html><head><title>${cert.title}</title>
      <style>
        body { margin: 0; padding: 40px; font-family: Georgia, serif; background: #fff; }
        .cert { width: 800px; margin: 0 auto; border: 8px double #D4AF37; padding: 40px; text-align: center; background: #fff; }
        .cert h1 { color: #D4AF37; font-size: 36px; margin: 0 0 10px; }
        .cert h2 { color: #0A0A0A; font-size: 20px; margin: 20px 0; }
        .cert .name { font-size: 32px; color: #0A0A0A; margin: 30px 0; border-bottom: 2px solid #D4AF37; display: inline-block; padding: 0 40px 10px; }
        .cert .body { color: #333; font-size: 16px; line-height: 1.8; }
        .cert .date { color: #666; margin-top: 40px; font-size: 14px; }
        .cert .seal { width: 80px; height: 80px; border: 4px solid #D4AF37; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 20px auto; font-weight: bold; color: #D4AF37; font-size: 12px; }
      </style></head><body>${content}</body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <Modal open onClose={onClose} title="Certificate Preview" size="lg">
      <div className="flex flex-col gap-4">
        <div ref={ref} className="bg-white rounded-xl p-8 text-center" style={{ color: '#0A0A0A' }}>
          <div className="cert" style={{ border: '8px double #D4AF37', padding: '40px', borderRadius: '12px' }}>
            <h1 style={{ color: '#D4AF37', fontSize: '32px', margin: '0 0 8px' }}>Divine Academy</h1>
            <p style={{ color: '#666', fontSize: '14px', margin: '0 0 20px' }}>Karate & Yoga for Life</p>
            <h2 style={{ fontSize: '18px', margin: '20px 0' }}>Certificate of {cert.type.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}</h2>
            <p style={{ color: '#333', fontSize: '14px' }}>This is to certify that</p>
            <div style={{ fontSize: '28px', margin: '20px 0', borderBottom: '2px solid #D4AF37', display: 'inline-block', padding: '0 40px 8px', color: '#0A0A0A', fontWeight: 'bold' }}>
              {student.fullName}
            </div>
            <p style={{ color: '#333', fontSize: '14px', lineHeight: '1.8' }}>
              has successfully {cert.type === 'belt_promotion' ? `been promoted to ${cert.belt || 'a new'} belt` : cert.type === 'achievement' ? 'achieved excellence in martial arts' : 'completed training'} at Divine Academy of Karate & Yoga for Life.
            </p>
            {cert.belt && (
              <div style={{ margin: '20px auto', width: '60px', height: '20px', background: '#D4AF37', borderRadius: '4px' }} />
            )}
            <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'space-between', padding: '0 40px' }}>
              <div>
                <div style={{ borderTop: '1px solid #999', paddingTop: '5px', fontSize: '12px', color: '#666' }}>Date</div>
                <div style={{ fontSize: '14px' }}>{formatDate(cert.date)}</div>
              </div>
              <div style={{ width: '60px', height: '60px', border: '4px solid #D4AF37', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#D4AF37', fontWeight: 'bold' }}>SEAL</div>
              <div>
                <div style={{ borderTop: '1px solid #999', paddingTop: '5px', fontSize: '12px', color: '#666' }}>Master</div>
                <div style={{ fontSize: '14px' }}>Divine Academy</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Close</Button>
          <Button onClick={handlePrint}><Printer size={16} /> Print / Save PDF</Button>
        </div>
      </div>
    </Modal>
  );
}
