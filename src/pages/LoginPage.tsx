import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Swords, User, Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { studentService, userService } from '@/services';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Form';

export function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(username, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid username or password. Try the demo accounts below.');
    }
  };

  const quickLogin = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setTimeout(() => {
      if (login(u, p)) navigate('/dashboard');
    }, 100);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black-primary via-black-secondary to-black-primary" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-6 text-sm">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="glass-card rounded-2xl p-8 animate-slide-up">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center mx-auto mb-4 animate-pulse-gold">
              <Swords className="text-black" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
            <p className="text-sm text-gray-400 mt-1">Divine Academy Management System</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-900/20 border border-red-800/40 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="Username">
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="pl-10"
                />
              </div>
            </Field>
            <Field label="Password">
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="pl-10"
                />
              </div>
            </Field>
            <Button type="submit" size="lg" className="w-full mt-2">Sign In</Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-xs text-gray-500 text-center mb-3">Quick Demo Login</p>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => quickLogin('master', 'master123')}
                className="px-4 py-2.5 rounded-lg glass border border-gold/20 text-sm text-gold hover:border-gold/40 transition-all text-left flex items-center justify-between"
              >
                <span>Master (Full Access)</span>
                <span className="text-xs text-gray-500">master / master123</span>
              </button>
            </div>
            <p className="text-xs text-gray-600 text-center mt-3">
              Student/parent logins are created when a student is assigned credentials by the Master.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
