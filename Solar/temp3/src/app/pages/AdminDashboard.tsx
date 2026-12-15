import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun, Users, UserPlus, Trash2, Edit3, LogOut, BarChart3, TrendingUp,
  Search, Bell, X, Check, AlertTriangle, Phone, Mail, ExternalLink,
  MapPin, Eye, EyeOff, Shield, UserCheck, RefreshCw, FileText,
  Activity, Star, ClipboardCheck, Headphones, Navigation, Camera, LogIn
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminData, Marketer, Telecaller, Customer, SurveyRequest } from '../../contexts/AdminDataContext';

// ─── Utility ──────────────────────────────────────────────────────────────────
const statusColors: Record<string, string> = {
  lead: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  contacted: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  quoted: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  converted: 'bg-green-500/20 text-green-300 border-green-500/30',
  lost: 'bg-red-500/20 text-red-300 border-red-500/30',
  active: 'bg-green-500/20 text-green-300 border-green-500/30',
  inactive: 'bg-red-500/20 text-red-300 border-red-500/30',
};

type Tab = 'overview' | 'marketers' | 'customers' | 'surveys' | 'telecallers' | 'backup';

// ─── StatCard ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon: Icon, color, sub }: { label: string; value: number | string; icon: any; color: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center gap-5"
    >
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div>
        <p className="text-slate-400 text-sm">{label}</p>
        <p className="text-white text-3xl font-bold">{value}</p>
        {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
      </div>
    </motion.div>
  );
}

