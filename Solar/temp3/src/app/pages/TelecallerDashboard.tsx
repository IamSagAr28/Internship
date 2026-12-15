import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Sun, Users, LogOut, Search, Phone, MapPin,
  Shield, Eye, Lock, UserCheck
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminData } from '../../contexts/AdminDataContext';

// ─── Main Component ────────────────────────────────────────────────────────────
export function TelecallerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { customers } = useAdminData();

  const [search, setSearch] = useState('');

  if (!user) return null;

  // Telecallers only see Name, Phone, and City (location) — no other data
  const filtered = customers.filter(c => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.city.toLowerCase().includes(q)
    );
  });

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Telecaller Portal</h1>
              <p className="text-slate-400 text-xs mt-0.5">Kriish Solar · Read-Only Access</p>
            </div>
            <span className="ml-2 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-indigo-300 text-xs font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" /> Telecaller
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-none">{user.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{user.region || 'All Regions'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Greeting */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-white">
            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{user.name.split(' ')[0]}</span> 👋
          </h2>
          <p className="text-slate-400 mt-1 text-sm">You have read-only access to customer contact information.</p>
        </motion.div>

        {/* Access Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-5 py-4 flex items-start gap-3"
        >
          <Lock className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-indigo-300 font-semibold text-sm">Restricted Access Mode</p>
            <p className="text-slate-400 text-xs mt-1">
              You can only view customer <strong className="text-slate-300">Name</strong>, <strong className="text-slate-300">Contact Number</strong>, and <strong className="text-slate-300">Location</strong>.
              Other fields such as email, budget, and system size are hidden.
              No edit, delete, or download operations are permitted.
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-slate-400 text-xs">Total Leads</p>
              <p className="text-white text-2xl font-bold">{customers.length}</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-slate-400 text-xs">Active Leads</p>
              <p className="text-white text-2xl font-bold">
                {customers.filter(c => ['lead', 'contacted'].includes(c.status)).length}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, phone, or city…"
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
          />
        </div>

        {/* Customer List – Read-Only View */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-400" />
              Customer Contact List
              <span className="text-xs font-normal text-slate-500">(view only)</span>
            </h3>
            <span className="text-xs text-slate-500">{filtered.length} records</span>
          </div>

          {filtered.length > 0 ? (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/3">
                      {['#', 'Customer Name', 'Contact Number', 'Location'].map(h => (
                        <th key={h} className="px-5 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filtered.map((c, i) => (
                      <motion.tr
                        key={c.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="hover:bg-white/3 transition-colors"
                      >
                        <td className="px-5 py-4 text-slate-500 text-sm">{i + 1}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400 font-bold text-sm flex-shrink-0">
                              {c.name.charAt(0)}
                            </div>
                            <p className="text-white font-semibold text-sm">{c.name}</p>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-slate-300 text-sm">
                            <Phone className="w-3.5 h-3.5 text-indigo-400/70" />
                            {c.phone}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-slate-300 text-sm">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400/70" />
                            {c.city}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-white/3 rounded-2xl border border-white/5">
              <Users className="w-14 h-14 mx-auto mb-4 text-slate-600" />
              <p className="text-slate-400 font-semibold">No customers found</p>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
