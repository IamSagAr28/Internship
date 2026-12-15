import { useState } from 'react';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const enquiries = [
  { id: 'E001', name: 'Rahul Verma', email: 'rahul@mail.com', phone: '+91 98765 12345', destination: 'Australia', level: 'Masters', counsellor: 'Dr. Sunita', status: 'New', date: 'Nov 20, 2025' },
  { id: 'E002', name: 'Priya Kapoor', email: 'priya@mail.com', phone: '+91 87654 23456', destination: 'Canada', level: 'Bachelors', counsellor: 'Ms. Kavitha', status: 'In Progress', date: 'Nov 19, 2025' },
  { id: 'E003', name: 'Amit Shah', email: 'amit@mail.com', phone: '+91 76543 34567', destination: 'UK', level: 'Masters', counsellor: 'Mr. Rohit', status: 'Converted', date: 'Nov 18, 2025' },
  { id: 'E004', name: 'Sneha Reddy', email: 'sneha@mail.com', phone: '+91 65432 45678', destination: 'Germany', level: 'Masters', counsellor: 'Mr. Aryan', status: 'New', date: 'Nov 20, 2025' },
  { id: 'E005', name: 'Vikram Nair', email: 'vikram@mail.com', phone: '+91 54321 56789', destination: 'USA', level: 'PhD', counsellor: 'Ms. Kavitha', status: 'Follow-up', date: 'Nov 17, 2025' },
];

const applications = [
  { id: 'A001', student: 'Arjun Kumar', university: 'University of Melbourne', course: 'MBA', status: 'Under Review', counsellor: 'Dr. Sunita', updated: 'Nov 20' },
  { id: 'A002', student: 'Priya Sharma', university: 'Imperial College London', course: 'MEng', status: 'Offer Received', counsellor: 'Mr. Rohit', updated: 'Nov 19' },
  { id: 'A003', student: 'Rohan Mehta', university: 'University of Toronto', course: 'MSc CS', status: 'Documents Required', counsellor: 'Ms. Kavitha', updated: 'Nov 18' },
  { id: 'A004', student: 'Anjali Patel', university: 'TU Munich', course: 'MSc ME', status: 'Visa Approved', counsellor: 'Mr. Aryan', updated: 'Nov 15' },
];

