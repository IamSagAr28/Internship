import { useState } from 'react';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

type PortalView = 'login' | 'register' | 'dashboard';

const mockNotifications = [
  { id: 1, text: 'Your application to University of Melbourne has been submitted', time: '2 hours ago', type: 'success' },
  { id: 2, text: 'Counselling session scheduled for Dec 5 at 3:00 PM', time: '1 day ago', type: 'info' },
  { id: 3, text: 'New scholarship deadline: Chevening – Nov 5, 2025', time: '2 days ago', type: 'warning' },
];

const mockApplications = [
  { uni: 'University of Melbourne', course: 'MBA', intake: 'Feb 2026', status: 'Under Review', progress: 70 },
  { uni: 'University of Toronto', course: 'MSc CS', intake: 'Sep 2026', status: 'Documents Required', progress: 40 },
  { uni: 'Imperial College London', course: 'MEng', intake: 'Sep 2026', status: 'Applied', progress: 100 },
];

export default function Portal({ navigate }: Props) {
  const [view, setView] = useState<PortalView>('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setView('dashboard');
  };

  if (view === 'login') return (
    <div className="pt-24 min-h-screen bg-[#fafaf7] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#0b1437] flex items-center justify-center text-[#e8a735] font-display font-black text-2xl mx-auto mb-4">ki</div>
          <h1 className="font-display text-3xl text-[#0b1437] font-bold">Welcome Back</h1>
          <p className="text-[#0b1437]/50 text-sm mt-1">Sign in to your KiAspireAbroad portal</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0b1437] mb-2">Email Address</label>
              <input required type="email" value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="arjun@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0b1437] mb-2">Password</label>
              <input required type="password" value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="••••••••" />
              <button type="button" className="text-xs text-[#e8a735] mt-1 hover:underline">Forgot password?</button>
            </div>
            <button type="submit" className="w-full py-3.5 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#152057] transition-colors">
              Sign In →
            </button>
          </form>
          <div className="mt-5 text-center">
            <p className="text-[#0b1437]/50 text-sm">Don't have an account?{' '}
              <button onClick={() => setView('register')} className="text-[#e8a735] font-semibold hover:underline">Register Free</button>
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-[#0b1437]/40 mb-3">Or continue with</p>
            <div className="flex gap-3 justify-center">
              {['🇬 Google', '📘 Facebook'].map(s => (
                <button key={s} onClick={() => setView('dashboard')} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (view === 'register') return (
    <div className="pt-24 min-h-screen bg-[#fafaf7] flex items-center justify-center px-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#0b1437] flex items-center justify-center text-[#e8a735] font-display font-black text-2xl mx-auto mb-4">ki</div>
          <h1 className="font-display text-3xl text-[#0b1437] font-bold">Create Account</h1>
          <p className="text-[#0b1437]/50 text-sm mt-1">Join 1,50,000+ students on their study abroad journey</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <form onSubmit={e => { e.preventDefault(); setView('dashboard'); }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">First Name</label>
                <input required type="text" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Arjun" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Last Name</label>
                <input required type="text" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Sharma" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0b1437] mb-2">Email</label>
              <input required type="email" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="arjun@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0b1437] mb-2">Phone</label>
              <input required type="tel" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="+91 98765 43210" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0b1437] mb-2">Password</label>
              <input required type="password" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Min 8 characters" />
            </div>
            <button type="submit" className="w-full py-3.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
              Create Account →
            </button>
          </form>
          <div className="mt-5 text-center">
            <p className="text-[#0b1437]/50 text-sm">Already have an account?{' '}
              <button onClick={() => setView('login')} className="text-[#e8a735] font-semibold hover:underline">Sign In</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Dashboard
  const tabs = ['dashboard', 'applications', 'saved', 'documents', 'appointments', 'notifications'];

  return (
    <div className="pt-24">
      {/* Portal header */}
      <div className="bg-[#0b1437] text-white py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#e8a735] flex items-center justify-center text-[#0b1437] font-display font-black text-xl">A</div>
            <div>
              <h1 className="font-display text-2xl font-bold">Welcome, Arjun!</h1>
              <p className="text-white/50 text-sm">arjun.sharma@email.com · Profile 65% complete</p>
            </div>
          </div>
          <button onClick={() => setView('login')} className="text-white/50 text-sm hover:text-white transition-colors">Sign Out</button>
        </div>
      </div>

      {/* Nav tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto py-2">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 text-sm font-medium capitalize whitespace-nowrap rounded-lg transition-colors ${
                activeTab === t ? 'bg-[#0b1437] text-white' : 'text-[#0b1437]/60 hover:text-[#0b1437]'
              }`}
            >
              {t === 'notifications' && mockNotifications.length > 0 ? `${t} 🔴` : t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === 'dashboard' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Quick stats */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  ['3', 'Applications', '📋'],
                  ['5', 'Saved Unis', '❤️'],
                  ['2', 'Counselling', '📅'],
                  ['1', 'Scholarship', '🎓'],
                ].map(([val, label, icon]) => (
                  <div key={label} className="bg-white border border-gray-100 rounded-2xl p-4 text-center card-hover cursor-pointer" onClick={() => setActiveTab(label.toLowerCase().replace(' ', '-'))}>
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className="font-display text-2xl font-bold text-[#0b1437]">{val}</div>
                    <div className="text-[#0b1437]/50 text-xs">{label}</div>
                  </div>
                ))}
              </div>

              {/* Application status */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6">
                <h2 className="font-display text-xl text-[#0b1437] font-bold mb-4">Application Tracker</h2>
                <div className="space-y-4">
                  {mockApplications.map((app, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex justify-between mb-2">
                        <div>
                          <div className="font-semibold text-[#0b1437] text-sm">{app.uni}</div>
                          <div className="text-[#0b1437]/50 text-xs">{app.course} · {app.intake}</div>
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          app.status === 'Under Review' ? 'bg-blue-50 text-blue-700' :
                          app.status === 'Documents Required' ? 'bg-red-50 text-red-700' :
                          'bg-green-50 text-green-700'
                        }`}>{app.status}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#e8a735] rounded-full transition-all" style={{ width: `${app.progress}%` }} />
                      </div>
                      <div className="text-right text-xs text-[#0b1437]/40 mt-1">{app.progress}%</div>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigate('courses')} className="w-full mt-4 py-2.5 border border-[#0b1437] text-[#0b1437] text-sm font-semibold rounded-xl hover:bg-[#0b1437] hover:text-white transition-colors">
                  Add New Application +
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Notifications */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5">
                <h3 className="font-display text-lg text-[#0b1437] font-bold mb-3">Notifications</h3>
                {mockNotifications.map(n => (
                  <div key={n.id} className="py-3 border-b border-gray-100 last:border-0">
                    <p className="text-[#0b1437]/80 text-sm">{n.text}</p>
                    <p className="text-[#0b1437]/40 text-xs mt-1">{n.time}</p>
                  </div>
                ))}
              </div>

              {/* Upcoming appointments */}
              <div className="bg-[#0b1437] text-white rounded-2xl p-5">
                <h3 className="font-display text-lg font-bold mb-3 text-[#e8a735]">Upcoming Sessions</h3>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="font-medium">Dr. Sunita Krishnan</div>
                  <div className="text-white/60 text-xs mt-1">Australia & NZ Specialist</div>
                  <div className="text-[#e8a735] text-sm mt-2 font-medium">Dec 5 · 3:00 PM IST</div>
                  <div className="text-white/40 text-xs">Video Call · 30 minutes</div>
                </div>
                <button onClick={() => navigate('counselling')} className="w-full mt-3 py-2.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl text-sm hover:bg-[#f5c55a] transition-colors">
                  Book Another Session
                </button>
              </div>

              {/* Profile completion */}
              <div className="bg-[#f5f0e8] rounded-2xl p-5">
                <h3 className="font-semibold text-[#0b1437] mb-2">Profile Completion</h3>
                <div className="h-2 bg-gray-200 rounded-full mb-2">
                  <div className="h-full bg-[#e8a735] rounded-full" style={{ width: '65%' }} />
                </div>
                <p className="text-[#0b1437]/60 text-xs">65% complete — add your documents to reach 100%</p>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'dashboard' && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
            <p className="text-[#0b1437]/50">This section is fully functional in the live environment</p>
            <button onClick={() => setActiveTab('dashboard')} className="mt-4 px-6 py-3 bg-[#0b1437] text-white font-semibold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors text-sm">
              ← Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
