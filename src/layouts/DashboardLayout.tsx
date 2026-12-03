import { Outlet, NavLink, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard, Users, CalendarCheck, Award, Trophy, MapPin, UserCog,
  FileBarChart, ScrollText, Image as ImageIcon, Bell, Settings, LogOut,
  Swords, Menu, X, Search, GraduationCap, Check,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/utils';
import { notificationService, studentService } from '@/services';
import { Notification } from '@/types';
import { formatDate } from '@/utils';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['master', 'instructor', 'student'] },
  { to: '/dashboard/students', label: 'Students', icon: Users, roles: ['master', 'instructor'] },
  { to: '/dashboard/attendance', label: 'Attendance', icon: CalendarCheck, roles: ['master', 'instructor'] },
  { to: '/dashboard/scores', label: 'Scores', icon: Trophy, roles: ['master', 'instructor'] },
  { to: '/dashboard/belts', label: 'Belt System', icon: Award, roles: ['master', 'instructor'] },
  { to: '/dashboard/instructors', label: 'Instructors', icon: UserCog, roles: ['master'] },
  { to: '/dashboard/branches', label: 'Branches', icon: MapPin, roles: ['master'] },
  { to: '/dashboard/reports', label: 'Reports', icon: FileBarChart, roles: ['master', 'instructor'] },
  { to: '/dashboard/certificates', label: 'Certificates', icon: ScrollText, roles: ['master', 'instructor'] },
  { to: '/dashboard/gallery', label: 'Gallery', icon: ImageIcon, roles: ['master'] },
  { to: '/dashboard/cms', label: 'Content (CMS)', icon: Settings, roles: ['master'] },
];

const studentNav = [
  { to: '/dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/profile', label: 'My Profile', icon: Users },
  { to: '/dashboard/my-attendance', label: 'My Attendance', icon: CalendarCheck },
  { to: '/dashboard/my-scores', label: 'My Scores', icon: Trophy },
  { to: '/dashboard/my-certificates', label: 'My Certificates', icon: ScrollText },
];

export function DashboardLayout() {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<{ id: string; name: string; type: string }[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  useEffect(() => {
    setNotifications(notificationService.getAll());
  }, [notifOpen]);

  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!user) return null;

  const items = user.role === 'student' ? studentNav : navItems.filter((item) => hasRole(...item.roles as ('master' | 'instructor' | 'student')[]));

  const handleSearch = (q: string) => {
    setSearch(q);
    if (q.length < 2) { setSearchResults([]); return; }
    const students = studentService.getAll()
      .filter((s) => s.fullName.toLowerCase().includes(q.toLowerCase()) || s.id.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 5)
      .map((s) => ({ id: s.id, name: s.fullName, type: 'Student' }));
    setSearchResults(students);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    notificationService.markAllRead();
    setNotifications(notificationService.getAll());
  };

  return (
    <div className="min-h-screen bg-black-primary flex">
      {/* Sidebar */}
      <aside className={cn(
        'fixed lg:sticky top-0 left-0 h-screen w-64 glass border-r border-gold/10 z-40 transition-transform duration-300 flex flex-col',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      )}>
        <div className="p-5 flex items-center gap-2.5 border-b border-gold/10 shrink-0">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center shrink-0">
            <Swords className="text-black" size={22} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-gold-light leading-tight truncate">Divine Academy</div>
            <div className="text-[10px] text-gray-400 leading-tight capitalize">{user.role} Panel</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3">
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                  isActive
                    ? 'bg-gold/15 text-gold border border-gold/30'
                    : 'text-gray-400 hover:text-gold hover:bg-white/5',
                )}
              >
                <item.icon size={18} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="p-3 border-t border-gold/10 shrink-0">
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-all"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Nav */}
        <header className="sticky top-0 z-20 glass border-b border-gold/10">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16 gap-4">
            <div className="flex items-center gap-3 flex-1">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-gray-400 hover:text-gold transition-colors"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div className="relative flex-1 max-w-md">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search students by name or ID..."
                  className="w-full bg-black-tertiary border border-white/10 rounded-lg pl-10 pr-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-all"
                />
                {searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 left-0 right-0 glass-card rounded-xl p-2 z-30 animate-scale-in">
                    {searchResults.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => { navigate('/dashboard/students'); setSearch(''); setSearchResults([]); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                      >
                        <GraduationCap size={16} className="text-gold" />
                        <span className="text-sm text-white">{r.name}</span>
                        <span className="text-xs text-gray-500 ml-auto">{r.id}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2 text-gray-400 hover:text-gold transition-colors"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-gold text-black text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute top-full mt-2 right-0 w-80 glass-card rounded-xl shadow-2xl z-30 animate-scale-in max-h-96 flex flex-col">
                    <div className="flex items-center justify-between p-3 border-b border-white/5">
                      <span className="text-sm font-semibold text-gold-light">Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-xs text-gold hover:text-gold-light flex items-center gap-1">
                          <Check size={12} /> Mark all read
                        </button>
                      )}
                    </div>
                    <div className="overflow-y-auto scrollbar-thin">
                      {notifications.length === 0 ? (
                        <p className="text-center text-gray-500 text-sm py-8">No notifications</p>
                      ) : (
                        notifications.slice(0, 20).map((n) => (
                          <div key={n.id} className={cn('p-3 border-b border-white/5 hover:bg-white/5 transition-colors', !n.read && 'bg-gold/5')}>
                            <p className="text-sm text-gray-300">{n.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{formatDate(n.createdAt)}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-black font-bold text-sm shrink-0">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-white capitalize">{user.username}</div>
                  <div className="text-xs text-gray-400 capitalize">{user.role}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
