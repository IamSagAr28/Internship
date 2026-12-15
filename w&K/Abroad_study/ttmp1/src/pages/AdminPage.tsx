import { useState } from 'react';

const LEADS = [
  { id: 1, name: 'Rahul Gupta', phone: '+91 99887 76655', destination: 'Australia', status: 'New', counsellor: 'Unassigned', date: 'Oct 10, 2024', source: 'Website' },
  { id: 2, name: 'Anjali Verma', phone: '+91 98765 43210', destination: 'UK', status: 'In Progress', counsellor: 'Priti Singh', date: 'Oct 9, 2024', source: 'Referral' },
  { id: 3, name: 'Karan Mehta', phone: '+91 87654 32109', destination: 'USA', status: 'Appointment Set', counsellor: 'Ananya Krishnan', date: 'Oct 8, 2024', source: 'Event' },
  { id: 4, name: 'Nisha Patel', phone: '+91 76543 21098', destination: 'Canada', status: 'Applied', counsellor: 'Rohit Mehta', date: 'Oct 7, 2024', source: 'Website' },
  { id: 5, name: 'Vikram Singh', phone: '+91 65432 10987', destination: 'Germany', status: 'New', counsellor: 'Unassigned', date: 'Oct 6, 2024', source: 'Instagram' },
  { id: 6, name: 'Pooja Sharma', phone: '+91 54321 09876', destination: 'Ireland', status: 'In Progress', counsellor: 'Vikram Nair', date: 'Oct 5, 2024', source: 'Website' },
];

