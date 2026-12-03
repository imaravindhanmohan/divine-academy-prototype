import { useEffect, useState, useMemo } from 'react';
import { Users, CalendarCheck, Trophy, Award, TrendingUp, UserPlus, Medal, ClipboardList, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { studentService, branchService, attendanceService, scoreService, notificationService } from '@/services';
import { Student, Branch, AttendanceRecord, ScoreRecord, BeltColor, BELTS } from '@/types';
import { StatCard, BarChart, LineChart, DonutChart } from '@/components/ui/Charts';
import { BeltBadge } from '@/components/ui/Badge';
import { beltColorHex, attendancePercentage, avgScore, formatDate, monthName } from '@/utils';

export function DashboardOverview() {
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [scores, setScores] = useState<ScoreRecord[]>([]);

  useEffect(() => {
    setStudents(studentService.getAll());
    setBranches(branchService.getAll());
    setAttendance(attendanceService.getAll());
    setScores(scoreService.getAll());
  }, []);

  const activeStudents = students.filter((s) => s.status === 'active');
  const totalAttendancePct = attendancePercentage(attendance);
  const avgStudentScore = avgScore(scores);

  const beltDistribution = useMemo(() => {
    return BELTS.map((belt) => ({
      label: belt,
      value: activeStudents.filter((s) => s.currentBelt === belt).length,
      color: beltColorHex(belt),
    })).filter((d) => d.value > 0);
  }, [activeStudents]);

  const branchComparison = useMemo(() => {
    return branches.map((b) => ({
      label: b.name.slice(0, 4),
      value: students.filter((s) => s.branchId === b.id && s.status === 'active').length,
    }));
  }, [branches, students]);

  const growthData = useMemo(() => {
    const months: { label: string; value: number }[] = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const count = students.filter((s) => new Date(s.joiningDate) <= new Date(d.getFullYear(), d.getMonth() + 1, 0)).length;
      months.push({ label: monthName(d.getMonth()), value: count });
    }
    return months;
  }, [students]);

  const attendanceTrend = useMemo(() => {
    const dates = Array.from(new Set(attendance.map((a) => a.date))).sort();
    return dates.slice(-6).map((date) => {
      const dayRecords = attendance.filter((a) => a.date === date);
      const pct = attendancePercentage(dayRecords);
      return { label: date.slice(5), value: pct };
    });
  }, [attendance]);

  const topStudents = useMemo(() => {
    return students
      .map((s) => {
        const sScores = scoreService.getByStudent(s.id);
        const sAttendance = attendanceService.getByStudent(s.id);
        return {
          student: s,
          avgScore: avgScore(sScores),
          attendancePct: attendancePercentage(sAttendance),
        };
      })
      .sort((a, b) => b.avgScore - a.avgScore || b.attendancePct - a.attendancePct)
      .slice(0, 5);
  }, [students]);

  const recentActivity = useMemo(() => {
    return notificationService.getAll().slice(0, 6);
  }, []);

  const quickActions = [
    { label: 'Add Student', icon: UserPlus, to: '/dashboard/students', roles: ['master', 'instructor'] },
    { label: 'Mark Attendance', icon: ClipboardList, to: '/dashboard/attendance', roles: ['master', 'instructor'] },
    { label: 'Add Score', icon: Trophy, to: '/dashboard/scores', roles: ['master', 'instructor'] },
    { label: 'Promote Belt', icon: Medal, to: '/dashboard/belts', roles: ['master', 'instructor'] },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-sm text-gray-400 mt-1">Welcome back. Here's what's happening at your academy.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Students" value={activeStudents.length} icon={<Users size={24} />} trend="+2 this month" />
        <StatCard label="Total Branches" value={branches.length} icon={<MapPin size={24} />} accent="#4A90D9" />
        <StatCard label="Attendance Rate" value={`${totalAttendancePct}%`} icon={<CalendarCheck size={24} />} accent="#3CB371" trend="Above target" />
        <StatCard label="Avg Performance" value={avgStudentScore.toFixed(1)} icon={<Trophy size={24} />} accent="#F5D67A" trend="Out of 10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="glass-card rounded-2xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Student Growth</h3>
            <TrendingUp size={18} className="text-gold" />
          </div>
          <LineChart data={growthData} height={220} />
        </div>
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-4">Belt Distribution</h3>
          <DonutChart data={beltDistribution} size={160} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-4">Branch Comparison</h3>
          <BarChart data={branchComparison} height={200} />
        </div>
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-4">Attendance Trend</h3>
          <LineChart data={attendanceTrend} height={200} />
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="glass rounded-xl p-4 flex flex-col items-center gap-2 hover:border-gold/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <action.icon className="text-gold" size={20} />
                </div>
                <span className="text-xs text-gray-300 text-center">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Top Performing Students</h3>
            <Award size={18} className="text-gold" />
          </div>
          <div className="flex flex-col gap-2">
            {topStudents.map(({ student, avgScore: avg, attendancePct }, i) => (
              <div key={student.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  i === 0 ? 'gold-gradient text-black' : 'bg-white/10 text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{student.fullName}</div>
                  <div className="text-xs text-gray-500">{student.id}</div>
                </div>
                <BeltBadge belt={student.currentBelt} />
                <div className="text-right">
                  <div className="text-sm font-bold text-gold">{avg.toFixed(1)}</div>
                  <div className="text-xs text-gray-500">{attendancePct}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
          <div className="flex flex-col gap-3">
            {recentActivity.map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center shrink-0">
                  <TrendingUp size={16} className="text-gold" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-300">{n.message}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{formatDate(n.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