export default function Admin({ navigate }: Props) {
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [loginError, setLoginError] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setAdminLoggedIn(true);
    } else {
      setLoginError('Incorrect password. Hint: admin123');
    }
  };

  if (!adminLoggedIn) return (
    <div className="pt-24 min-h-screen bg-[#0b1437] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#e8a735] flex items-center justify-center text-[#0b1437] font-display font-black text-2xl mx-auto mb-4">⚙️</div>
          <h1 className="font-display text-3xl text-white font-bold">Admin Portal</h1>
          <p className="text-white/40 text-sm mt-1">KiAspireAbroad Management System</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Username</label>
              <input type="text" defaultValue="admin" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:border-[#e8a735] focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Password</label>
              <input type="password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Enter admin password" />
            </div>
            {loginError && <p className="text-red-400 text-sm">{loginError}</p>}
            <button type="submit" className="w-full py-3.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
              Access Admin Panel →
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  const tabs = ['overview', 'enquiries', 'applications', 'appointments', 'universities', 'events', 'blog', 'settings'];
  const adminStats = [
    { label: 'Total Enquiries', value: '1,247', change: '+12%', icon: '📋' },
    { label: 'Active Applications', value: '384', change: '+8%', icon: '📝' },
    { label: 'Appointments Today', value: '23', change: '+3', icon: '📅' },
    { label: 'Conversions (MTD)', value: '67%', change: '+5%', icon: '🎯' },
  ];

  return (
    <div className="pt-24">
      <div className="bg-[#0b1437] text-white py-5 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#e8a735] flex items-center justify-center text-[#0b1437] font-bold text-lg">⚙️</div>
          <div>
            <h1 className="font-display text-xl font-bold">Admin Dashboard</h1>
            <p className="text-white/50 text-xs">KiAspireAbroad Management System</p>
          </div>
        </div>
        <button onClick={() => setAdminLoggedIn(false)} className="text-white/50 text-sm hover:text-white">Sign Out</button>
      </div>

      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto py-2">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 text-sm font-medium capitalize whitespace-nowrap rounded-lg transition-colors ${
                activeTab === t ? 'bg-[#0b1437] text-white' : 'text-[#0b1437]/60 hover:text-[#0b1437]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {adminStats.map(s => (
                <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="font-display text-3xl text-[#0b1437] font-bold">{s.value}</div>
                  <div className="text-[#0b1437]/50 text-sm mt-0.5">{s.label}</div>
                  <div className="text-green-600 text-xs mt-1 font-medium">↑ {s.change} this week</div>
                </div>
              ))}
            </div>

            {/* Recent enquiries preview */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex justify-between mb-4">
                <h2 className="font-display text-xl text-[#0b1437] font-bold">Recent Enquiries</h2>
                <button onClick={() => setActiveTab('enquiries')} className="text-[#e8a735] text-sm font-medium">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="text-sm">
                  <thead><tr><th>ID</th><th>Name</th><th>Destination</th><th>Counsellor</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {enquiries.slice(0, 3).map(e => (
                      <tr key={e.id}>
                        <td className="font-mono text-[#0b1437]/50">{e.id}</td>
                        <td className="font-medium">{e.name}</td>
                        <td>{e.destination}</td>
                        <td>{e.counsellor}</td>
                        <td>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            e.status === 'New' ? 'bg-blue-50 text-blue-700' :
                            e.status === 'Converted' ? 'bg-green-50 text-green-700' :
                            e.status === 'Follow-up' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-gray-50 text-gray-700'
                          }`}>{e.status}</span>
                        </td>
                        <td>{e.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: '➕', label: 'Add University', action: 'universities' },
                { icon: '📝', label: 'Create Event', action: 'events' },
                { icon: '📖', label: 'New Blog Post', action: 'blog' },
                { icon: '📊', label: 'View Reports', action: 'overview' },
              ].map(a => (
                <button key={a.label} onClick={() => setActiveTab(a.action)} className="bg-[#f5f0e8] rounded-2xl p-5 text-center card-hover">
                  <div className="text-3xl mb-2">{a.icon}</div>
                  <div className="font-semibold text-[#0b1437] text-sm">{a.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-[#0b1437] font-bold">Student Enquiries</h2>
              <div className="flex gap-3">
                <input type="text" placeholder="Search..." className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#e8a735]" />
                <select className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#e8a735]">
                  <option>All Status</option>
                  <option>New</option>
                  <option>In Progress</option>
                  <option>Converted</option>
                </select>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="text-sm">
                  <thead><tr><th>ID</th><th>Student</th><th>Contact</th><th>Destination</th><th>Level</th><th>Counsellor</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {enquiries.map(e => (
                      <tr key={e.id}>
                        <td className="font-mono text-[#0b1437]/50">{e.id}</td>
                        <td>
                          <div className="font-medium">{e.name}</div>
                          <div className="text-[#0b1437]/40 text-xs">{e.date}</div>
                        </td>
                        <td>
                          <div className="text-[#0b1437]/70 text-xs">{e.email}</div>
                          <div className="text-[#0b1437]/70 text-xs">{e.phone}</div>
                        </td>
                        <td>{e.destination}</td>
                        <td>{e.level}</td>
                        <td>
                          <select className="text-xs border border-gray-200 rounded-lg px-2 py-1">
                            <option>{e.counsellor}</option>
                            <option>Dr. Sunita</option>
                            <option>Mr. Rohit</option>
                            <option>Ms. Kavitha</option>
                          </select>
                        </td>
                        <td>
                          <select className={`text-xs font-bold border-0 rounded-full px-2 py-1 ${
                            e.status === 'New' ? 'bg-blue-50 text-blue-700' :
                            e.status === 'Converted' ? 'bg-green-50 text-green-700' :
                            e.status === 'Follow-up' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-gray-50 text-gray-700'
                          }`}>
                            <option>{e.status}</option>
                            <option>New</option>
                            <option>In Progress</option>
                            <option>Follow-up</option>
                            <option>Converted</option>
                          </select>
                        </td>
                        <td>
                          <button className="text-[#e8a735] text-xs font-medium hover:underline">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div>
            <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-6">Application Management</h2>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <table className="text-sm">
                <thead><tr><th>ID</th><th>Student</th><th>University</th><th>Course</th><th>Counsellor</th><th>Status</th><th>Updated</th></tr></thead>
                <tbody>
                  {applications.map(a => (
                    <tr key={a.id}>
                      <td className="font-mono text-[#0b1437]/50">{a.id}</td>
                      <td className="font-medium">{a.student}</td>
                      <td className="text-[#0b1437]/70">{a.university}</td>
                      <td>{a.course}</td>
                      <td>{a.counsellor}</td>
                      <td>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          a.status === 'Offer Received' || a.status === 'Visa Approved' ? 'bg-green-50 text-green-700' :
                          a.status === 'Documents Required' ? 'bg-red-50 text-red-700' :
                          'bg-blue-50 text-blue-700'
                        }`}>{a.status}</span>
                      </td>
                      <td className="text-[#0b1437]/40">{a.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!['overview', 'enquiries', 'applications'].includes(activeTab) && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management</h3>
            <p className="text-[#0b1437]/50">This module is fully functional in the live admin environment</p>
            <button onClick={() => setActiveTab('overview')} className="mt-4 px-6 py-3 bg-[#0b1437] text-white font-semibold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors text-sm">
              ← Back to Overview
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
