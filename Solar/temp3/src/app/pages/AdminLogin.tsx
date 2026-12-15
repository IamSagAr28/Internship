import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sun, Shield, Users, Phone, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminData } from '../../contexts/AdminDataContext';

type LoginMode = 'admin' | 'marketer' | 'telecaller';

const modeConfig: Record<LoginMode, { label: string; icon: any; color: string }> = {
  admin: {
    label: 'Main Admin',
    icon: Shield,
    color: 'from-yellow-500 to-orange-500',
  },
  marketer: {
    label: 'Marketer',
    icon: Users,
    color: 'from-blue-500 to-indigo-500',
  },
  telecaller: {
    label: 'Telecaller',
    icon: Phone,
    color: 'from-purple-500 to-pink-500',
  },
};

export function AdminLogin() {
  const navigate = useNavigate();
  const { loginAdmin, loginMarketer, loginTelecaller } = useAuth();
  const { marketers, telecallers } = useAdminData();

  const [mode, setMode] = useState<LoginMode>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [isLogging, setIsLogging] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLogging(true);

    await new Promise(r => setTimeout(r, 600));

    if (mode === 'admin') {
      const ok = loginAdmin(email, password);
      if (ok) { navigate('/admin/dashboard'); }
      else { setError('Invalid admin credentials. Please try again.'); }
    } else if (mode === 'marketer') {
      const ok = loginMarketer(email, password, marketers);
      if (ok) { navigate('/marketer/dashboard'); }
      else { setError('Invalid credentials or your account is inactive.'); }
    } else {
      const ok = loginTelecaller(email, password, telecallers);
      if (ok) { navigate('/telecaller/dashboard'); }
      else { setError('Invalid credentials or your account is inactive.'); }
    }
    setIsLogging(false);
  };

  const cfg = modeConfig[mode];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/3 rounded-full blur-2xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Sun className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">Kriish Solar Energy</h1>
            <p className="text-slate-400 text-sm">Admin Portal — Secure Login</p>
          </div>

          {/* Mode Toggle */}
          <div className="flex bg-white/5 rounded-2xl p-1 mb-8 border border-white/10 gap-1">
            {(Object.keys(modeConfig) as LoginMode[]).map(m => {
              const Icon = modeConfig[m].icon;
              return (
                <button
                  key={m}
                  onClick={() => { setMode(m); setError(''); setEmail(''); setPassword(''); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                    mode === m
                      ? `bg-gradient-to-r ${modeConfig[m].color} text-white shadow-lg`
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {modeConfig[m].label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/8 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/8 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
              >
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLogging}
              className={`w-full bg-gradient-to-r ${cfg.color} text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-2`}
            >
              {isLogging ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In as {cfg.label}
                </>
              )}
            </button>
          </form>



          {/* Back to site */}
          <div className="mt-6 text-center">
            <a href="/" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              ← Back to Website
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
