import { useEffect, useState } from 'react';
import { Calendar, Award, Trophy, Check, X, Phone, Mail, MapPin, User as UserIcon } from 'lucide-react';
import { Student, Branch, BeltHistory, Certificate } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { BeltBadge, Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { BarChart, DonutChart } from '@/components/ui/Charts';
import {
  studentService, attendanceService, scoreService, branchService, certificateService,
} from '@/services';
import {
  calcAge, beltColorHex, attendancePercentage, avgScore, formatDate, getInitials,
} from '@/utils';

export function StudentDetailModal({
  student, branches, onClose,
}: {
  student: Student;
  branches: Branch[];
  onClose: () => void;
}) {
  const [beltHistory, setBeltHistory] = useState<BeltHistory[]>([]);
  const [attendancePct, setAttendancePct] = useState(0);
  const [avgStudentScore, setAvgStudentScore] = useState(0);
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    setBeltHistory(studentService.getBeltHistory(student.id));
    setAttendancePct(attendancePercentage(attendanceService.getByStudent(student.id)));
    setAvgStudentScore(avgScore(scoreService.getByStudent(student.id)));
    setCertificates(certificateService.getByStudent(student.id));
  }, [student.id]);

  const branch = branches.find((b) => b.id === student.branchId);
  const attendanceRecords = attendanceService.getByStudent(student.id);
  const scoreRecords = scoreService.getByStudent(student.id);

  const attendanceChartData = attendanceRecords.slice(-6).map((a) => ({
    label: a.date.slice(5),
    value: a.status === 'present' ? 100 : 0,
  }));

  const scoreChartData = scoreRecords.map((s) => ({
    label: s.date.slice(5),
    value: s.total,
  }));

  return (
    <Modal open onClose={onClose} title="Student Details" size="lg">
      <div className="flex flex-col gap-6">
        {/* Profile Header */}
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gold/20 shrink-0">
            {student.photo ? (
              <img src={student.photo} alt={student.fullName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full gold-gradient flex items-center justify-center text-black text-xl font-bold">
                {getInitials(student.fullName)}
              </div>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{student.fullName}</h3>
              <Badge variant={student.status === 'active' ? 'success' : 'danger'}>{student.status}</Badge>
              {student.isPromotedToInstructor && <Badge variant="gold">Instructor</Badge>}
            </div>
            <p className="text-sm text-gold mt-1">{student.id}</p>
            <div className="flex items-center gap-2 mt-2">
              <BeltBadge belt={student.currentBelt} />
              <span className="text-sm text-gray-400">· {calcAge(student.dob)} years old</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gold">{attendancePct}%</div>
            <div className="text-xs text-gray-400 mt-1">Attendance</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gold">{avgStudentScore.toFixed(1)}</div>
            <div className="text-xs text-gray-400 mt-1">Avg Score</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gold">{beltHistory.length}</div>
            <div className="text-xs text-gray-400 mt-1">Promotions</div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <UserIcon size={16} className="text-gold/60" /> {student.parentName || 'N/A'}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Phone size={16} className="text-gold/60" /> {student.parentContact || 'N/A'}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Mail size={16} className="text-gold/60" /> {student.email || 'N/A'}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MapPin size={16} className="text-gold/60" /> {branch?.name || 'N/A'}
          </div>
        </div>

        {/* Belt History */}
        <div>
          <h4 className="text-sm font-semibold text-gold-light mb-3">Belt Progression History</h4>
          <div className="flex flex-col gap-2">
            {beltHistory.length === 0 ? (
              <p className="text-sm text-gray-500">No belt history yet.</p>
            ) : (
              beltHistory.map((h) => (
                <div key={h.id} className="glass rounded-xl p-3 flex items-center gap-3">
                  <BeltBadge belt={h.fromBelt as never} />
                  <span className="text-gold">→</span>
                  <BeltBadge belt={h.toBelt} />
                  <span className="text-sm text-gray-400 ml-auto">{formatDate(h.date)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Score History */}
        {scoreChartData.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gold-light mb-3">Score History</h4>
            <Card className="p-4">
              <BarChart data={scoreChartData} height={180} max={10} />
            </Card>
          </div>
        )}

        {/* Certificates */}
        <div>
          <h4 className="text-sm font-semibold text-gold-light mb-3">Certificates</h4>
          <div className="flex flex-col gap-2">
            {certificates.length === 0 ? (
              <p className="text-sm text-gray-500">No certificates yet.</p>
            ) : (
              certificates.map((c) => (
                <div key={c.id} className="glass rounded-xl p-3 flex items-center gap-3">
                  <Award size={18} className="text-gold" />
                  <div className="flex-1">
                    <div className="text-sm text-white">{c.title}</div>
                    <div className="text-xs text-gray-500 capitalize">{c.type.replace('_', ' ')}</div>
                  </div>
                  <span className="text-xs text-gray-400">{formatDate(c.date)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {student.notes && (
          <div>
            <h4 className="text-sm font-semibold text-gold-light mb-2">Notes</h4>
            <p className="text-sm text-gray-400">{student.notes}</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
