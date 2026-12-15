import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun, Users, UserPlus, LogOut, Search, X, Check,
  Phone, Mail, MapPin, Eye, FileText, Activity, TrendingUp,
  Edit3, Trash2, AlertTriangle, UserCheck, Camera, Navigation,
  Image, ClipboardCheck, Plus
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminData, Customer } from '../../contexts/AdminDataContext';
import { toast } from 'sonner';

// ─── Utility ──────────────────────────────────────────────────────────────────
const statusColors: Record<string, string> = {
  lead: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  contacted: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  quoted: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  converted: 'bg-green-500/20 text-green-300 border-green-500/30',
  lost: 'bg-red-500/20 text-red-300 border-red-500/30',
};

const interestOptions = ['residential', 'commercial', 'industrial', 'other'] as const;
const statusOptions = ['lead', 'contacted', 'quoted', 'converted', 'lost'] as const;

// ─── Site Survey Modal ─────────────────────────────────────────────────────────
function SiteSurveyModal({ onClose }: { onClose: () => void }) {
  const { addSurveyRequest } = useAdminData();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    propertyType: 'residential',
    loadConfiguration: '',
    roofArea: '',
    electricityBill: '',
    sanctionedLoad: '',
    existingLoad: '',
    gpsLatitude: '',
    gpsLongitude: '',
    surveyNotes: '',
  });
  const [gpsImages, setGpsImages] = useState<string[]>([]);
  const [loadingGPS, setLoadingGPS] = useState(false);

  const getGPS = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation not supported on this device');
      return;
    }
    setLoadingGPS(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm(f => ({
          ...f,
          gpsLatitude: pos.coords.latitude.toFixed(6),
          gpsLongitude: pos.coords.longitude.toFixed(6),
        }));
        setLoadingGPS(false);
        toast.success('GPS coordinates captured!');
      },
      () => {
        setLoadingGPS(false);
        toast.error('Could not get GPS location. Please allow location access.');
      }
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (gpsImages.length + files.length > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setGpsImages(prev => [...prev, ev.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeImage = (idx: number) => {
    setGpsImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSurveyRequest({
      fullName: form.fullName,
      phone: form.phone,
      propertyType: form.propertyType,
      loadConfiguration: form.loadConfiguration,
      address: form.address,
      roofArea: form.roofArea,
      electricityBill: form.electricityBill,
      sanctionedLoad: form.sanctionedLoad,
      existingLoad: form.existingLoad,
      gpsLatitude: form.gpsLatitude,
      gpsLongitude: form.gpsLongitude,
      gpsImages,
      surveyNotes: form.surveyNotes,
    });
    toast.success('Site survey submitted successfully!');
    onClose();
  };

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm";

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-slate-800 z-10">
          <h2 className="text-white font-bold text-xl flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-yellow-400" />
            Site Survey Form
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Customer Information</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Full Name *</label>
                <input required value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                  className={inp} placeholder="Customer name" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Phone *</label>
                <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className={inp} placeholder="9876543210" />
              </div>
              <div className="col-span-2">
                <label className="text-slate-300 text-sm font-medium block mb-2">Site Address</label>
                <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  className={inp} placeholder="Full site address" />
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Property & Load Details</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Property Type *</label>
                <select required value={form.propertyType} onChange={e => setForm(f => ({ ...f, propertyType: e.target.value }))}
                  className="w-full bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-all text-sm">
                  {['residential', 'commercial', 'industrial', 'agricultural', 'other'].map(o => (
                    <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Roof Area (sq ft)</label>
                <input value={form.roofArea} onChange={e => setForm(f => ({ ...f, roofArea: e.target.value }))}
                  className={inp} placeholder="e.g. 800" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Electricity Bill (₹/month)</label>
                <input value={form.electricityBill} onChange={e => setForm(f => ({ ...f, electricityBill: e.target.value }))}
                  className={inp} placeholder="e.g. 5000" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Sanctioned Load (kW)</label>
                <input value={form.sanctionedLoad} onChange={e => setForm(f => ({ ...f, sanctionedLoad: e.target.value }))}
                  className={inp} placeholder="e.g. 10" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Existing Load (kW)</label>
                <input value={form.existingLoad} onChange={e => setForm(f => ({ ...f, existingLoad: e.target.value }))}
                  className={inp} placeholder="e.g. 7" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Load Configuration</label>
                <input value={form.loadConfiguration} onChange={e => setForm(f => ({ ...f, loadConfiguration: e.target.value }))}
                  className={inp} placeholder="e.g. 3-phase, 415V" />
              </div>
            </div>
          </div>

          {/* GPS Location */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Navigation className="w-3.5 h-3.5 inline mr-1" />GPS Location
            </p>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Latitude</label>
                <input value={form.gpsLatitude} onChange={e => setForm(f => ({ ...f, gpsLatitude: e.target.value }))}
                  className={inp} placeholder="e.g. 28.6139" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Longitude</label>
                <input value={form.gpsLongitude} onChange={e => setForm(f => ({ ...f, gpsLongitude: e.target.value }))}
                  className={inp} placeholder="e.g. 77.2090" />
              </div>
            </div>
            <button
              type="button"
              onClick={getGPS}
              disabled={loadingGPS}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-500/20 border border-blue-500/30 text-blue-300 rounded-xl hover:bg-blue-500/30 transition-all text-sm font-semibold disabled:opacity-50"
            >
              {loadingGPS ? (
                <div className="w-4 h-4 border-2 border-blue-300/30 border-t-blue-300 rounded-full animate-spin" />
              ) : (
                <Navigation className="w-4 h-4" />
              )}
              {loadingGPS ? 'Getting GPS…' : 'Auto-Detect GPS Location'}
            </button>
          </div>

          {/* Image Upload */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5 inline mr-1" />Site Images (Max 5)
            </p>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {gpsImages.map((img, i) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10">
                  <img src={img} alt={`Site ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500/80 rounded-full flex items-center justify-center hover:bg-red-500 transition-all"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              ))}
              {gpsImages.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-video rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 hover:border-yellow-500/40 hover:bg-yellow-500/5 transition-all text-slate-400 hover:text-yellow-400"
                >
                  <Plus className="w-6 h-6" />
                  <span className="text-xs">Add Photo</span>
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />
            <p className="text-slate-500 text-xs flex items-center gap-1.5">
              <Image className="w-3.5 h-3.5" />
              Attach site photos, roof images, or meter board photos. Supports JPEG, PNG, HEIC.
            </p>
          </div>

          {/* Notes */}
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Survey Notes / Observations</label>
            <textarea rows={3} value={form.surveyNotes} onChange={e => setForm(f => ({ ...f, surveyNotes: e.target.value }))}
              className={`${inp} resize-none`}
              placeholder="Additional observations from the site visit…" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all font-semibold">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              Submit Survey
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Add / Edit Customer Modal ─────────────────────────────────────────────────
function CustomerModal({ onClose, marketerId, editing }: { onClose: () => void; marketerId: string; editing?: Customer }) {
  const { addCustomer, updateCustomer } = useAdminData();
  const [form, setForm] = useState({
    name: editing?.name || '',
    email: editing?.email || '',
    phone: editing?.phone || '',
    address: editing?.address || '',
    city: editing?.city || '',
    pincode: editing?.pincode || '',
    interest: editing?.interest || 'residential' as typeof interestOptions[number],
    systemSize: editing?.systemSize || '',
    budget: editing?.budget || '',
    notes: editing?.notes || '',
    status: editing?.status || 'lead' as typeof statusOptions[number],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateCustomer(editing.id, form);
    } else {
      addCustomer({ ...form, marketerId });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-slate-800 z-10">
          <h2 className="text-white font-bold text-xl flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-yellow-400" />
            {editing ? 'Edit Customer' : 'Add New Customer'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Personal Info */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Personal Information</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Full Name *</label>
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="Customer Name" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Phone *</label>
                <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="9876543210" />
              </div>
              <div className="col-span-2">
                <label className="text-slate-300 text-sm font-medium block mb-2">Email</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="customer@email.com" />
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Address</p>
            <div className="space-y-3">
              <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                placeholder="Street / Locality" />
              <div className="grid grid-cols-2 gap-4">
                <input required value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="City *" />
                <input value={form.pincode} onChange={e => setForm(f => ({ ...f, pincode: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="Pincode" />
              </div>
            </div>
          </div>

          {/* Solar Details */}
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">Solar Requirements</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Type of Installation</label>
                <select value={form.interest} onChange={e => setForm(f => ({ ...f, interest: e.target.value as any }))}
                  className="w-full bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-all text-sm">
                  {interestOptions.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">System Size (kW)</label>
                <input value={form.systemSize} onChange={e => setForm(f => ({ ...f, systemSize: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="e.g. 5" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Budget (₹)</label>
                <input value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
                  placeholder="e.g. 3,00,000" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Lead Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as any }))}
                  className="w-full bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-all text-sm">
                  {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Notes / Remarks</label>
            <textarea rows={3} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm resize-none"
              placeholder="Any additional notes about this customer..." />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-all font-semibold">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              {editing ? 'Save Changes' : 'Add Customer'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Customer Card ─────────────────────────────────────────────────────────────
function CustomerCard({ customer, onEdit, onDelete, onView }: {
  customer: Customer;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { updateCustomer } = useAdminData();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 border border-yellow-500/20 rounded-xl flex items-center justify-center text-yellow-400 font-bold flex-shrink-0">
            {customer.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">{customer.name}</h3>
            <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
              <MapPin className="w-3 h-3" />
              {customer.city}
            </div>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex-shrink-0 ${statusColors[customer.status]}`}>
          {customer.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <Phone className="w-3.5 h-3.5 text-yellow-500/70" />
          {customer.phone}
        </div>
        {customer.email && (
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Mail className="w-3.5 h-3.5 text-yellow-500/70" />
            {customer.email}
          </div>
        )}
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <Sun className="w-3.5 h-3.5 text-yellow-500/70" />
          {customer.interest} · {customer.systemSize} kW
        </div>
      </div>

      {/* Quick status update */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {statusOptions.map(s => (
          <button
            key={s}
            onClick={() => updateCustomer(customer.id, { status: s })}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
              customer.status === s ? statusColors[s] : 'border-white/5 text-slate-500 hover:border-white/20 hover:text-slate-300'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-white/5">
        <button onClick={onView} className="flex-1 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-xs font-medium flex items-center justify-center gap-1.5">
          <Eye className="w-3.5 h-3.5" /> View
        </button>
        <button onClick={onEdit} className="flex-1 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-xs font-medium flex items-center justify-center gap-1.5">
          <Edit3 className="w-3.5 h-3.5" /> Edit
        </button>
        {confirmDelete ? (
          <div className="flex gap-1">
            <button onClick={() => { onDelete(); setConfirmDelete(false); }} className="px-3 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
              <Check className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setConfirmDelete(false)} className="px-3 py-2 rounded-lg border border-white/10 text-slate-400 hover:bg-white/5 transition-all">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirmDelete(true)} className="py-2 px-3 rounded-lg border border-white/10 text-slate-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Customer Detail View ──────────────────────────────────────────────────────
function CustomerDetailPanel({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-slate-800 z-10">
          <h2 className="text-white font-bold text-xl">{customer.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Phone', value: customer.phone, icon: Phone },
              { label: 'Email', value: customer.email || '—', icon: Mail },
              { label: 'City', value: customer.city, icon: MapPin },
              { label: 'Pincode', value: customer.pincode || '—', icon: MapPin },
              { label: 'Interest', value: customer.interest, icon: Sun },
              { label: 'System Size', value: `${customer.systemSize} kW`, icon: Activity },
              { label: 'Budget', value: customer.budget ? `₹${customer.budget}` : '—', icon: TrendingUp },
              { label: 'Status', value: customer.status, icon: UserCheck },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1"><Icon className="w-3.5 h-3.5 text-yellow-400" /><p className="text-slate-400 text-xs">{label}</p></div>
                <p className="text-white font-semibold text-sm capitalize">{value}</p>
              </div>
            ))}
          </div>
          {customer.address && (
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-slate-400 text-xs mb-1 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-yellow-400" /> Address</p>
              <p className="text-white text-sm">{customer.address}, {customer.city} - {customer.pincode}</p>
            </div>
          )}
          {customer.notes && (
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-slate-400 text-xs mb-1 flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-yellow-400" /> Notes</p>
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

// ─── Main Component ────────────────────────────────────────────────────────────
export function MarketerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getCustomersByMarketer, removeCustomer } = useAdminData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>();
  const [viewingCustomer, setViewingCustomer] = useState<Customer | undefined>();

  if (!user) return null;

  const myCustomers = getCustomersByMarketer(user.id);
  const filtered = myCustomers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) || c.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalLeads = myCustomers.length;
  const converted = myCustomers.filter(c => c.status === 'converted').length;
  const pending = myCustomers.filter(c => ['lead', 'contacted', 'quoted'].includes(c.status)).length;

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Modals */}
      <AnimatePresence>
        {showSurvey && <SiteSurveyModal onClose={() => setShowSurvey(false)} />}
        {(showAdd || editingCustomer) && (
          <CustomerModal
            marketerId={user.id}
            onClose={() => { setShowAdd(false); setEditingCustomer(undefined); }}
            editing={editingCustomer}
          />
        )}
        {viewingCustomer && (
          <CustomerDetailPanel
            customer={viewingCustomer}
            onClose={() => setViewingCustomer(undefined)}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">My Dashboard</h1>
              <p className="text-slate-400 text-xs mt-0.5">Kriish Solar · Field Agent</p>
            </div>
            <span className="ml-2 px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-xs font-semibold flex items-center gap-1">
              <Users className="w-3 h-3" /> Marketer
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-none">{user.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{user.region}</p>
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

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Greeting */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-white">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">{user.name.split(' ')[0]}</span> 👋
          </h2>
          <p className="text-slate-400 mt-1 text-sm">Here's an overview of your customer portfolio — {user.region} region.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'My Customers', value: totalLeads, icon: Users, color: 'bg-gradient-to-br from-blue-500 to-blue-700' },
            { label: 'Converted', value: converted, icon: TrendingUp, color: 'bg-gradient-to-br from-green-500 to-green-700' },
            { label: 'In Progress', value: pending, icon: Activity, color: 'bg-gradient-to-br from-yellow-500 to-orange-500' },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center gap-4"
            >
              <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-xs">{label}</p>
                <p className="text-white text-2xl font-bold">{value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 w-full">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search customers…"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-700 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
            >
              <option value="all">All Status</option>
              {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSurvey(true)}
              className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-400 hover:to-indigo-500 transition-all shadow-lg text-sm whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              Site Survey
            </button>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 text-sm whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              Add Customer
            </button>
          </div>
        </div>

        {/* Customer Grid */}
        <div>
          {filtered.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <AnimatePresence>
                {filtered.map(c => (
                  <CustomerCard
                    key={c.id}
                    customer={c}
                    onEdit={() => setEditingCustomer(c)}
                    onDelete={() => removeCustomer(c.id)}
                    onView={() => setViewingCustomer(c)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white/3 rounded-2xl border border-white/5"
            >
              <Users className="w-14 h-14 mx-auto mb-4 text-slate-600" />
              <p className="text-slate-400 font-semibold">No customers found</p>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your search or add a new customer.</p>
              <button
                onClick={() => setShowAdd(true)}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all"
              >
                + Add First Customer
              </button>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
