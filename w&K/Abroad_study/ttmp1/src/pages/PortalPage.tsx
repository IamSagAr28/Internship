import { useState } from 'react';

interface PortalPageProps {
  onNavigate: (page: string) => void;
}

const MOCK_APPLICATIONS = [
  { id: 1, university: 'University of Melbourne', course: 'MS Data Science', country: '🇦🇺', status: 'Under Review', date: 'Sep 15, 2024', nextStep: 'Await decision by Oct 30' },
  { id: 2, university: 'University of Toronto', course: 'MBA Finance', country: '🇨🇦', status: 'Offer Received', date: 'Aug 28, 2024', nextStep: 'Accept by Nov 15, 2024' },
  { id: 3, university: 'TU Munich', course: 'MSc Mechanical Engineering', country: '🇩🇪', status: 'Documents Pending', date: 'Oct 1, 2024', nextStep: 'Upload transcript copy' },
  { id: 4, university: 'University of Edinburgh', course: 'MSc Computer Science', country: '🇬🇧', status: 'Submitted', date: 'Oct 5, 2024', nextStep: 'Decision expected in 4–6 weeks' },
];

const NOTIFICATIONS = [
  { id: 1, type: 'success', message: 'Offer letter received from University of Toronto!', time: '2 hours ago' },
  { id: 2, type: 'info', message: 'Your IELTS results have been sent to University of Melbourne', time: '1 day ago' },
  { id: 3, type: 'warning', message: 'TU Munich requires additional documents — upload by Oct 20', time: '2 days ago' },
  { id: 4, type: 'info', message: 'Counsellor appointment confirmed for Oct 18, 3:00 PM', time: '3 days ago' },
];

