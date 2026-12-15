import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun, FileText, Plus, Minus, Search, ArrowLeft, Eye, Edit3, Trash2,
  Check, X, ChevronRight, Download, LogOut, Shield, Filter,
  Printer, CreditCard, Calculator
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  useAdminData, OnGridQuotation, SpecificationRow,
  DEFAULT_SPECIFICATIONS, DEFAULT_CLIENT_SCOPE, DEFAULT_TERMS, INDIAN_STATES, FINANCE_PARTNERS
} from '../../contexts/AdminDataContext';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STRUCTURE_OPTIONS = ['Mono Rail', 'GI Angle', 'Aluminium', 'Elevated GI'];
const ROOF_OPTIONS = ['G+1', 'G+2', 'Ground', 'Terrace', 'Shed'];
const PANEL_TYPE_OPTIONS = ['Mono PERC', 'Polycrystalline', 'Bifacial Mono', 'HJT'];

type FormTab = 'details' | 'spec' | 'scope' | 'terms' | 'finance';

function fmt(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── Empty Quotation Form State ───────────────────────────────────────────────

function emptyForm(createdBy: string, createdByRole: string) {
  return {
    date: new Date().toISOString().split('T')[0],
    clientName: '', billAddress: '', representativeName: createdBy,
    representativeNo: '', state: '', city: '', remarks: '',
    meterNo: '', meterUnits: '', unitKW: 0, rate: 0,
    selectStructure: 'Mono Rail', selectRoof: 'G+1',
    structureRoofRate: 0, structureRoofAmount: 0,
    selectPanelType: 'Poly crystalline', panelTypeRate: 0,
    markupAmount: 0, finalAmount: 0,
    totalAmount: 0, amount70: 0, gst5: 0, amount30: 0, gst18: 0, projectAmount: 0,
    annualCapacity: '', status: 'Pending', avgPowerGeneration: '', savingPerUnit: '',
    specifications: DEFAULT_SPECIFICATIONS.map(s => ({ ...s })),
    clientScope: [...DEFAULT_CLIENT_SCOPE],
    termsConditions: [...DEFAULT_TERMS],
    createdBy, createdByRole,
    // Finance
    financeEnabled: false, financePartner: '',
    loanAmount: 0, downPayment: 0, interestRate: 10, tenureMonths: 60, emiAmount: 0,
  };
}

// ─── Auto-calculate fields ────────────────────────────────────────────────────

function recalculate(f: ReturnType<typeof emptyForm>) {
  const unit = Number(f.unitKW) || 0;
  const rate = Number(f.rate) || 0;
  const strRate = Number(f.structureRoofRate) || 0;
  const panelRate = Number(f.panelTypeRate) || 0;
  const markup = Number(f.markupAmount) || 0;

  const structureRoofAmount = unit * strRate;
  const perKWFinal = rate + strRate + panelRate + markup;
  const totalAmount = unit * perKWFinal;
  const amount70 = totalAmount * 0.7;
  const gst5 = amount70 * 0.05;
  const amount30 = totalAmount * 0.3;
  const gst18 = amount30 * 0.18;
  const projectAmount = totalAmount + gst5 + gst18;

  // EMI
  const loan = Number(f.loanAmount) || 0;
  const down = Number(f.downPayment) || 0;
  const principal = Math.max(0, loan - down);
  const r = (Number(f.interestRate) || 0) / 1200;
  const n = Number(f.tenureMonths) || 1;
  const emi = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
  return { ...f, structureRoofAmount, finalAmount: perKWFinal, totalAmount, amount70, gst5, amount30, gst18, projectAmount, emiAmount: isFinite(emi) ? emi : 0 };
}

// ─── Field Component ──────────────────────────────────────────────────────────

function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-yellow-500/60 focus:bg-slate-700 transition-all";
const calcCls = "w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-yellow-400 text-sm font-semibold";

// ─── Quotation Form ───────────────────────────────────────────────────────────

function QuotationForm({ initial, onSave, onCancel, title }: {
  initial: Omit<OnGridQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>;
  onSave: (data: typeof initial) => void;
  onCancel: () => void;
  title: string;
}) {
  const [tab, setTab] = useState<FormTab>('details');
  const [form, setForm] = useState(() => recalculate(initial as any));

  const set = (key: string, val: any) => {
    setForm(prev => recalculate({ ...prev, [key]: val } as any));
  };

  // Specification rows
  const updateSpec = (i: number, field: keyof SpecificationRow, val: string) => {
    setForm(prev => {
      const specs = [...prev.specifications];
      specs[i] = { ...specs[i], [field]: val };
      return { ...prev, specifications: specs };
    });
  };
  const addSpec = () => setForm(prev => ({ ...prev, specifications: [...prev.specifications, { parts: '', make: '', specification: '' }] }));
  const removeSpec = (i: number) => setForm(prev => ({ ...prev, specifications: prev.specifications.filter((_, idx) => idx !== i) }));

  // Client scope rows
  const updateScope = (i: number, val: string) => {
    setForm(prev => { const s = [...prev.clientScope]; s[i] = val; return { ...prev, clientScope: s }; });
  };
  const addScope = () => setForm(prev => ({ ...prev, clientScope: [...prev.clientScope, ''] }));
  const removeScope = (i: number) => setForm(prev => ({ ...prev, clientScope: prev.clientScope.filter((_, idx) => idx !== i) }));

  // Terms rows
  const updateTerm = (i: number, val: string) => {
    setForm(prev => { const t = [...prev.termsConditions]; t[i] = val; return { ...prev, termsConditions: t }; });
  };
  const addTerm = () => setForm(prev => ({ ...prev, termsConditions: [...prev.termsConditions, ''] }));
  const removeTerm = (i: number) => setForm(prev => ({ ...prev, termsConditions: prev.termsConditions.filter((_, idx) => idx !== i) }));

  const tabs: { id: FormTab; label: string }[] = [
    { id: 'details', label: 'Quotation Details' },
    { id: 'spec', label: 'Specification' },
    { id: 'scope', label: 'Client Scope' },
    { id: 'terms', label: 'Terms & Conditions' },
    { id: 'finance', label: '💳 Finance / EMI' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form as any);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center"><Sun className="w-4 h-4 text-white" /></div>
          <h1 className="text-white font-bold text-lg">{title}</h1>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="px-4 py-2 border border-white/10 rounded-lg text-slate-300 hover:bg-white/5 text-sm font-semibold transition-all">
            Back to List
          </button>
          <button type="submit" form="quotation-form" className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-lg hover:from-yellow-400 hover:to-orange-400 text-sm transition-all shadow-lg">
            Submit
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-slate-800/50 flex-shrink-0 overflow-x-auto">
        {tabs.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${
              tab === t.id
                ? 'border-yellow-500 text-yellow-400 bg-yellow-500/5'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Form Content */}
      <form id="quotation-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">

          {/* ── QUOTATION DETAILS ── */}
          {tab === 'details' && (
            <div className="space-y-6">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Field label="Client Name *" className="lg:col-span-2">
                  <input required value={form.clientName} onChange={e => set('clientName', e.target.value)} className={inputCls} placeholder="Client full name" />
                </Field>
                <Field label="Bill Address" className="lg:col-span-2">
                  <input value={form.billAddress} onChange={e => set('billAddress', e.target.value)} className={inputCls} placeholder="Billing address" />
                </Field>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Field label="Representative Name">
                  <input value={form.representativeName} onChange={e => set('representativeName', e.target.value)} className={inputCls} />
                </Field>
                <Field label="Representative No">
                  <input value={form.representativeNo} onChange={e => set('representativeNo', e.target.value)} className={inputCls} placeholder="Phone number" />
                </Field>
                <Field label="State">
                  <select value={form.state} onChange={e => set('state', e.target.value)} className={inputCls}>
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="City">
                  <input value={form.city} onChange={e => set('city', e.target.value)} className={inputCls} placeholder="City" />
                </Field>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Date">
                  <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className={inputCls} />
                </Field>
                <Field label="Remarks">
                  <input value={form.remarks} onChange={e => set('remarks', e.target.value)} className={inputCls} placeholder="Any remarks..." />
                </Field>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-wider">Technical Details</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <Field label="Meter No">
                    <input value={form.meterNo} onChange={e => set('meterNo', e.target.value)} className={inputCls} placeholder="Meter no" />
                  </Field>
                  <Field label="Meter Units">
                    <input value={form.meterUnits} onChange={e => set('meterUnits', e.target.value)} className={inputCls} placeholder="Units" />
                  </Field>
                  <Field label="Unit (KW) *">
                    <input type="number" min={0} step={0.1} required value={form.unitKW || ''} onChange={e => set('unitKW', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="e.g. 5" />
                  </Field>
                  <Field label="Rate (₹/KW) *">
                    <input type="number" min={0} required value={form.rate || ''} onChange={e => set('rate', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="e.g. 55000" />
                  </Field>
                  <Field label="Select Structure">
                    <select value={form.selectStructure} onChange={e => set('selectStructure', e.target.value)} className={inputCls}>
                      {STRUCTURE_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Select Roof">
                    <select value={form.selectRoof} onChange={e => set('selectRoof', e.target.value)} className={inputCls}>
                      {ROOF_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4">
                  <Field label="Structure Roof Rate">
                    <input type="number" min={0} value={form.structureRoofRate || ''} onChange={e => set('structureRoofRate', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="0.00" />
                  </Field>
                  <Field label="Structure Roof Amt">
                    <div className={calcCls}>₹{fmt(form.structureRoofAmount)}</div>
                  </Field>
                  <Field label="Select Panel Type">
                    <select value={form.selectPanelType} onChange={e => set('selectPanelType', e.target.value)} className={inputCls}>
                      {PANEL_TYPE_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Panel Type Rate">
                    <input type="number" min={0} value={form.panelTypeRate || ''} onChange={e => set('panelTypeRate', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="0.00" />
                  </Field>
                  <Field label="Markup Amount">
                    <input type="number" min={0} value={form.markupAmount || ''} onChange={e => set('markupAmount', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="0" />
                  </Field>
                  <Field label="Final Amt (Per KW)">
                    <div className={calcCls}>₹{fmt(form.finalAmount)}</div>
                  </Field>
                </div>
              </div>

              {/* Calculated Summary */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-yellow-500/20 rounded-2xl p-6">
                <h3 className="text-yellow-400 font-bold mb-5 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <FileText className="w-4 h-4" /> Financial Summary (Auto-Calculated)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    { label: 'Total Amount', value: form.totalAmount },
                    { label: 'Amount (70%)', value: form.amount70 },
                    { label: 'GST 5% on 70%', value: form.gst5 },
                    { label: 'Amount (30%)', value: form.amount30 },
                    { label: 'GST 18% on 30%', value: form.gst18 },
                    { label: 'Project Amount', value: form.projectAmount, highlight: true },
                  ].map(({ label, value, highlight }) => (
                    <div key={label} className={`rounded-xl p-3 ${highlight ? 'bg-yellow-500/10 border border-yellow-500/30' : 'bg-white/5'}`}>
                      <p className="text-slate-400 text-xs mb-1">{label}</p>
                      <p className={`font-bold text-sm ${highlight ? 'text-yellow-400' : 'text-white'}`}>₹{fmt(value)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Field label="Annual Capacity">
                  <input value={form.annualCapacity} onChange={e => set('annualCapacity', e.target.value)} className={inputCls} placeholder="e.g. 7200 Units" />
                </Field>
                <Field label="Status">
                  <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                    {['Pending', 'Approved', 'Rejected', 'Under Review'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Avg Power Gen Per KWp">
                  <input value={form.avgPowerGeneration} onChange={e => set('avgPowerGeneration', e.target.value)} className={inputCls} placeholder="e.g. 4 units/day" />
                </Field>
                <Field label="Saving Per Unit">
                  <input value={form.savingPerUnit} onChange={e => set('savingPerUnit', e.target.value)} className={inputCls} placeholder="e.g. ₹8/unit" />
                </Field>
              </div>
            </div>
          )}

          {/* ── SPECIFICATION ── */}
          {tab === 'spec' && (
            <div>
              <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 mb-3">
                {['Parts / Material', 'Make', 'Specification', ''].map(h => (
                  <div key={h} className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">{h}</div>
                ))}
              </div>
              <div className="space-y-3">
                {form.specifications.map((row, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 items-start">
                    <textarea rows={2} value={row.parts} onChange={e => updateSpec(i, 'parts', e.target.value)} className={`${inputCls} resize-none`} placeholder="Parts / Material" />
                    <textarea rows={2} value={row.make} onChange={e => updateSpec(i, 'make', e.target.value)} className={`${inputCls} resize-none`} placeholder="Make / Brand" />
                    <textarea rows={2} value={row.specification} onChange={e => updateSpec(i, 'specification', e.target.value)} className={`${inputCls} resize-none`} placeholder="Specification" />
                    <div className="flex gap-1 pt-1">
                      {i === form.specifications.length - 1 && (
                        <button type="button" onClick={addSpec} className="w-8 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 flex items-center justify-center hover:bg-yellow-500/30 transition-all">
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                      <button type="button" onClick={() => removeSpec(i)} className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all">
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ── CLIENT SCOPE ── */}
          {tab === 'scope' && (
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1 mb-3">Particulars</div>
              <div className="space-y-3">
                {form.clientScope.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-center">
                    <input value={item} onChange={e => updateScope(i, e.target.value)} className={`${inputCls} flex-1`} placeholder="Client scope item..." />
                    <div className="flex gap-1">
                      {i === form.clientScope.length - 1 && (
                        <button type="button" onClick={addScope} className="w-8 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 flex items-center justify-center hover:bg-yellow-500/30 transition-all">
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                      <button type="button" onClick={() => removeScope(i)} className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all">
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ── TERMS & CONDITIONS ── */}
          {tab === 'terms' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-wider">Terms & Conditions</h3>
                <div className="space-y-3">
                  {form.termsConditions.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-center">
                      <input value={item} onChange={e => updateTerm(i, e.target.value)} className={`${inputCls} flex-1`} placeholder="Term / condition..." />
                      <div className="flex gap-1">
                        {i === form.termsConditions.length - 1 && (
                          <button type="button" onClick={addTerm} className="w-8 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 flex items-center justify-center hover:bg-yellow-500/30 transition-all">
                            <Plus className="w-4 h-4" />
                          </button>
                        )}
                        <button type="button" onClick={() => removeTerm(i)} className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all">
                          <Minus className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bank Details */}
              <div>
                <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-wider">Bank Details</h3>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-md">
                  <p className="text-white font-bold text-base mb-3">Bank Details</p>
                  <div className="space-y-1.5 text-sm text-slate-400">
                    <p><span className="text-slate-500">Bank Name:</span> Indusind Bank Ltd</p>
                    <p><span className="text-slate-500">Account Holder Name:</span> KRIISH SOLAR ENERGY PVT LTD</p>
                    <p><span className="text-slate-500">Account Number:</span> 250020122025</p>
                    <p><span className="text-slate-500">IFSC Code:</span> INDB0000032</p>
                    <p><span className="text-slate-500">Branch:</span> BANK MORE , DHANBAD 826001</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* ── FINANCE / EMI ── */}
          {tab === 'finance' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-5">
                <div>
                  <p className="text-white font-semibold">Enable Finance / EMI Option</p>
                  <p className="text-slate-400 text-sm mt-1">Offer EMI facility to your customer.</p>
                </div>
                <button type="button" onClick={() => set('financeEnabled', !form.financeEnabled)}
                  className={`relative w-14 h-7 rounded-full transition-all ${form.financeEnabled ? 'bg-yellow-500' : 'bg-slate-600'}`}>
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all ${form.financeEnabled ? 'left-8' : 'left-1'}`} />
                </button>
              </div>

              {form.financeEnabled && (
                <div className="space-y-5">
                  <Field label="Finance Partner">
                    <select value={form.financePartner} onChange={e => set('financePartner', e.target.value)} className={inputCls}>
                      <option value="">-- Select Partner --</option>
                      {FINANCE_PARTNERS.map(p => <option key={p}>{p}</option>)}
                    </select>
                  </Field>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-5 space-y-4">
                    <h3 className="text-yellow-400 font-bold text-sm uppercase flex items-center gap-2">
                      <CreditCard className="w-4 h-4" /> EMI Calculator
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Loan Amount (₹)"><input type="number" min={0} value={form.loanAmount || ''} onChange={e => set('loanAmount', parseFloat(e.target.value)||0)} className={inputCls} placeholder="e.g. 300000" /></Field>
                      <Field label="Down Payment (₹)"><input type="number" min={0} value={form.downPayment || ''} onChange={e => set('downPayment', parseFloat(e.target.value)||0)} className={inputCls} placeholder="e.g. 50000" /></Field>
                      <Field label="Interest Rate (% p.a.)"><input type="number" min={0} max={50} step={0.1} value={form.interestRate || ''} onChange={e => set('interestRate', parseFloat(e.target.value)||0)} className={inputCls} /></Field>
                      <Field label="Tenure (Months)"><input type="number" min={1} max={360} value={form.tenureMonths || ''} onChange={e => set('tenureMonths', parseInt(e.target.value)||1)} className={inputCls} /></Field>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center">
                        <p className="text-slate-400 text-xs mb-1">Principal</p>
                        <p className="text-yellow-400 font-bold">₹{fmt(Math.max(0, (form.loanAmount||0)-(form.downPayment||0)))}</p>
                      </div>
                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center col-span-2">
                        <p className="text-slate-400 text-xs mb-1 flex items-center justify-center gap-1"><Calculator className="w-3 h-3" /> Monthly EMI</p>
                        <p className="text-yellow-400 font-bold text-2xl">₹{fmt((form as any).emiAmount || 0)}</p>
                        <p className="text-slate-500 text-xs mt-0.5">for {form.tenureMonths} months @ {form.interestRate}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

// ─── View Quotation Modal ──────────────────────────────────────────────────────

function ViewQuotation({ q, onClose }: { q: OnGridQuotation; onClose: () => void }) {
  const printRef = useRef<HTMLDivElement>(null);
  const handlePrint = () => {
    const win = window.open('', '', 'width=900,height=700');
    if (!win) return;
    const fmt = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const baseUrl = window.location.origin;
    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Quotation - ${q.quotationNo}</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    .cover-page { padding: 0; display: flex; flex-direction: column; justify-content: space-between; background: #0f172a; position: relative; overflow: hidden; }
    .cover-bg { position: absolute; inset: 0; background-image: url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop'); background-size: cover; background-position: center; z-index: 1; }
    .cover-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(15,23,42,0.8), rgba(15,23,42,0.95)); z-index: 1; }
    .cover-content { position: relative; z-index: 2; padding: 40px; display: flex; flex-direction: column; height: 100%; justify-content: center; align-items: center; text-align: center; }
    body { font-family: 'Outfit', sans-serif; margin: 0; padding: 0; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @page { size: A4; margin: 0; }
    .page { width: 210mm; min-height: 297mm; padding: 20mm; box-sizing: border-box; position: relative; background: #ffffff; overflow: hidden; }
    @media screen { body { background: #64748b; padding: 40px 0; display: flex; flex-direction: column; align-items: center; gap: 40px; } .page { box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); } }
    @media print { body { background: #fff; padding: 0; display: block; } .page { page-break-after: always; box-shadow: none; margin: 0; } .page:last-child { page-break-after: auto; } }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #facc15; padding-bottom: 15px; margin-bottom: 25px; }
    .header h1 { margin: 0; font-size: 28px; color: #0f172a; font-weight: 800; }
    .header p { margin: 5px 0 0; color: #64748b; font-size: 14px; }
    .header-right { text-align: right; }
    .header-right h2 { margin: 0; font-size: 18px; color: #eab308; }
    .header-right p { margin: 5px 0 0; color: #0f172a; font-weight: 600; }
    .section-title { font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .section-title span { color: #eab308; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin-bottom: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 20px; }
    .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }
    .card-label { font-size: 10px; color: #64748b; text-transform: uppercase; font-weight: 700; margin-bottom: 4px; }
    .card-value { font-size: 13px; font-weight: 700; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 25px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
    th { background: #f1f5f9; color: #475569; font-weight: 700; text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; }
    td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #334155; }
    .total-box { background: #fffbeb; border: 1px solid #fde047; border-radius: 8px; padding: 15px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .total-label { font-size: 14px; font-weight: 700; color: #b45309; margin-bottom: 2px; }
    .total-value { font-size: 22px; font-weight: 800; color: #0f172a; }
    .list-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 20px; }
    ul { margin: 0; padding-left: 18px; }
    li { margin-bottom: 6px; font-size: 11px; color: #334155; line-height: 1.4; }
    .footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 10px; color: #94a3b8; }
    .slide-heading { font-size: 42px; font-weight: 800; color: #0f172a; margin-bottom: 10px; text-align: center; }
    .slide-heading span { color: #f59e0b; }
    .slide-sub { font-size: 16px; color: #64748b; margin-bottom: 40px; text-align: center; }
    .pres-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; width: 100%; text-align: left; margin-top: 20px; max-width: 800px; margin-left: auto; margin-right: auto; }
    .pres-card { background: #ffffff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; border-radius: 16px; padding: 25px; }
    .pres-card-title { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
    .pres-card-title span { color: #f59e0b; }
    .pres-card-desc { font-size: 13px; color: #475569; line-height: 1.6; }
    .pres-icon { width: 48px; height: 48px; background: #fffbeb; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; }
    .pres-icon svg { width: 24px; height: 24px; color: #eab308; }
  </style>
</head>
<body>
  <div class="page cover-page">
    <div class="cover-bg"></div>
    <div class="cover-overlay"></div>
    <div class="cover-content">
      <div style="background: #fff; padding: 20px 40px; border-radius: 16px; margin-bottom: 50px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
        <img src="${baseUrl}/logo.png" alt="Kriish Solar Energy" style="height: 70px; object-fit: contain;" onerror="this.style.display='none'" />
      </div>
      <h2 style="color: #facc15; font-size: 20px; text-transform: uppercase; letter-spacing: 4px; margin: 0 0 15px;">Official Proposal</h2>
      <h1 style="font-size: 56px; color: #fff; margin: 0 0 25px; font-weight: 800; line-height: 1.1;">ON-GRID SOLAR<br>SYSTEM</h1>
      <div style="width: 80px; height: 5px; background: #facc15; margin: 0 auto 40px; border-radius: 5px;"></div>
      
      <div style="background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); padding: 35px 50px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.15); display: inline-block; text-align: center; width: 100%; max-width: 450px;">
        <div style="font-size: 13px; color: #94a3b8; text-transform: uppercase; font-weight: 700; margin-bottom: 8px; letter-spacing: 1px;">Prepared Exclusively For</div>
        <div style="font-size: 28px; color: #fff; font-weight: 700; margin-bottom: 25px;">${q.clientName || 'Valued Client'}</div>
        <div style="display: flex; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; text-align: left;">
          <div>
            <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Quotation Ref</div>
            <div style="font-size: 15px; color: #fff; font-weight: 600;">${q.quotationNo}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Date</div>
            <div style="font-size: 15px; color: #fff; font-weight: 600;">${new Date(q.date).toLocaleDateString('en-IN')}</div>
          </div>
        </div>
      </div>
    </div>
    <div style="position: absolute; bottom: 30px; left: 0; right: 0; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px; z-index: 2; letter-spacing: 1px; text-transform: uppercase;">
      Kriish Solar Energy Private Limited
    </div>
  </div>

  <div class="page">
    <div class="header">
      <div style="display:flex; align-items:center; gap:15px;">
        <img src="${baseUrl}/logo.png" alt="Logo" style="height: 40px; object-fit: contain;" onerror="this.style.display='none'" />
        <div><h1 style="font-size:24px; margin:0; color:#0f172a; font-weight:800;">Kriish Solar Energy</h1><p style="margin:0; color:#64748b; font-size:13px;">Private Limited</p></div>
      </div>
      <div class="header-right"><h2>On-Grid Quotation</h2><p>${q.quotationNo}</p></div>
    </div>
    <div class="section-title">Client <span>Details</span></div>
    <div class="grid-4">
      <div class="card"><div class="card-label">Client Name</div><div class="card-value">${q.clientName || '-'}</div></div>
      <div class="card"><div class="card-label">Date</div><div class="card-value">${new Date(q.date).toLocaleDateString('en-IN')}</div></div>
      <div class="card"><div class="card-label">System Size</div><div class="card-value">${q.unitKW} KW</div></div>
      <div class="card"><div class="card-label">Rate / KW</div><div class="card-value">₹${fmt(q.rate)}</div></div>
      <div class="card"><div class="card-label">Representative</div><div class="card-value">${q.representativeName || '-'}</div></div>
      <div class="card"><div class="card-label">Rep. Phone</div><div class="card-value">${q.representativeNo || '-'}</div></div>
      <div class="card"><div class="card-label">City</div><div class="card-value">${q.city || '-'}</div></div>
      <div class="card"><div class="card-label">State</div><div class="card-value">${q.state || '-'}</div></div>
    </div>
    <div class="section-title">Financial <span>Summary</span></div>
    <div class="grid-3">
      <div class="card"><div class="card-label">Final Per KW Rate</div><div class="card-value">₹${fmt(q.finalAmount)}</div></div>
      <div class="card"><div class="card-label">Total Base Amount</div><div class="card-value">₹${fmt(q.totalAmount)}</div></div>
      <div class="card"><div class="card-label">70% Material Amount</div><div class="card-value">₹${fmt(q.amount70)}</div></div>
      <div class="card"><div class="card-label">GST (5% on Material)</div><div class="card-value">₹${fmt(q.gst5)}</div></div>
      <div class="card"><div class="card-label">30% Installation Amount</div><div class="card-value">₹${fmt(q.amount30)}</div></div>
      <div class="card"><div class="card-label">GST (18% on Install)</div><div class="card-value">₹${fmt(q.gst18)}</div></div>
    </div>
    <div class="total-box">
      <div><div class="total-label">Total Project Value (Incl. GST)</div></div>
      <div><div class="total-value">₹${fmt(q.projectAmount)}</div></div>
    </div>
    ${q.financeEnabled ? `
    <div class="section-title">Finance <span>Details</span></div>
    <div class="grid-4">
      <div class="card"><div class="card-label">Finance Partner</div><div class="card-value">${q.financePartner || '-'}</div></div>
      <div class="card"><div class="card-label">Down Payment</div><div class="card-value">₹${fmt(q.downPayment || 0)}</div></div>
      <div class="card"><div class="card-label">Interest Rate</div><div class="card-value">${q.interestRate}% p.a.</div></div>
      <div class="card"><div class="card-label">Tenure</div><div class="card-value">${q.tenureMonths} months</div></div>
    </div>
    <div class="total-box" style="padding: 10px 15px;">
      <div><div class="total-label" style="font-size: 12px;">Monthly EMI</div></div>
      <div><div class="total-value" style="font-size: 18px;">₹${fmt(q.emiAmount || 0)}</div></div>
    </div>
    ` : ''}
    <div class="footer"><div>Generated on ${new Date().toLocaleDateString('en-IN')}</div><div>Page 1 of 4</div></div>
  </div>

  <div class="page">
    <div class="section-title">System <span>Specifications</span></div>
    <table>
      <thead><tr><th style="width: 30%">Parts / Material</th><th style="width: 25%">Make / Brand</th><th style="width: 45%">Specification</th></tr></thead>
      <tbody>
        ${q.specifications.map(s => `<tr><td style="font-weight:600">${s.parts}</td><td>${s.make}</td><td>${s.specification}</td></tr>`).join('')}
      </tbody>
    </table>
    <div class="grid-2">
      <div>
        <div class="section-title">Client <span>Scope</span></div>
        <div class="list-box" style="min-height: 250px;"><ul>${q.clientScope.map(s => `<li>${s}</li>`).join('')}</ul></div>
      </div>
      <div>
        <div class="section-title">Bank <span>Details</span></div>
        <div class="list-box" style="padding: 0; border: none; background: transparent;">
          <table style="margin-bottom: 0; font-size: 11px; width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569;">
                <th style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-transform: uppercase;">Bank Name</th>
                <th style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-transform: uppercase;">Account Holder Name</th>
                <th style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-transform: uppercase;">Account Number</th>
                <th style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-transform: uppercase;">IFSC Code</th>
                <th style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-transform: uppercase;">Branch</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background: #ffffff;">
                <td style="padding: 10px 12px; border-bottom: none;">Indusind Bank Ltd</td>
                <td style="padding: 10px 12px; border-bottom: none;">KRIISH SOLAR ENERGY PVT LTD</td>
                <td style="padding: 10px 12px; border-bottom: none; font-weight: 700;">250020122025</td>
                <td style="padding: 10px 12px; border-bottom: none; font-weight: 700;">INDB0000032</td>
                <td style="padding: 10px 12px; border-bottom: none;">BANK MORE , DHANBAD 826001</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="section-title">Terms & <span>Conditions</span></div>
        <div class="list-box"><ul style="padding-left: 15px;">${q.termsConditions.slice(0, 5).map(t => `<li>${t}</li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="footer"><div>Generated on ${new Date().toLocaleDateString('en-IN')}</div><div>Page 2 of 4</div></div>
  </div>

  <div class="page" style="display:flex; flex-direction:column; justify-content:center; align-items:center;">
    <div class="slide-heading">Premium <span>Hardware</span></div>
    <div class="slide-sub">We use only top-tier components for maximum durability and efficiency.</div>
    <div class="pres-grid" style="grid-template-columns: 1fr 1fr 1fr; max-width: 900px; gap: 20px;">
      <div class="pres-card">
        <div class="pres-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg></div>
        <div class="pres-card-title">Solar <span>Panels</span></div>
        <div class="pres-card-desc">High efficiency panels (Mono PERC / Polycrystalline). MNRE ALMM Approved for optimal performance.</div>
      </div>
      <div class="pres-card">
        <div class="pres-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg></div>
        <div class="pres-card-title">Solar <span>Inverter</span></div>
        <div class="pres-card-desc">World-class high-efficiency grid-tied inverter systems ensuring maximum power harvesting.</div>
      </div>
      <div class="pres-card">
        <div class="pres-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 10V7a4 4 0 0 1 8 0v3"/><rect x="4" y="10" width="16" height="10" rx="2" ry="2"/><line x1="12" y1="14" x2="12" y2="16"/></svg></div>
        <div class="pres-card-title">BOS & <span>Cables</span></div>
        <div class="pres-card-desc">Premium DC/AC wiring with specialized PVC conduits for superior safety and longevity.</div>
      </div>
    </div>
    <div class="footer"><div>Generated on ${new Date().toLocaleDateString('en-IN')}</div><div>Page 3 of 4</div></div>
  </div>

  <div class="page" style="display:flex; flex-direction:column; justify-content:space-between;">
    <div style="margin-top: 40px;">
      <div class="slide-heading">Safety & <span>Stability</span></div>
      <div class="pres-grid">
        <div class="pres-card">
          <div class="pres-card-title">Robust <span>Structure</span></div>
          <div class="pres-card-desc">Galvanized GI for long life and stability against strong winds and severe weather conditions.</div>
        </div>
        <div class="pres-card">
          <div class="pres-card-title">Maximum <span>Protection</span></div>
          <div class="pres-card-desc">Integrated Lightning Arrester as per MNRE standards and specialized Earthing Pit for maximum safety.</div>
        </div>
      </div>
    </div>
    <div style="margin-top: auto; margin-bottom: 20px; width: 100%; max-width: 800px; margin-left: auto; margin-right: auto;">
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 20px; overflow: hidden; display: flex; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
        <div style="background: #0f172a; padding: 40px 30px; width: 35%; color: #fff; display: flex; flex-direction: column; justify-content: center;">
          <h3 style="margin: 0 0 10px; font-size: 26px; font-weight: 800; color: #fff; line-height: 1.2;">Let's Build Your<br><span style="color: #facc15;">Solar Future.</span></h3>
          <p style="color: #94a3b8; font-size: 13px; margin: 0; line-height: 1.6;">Thank you for considering Kriish Solar Energy for your clean energy needs.</p>
        </div>
        <div style="padding: 25px 30px; width: 65%; display: flex; flex-direction: column; gap: 20px; background: #fff;">
          
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px;">
            <div>
              <div style="font-size: 10px; color: #64748b; text-transform: uppercase; font-weight: 700; margin-bottom: 5px; letter-spacing: 0.5px;">Your Representative</div>
              <div style="font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 4px;">${q.representativeName || '-'}</div>
              <div style="font-size: 13px; color: #475569; font-weight: 600;">📞 ${q.representativeNo || '-'}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 10px; color: #64748b; text-transform: uppercase; font-weight: 700; margin-bottom: 5px; letter-spacing: 0.5px;">Direct Line & Email</div>
              <div style="font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 4px;">+91 82402 72815</div>
              <div style="font-size: 12px; color: #475569; line-height: 1.5;">info@kriishsolar.com<br>sales@kriishsolar.com</div>
            </div>
          </div>
          
          <div>
            <div style="font-size: 10px; color: #64748b; text-transform: uppercase; font-weight: 700; margin-bottom: 6px; letter-spacing: 0.5px;">Headquarters</div>
            <div style="font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 4px;">C/O Kriish Solar Energy Pvt. Ltd.</div>
            <div style="font-size: 12px; color: #64748b; line-height: 1.5;">
              Plot No. 468, Sam Tower, Shastri Nagar, Dhobatand<br>
              Dhanbad, Jharkhand - 826001
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="footer"><div>Generated on ${new Date().toLocaleDateString('en-IN')}</div><div>Page 4 of 4</div></div>
  </div>
</body>
</html>`;
    win.document.write(html);
    win.document.close();
    setTimeout(() => win.print(), 500);
  };
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-4xl my-8 shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-white font-bold text-xl">On-Grid Quotation</h2>
            <p className="text-yellow-400 font-mono text-sm mt-0.5">{q.quotationNo}</p>
          </div>
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              q.status === 'Approved' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
              q.status === 'Rejected' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
              'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
            }`}>{q.status}</span>
            <button onClick={handlePrint} className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/20 border border-yellow-500/30 rounded-lg text-yellow-300 hover:bg-yellow-500/30 transition-all text-sm font-semibold">
              <Printer className="w-4 h-4" /> Print / PDF
            </button>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6" ref={printRef}>
          {/* Header info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Client Name', value: q.clientName },
              { label: 'Date', value: new Date(q.date).toLocaleDateString('en-IN') },
              { label: 'Representative', value: q.representativeName },
              { label: 'Rep. No.', value: q.representativeNo },
              { label: 'City', value: q.city },
              { label: 'State', value: q.state },
              { label: 'System Size', value: `${q.unitKW} KW` },
              { label: 'Rate/KW', value: `₹${fmt(q.rate)}` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/5 rounded-xl p-3">
                <p className="text-slate-400 text-xs">{label}</p>
                <p className="text-white font-semibold text-sm mt-0.5">{value || '—'}</p>
              </div>
            ))}
          </div>

          {/* Financial Summary */}
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-5">
            <h3 className="text-yellow-400 font-bold mb-4 text-sm uppercase">Financial Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { label: 'Per KW (Final)', value: q.finalAmount },
                { label: 'Total Amount', value: q.totalAmount },
                { label: 'Amount 70%', value: q.amount70 },
                { label: 'GST 5%', value: q.gst5 },
                { label: 'Amount 30%', value: q.amount30 },
                { label: 'GST 18%', value: q.gst18 },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/5 rounded-xl p-3">
                  <p className="text-slate-400 text-xs">{label}</p>
                  <p className="text-white font-semibold text-sm">₹{fmt(value)}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 flex items-center justify-between">
              <p className="text-yellow-300 font-semibold">Total Project Amount</p>
              <p className="text-yellow-400 font-bold text-xl">₹{fmt(q.projectAmount)}</p>
            </div>
            {q.financeEnabled && (
              <div className="mt-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
                <p className="text-yellow-300 font-semibold text-sm flex items-center gap-2 mb-3"><CreditCard className="w-4 h-4" /> Finance / EMI Details</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  {q.financePartner && <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Finance Partner</p><p className="text-white font-semibold mt-0.5">{q.financePartner}</p></div>}
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Down Payment</p><p className="text-white font-semibold mt-0.5">₹{fmt(q.downPayment||0)}</p></div>
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Interest Rate</p><p className="text-white font-semibold mt-0.5">{q.interestRate}% p.a.</p></div>
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Tenure</p><p className="text-white font-semibold mt-0.5">{q.tenureMonths} months</p></div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 col-span-2">
                    <p className="text-slate-400 text-xs">Monthly EMI</p>
                    <p className="text-yellow-400 font-bold text-lg mt-0.5">₹{fmt(q.emiAmount||0)}/mo</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-slate-300 font-bold mb-3 text-sm uppercase">Specifications</h3>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead><tr className="bg-white/5">
                  <th className="px-4 py-3 text-left text-slate-400 font-semibold text-xs">Parts / Material</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-semibold text-xs">Make</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-semibold text-xs">Specification</th>
                </tr></thead>
                <tbody className="divide-y divide-white/5">
                  {q.specifications.map((s, i) => (
                    <tr key={i} className="hover:bg-white/3">
                      <td className="px-4 py-3 text-white">{s.parts}</td>
                      <td className="px-4 py-3 text-slate-300">{s.make}</td>
                      <td className="px-4 py-3 text-slate-400">{s.specification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Client Scope */}
          <div>
            <h3 className="text-slate-300 font-bold mb-3 text-sm uppercase">Client Scope</h3>
            <ul className="space-y-2">
              {q.clientScope.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <ChevronRight className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Terms */}
          <div>
            <h3 className="text-slate-300 font-bold mb-3 text-sm uppercase">Terms & Conditions</h3>
            <ul className="space-y-2">
              {q.termsConditions.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-between text-xs text-slate-500 pt-3 border-t border-white/5">
            <span>Created by: {q.createdBy} ({q.createdByRole})</span>
            <span>Date: {new Date(q.createdAt).toLocaleDateString('en-IN')}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function OnGridQuotationPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { onGridQuotations, addOnGridQuotation, updateOnGridQuotation, removeOnGridQuotation } = useAdminData();

  const [view, setView] = useState<'list' | 'add' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingQ, setViewingQ] = useState<OnGridQuotation | null>(null);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  if (!user) return null;

  const filtered = onGridQuotations.filter(q =>
    q.clientName.toLowerCase().includes(search.toLowerCase()) ||
    q.quotationNo.toLowerCase().includes(search.toLowerCase()) ||
    q.representativeName.toLowerCase().includes(search.toLowerCase())
  );

  const editingQ = editingId ? onGridQuotations.find(q => q.id === editingId) : null;

  const handleSaveNew = (data: any) => {
    addOnGridQuotation({ ...data, createdBy: user.name, createdByRole: user.role === 'admin' ? 'Admin' : 'Partner' });
    setView('list');
  };

  const handleSaveEdit = (data: any) => {
    if (editingId) updateOnGridQuotation(editingId, data);
    setView('list');
    setEditingId(null);
  };

  // If showing form
  if (view === 'add') {
    return (
      <QuotationForm
        title="New On-Grid Quotation"
        initial={emptyForm(user.name, user.role === 'admin' ? 'Admin' : 'Partner')}
        onSave={handleSaveNew}
        onCancel={() => setView('list')}
      />
    );
  }

  if (view === 'edit' && editingQ) {
    return (
      <QuotationForm
        title={`Edit Quotation — ${editingQ.quotationNo}`}
        initial={editingQ}
        onSave={handleSaveEdit}
        onCancel={() => { setView('list'); setEditingId(null); }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* View Modal */}
      <AnimatePresence>
        {viewingQ && <ViewQuotation q={viewingQ} onClose={() => setViewingQ(null)} />}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin/dashboard')} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">On Grid Quotation</h1>
              <p className="text-slate-400 text-xs mt-0.5">Manage solar quotations</p>
            </div>
            <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-yellow-300 text-xs font-semibold">
              {onGridQuotations.length} Total
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
              <Shield className="w-4 h-4" />
              {user.name}
            </div>
            <button onClick={() => { logout(); navigate('/admin/login'); }} className="p-2 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-lg transition-colors border border-transparent hover:border-red-500/20">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by client, quotation no, representative…"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <Filter className="w-3.5 h-3.5" />
              Financial Year: 2026-27
            </div>
          </div>
          <button
            onClick={() => setView('add')}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Quotation
          </button>
        </div>

        {/* Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/3">
                  {['Action', 'Date', 'Client Name', 'Quotation No', 'Project Size (KW)', 'Per KW Rate', 'Representative', 'Total Cost', 'Rep. No.', 'Created By', 'Role'].map(h => (
                    <th key={h} className="px-4 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <AnimatePresence>
                  {filtered.map((q, i) => (
                    <motion.tr
                      key={q.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="hover:bg-white/3 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => { setEditingId(q.id); setView('edit'); }} className="w-8 h-8 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center justify-center text-yellow-400 hover:bg-yellow-500/30 transition-all" title="Edit">
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setViewingQ(q)} className="w-8 h-8 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center text-blue-400 hover:bg-blue-500/30 transition-all" title="View">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          {deleteConfirm === q.id ? (
                            <>
                              <button onClick={() => { removeOnGridQuotation(q.id); setDeleteConfirm(null); }} className="w-8 h-8 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-all">
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button onClick={() => setDeleteConfirm(null)} className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-white/10 transition-all">
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <button onClick={() => setDeleteConfirm(q.id)} className="w-8 h-8 bg-red-500/10 border border-red-500/10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-400 transition-all" title="Delete">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{new Date(q.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                      <td className="px-4 py-4"><p className="text-white font-semibold text-sm whitespace-nowrap">{q.clientName}</p></td>
                      <td className="px-4 py-4"><span className="text-yellow-400 font-mono text-sm">{q.quotationNo}</span></td>
                      <td className="px-4 py-4 text-slate-300 text-sm text-center">{q.unitKW}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{fmt(q.finalAmount)}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.representativeName}</td>
                      <td className="px-4 py-4 text-white font-semibold text-sm whitespace-nowrap">₹{fmt(q.projectAmount)}</td>
                      <td className="px-4 py-4 text-slate-400 text-sm">{q.representativeNo}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.createdBy}</td>
                      <td className="px-4 py-4">
                        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">{q.createdByRole}</span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <FileText className="w-14 h-14 mx-auto mb-4 opacity-20" />
              <p className="font-semibold">No quotations found</p>
              <p className="text-sm mt-1">Click "New Quotation" to create your first on-grid quotation.</p>
            </div>
          )}

          {/* Pagination hint */}
          {filtered.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-white/5 text-xs text-slate-500">
              <span>Items per page: 10</span>
              <span>1 – {Math.min(10, filtered.length)} of {filtered.length}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