// ─── Add Marketer Modal ────────────────────────────────────────────────────────
function AddMarketerModal({ onClose, editing }: { onClose: () => void; editing?: Marketer }) {
  const { addMarketer, updateMarketer } = useAdminData();
  const [form, setForm] = useState({
    name: editing?.name || '',
    email: editing?.email || '',
    phone: editing?.phone || '',
    password: editing?.password || '',
    region: editing?.region || '',
    status: editing?.status || 'active' as 'active' | 'inactive',
  });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateMarketer(editing.id, form);
    } else {
      addMarketer(form);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-white font-bold text-xl flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-yellow-400" />
            {editing ? 'Edit Marketer' : 'Add New Marketer'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Full Name *</label>
              <input
                required
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all"
                placeholder="e.g. Ravi Sharma"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Region *</label>
              <input
                required
                value={form.region}
                onChange={e => setForm(f => ({ ...f, region: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all"
                placeholder="e.g. Delhi NCR"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Email *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all"
              placeholder="marketer@kriishsolar.com"
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Phone *</label>
            <input
              required
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all"
              placeholder="9876543210"
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Password *</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required={!editing}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all"
                placeholder={editing ? 'Leave blank to keep current' : 'Set a password'}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Status</label>
            <select
              value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value as 'active' | 'inactive' }))}
              className="w-full bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-all"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all font-semibold">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              {editing ? 'Save Changes' : 'Add Marketer'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Customer Detail Modal ─────────────────────────────────────────────────────
function CustomerDetailModal({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  const { getMarketerById, updateCustomer } = useAdminData();
  const marketer = getMarketerById(customer.marketerId);

  const statusOptions = ['lead', 'contacted', 'quoted', 'converted', 'lost'] as const;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-slate-800 z-10">
          <h2 className="text-white font-bold text-xl">{customer.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status update */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Update Status</p>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map(s => (
                <button
                  key={s}
                  onClick={() => updateCustomer(customer.id, { status: s })}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${
                    customer.status === s
                      ? statusColors[s]
                      : 'border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Email', value: customer.email, icon: Mail },
              { label: 'Phone', value: customer.phone, icon: Phone },
              { label: 'City', value: customer.city, icon: MapPin },
              { label: 'Pincode', value: customer.pincode, icon: MapPin },
              { label: 'Interest', value: customer.interest, icon: Sun },
              { label: 'System Size', value: `${customer.systemSize} kW`, icon: Activity },
              { label: 'Budget', value: `₹${customer.budget}`, icon: TrendingUp },
              { label: 'Assigned To', value: marketer?.name || 'Unknown', icon: UserCheck },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-4 h-4 text-yellow-400" />
                  <p className="text-slate-400 text-xs font-medium">{label}</p>
                </div>
                <p className="text-white font-semibold text-sm">{value}</p>
              </div>
            ))}
          </div>

          {/* Address */}
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-slate-400 text-xs font-medium mb-1 flex items-center gap-2"><MapPin className="w-4 h-4 text-yellow-400" /> Full Address</p>
            <p className="text-white text-sm">{customer.address}, {customer.city} - {customer.pincode}</p>
          </div>

          {/* Notes */}
          {customer.notes && (
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-slate-400 text-xs font-medium mb-1 flex items-center gap-2"><FileText className="w-4 h-4 text-yellow-400" /> Notes</p>
              <p className="text-white text-sm">{customer.notes}</p>
            </div>
          )}

          <div className="flex justify-between text-xs text-slate-500">
            <span>Added: {new Date(customer.createdAt).toLocaleDateString('en-IN')}</span>
            <span>Updated: {new Date(customer.updatedAt).toLocaleDateString('en-IN')}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Add Telecaller Modal ─────────────────────────────────────────────────────
function AddTelecallerModal({ onClose, editing }: { onClose: () => void; editing?: Telecaller }) {
  const { addTelecaller, updateTelecaller } = useAdminData();
  const [form, setForm] = useState({
    name: editing?.name || '',
    email: editing?.email || '',
    phone: editing?.phone || '',
    password: editing?.password || '',
    region: editing?.region || '',
    status: editing?.status || 'active' as 'active' | 'inactive',
  });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) { updateTelecaller(editing.id, form); }
    else { addTelecaller(form); }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-white font-bold text-xl flex items-center gap-2">
            <Headphones className="w-5 h-5 text-indigo-400" />
            {editing ? 'Edit Telecaller' : 'Add New Telecaller'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Full Name *</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                placeholder="e.g. Anita Singh" />
            </div>
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Region *</label>
              <input required value={form.region} onChange={e => setForm(f => ({ ...f, region: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                placeholder="e.g. Delhi NCR" />
            </div>
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Email *</label>
            <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all"
              placeholder="telecaller@kriishsolar.com" />
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Phone *</label>
            <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all"
              placeholder="9876543210" />
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Password *</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} required={!editing} value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                placeholder={editing ? 'Leave blank to keep current' : 'Set a password'} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Status</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as 'active' | 'inactive' }))}
              className="w-full bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-all">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all font-semibold">Cancel</button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold hover:from-indigo-400 hover:to-purple-400 transition-all shadow-lg flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />{editing ? 'Save Changes' : 'Add Telecaller'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function BackupImporter() {
  const [fileData, setFileData] = useState<any>(null);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [counts, setCounts] = useState({
    customers: 0,
    marketers: 0,
    telecallers: 0,
    onGrid: 0,
    offGrid: 0,
    swp: 0,
    surveys: 0
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setSuccess('');
    setFileData(null);
    setFileName('');

    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);

        const expectedKeys = [
          'ks_marketers',
          'ks_telecallers',
          'ks_customers',
          'ks_ongrid_quotations',
          'ks_offgrid_quotations',
          'ks_swp_quotations',
          'ks_survey_requests'
        ];
        
        const hasKeys = expectedKeys.some(key => key in parsed);
        if (!hasKeys) {
          setError('Invalid backup file. This file does not contain dashboard records.');
          return;
        }

        setFileData(parsed);

        const getCount = (key: string) => {
          try {
            const val = parsed[key];
            if (!val) return 0;
            const arr = typeof val === 'string' ? JSON.parse(val) : val;
            return Array.isArray(arr) ? arr.length : 0;
          } catch { return 0; }
        };

        setCounts({
          customers: getCount('ks_customers'),
          marketers: getCount('ks_marketers'),
          telecallers: getCount('ks_telecallers'),
          onGrid: getCount('ks_ongrid_quotations'),
          offGrid: getCount('ks_offgrid_quotations'),
          swp: getCount('ks_swp_quotations'),
          surveys: getCount('ks_survey_requests')
        });

      } catch (err) {
        setError('Failed to parse the file. Please make sure it is a valid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const performSync = (mode: 'merge' | 'overwrite') => {
    if (!fileData) return;

    try {
      const keys = [
        'ks_marketers',
        'ks_telecallers',
        'ks_customers',
        'ks_ongrid_quotations',
        'ks_offgrid_quotations',
        'ks_swp_quotations',
        'ks_survey_requests'
      ];

      keys.forEach(key => {
        const incomingRaw = fileData[key];
        if (incomingRaw === undefined || incomingRaw === null) return;

        let incomingArr = [];
        try {
          incomingArr = typeof incomingRaw === 'string' ? JSON.parse(incomingRaw) : incomingRaw;
        } catch { return; }

        if (!Array.isArray(incomingArr)) return;

        if (mode === 'overwrite') {
          localStorage.setItem(key, JSON.stringify(incomingArr));
        } else {
          let existingArr = [];
          const existingRaw = localStorage.getItem(key);
          if (existingRaw) {
            try { existingArr = JSON.parse(existingRaw); } catch {}
          }
          if (!Array.isArray(existingArr)) existingArr = [];

          const map = new Map();
          existingArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
          incomingArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
          
          localStorage.setItem(key, JSON.stringify(Array.from(map.values())));
        }
      });

      // Reset migration flag so the restored data is synced to Firebase on page reload
      localStorage.setItem('ks_firebase_migrated', 'false');

      setSuccess(`Data successfully synchronized in ${mode} mode! Reloading dashboard...`);
      setTimeout(() => {
        window.location.reload();
      }, 1500);

    } catch (err) {
      setError('An error occurred while saving the data.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative border-2 border-dashed border-white/10 hover:border-white/20 rounded-2xl p-6 text-center transition-all">
        <input
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
            <RefreshCw className="w-5 h-5" />
          </div>
          <p className="text-white text-sm font-semibold">
            {fileName ? `Selected: ${fileName}` : 'Click or Drag backup file here'}
          </p>
          <p className="text-slate-500 text-xs">Accepts .json backup files</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-300 px-4 py-3 rounded-xl text-xs flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-300 px-4 py-3 rounded-xl text-xs flex items-start gap-2">
          <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
          <p>{success}</p>
        </div>
      )}

      {fileData && !success && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/3 border border-white/5 rounded-2xl p-4 space-y-4"
        >
          <div className="space-y-2">
            <p className="text-green-400 text-xs font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Backup File Loaded Successfully
            </p>
            <div className="text-xs text-slate-400 grid grid-cols-2 gap-y-1.5 gap-x-4">
              <div>• Customers: <span className="text-white font-semibold">{counts.customers}</span></div>
              <div>• Marketers: <span className="text-white font-semibold">{counts.marketers}</span></div>
              <div>• Telecallers: <span className="text-white font-semibold">{counts.telecallers}</span></div>
              <div>• On-Grid Quotes: <span className="text-white font-semibold">{counts.onGrid}</span></div>
              <div>• Off-Grid Quotes: <span className="text-white font-semibold">{counts.offGrid}</span></div>
              <div>• Pump Quotes: <span className="text-white font-semibold">{counts.swp}</span></div>
              <div>• Surveys: <span className="text-white font-semibold">{counts.surveys}</span></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => performSync('merge')}
              className="flex-1 py-3 px-4 bg-white/5 border border-white/10 hover:border-white/20 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-yellow-400" />
              Merge Data (Keep Existing)
            </button>
            <button
              type="button"
              onClick={() => performSync('overwrite')}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 hover:border-red-500/50 text-red-300 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-400" />
              Overwrite Data (Replace All)
            </button>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed text-center">
            * Overwriting will replace all dashboard records on this browser with the backup file.
            Merging will combine them safely, keeping unique items from both.
          </p>
        </motion.div>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { marketers, telecallers, customers, onGridQuotations, surveyRequests, removeMarketer, updateMarketer, removeSurveyRequest, updateSurveyStatus, removeTelecaller, updateTelecaller, firebaseStatus, firebaseError, retryFirebaseConnection } = useAdminData();

  const [tab, setTab] = useState<Tab>('overview');
  const [search, setSearch] = useState('');
  const [showAddMarketer, setShowAddMarketer] = useState(false);
  const [editingMarketer, setEditingMarketer] = useState<Marketer | undefined>();
  const [showAddTelecaller, setShowAddTelecaller] = useState(false);
  const [editingTelecaller, setEditingTelecaller] = useState<Telecaller | undefined>();
  const [viewCustomer, setViewCustomer] = useState<Customer | undefined>();
  const [viewingSurvey, setViewingSurvey] = useState<SurveyRequest | undefined>();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  // Stats
  const totalCustomers = customers.length;
  const totalMarketers = marketers.length;
  const activeMarketers = marketers.filter(m => m.status === 'active').length;
  const convertedCustomers = customers.filter(c => c.status === 'converted').length;
  const leadsThisMonth = customers.filter(c => {
    const d = new Date(c.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  // Filtered data
  const filteredMarketers = marketers.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.region.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const tabs: { id: Tab; label: string; icon: any; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'marketers', label: 'Marketers', icon: Users, count: totalMarketers },
    { id: 'customers', label: 'All Customers', icon: UserCheck, count: totalCustomers },
    { id: 'telecallers', label: 'Telecallers', icon: Headphones, count: telecallers.length },
    { id: 'surveys', label: 'Survey Requests', icon: ClipboardCheck, count: surveyRequests.length },
    { id: 'backup', label: 'Backup & Sync', icon: RefreshCw },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Modals */}
      <AnimatePresence>
        {(showAddMarketer || editingMarketer) && (
          <AddMarketerModal
            onClose={() => { setShowAddMarketer(false); setEditingMarketer(undefined); }}
            editing={editingMarketer}
          />
        )}
        {(showAddTelecaller || editingTelecaller) && (
          <AddTelecallerModal
            onClose={() => { setShowAddTelecaller(false); setEditingTelecaller(undefined); }}
            editing={editingTelecaller}
          />
        )}
        {viewCustomer && (
          <CustomerDetailModal
            customer={viewCustomer}
            onClose={() => setViewCustomer(undefined)}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Admin Dashboard</h1>
              <p className="text-slate-400 text-xs mt-0.5">Kriish Solar Energy</p>
            </div>
            <span className="ml-2 px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-yellow-300 text-xs font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" /> Main Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                {user?.name.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <p className="text-white text-sm font-semibold leading-none">{user?.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-lg transition-colors flex items-center gap-2 border border-transparent hover:border-red-500/20"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t.id
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
              {t.count !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${tab === t.id ? 'bg-white/20' : 'bg-white/10'}`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {tab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Customers" value={totalCustomers} icon={Users} color="bg-gradient-to-br from-blue-500 to-blue-700" sub="All time" />
              <StatCard label="Active Marketers" value={`${activeMarketers}/${totalMarketers}`} icon={UserCheck} color="bg-gradient-to-br from-green-500 to-green-700" sub="Field agents" />
              <StatCard label="Conversions" value={convertedCustomers} icon={TrendingUp} color="bg-gradient-to-br from-yellow-500 to-orange-500" sub="Deals closed" />
              <StatCard label="This Month" value={leadsThisMonth} icon={Activity} color="bg-gradient-to-br from-purple-500 to-purple-700" sub="New leads" />
            </div>

            {/* Quotation Quick Links */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
                <FileText className="w-5 h-5 text-yellow-400" />
                Quotation Modules
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  to="/admin/quotations/ongrid"
                  className="group flex items-center justify-between bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 hover:border-yellow-500/40 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-yellow-500/10"
                >
                  <div>
                    <p className="text-yellow-400 font-bold">On Grid</p>
                    <p className="text-slate-400 text-xs mt-1">{onGridQuotations.length} quotations</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center group-hover:bg-yellow-500/30 transition-all">
                      <Sun className="w-5 h-5 text-yellow-400" />
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-yellow-400 transition-colors" />
                  </div>
                </Link>
                <Link
                  to="/admin/quotations/offgrid"
                  className="group flex items-center justify-between bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 hover:border-blue-500/40 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/10"
>
                  <div>
                    <p className="text-blue-400 font-bold">Off Grid</p>
                    <p className="text-slate-400 text-xs mt-1">Manage off-grid quotations</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30 transition-all">
                      <Activity className="w-5 h-5 text-blue-400" />
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  </div>
                </Link>
                <Link
                  to="/admin/quotations/swp"
                  className="group flex items-center justify-between bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 hover:border-teal-500/40 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/10"
                >
                  <div>
                    <p className="text-teal-400 font-bold">Solar Water Pump</p>
                    <p className="text-slate-400 text-xs mt-1">Manage pump quotations</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-teal-500/20 rounded-xl flex items-center justify-center group-hover:bg-teal-500/30 transition-all">
                      <TrendingUp className="w-5 h-5 text-teal-400" />
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Marketer Performance */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                Marketer Performance
              </h2>
              <div className="space-y-4">
                {marketers.map((m, i) => {
                  const mCustomers = customers.filter(c => c.marketerId === m.id);
                  const mConverted = mCustomers.filter(c => c.status === 'converted').length;
                  const rate = mCustomers.length ? Math.round((mConverted / mCustomers.length) * 100) : 0;
                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 border border-yellow-500/20 rounded-xl flex items-center justify-center text-yellow-400 font-bold text-sm flex-shrink-0">
                        {m.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-white font-semibold text-sm">{m.name}</p>
                          <div className="flex items-center gap-3 text-xs">
                            <span className="text-slate-400">{mCustomers.length} leads</span>
                            <span className="text-green-400 font-semibold">{mConverted} converted</span>
                          </div>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${rate}%` }}
                            transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
                          />
                        </div>
                        <p className="text-slate-500 text-xs mt-1">{rate}% conversion rate · {m.region}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusColors[m.status]}`}>
                        {m.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Recent Customers */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-yellow-400" />
                Recent Customer Activity
              </h2>
              <div className="space-y-3">
                {[...customers].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5).map(c => {
                  const mkt = marketers.find(m => m.id === c.marketerId);
                  return (
                    <div key={c.id} className="flex items-center justify-between bg-white/3 hover:bg-white/5 rounded-xl px-4 py-3 transition-all cursor-pointer" onClick={() => setViewCustomer(c)}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold text-sm">{c.name.charAt(0)}</div>
                        <div>
                          <p className="text-white font-semibold text-sm">{c.name}</p>
                          <p className="text-slate-400 text-xs">{c.city} · via {mkt?.name || 'Unknown'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusColors[c.status]}`}>{c.status}</span>
                        <span className="text-slate-500 text-xs">{new Date(c.createdAt).toLocaleDateString('en-IN')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── MARKETERS TAB ── */}
        {tab === 'marketers' && (
          <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search marketers…"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                />
              </div>
              <button
                onClick={() => setShowAddMarketer(true)}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 text-sm whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" />
                Add Marketer
              </button>
            </div>

            {/* Marketer Cards */}
            <div className="grid gap-4">
              <AnimatePresence>
                {filteredMarketers.map((m, i) => {
                  const mCustomers = customers.filter(c => c.marketerId === m.id);
                  const mConverted = mCustomers.filter(c => c.status === 'converted').length;

                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 border border-yellow-500/20 rounded-2xl flex items-center justify-center text-yellow-400 font-bold text-lg flex-shrink-0">
                            {m.name.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-white font-bold">{m.name}</h3>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColors[m.status]}`}>{m.status}</span>
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-slate-400 text-xs flex-wrap">
                              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />{m.email}</span>
                              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{m.phone}</span>
                              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{m.region}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          {/* Quick status toggle */}
                          <button
                            onClick={() => updateMarketer(m.id, { status: m.status === 'active' ? 'inactive' : 'active' })}
                            title={m.status === 'active' ? 'Deactivate' : 'Activate'}
                            className={`p-2 rounded-lg border transition-all ${
                              m.status === 'active'
                                ? 'border-green-500/30 text-green-400 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400'
                                : 'border-red-500/30 text-red-400 hover:bg-green-500/10 hover:border-green-500/30 hover:text-green-400'
                            }`}
                          >
                            {m.status === 'active' ? <UserCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => setEditingMarketer(m)}
                            className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {deleteConfirm === m.id ? (
                            <div className="flex items-center gap-1">
                              <button onClick={() => { removeMarketer(m.id); setDeleteConfirm(null); }} className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={() => setDeleteConfirm(null)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:bg-white/10 transition-all">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(m.id)}
                              className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Stats row */}
                      <div className="grid grid-cols-3 gap-3 mt-5">
                        {[
                          { label: 'Total Leads', value: mCustomers.length, color: 'text-blue-400' },
                          { label: 'Converted', value: mConverted, color: 'text-green-400' },
                          { label: 'Joined', value: new Date(m.createdAt).toLocaleDateString('en-IN'), color: 'text-slate-300' },
                        ].map(({ label, value, color }) => (
                          <div key={label} className="bg-white/5 rounded-xl p-3 text-center">
                            <p className={`font-bold ${color}`}>{value}</p>
                            <p className="text-slate-500 text-xs mt-0.5">{label}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {filteredMarketers.length === 0 && (
                <div className="text-center py-16 text-slate-500">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No marketers found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── CUSTOMERS TAB ── */}
        {tab === 'customers' && (
          <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search customers…"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Customer', 'Contact', 'City', 'Interest', 'Size', 'Marketer', 'Status', 'Date', ''].map(h => (
                        <th key={h} className="px-5 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <AnimatePresence>
                      {filteredCustomers.map((c, i) => {
                        const mkt = marketers.find(m => m.id === c.marketerId);
                        return (
                          <motion.tr
                            key={c.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="hover:bg-white/3 transition-colors"
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                  {c.name.charAt(0)}
                                </div>
                                <p className="text-white font-semibold text-sm whitespace-nowrap">{c.name}</p>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <p className="text-slate-300 text-xs">{c.email}</p>
                              <p className="text-slate-400 text-xs">{c.phone}</p>
                            </td>
                            <td className="px-5 py-4 text-slate-300 text-sm whitespace-nowrap">{c.city}</td>
                            <td className="px-5 py-4 text-slate-300 text-sm capitalize whitespace-nowrap">{c.interest}</td>
                            <td className="px-5 py-4 text-slate-300 text-sm whitespace-nowrap">{c.systemSize} kW</td>
                            <td className="px-5 py-4 text-slate-300 text-sm whitespace-nowrap">{mkt?.name || '—'}</td>
                            <td className="px-5 py-4">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusColors[c.status]}`}>
                                {c.status}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-slate-500 text-xs whitespace-nowrap">
                              {new Date(c.createdAt).toLocaleDateString('en-IN')}
                            </td>
                            <td className="px-5 py-4">
                              <button
                                onClick={() => setViewCustomer(c)}
                                className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              {filteredCustomers.length === 0 && (
                <div className="text-center py-16 text-slate-500">
                  <UserCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No customers found</p>
                </div>
              )}
            </div>
          </div>
        )}

{/* Survey Detail Panel */}
        <AnimatePresence>
          {viewingSurvey && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-slate-800 z-10">
                  <h2 className="text-white font-bold text-xl flex items-center gap-2"><ClipboardCheck className="w-5 h-5 text-yellow-400" /> Survey Detail</h2>
                  <button onClick={() => setViewingSurvey(undefined)} className="text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>
                </div>
                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Customer Name', value: viewingSurvey.fullName },
                      { label: 'Phone', value: viewingSurvey.phone },
                      { label: 'Property Type', value: viewingSurvey.propertyType },
                      { label: 'Status', value: viewingSurvey.status },
                      { label: 'Roof Area', value: viewingSurvey.roofArea || '—' },
                      { label: 'Monthly Bill', value: viewingSurvey.electricityBill ? `₹${viewingSurvey.electricityBill}` : '—' },
                      { label: 'Sanctioned Load', value: viewingSurvey.sanctionedLoad ? `${viewingSurvey.sanctionedLoad} kW` : '—' },
                      { label: 'Existing Load', value: viewingSurvey.existingLoad ? `${viewingSurvey.existingLoad} kW` : '—' },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 rounded-xl p-3">
                        <p className="text-slate-400 text-xs mb-1">{label}</p>
                        <p className="text-white font-semibold text-sm capitalize">{value}</p>
                      </div>
                    ))}
                  </div>

                  {viewingSurvey.address && (
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-slate-400 text-xs mb-1 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-yellow-400" /> Site Address</p>
                      <p className="text-white text-sm">{viewingSurvey.address}</p>
                    </div>
                  )}

                  {(viewingSurvey.gpsLatitude || viewingSurvey.gpsLongitude) && (
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                      <p className="text-blue-300 text-xs font-semibold mb-2 flex items-center gap-1"><Navigation className="w-3.5 h-3.5" /> GPS Coordinates</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-slate-400 text-xs">Latitude</p>
                          <p className="text-white font-mono text-sm">{viewingSurvey.gpsLatitude}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs">Longitude</p>
                          <p className="text-white font-mono text-sm">{viewingSurvey.gpsLongitude}</p>
                        </div>
                      </div>
                      {viewingSurvey.gpsLatitude && viewingSurvey.gpsLongitude && (
                        <a
                          href={`https://maps.google.com/?q=${viewingSurvey.gpsLatitude},${viewingSurvey.gpsLongitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> View on Google Maps
                        </a>
                      )}
                    </div>
                  )}

                  {viewingSurvey.gpsImages && viewingSurvey.gpsImages.length > 0 && (
                    <div>
                      <p className="text-slate-300 text-sm font-semibold mb-3 flex items-center gap-2"><Camera className="w-4 h-4 text-yellow-400" /> Site Photos ({viewingSurvey.gpsImages.length})</p>
                      <div className="grid grid-cols-3 gap-3">
                        {viewingSurvey.gpsImages.map((img, idx) => (
                          <div key={idx} className="aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10">
                            <img src={img} alt={`Site ${idx + 1}`} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {viewingSurvey.surveyNotes && (
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-slate-400 text-xs mb-1 flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-yellow-400" /> Survey Notes</p>
                      <p className="text-white text-sm">{viewingSurvey.surveyNotes}</p>
                    </div>
                  )}

                  <p className="text-slate-500 text-xs">Submitted: {new Date(viewingSurvey.createdAt).toLocaleString('en-IN')}</p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ── SURVEYS TAB ── */}
        {tab === 'surveys' && (
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Customer', 'Phone', 'Property Type', 'GPS', 'Photos', 'Status', 'Submitted', 'Actions'].map(h => (
                        <th key={h} className="px-5 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <AnimatePresence>
                      {[...surveyRequests].reverse().map((s, i) => (
                        <motion.tr
                          key={s.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="hover:bg-white/3 transition-colors"
                        >
                          <td className="px-5 py-4">
                            <p className="text-white font-semibold text-sm">{s.fullName}</p>
                            <p className="text-slate-400 text-xs mt-1 truncate max-w-[160px]">{s.address || s.loadConfiguration}</p>
                          </td>
                          <td className="px-5 py-4 text-slate-300 text-sm">{s.phone}</td>
                          <td className="px-5 py-4 text-slate-300 text-sm capitalize">{s.propertyType}</td>
                          <td className="px-5 py-4">
                            {s.gpsLatitude ? (
                              <span className="flex items-center gap-1 text-blue-400 text-xs">
                                <Navigation className="w-3 h-3" />
                                {parseFloat(s.gpsLatitude).toFixed(4)}, {parseFloat(s.gpsLongitude || '0').toFixed(4)}
                              </span>
                            ) : <span className="text-slate-600 text-xs">—</span>}
                          </td>
                          <td className="px-5 py-4">
                            {s.gpsImages && s.gpsImages.length > 0 ? (
                              <div className="flex items-center gap-1">
                                <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10">
                                  <img src={s.gpsImages[0]} alt="" className="w-full h-full object-cover" />
                                </div>
                                {s.gpsImages.length > 1 && <span className="text-slate-400 text-xs">+{s.gpsImages.length - 1}</span>}
                              </div>
                            ) : <span className="text-slate-600 text-xs">—</span>}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={s.status}
                              onChange={(e) => updateSurveyStatus(s.id, e.target.value as any)}
                              className={`bg-slate-800 border border-white/10 rounded-lg px-3 py-1 text-xs font-semibold focus:outline-none transition-all ${
                                s.status === 'completed' ? 'text-green-400 border-green-500/30' :
                                s.status === 'pending' ? 'text-yellow-400 border-yellow-500/30' :
                                'text-blue-400 border-blue-500/30'
                              }`}
                            >
                              <option value="pending">Pending</option>
                              <option value="reviewed">Reviewed</option>
                              <option value="contacted">Contacted</option>
                              <option value="completed">Completed</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 text-slate-500 text-xs whitespace-nowrap">
                            {new Date(s.createdAt).toLocaleDateString('en-IN')}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button onClick={() => setViewingSurvey(s)}
                                className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => removeSurveyRequest(s.id)}
                                className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              {surveyRequests.length === 0 && (
                <div className="text-center py-16 text-slate-500">
                  <ClipboardCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No survey requests yet</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TELECALLERS TAB ── */}
        {tab === 'telecallers' && (
          <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search telecallers…"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                />
              </div>
              <button
                onClick={() => setShowAddTelecaller(true)}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-xl hover:from-indigo-400 hover:to-purple-400 transition-all shadow-lg text-sm whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" /> Add Telecaller
              </button>
            </div>

            {/* Info Banner */}
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-5 py-3 flex items-center gap-3">
              <Shield className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <p className="text-indigo-300 text-xs">Telecallers have <strong>Read-Only</strong> access — they can only view customer Name, Contact Number, and Location. No edit or download permissions.</p>
            </div>

            {/* Telecaller Cards */}
            <div className="grid gap-4">
              <AnimatePresence>
                {telecallers.filter(t =>
                  t.name.toLowerCase().includes(search.toLowerCase()) ||
                  t.email.toLowerCase().includes(search.toLowerCase()) ||
                  t.region.toLowerCase().includes(search.toLowerCase())
                ).map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400 font-bold text-lg flex-shrink-0">
                          {t.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-white font-bold">{t.name}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${t.status === 'active' ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'}`}>{t.status}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-slate-400 text-xs flex-wrap">
                            <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />{t.email}</span>
                            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{t.phone}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{t.region}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => updateTelecaller(t.id, { status: t.status === 'active' ? 'inactive' : 'active' })}
                          title={t.status === 'active' ? 'Deactivate' : 'Activate'}
                          className={`p-2 rounded-lg border transition-all ${
                            t.status === 'active'
                              ? 'border-green-500/30 text-green-400 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400'
                              : 'border-red-500/30 text-red-400 hover:bg-green-500/10 hover:border-green-500/30 hover:text-green-400'
                          }`}
                        >
                          {t.status === 'active' ? <UserCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                        </button>
                        <button onClick={() => setEditingTelecaller(t)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {deleteConfirm === t.id ? (
                          <div className="flex items-center gap-1">
                            <button onClick={() => { removeTelecaller(t.id); setDeleteConfirm(null); }} className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"><Check className="w-4 h-4" /></button>
                            <button onClick={() => setDeleteConfirm(null)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:bg-white/10 transition-all"><X className="w-4 h-4" /></button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(t.id)} className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-5">
                      <div className="bg-white/5 rounded-xl p-3 text-center">
                        <p className="font-bold text-indigo-400">Read-Only</p>
                        <p className="text-slate-500 text-xs mt-0.5">Access Level</p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3 text-center">
                        <p className="font-bold text-slate-300">{new Date(t.createdAt).toLocaleDateString('en-IN')}</p>
                        <p className="text-slate-500 text-xs mt-0.5">Joined</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {telecallers.length === 0 && (
                <div className="text-center py-16 text-slate-500">
                  <Headphones className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No telecallers found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── BACKUP & SYNC TAB ── */}
        {tab === 'backup' && (
          <div className="space-y-8">
            {/* Live Cloud Connection Status */}
            <div className="animate-fadeIn">
              {firebaseStatus === 'connected' && (
                <div className="bg-gradient-to-r from-emerald-500/10 via-green-500/10 to-transparent border border-emerald-500/20 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
                  <div className="flex flex-col sm:flex-row gap-5 items-start relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/20">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <div className="space-y-3 w-full">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-white font-bold text-xl sm:text-2xl">Cloud Database Sync</h2>
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-xs font-semibold">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          Connected & Online
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
                        Your admin panel is connected to the secure cloud database. All customers, marketers, telecallers, and quotations are **syncing automatically in real-time** across all devices.
                      </p>
                      <p className="text-slate-400 text-xs max-w-3xl leading-relaxed">
                        No manual export or import is required. Any update you make here will instantly appear on Krishna Sir's computer and other connected devices.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {firebaseStatus === 'connecting' && (
                <div className="bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-transparent border border-blue-500/20 rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <RefreshCw className="w-6 h-6 text-white animate-spin" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h2 className="text-white font-bold text-xl sm:text-2xl">Cloud Database Sync</h2>
                        <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-xs font-semibold">
                          Connecting...
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm max-w-3xl">
                        Establishing a secure connection to the cloud database. Please wait...
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {firebaseStatus === 'error' && (
                <div className="bg-gradient-to-r from-rose-500/10 via-red-500/10 to-transparent border border-red-500/20 rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-red-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20 animate-bounce">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div className="space-y-2 w-full">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-white font-bold text-xl sm:text-2xl">Cloud Sync Connection Failed</h2>
                        <span className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-red-300 text-xs font-semibold">
                          Sync Error
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm max-w-3xl">
                        The device could not sync with the cloud database. The app has fallen back to offline mode using local storage.
                      </p>
                      <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mt-2">
                        <p className="text-red-300 font-mono text-xs break-all">
                          <strong>Error Details:</strong> {firebaseError || "Unknown connection error"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Troubleshooting Guide */}
                  <div className="bg-slate-800/60 border border-white/5 rounded-2xl p-5 sm:p-6 space-y-4">
                    <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                      <Shield className="w-4 h-4 text-yellow-400" />
                      How to fix this (Firestore Security Rules):
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      This error usually happens when your Firebase Firestore Database rules are blocking read/write access. Follow these simple steps to allow your team to sync:
                    </p>
                    <ol className="list-decimal list-inside text-slate-300 text-xs space-y-2.5 pl-2">
                      <li>Open the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 underline font-semibold hover:text-yellow-300">Firebase Console</a> and select your project <strong className="text-white">kriish-solar-energy</strong>.</li>
                      <li>In the left-hand navigation, click on <strong className="text-white">Firestore Database</strong>.</li>
                      <li>Click on the <strong className="text-white">Rules</strong> tab at the top.</li>
                      <li>Change the rules to allow public read/write access so your offline devices can sync. Replace the rules with this configuration:
                        <pre className="bg-black/40 text-yellow-300 font-mono p-3 rounded-lg mt-1.5 text-xs overflow-x-auto border border-white/5">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}
                        </pre>
                      </li>
                      <li>Click the blue <strong className="text-white">Publish</strong> button in the top right.</li>
                      <li>Wait about 30 seconds for Firebase to update, then click the **Retry Sync** button below.</li>
                    </ol>

                    <div className="pt-3">
                      <button
                        onClick={retryFirebaseConnection}
                        className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-md flex items-center gap-2 text-xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry Cloud Connection
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {firebaseStatus === 'disabled' && (
                <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border border-amber-500/20 rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h2 className="text-white font-bold text-xl sm:text-2xl">Cloud Database Sync</h2>
                        <span className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-xs font-semibold">
                          Local Storage Mode
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
                        Running in offline mode. Data is stored locally in this browser's memory and is not shared between devices.
                      </p>
                      <p className="text-slate-400 text-xs max-w-3xl leading-relaxed">
                        To enable automatic real-time cloud synchronization, please replace the placeholder credentials in your <code className="text-yellow-400 font-mono bg-white/5 px-1.5 py-0.5 rounded">src/firebase.ts</code> file with your active Firebase project configuration.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Export Panel */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                    <LogOut className="w-5 h-5 text-yellow-400 rotate-90" />
                    Manual Data Backup (Fallback)
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    Download a secure backup file containing all current dashboard records. You can use this file to manually move data or keep safe copies.
                  </p>

                  {/* Summary of Data to Export */}
                  <div className="bg-white/3 border border-white/5 rounded-2xl p-4 space-y-3 mb-6">
                    <p className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Current Records Ready for Export:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="bg-slate-800/50 rounded-xl p-3 border border-white/5">
                        <p className="text-white font-bold text-lg">{customers.length}</p>
                        <p className="text-slate-500 text-xs">Customers</p>
                      </div>
                      <div className="bg-slate-800/50 rounded-xl p-3 border border-white/5">
                        <p className="text-white font-bold text-lg">{marketers.length}</p>
                        <p className="text-slate-500 text-xs">Marketers</p>
                      </div>
                      <div className="bg-slate-800/50 rounded-xl p-3 border border-white/5">
                        <p className="text-white font-bold text-lg">{telecallers.length}</p>
                        <p className="text-slate-500 text-xs">Telecallers</p>
                      </div>
                      <div className="bg-slate-800/50 rounded-xl p-3 border border-white/5">
                        <p className="text-white font-bold text-lg">{onGridQuotations.length}</p>
                        <p className="text-slate-500 text-xs">On-Grid Quotes</p>
                      </div>
                      <div className="bg-slate-800/50 rounded-xl p-3 border border-white/5">
                        <p className="text-white font-bold text-lg">{surveyRequests.length}</p>
                        <p className="text-slate-500 text-xs">Surveys</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const data = {
                      ks_marketers: localStorage.getItem('ks_marketers'),
                      ks_telecallers: localStorage.getItem('ks_telecallers'),
                      ks_customers: localStorage.getItem('ks_customers'),
                      ks_ongrid_quotations: localStorage.getItem('ks_ongrid_quotations'),
                      ks_offgrid_quotations: localStorage.getItem('ks_offgrid_quotations'),
                      ks_swp_quotations: localStorage.getItem('ks_swp_quotations'),
                      ks_survey_requests: localStorage.getItem('ks_survey_requests')
                    };
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `kriish_solar_data_${new Date().toISOString().slice(0, 10)}.json`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  }}
                  className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-2xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Download Backup File (.json)
                </button>
              </div>

              {/* Import Panel */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                    <LogIn className="w-5 h-5 text-orange-400 -rotate-90" />
                    Manual Data Import (Fallback)
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    Upload a backup file to sync this device manually. You can choose to merge the incoming data with your current data, or overwrite it completely.
                  </p>

                  <BackupImporter />
                </div>
              </div>
            </div>

            {/* Sync Guide */}
            {firebaseStatus !== 'connected' && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8">
                <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-yellow-400" />
                  Step-by-Step Manual Collaboration Guide
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                  {[
                    {
                      step: '1',
                      title: 'Download Backup',
                      desc: 'On the computer that has the updated details (e.g. 40 customers), click "Download Backup File" to save a secure snapshot file.'
                    },
                    {
                      step: '2',
                      title: 'Send the File',
                      desc: 'Send this downloaded .json file to Krishna Sir via WhatsApp, Email, or any file sharing service.'
                    },
                    {
                      step: '3',
                      title: 'Upload & Sync',
                      desc: 'On Krishna Sir\'s computer, open this page, upload the file, and select "Merge" (to combine data) or "Replace" (to match perfectly).'
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="relative bg-white/3 border border-white/5 rounded-2xl p-5 space-y-3">
                      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {item.step}
                      </div>
                      <h4 className="text-white font-bold text-base pt-2">{item.title}</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