export default function PortalPage({ onNavigate }: PortalPageProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [savedUnis, setSavedUnis] = useState(['University of Melbourne', 'University of Toronto', 'University of Oxford']);
  const [docs, setDocs] = useState<{ name: string; status: string }[]>([
    { name: 'Passport Copy', status: 'Uploaded' },
    { name: '10th Marksheet', status: 'Uploaded' },
    { name: '12th Marksheet', status: 'Uploaded' },
    { name: 'Bachelor\'s Transcript', status: 'Pending' },
    { name: 'IELTS Score Card', status: 'Pending' },
    { name: 'Statement of Purpose', status: 'In Progress' },
  ]);

  const statusColor: Record<string, string> = {
    'Under Review': 'bg-blue-100 text-blue-700',
    'Offer Received': 'bg-green-100 text-green-700',
    'Documents Pending': 'bg-red-100 text-red-700',
    'Submitted': 'bg-purple-100 text-purple-700',
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#FAFAF5] pt-24 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0B1B3E] rounded-2xl flex items-center justify-center text-3xl font-bold font-serif text-[#E84B1A] mx-auto mb-3">K</div>
            <h1 className="font-serif text-3xl text-[#0B1B3E]">Student Portal</h1>
            <p className="text-gray-400 text-sm mt-1">Track your applications & documents</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <div className="flex mb-6 bg-gray-100 rounded-xl p-1">
              {(['login', 'register'] as const).map(mode => (
                <button key={mode} onClick={() => setAuthMode(mode)} className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${authMode === mode ? 'bg-[#0B1B3E] text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            {authMode === 'login' ? (
              <form onSubmit={e => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Email Address</label>
                  <input type="email" required value={loginForm.email} onChange={e => setLoginForm(p => ({...p, email: e.target.value}))} placeholder="you@email.com" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Password</label>
                  <input type="password" required value={loginForm.password} onChange={e => setLoginForm(p => ({...p, password: e.target.value}))} placeholder="••••••••" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                </div>
                <div className="flex justify-end">
                  <button type="button" className="text-[#E84B1A] text-xs font-medium hover:underline">Forgot Password?</button>
                </div>
                <button type="submit" className="w-full bg-[#E84B1A] text-white font-bold py-3 rounded-xl text-sm">
                  Sign In →
                </button>
                <button type="button" onClick={() => setIsLoggedIn(true)} className="w-full border border-gray-200 text-gray-600 font-medium py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  Continue as Demo User
                </button>
              </form>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" required placeholder="First Name" className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                  <input type="text" required placeholder="Last Name" className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                </div>
                <input type="email" required placeholder="Email Address" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                <input type="tel" required placeholder="Phone Number" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                <input type="password" required placeholder="Create Password" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" required className="mt-0.5 accent-[#E84B1A]" />
                  <span className="text-xs text-gray-500">I agree to the <span className="text-[#E84B1A]">Terms of Service</span> and <span className="text-[#E84B1A]">Privacy Policy</span></span>
                </label>
                <button type="submit" className="w-full bg-[#E84B1A] text-white font-bold py-3 rounded-xl text-sm">
                  Create Free Account →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      <div className="bg-[#0B1B3E] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <div className="text-white font-bold">Welcome back, Priya 👋</div>
            <div className="text-white/50 text-xs">Last login: Today, 10:32 AM</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">🔔</button>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E84B1A] rounded-full text-white text-[9px] font-bold flex items-center justify-center">{NOTIFICATIONS.length}</span>
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="text-white/50 text-xs hover:text-white transition-colors">Sign Out</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        {/* Sidebar nav */}
        <div className="w-56 flex-shrink-0 hidden md:block">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 sticky top-28">
            <div className="text-center mb-4 pb-4 border-b border-gray-100">
              <div className="w-14 h-14 rounded-full bg-[#E84B1A] flex items-center justify-center text-white font-bold text-xl mx-auto mb-2">P</div>
              <div className="font-bold text-[#0B1B3E] text-sm">Priya Sharma</div>
              <div className="text-gray-400 text-xs">Mumbai · MS Aspirant</div>
            </div>
            <div className="space-y-1">
              {[
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'applications', icon: '📋', label: 'Applications' },
                { id: 'saved', icon: '❤️', label: 'Saved Universities' },
                { id: 'documents', icon: '📁', label: 'Documents' },
                { id: 'appointments', icon: '📅', label: 'Appointments' },
                { id: 'notifications', icon: '🔔', label: 'Notifications' },
                { id: 'profile', icon: '👤', label: 'My Profile' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-[#E84B1A] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <span>{item.icon}</span>{item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Applications', value: '4', icon: '📋', color: 'bg-blue-50 text-blue-600' },
                  { label: 'Offers Received', value: '1', icon: '🎉', color: 'bg-green-50 text-green-600' },
                  { label: 'Docs Uploaded', value: '3/6', icon: '📁', color: 'bg-orange-50 text-orange-600' },
                  { label: 'Saved Unis', value: '3', icon: '❤️', color: 'bg-red-50 text-red-600' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-xl mb-3`}>{stat.icon}</div>
                    <div className="text-2xl font-bold text-[#0B1B3E]">{stat.value}</div>
                    <div className="text-gray-400 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {NOTIFICATIONS.map(n => (
                    <div key={n.id} className={`flex items-start gap-3 p-3 rounded-xl ${n.type === 'success' ? 'bg-green-50' : n.type === 'warning' ? 'bg-orange-50' : 'bg-blue-50'}`}>
                      <span className="text-lg">{n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[#0B1B3E]">{n.message}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0B1B3E] rounded-2xl p-5 text-white">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">Application Progress</h3>
                  <span className="text-[#F59E0B] text-sm font-semibold">1 Offer!</span>
                </div>
                <div className="space-y-3">
                  {MOCK_APPLICATIONS.map(app => (
                    <div key={app.id} className="bg-white/8 rounded-xl p-3 flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span>{app.country}</span>
                          <span className="font-medium text-sm truncate">{app.university}</span>
                        </div>
                        <div className="text-white/50 text-xs mt-0.5 truncate">{app.course}</div>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${statusColor[app.status]}`}>
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Applications */}
          {activeTab === 'applications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-[#0B1B3E] text-xl">My Applications</h2>
                <button onClick={() => onNavigate('universities')} className="bg-[#E84B1A] text-white font-semibold px-4 py-2 rounded-full text-sm">
                  + Add Application
                </button>
              </div>
              {MOCK_APPLICATIONS.map(app => (
                <div key={app.id} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{app.country}</div>
                      <div>
                        <h3 className="font-bold text-[#0B1B3E]">{app.university}</h3>
                        <div className="text-gray-400 text-sm">{app.course}</div>
                        <div className="text-gray-400 text-xs mt-0.5">Submitted: {app.date}</div>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${statusColor[app.status]}`}>{app.status}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2 text-sm">
                    <span className="text-[#E84B1A]">→</span>
                    <span className="text-gray-500 font-medium">Next step:</span>
                    <span className="text-[#0B1B3E]">{app.nextStep}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Saved universities */}
          {activeTab === 'saved' && (
            <div className="space-y-4">
              <h2 className="font-bold text-[#0B1B3E] text-xl">Saved Universities</h2>
              {savedUnis.map(uni => (
                <div key={uni} className="bg-white rounded-2xl p-5 border border-gray-100 flex items-center justify-between">
                  <div className="font-medium text-[#0B1B3E]">{uni}</div>
                  <div className="flex gap-2">
                    <button onClick={() => onNavigate('universities')} className="text-[#E84B1A] text-sm font-semibold">Apply →</button>
                    <button onClick={() => setSavedUnis(savedUnis.filter(u => u !== uni))} className="text-gray-300 hover:text-red-400 text-lg">×</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Documents */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-[#0B1B3E] text-xl">My Documents</h2>
                <span className="text-sm text-gray-500">{docs.filter(d => d.status === 'Uploaded').length}/{docs.length} uploaded</span>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {docs.map((doc, i) => (
                  <div key={doc.name} className={`flex items-center justify-between p-4 ${i < docs.length - 1 ? 'border-b border-gray-50' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{doc.status === 'Uploaded' ? '✅' : doc.status === 'In Progress' ? '✏️' : '📄'}</span>
                      <div>
                        <div className="font-medium text-[#0B1B3E] text-sm">{doc.name}</div>
                        <div className={`text-xs font-medium ${doc.status === 'Uploaded' ? 'text-green-600' : doc.status === 'In Progress' ? 'text-amber-600' : 'text-red-500'}`}>{doc.status}</div>
                      </div>
                    </div>
                    {doc.status !== 'Uploaded' && (
                      <button
                        onClick={() => setDocs(docs.map(d => d.name === doc.name ? {...d, status: 'Uploaded'} : d))}
                        className="text-xs bg-[#0B1B3E] text-white font-semibold px-3 py-1.5 rounded-full hover:bg-[#E84B1A] transition-colors"
                      >
                        Upload →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-3">
              <h2 className="font-bold text-[#0B1B3E] text-xl">Notifications</h2>
              {NOTIFICATIONS.map(n => (
                <div key={n.id} className={`bg-white rounded-2xl p-5 border flex items-start gap-3 ${n.type === 'warning' ? 'border-orange-200' : 'border-gray-100'}`}>
                  <span className="text-2xl">{n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                  <div>
                    <div className="font-medium text-[#0B1B3E]">{n.message}</div>
                    <div className="text-gray-400 text-xs mt-1">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Profile */}
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <h2 className="font-bold text-[#0B1B3E] text-xl">My Profile</h2>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-full bg-[#E84B1A] flex items-center justify-center text-white text-3xl font-bold">P</div>
                  <div>
                    <div className="font-bold text-[#0B1B3E] text-xl">Priya Sharma</div>
                    <div className="text-gray-400 text-sm">priya.sharma@gmail.com · Mumbai</div>
                    <button className="text-[#E84B1A] text-xs font-semibold mt-1">Edit Profile</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {[
                    ['Preferred Destination', 'Australia, Canada'],
                    ['Study Level', 'Masters'],
                    ['Target Intake', 'February 2025'],
                    ['IELTS Score', '7.0'],
                    ['GPA', '8.2/10 CGPA'],
                    ['Work Experience', '2 years'],
                    ['Counsellor', 'Rohit Mehta'],
                    ['Registration Date', 'September 1, 2024'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-medium text-[#0B1B3E]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-4">
              <h2 className="font-bold text-[#0B1B3E] text-xl">My Appointments</h2>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#E84B1A]/10 rounded-xl flex items-center justify-center text-2xl">📅</div>
                  <div>
                    <div className="font-bold text-[#0B1B3E]">Counselling Session</div>
                    <div className="text-gray-400 text-sm">with Rohit Mehta</div>
                  </div>
                  <span className="ml-auto bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">Confirmed</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <div className="text-gray-400 text-xs">Date & Time</div>
                    <div className="font-medium text-[#0B1B3E]">Oct 18, 2024 — 3:00 PM</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <div className="text-gray-400 text-xs">Mode</div>
                    <div className="font-medium text-[#0B1B3E]">Video Call (Google Meet)</div>
                  </div>
                </div>
              </div>
              <button onClick={() => onNavigate('counselling')} className="bg-[#E84B1A] text-white font-semibold px-6 py-3 rounded-full text-sm">
                + Book New Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