const COUNSELLORS = ['Rohit Mehta', 'Priti Singh', 'Ananya Krishnan', 'Vikram Nair'];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [leads, setLeads] = useState(LEADS);
  const [assignModal, setAssignModal] = useState<number | null>(null);
  const [selectedCounsellor, setSelectedCounsellor] = useState('');

  const assignLead = (leadId: number) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, counsellor: selectedCounsellor, status: 'In Progress' } : l));
    setAssignModal(null);
    setSelectedCounsellor('');
  };

  const statusColor: Record<string, string> = {
    'New': 'bg-blue-100 text-blue-700',
    'In Progress': 'bg-yellow-100 text-yellow-700',
    'Appointment Set': 'bg-purple-100 text-purple-700',
    'Applied': 'bg-green-100 text-green-700',
    'Closed': 'bg-gray-100 text-gray-600',
  };

  const tabs = ['overview', 'leads', 'appointments', 'universities', 'events', 'blog', 'settings'];

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-20">
      {/* Admin header */}
      <div className="bg-[#0B1B3E] px-6 py-3 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#E84B1A] rounded-lg flex items-center justify-center text-white font-bold font-serif">K</div>
            <span className="text-white font-bold">kiaspireaabroad — Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/50 text-sm">Super Admin</span>
            <div className="w-8 h-8 bg-[#E84B1A] rounded-full flex items-center justify-center text-white text-xs font-bold">SA</div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0 bg-white min-h-screen border-r border-gray-100 pt-6 px-3">
          <div className="space-y-1">
            {[
              { id: 'overview', icon: '📊', label: 'Overview' },
              { id: 'leads', icon: '👥', label: 'Student Leads' },
              { id: 'appointments', icon: '📅', label: 'Appointments' },
              { id: 'universities', icon: '🏛️', label: 'Universities' },
              { id: 'events', icon: '🎤', label: 'Events' },
              { id: 'blog', icon: '📰', label: 'Blog Posts' },
              { id: 'settings', icon: '⚙️', label: 'Settings' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-[#E84B1A] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <span>{item.icon}</span>{item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main */}
        <div className="flex-1 min-w-0 p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h1 className="font-bold text-[#0B1B3E] text-2xl">Dashboard Overview</h1>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Leads (Oct)', value: '342', change: '+18%', icon: '👥', color: 'bg-blue-50 border-blue-100' },
                  { label: 'Active Applications', value: '128', change: '+7%', icon: '📋', color: 'bg-green-50 border-green-100' },
                  { label: 'Offers Received', value: '54', change: '+22%', icon: '🎉', color: 'bg-orange-50 border-orange-100' },
                  { label: 'Visa Approvals (Oct)', value: '38', change: '+5%', icon: '✈️', color: 'bg-purple-50 border-purple-100' },
                ].map(stat => (
                  <div key={stat.label} className={`bg-white rounded-2xl p-5 border ${stat.color}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{stat.icon}</span>
                      <span className="text-green-600 text-xs font-semibold bg-green-50 px-2 py-0.5 rounded-full">{stat.change}</span>
                    </div>
                    <div className="text-3xl font-bold text-[#0B1B3E]">{stat.value}</div>
                    <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Counsellor performance */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-lg mb-5">Counsellor Performance — October 2024</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-3 text-gray-400 font-medium">Counsellor</th>
                      <th className="text-center py-3 text-gray-400 font-medium">Leads</th>
                      <th className="text-center py-3 text-gray-400 font-medium">Appointments</th>
                      <th className="text-center py-3 text-gray-400 font-medium">Applications</th>
                      <th className="text-center py-3 text-gray-400 font-medium">Conversion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Rohit Mehta', leads: 94, appts: 62, apps: 48, conv: '51%' },
                      { name: 'Priti Singh', leads: 78, appts: 54, apps: 38, conv: '49%' },
                      { name: 'Ananya Krishnan', leads: 86, appts: 58, apps: 44, conv: '51%' },
                      { name: 'Vikram Nair', leads: 84, appts: 60, apps: 46, conv: '55%' },
                    ].map(row => (
                      <tr key={row.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-3 font-medium text-[#0B1B3E]">{row.name}</td>
                        <td className="py-3 text-center">{row.leads}</td>
                        <td className="py-3 text-center">{row.appts}</td>
                        <td className="py-3 text-center">{row.apps}</td>
                        <td className="py-3 text-center">
                          <span className="bg-green-100 text-green-700 font-bold px-2.5 py-0.5 rounded-full text-xs">{row.conv}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Destination pipeline */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-lg mb-5">Destination Pipeline</h3>
                <div className="space-y-3">
                  {[
                    { dest: 'Australia', count: 98, pct: 28 },
                    { dest: 'UK', count: 76, pct: 22 },
                    { dest: 'Canada', count: 68, pct: 20 },
                    { dest: 'USA', count: 54, pct: 16 },
                    { dest: 'Germany', count: 28, pct: 8 },
                    { dest: 'Others', count: 18, pct: 6 },
                  ].map(d => (
                    <div key={d.dest} className="flex items-center gap-3">
                      <span className="text-gray-500 text-sm w-20">{d.dest}</span>
                      <div className="flex-1 progress-bar">
                        <div className="progress-fill" style={{ width: `${d.pct}%` }} />
                      </div>
                      <span className="text-[#0B1B3E] font-semibold text-sm w-12 text-right">{d.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="font-bold text-[#0B1B3E] text-2xl">Student Leads</h1>
                <div className="flex gap-2">
                  <select className="border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none">
                    <option>All Status</option>
                    <option>New</option>
                    <option>In Progress</option>
                    <option>Applied</option>
                  </select>
                  <button className="bg-[#E84B1A] text-white font-semibold px-4 py-2 rounded-xl text-sm">Export CSV</button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Student</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Destination</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Counsellor</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Source</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map(lead => (
                      <tr key={lead.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#0B1B3E]">{lead.name}</div>
                          <div className="text-gray-400 text-xs">{lead.phone}</div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{lead.destination}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[lead.status]}`}>{lead.status}</span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {lead.counsellor === 'Unassigned' ? (
                            <span className="text-red-400 font-medium">{lead.counsellor}</span>
                          ) : lead.counsellor}
                        </td>
                        <td className="py-3 px-4 text-gray-500">{lead.source}</td>
                        <td className="py-3 px-4">
                          {lead.counsellor === 'Unassigned' ? (
                            <button onClick={() => setAssignModal(lead.id)} className="text-xs bg-[#0B1B3E] text-white font-semibold px-3 py-1.5 rounded-full hover:bg-[#E84B1A] transition-colors">
                              Assign →
                            </button>
                          ) : (
                            <button className="text-xs text-[#E84B1A] font-medium hover:underline">View</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {['appointments', 'universities', 'events', 'blog', 'settings'].includes(activeTab) && (
            <div className="space-y-5">
              <h1 className="font-bold text-[#0B1B3E] text-2xl capitalize">{activeTab}</h1>
              <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
                <div className="text-5xl mb-4">🚧</div>
                <div className="font-bold text-[#0B1B3E] text-xl mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management</div>
                <div className="text-gray-400">Full CMS for managing {activeTab} coming soon. Use the student leads section to see live data.</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Assign modal */}
      {assignModal !== null && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 modal-backdrop" onClick={() => setAssignModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">Assign Counsellor</h3>
            <div className="mb-4">
              <div className="text-sm text-gray-500 mb-1">Student: <span className="font-medium text-[#0B1B3E]">{leads.find(l => l.id === assignModal)?.name}</span></div>
              <div className="text-sm text-gray-500">Destination: <span className="font-medium text-[#0B1B3E]">{leads.find(l => l.id === assignModal)?.destination}</span></div>
            </div>
            <select
              value={selectedCounsellor}
              onChange={e => setSelectedCounsellor(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] mb-4 text-gray-700"
            >
              <option value="">Select Counsellor</option>
              {COUNSELLORS.map(c => <option key={c}>{c}</option>)}
            </select>
            <div className="flex gap-2">
              <button onClick={() => setAssignModal(null)} className="flex-1 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl text-sm">Cancel</button>
              <button onClick={() => selectedCounsellor && assignLead(assignModal)} disabled={!selectedCounsellor} className="flex-1 bg-[#E84B1A] disabled:opacity-40 text-white font-bold py-2.5 rounded-xl text-sm">
                Assign →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
