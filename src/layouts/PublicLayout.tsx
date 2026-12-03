import { Link, Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, LogIn, Swords } from 'lucide-react';
import { cn } from '@/utils';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/branches', label: 'Branches' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function PublicLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-black-primary">
      <header className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'glass shadow-lg' : 'bg-transparent',
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center transition-transform group-hover:scale-105">
                <Swords className="text-black" size={22} />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-gold-light leading-tight">Divine Academy</div>
                <div className="text-[10px] text-gray-400 leading-tight">Karate & Yoga for Life</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-lg transition-all',
                    location.pathname === link.to
                      ? 'text-gold bg-gold/10'
                      : 'text-gray-300 hover:text-gold hover:bg-white/5',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold gold-gradient text-black rounded-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                <LogIn size={16} /> Login
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-gray-300 hover:text-gold transition-colors"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden glass border-t border-gold/10 animate-slide-up">
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'px-4 py-3 text-sm font-medium rounded-lg transition-all',
                    location.pathname === link.to
                      ? 'text-gold bg-gold/10'
                      : 'text-gray-300 hover:text-gold hover:bg-white/5',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/login" className="mt-2 px-4 py-3 text-sm font-semibold gold-gradient text-black rounded-lg text-center">
                Login
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-black-secondary border-t border-gold/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
                  <Swords className="text-black" size={22} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gold-light">Divine Academy</div>
                  <div className="text-[10px] text-gray-400">Karate & Yoga for Life</div>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Transform your life through traditional karate and yoga training in Chennai.
              </p>
            </div>
            <div>
              <h4 className="text-gold-light font-semibold mb-3 text-sm">Quick Links</h4>
              <div className="flex flex-col gap-2">
                {navLinks.map((l) => (
                  <Link key={l.to} to={l.to} className="text-sm text-gray-500 hover:text-gold transition-colors">{l.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-gold-light font-semibold mb-3 text-sm">Programs</h4>
              <div className="flex flex-col gap-2 text-sm text-gray-500">
                <span>Karate Training</span>
                <span>Yoga Classes</span>
                <span>Kids Classes</span>
                <span>Fitness Training</span>
              </div>
            </div>
            <div>
              <h4 className="text-gold-light font-semibold mb-3 text-sm">Contact</h4>
              <div className="flex flex-col gap-2 text-sm text-gray-500">
                <span>Thiruvanmiyur, Chennai</span>
                <span>+91 98400 12345</span>
                <span>info@divineacademy.in</span>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} Divine Academy of Karate & Yoga for Life. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
