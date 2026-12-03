import { useEffect, useState } from 'react';
import { User as UserIcon, Phone, Mail, MapPin, Calendar, Award, Trophy, Check, X, ScrollText } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { studentService, attendanceService, scoreService, certificateService, branchService } from '@/services';
import { Student, Branch, BeltHistory, AttendanceRecord, ScoreRecord, Certificate } from '@/types';
import { Card } from '@/components/ui/Card';
import { BeltBadge, Badge } from '@/components/ui/Badge';
import { BarChart, StatCard } from '@/components/ui/Charts';
import { beltColorHex, attendancePercentage, avgScore, calcAge, formatDate, getInitials, beltOrder } from '@/utils';
import { BELTS } from '@/types';

export function StudentPortalHome() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [branch, setBranch] = useState<Branch | null>(null);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [scores, setScores] = useState<ScoreRecord[]>([]);
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [beltHistory, setBeltHistory] = useState<BeltHistory[]>([]);

  useEffect(() => {
    if (!user?.studentId) return;
    const s = studentService.getById(user.studentId);
    if (!s) return;
    setStudent(s);
    setBranch(branchService.getById(s.branchId) || null);
    setAttendance(attendanceService.getByStudent(s.id));
    setScores(scoreService.getByStudent(s.id));
    setCerts(certificateService.getByStudent(s.id));
    setBeltHistory(studentService.getBeltHistory(s.id));
  }, [user]);

  if (!student) return <div className="text-center text-gray-500 py-12">Loading your profile...</div>;

  const attPct = attendancePercentage(attendance);
  const avgSc = avgScore(scores);
  const beltProgress = ((beltOrder(student.currentBelt) + 1) / BELTS.length) * 100;

  const scoreChart = scores.map((s) => ({ label: s.date.slice(5), value: s.total }));

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">My Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Welcome, {student.fullName}</p>
      </div>

      <Card className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center text-black text-xl font-bold shrink-0">
            {getInitials(student.fullName)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-bold text-white">{student.fullName}</h2>
              <BeltBadge belt={student.currentBelt} />
              <Badge variant="gold">{student.id}</Badge>
            </div>
            <p className="text-sm text-gray-400 mt-1">{branch?.name} Branch · Joined {formatDate(student.joiningDate)}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Attendance" value={`${attPct}%`} icon={<Calendar size={24} />} />
        <StatCard label="Avg Score" value={avgSc.toFixed(1)} icon={<Trophy size={24} />} accent="#F5D67A" />
        <StatCard label="Belt Level" value={student.currentBelt} icon={<Award size={24} />} accent="#D4AF37" />
        <StatCard label="Certificates" value={certs.length} icon={<ScrollText size={24} />} accent="#4A90D9" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold text-white mb-4">Belt Progress</h3>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 h-3 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full gold-gradient rounded-full transition-all" style={{ width: `${beltProgress}%` }} />
            </div>
            <span className="text-sm text-gold font-bold">{Math.round(beltProgress)}%</span>
          </div>
          <div className="flex flex-col gap-2">
            {beltHistory.map((h) => (
              <div key={h.id} className="flex items-center gap-2 text-sm">
                <BeltBadge belt={h.fromBelt as never} />
                <span className="text-gold">→</span>
                <BeltBadge belt={h.toBelt} />
                <span className="text-xs text-gray-500 ml-auto">{formatDate(h.date)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-white mb-4">Score History</h3>
          {scoreChart.length > 0 ? <BarChart data={scoreChart} height={180} max={10} /> : <p className="text-center text-gray-500 py-8 text-sm">No scores recorded yet.</p>}
        </Card>
      </div>

      <Card className="mt-4">
        <h3 className="font-semibold text-white mb-4">Recent Attendance</h3>
        <div className="flex flex-col gap-2">
          {attendance.slice(-8).reverse().map((a) => (
            <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl glass">
              <Calendar size={16} className="text-gold/60" />
              <span className="text-sm text-gray-300">{formatDate(a.date)}</span>
              <Badge variant={a.status === 'present' ? 'success' : 'danger'} className="ml-auto">
                {a.status === 'present' ? <><Check size={12} /> Present</> : <><X size={12} /> Absent</>}
              </Badge>
            </div>
          ))}
          {attendance.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No attendance records yet.</p>}
        </div>
      </Card>

      <Card className="mt-4">
        <h3 className="font-semibold text-white mb-4">My Certificates</h3>
        <div className="flex flex-col gap-2">
          {certs.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl glass">
              <Award size={18} className="text-gold" />
              <div className="flex-1"><div className="text-sm text-white">{c.title}</div><div className="text-xs text-gray-500 capitalize">{c.type.replace('_', ' ')}</div></div>
              <span className="text-xs text-gray-400">{formatDate(c.date)}</span>
            </div>
          ))}
          {certs.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No certificates yet.</p>}
        </div>
      </Card>
    </div>
  );
}

export function StudentProfile() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [branch, setBranch] = useState<Branch | null>(null);

  useEffect(() => {
    if (!user?.studentId) return;
    const s = studentService.getById(user.studentId);
    if (s) { setStudent(s); setBranch(branchService.getById(s.branchId) || null); }
  }, [user]);

  if (!student) return <div className="text-center text-gray-500 py-12">Loading...</div>;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">My Profile</h1>
      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-2xl gold-gradient flex items-center justify-center text-black text-xl font-bold shrink-0">
            {getInitials(student.fullName)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{student.fullName}</h2>
            <p className="text-sm text-gold">{student.id}</p>
            <div className="flex items-center gap-2 mt-1"><BeltBadge belt={student.currentBelt} /><Badge variant={student.status === 'active' ? 'success' : 'danger'}>{student.status}</Badge></div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Date of Birth', value: formatDate(student.dob), icon: Calendar },
            { label: 'Age', value: `${calcAge(student.dob)} years`, icon: UserIcon },
            { label: 'Gender', value: student.gender, icon: UserIcon },
            { label: 'Parent Name', value: student.parentName || 'N/A', icon: UserIcon },
            { label: 'Parent Contact', value: student.parentContact || 'N/A', icon: Phone },
            { label: 'Alternate Contact', value: student.alternateContact || 'N/A', icon: Phone },
            { label: 'Email', value: student.email || 'N/A', icon: Mail },
            { label: 'Branch', value: branch?.name || 'N/A', icon: MapPin },
            { label: 'Joining Date', value: formatDate(student.joiningDate), icon: Calendar },
          ].map((f) => (
            <div key={f.label} className="glass rounded-xl p-3 flex items-center gap-3">
              <f.icon size={18} className="text-gold/60 shrink-0" />
              <div><div className="text-xs text-gray-500">{f.label}</div><div className="text-sm text-white">{f.value}</div></div>
            </div>
          ))}
          <div className="glass rounded-xl p-3 flex items-center gap-3 sm:col-span-2">
            <MapPin size={18} className="text-gold/60 shrink-0" />
            <div><div className="text-xs text-gray-500">Address</div><div className="text-sm text-white">{student.address || 'N/A'}</div></div>
          </div>
        </div>
        {student.notes && (
          <div className="mt-4 glass rounded-xl p-4">
            <div className="text-xs text-gray-500 mb-1">Instructor Notes</div>
            <p className="text-sm text-gray-300">{student.notes}</p>
          </div>
        )}
      </Card>
    </div>
  );
}

export function StudentAttendance() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    if (!user?.studentId) return;
    const s = studentService.getById(user.studentId);
    if (s) { setStudent(s); setRecords(attendanceService.getByStudent(s.id)); }
  }, [user]);

  if (!student) return null;
  const pct = attendancePercentage(records);
  const present = records.filter((r) => r.status === 'present').length;
  const absent = records.filter((r) => r.status === 'absent').length;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">My Attendance</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Attendance Rate" value={`${pct}%`} icon={<Calendar size={24} />} />
        <StatCard label="Present" value={present} icon={<Check size={24} />} accent="#3CB371" />
        <StatCard label="Absent" value={absent} icon={<X size={24} />} accent="#E8852E" />
        <StatCard label="Total Classes" value={records.length} icon={<Calendar size={24} />} accent="#4A90D9" />
      </div>
      <Card>
        <h3 className="font-semibold text-white mb-4">Attendance History</h3>
        <div className="flex flex-col gap-2">
          {records.slice().reverse().map((r) => (
            <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl glass">
              <Calendar size={16} className="text-gold/60" />
              <span className="text-sm text-gray-300">{formatDate(r.date)}</span>
              <Badge variant={r.status === 'present' ? 'success' : 'danger'} className="ml-auto">
                {r.status === 'present' ? <><Check size={12} /> Present</> : <><X size={12} /> Absent</>}
              </Badge>
            </div>
          ))}
          {records.length === 0 && <p className="text-sm text-gray-500 text-center py-8">No attendance records yet.</p>}
        </div>
      </Card>
    </div>
  );
}

export function StudentScores() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [scores, setScores] = useState<ScoreRecord[]>([]);

  useEffect(() => {
    if (!user?.studentId) return;
    const s = studentService.getById(user.studentId);
    if (s) { setStudent(s); setScores(scoreService.getByStudent(s.id)); }
  }, [user]);

  if (!student) return null;
  const avg = avgScore(scores);
  const scoreChart = scores.map((s) => ({ label: s.date.slice(5), value: s.total }));

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">My Scores</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Average Score" value={avg.toFixed(1)} icon={<Trophy size={24} />} />
        <StatCard label="Best Score" value={scores.length ? Math.max(...scores.map((s) => s.total)) : 0} icon={<Award size={24} />} accent="#F5D67A" />
        <StatCard label="Total Records" value={scores.length} icon={<Trophy size={24} />} accent="#4A90D9" />
      </div>
      {scoreChart.length > 0 && (
        <Card className="mb-4">
          <h3 className="font-semibold text-white mb-4">Score Trend</h3>
          <BarChart data={scoreChart} height={200} max={10} />
        </Card>
      )}
      <Card>
        <h3 className="font-semibold text-white mb-4">Score Details</h3>
        <div className="flex flex-col gap-2">
          {scores.slice().reverse().map((s) => (
            <div key={s.id} className="glass rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-300">{formatDate(s.date)}</span>
                <Badge variant="gold">{s.total}/10</Badge>
              </div>
              <div className="grid grid-cols-5 gap-2 text-center text-xs">
                {[['Att', s.attendance, 5], ['Tech', s.technique, 2], ['Dis', s.discipline, 1], ['Eff', s.effort, 1], ['Fit', s.fitness, 1]].map(([label, val, max]) => (
                  <div key={label as string}><div className="text-gold font-bold">{val}/{max}</div><div className="text-gray-500">{label}</div></div>
                ))}
              </div>
              {s.note && <p className="text-xs text-gray-500 mt-2">{s.note}</p>}
            </div>
          ))}
          {scores.length === 0 && <p className="text-sm text-gray-500 text-center py-8">No scores recorded yet.</p>}
        </div>
      </Card>
    </div>
  );
}

export function StudentCertificates() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [certs, setCerts] = useState<Certificate[]>([]);

  useEffect(() => {
    if (!user?.studentId) return;
    const s = studentService.getById(user.studentId);
    if (s) { setStudent(s); setCerts(certificateService.getByStudent(s.id)); }
  }, [user]);

  if (!student) return null;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">My Certificates</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certs.map((c) => (
          <Card key={c.id} hover>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0"><Award className="text-gold" size={24} /></div>
              <div><h3 className="font-semibold text-white">{c.title}</h3><p className="text-xs text-gray-500 capitalize">{c.type.replace('_', ' ')}</p></div>
            </div>
            <p className="text-xs text-gray-400">{formatDate(c.date)}</p>
            {c.belt && <BeltBadge belt={c.belt} className="mt-2" />}
          </Card>
        ))}
        {certs.length === 0 && (
          <Card className="col-span-full text-center py-12">
            <ScrollText className="text-gray-600 mx-auto mb-3" size={40} />
            <p className="text-gray-500">No certificates earned yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
