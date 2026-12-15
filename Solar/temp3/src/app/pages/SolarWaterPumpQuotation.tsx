import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText, Plus, Minus, Search, ArrowLeft, Eye, Edit3, Trash2,
  Check, X, LogOut, Shield, Filter, Droplets, Printer, Download,
  CreditCard, Calculator, DollarSign, ChevronDown
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  useAdminData, SolarWaterPumpQuotation, SpecificationRow, FinancialItem,
  DEFAULT_SWP_SPECS, DEFAULT_SWP_FINANCIAL, DEFAULT_TERMS, SWP_OPTIONS, INDIAN_STATES, FINANCE_PARTNERS
} from '../../contexts/AdminDataContext';

// ─── Constants ────────────────────────────────────────────────────────────────

type FormTab = 'details' | 'spec' | 'financial' | 'terms' | 'finance';

function fmt(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── Empty form ───────────────────────────────────────────────────────────────

function emptyForm(createdBy: string, createdByRole: string) {
  return {
    date: new Date().toISOString().split('T')[0],
    clientName: '', billAddress: '',
    representativeName: createdBy, representativeNo: '',
    state: '', city: '', remarks: '',
    selectSolarWaterPump: '1 HP',
    meterHeadValue: '',
    cost: 0,
    markupAmount: 0,
    totalAmount: 0, gst89: 0, projectAmount: 0,
    status: '',
    specifications: DEFAULT_SWP_SPECS.map(s => ({ ...s })),
    financialItems: DEFAULT_SWP_FINANCIAL.map(f => ({ ...f })),
    systemInformation: '', delivery: '',
    termsConditions: [...DEFAULT_TERMS],
    createdBy, createdByRole,
    // Finance
    financeEnabled: false,
    financePartner: '',
    loanAmount: 0,
    downPayment: 0,
    interestRate: 10,
    tenureMonths: 60,
    emiAmount: 0,
  };
}

// ─── Recalculate ──────────────────────────────────────────────────────────────

function recalculate(f: ReturnType<typeof emptyForm>) {
  const cost = Number(f.cost) || 0;
  const markup = Number(f.markupAmount) || 0;
  const totalAmount = cost + markup;
  const gst89 = totalAmount * 0.089;
  const projectAmount = totalAmount + gst89;
  // EMI calculation
  const loan = Number(f.loanAmount) || 0;
  const down = Number(f.downPayment) || 0;
  const principal = Math.max(0, loan - down);
  const r = (Number(f.interestRate) || 0) / 1200; // monthly rate
  const n = Number(f.tenureMonths) || 1;
  const emi = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
  return { ...f, totalAmount, gst89, projectAmount, emiAmount: isFinite(emi) ? emi : 0 };
}

// ─── Shared styles ────────────────────────────────────────────────────────────

const inputCls = "w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500/60 focus:bg-slate-700 transition-all";
const calcCls = "w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-teal-400 text-sm font-semibold";

function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

// ─── Quotation Form ───────────────────────────────────────────────────────────

function QuotationForm({ initial, onSave, onCancel, title }: {
  initial: Omit<SolarWaterPumpQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>;
  onSave: (data: typeof initial) => void;
  onCancel: () => void;
  title: string;
}) {
  const [tab, setTab] = useState<FormTab>('details');
  const [form, setForm] = useState(() => recalculate(initial as any));

  const set = (key: string, val: any) => setForm(prev => recalculate({ ...prev, [key]: val } as any));

  // Spec rows
  const updateSpec = (i: number, field: keyof SpecificationRow, val: string) =>
    setForm(prev => { const s = [...prev.specifications]; s[i] = { ...s[i], [field]: val }; return { ...prev, specifications: s }; });
  const addSpec = () => setForm(prev => ({ ...prev, specifications: [...prev.specifications, { parts: '', make: '', specification: '' }] }));
  const removeSpec = (i: number) => setForm(prev => ({ ...prev, specifications: prev.specifications.filter((_, idx) => idx !== i) }));

  // Financial rows
  const updateFin = (i: number, field: keyof FinancialItem, val: string) =>
    setForm(prev => { const f = [...prev.financialItems]; f[i] = { ...f[i], [field]: val }; return { ...prev, financialItems: f }; });
  const addFin = () => setForm(prev => ({ ...prev, financialItems: [...prev.financialItems, { description: '', quantity: '' }] }));
  const removeFin = (i: number) => setForm(prev => ({ ...prev, financialItems: prev.financialItems.filter((_, idx) => idx !== i) }));

  // Terms rows
  const updateTerm = (i: number, val: string) =>
    setForm(prev => { const t = [...prev.termsConditions]; t[i] = val; return { ...prev, termsConditions: t }; });
  const addTerm = () => setForm(prev => ({ ...prev, termsConditions: [...prev.termsConditions, ''] }));
  const removeTerm = (i: number) => setForm(prev => ({ ...prev, termsConditions: prev.termsConditions.filter((_, idx) => idx !== i) }));

  const tabs: { id: FormTab; label: string }[] = [
    { id: 'details', label: 'Quotation Details' },
    { id: 'spec', label: 'Specification' },
    { id: 'financial', label: 'Financial' },
    { id: 'terms', label: 'Terms & Conditions' },
    { id: 'finance', label: '💳 Finance / EMI' },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-lg flex items-center justify-center">
            <Droplets className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-white font-bold text-lg">{title}</h1>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="px-4 py-2 border border-white/10 rounded-lg text-slate-300 hover:bg-white/5 text-sm font-semibold transition-all">Back to List</button>
          <button type="submit" form="swp-form" className="px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold rounded-lg hover:from-teal-400 hover:to-cyan-400 text-sm transition-all shadow-lg">Submit</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-slate-800/50 flex-shrink-0 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.id} type="button" onClick={() => setTab(t.id)}
            className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${tab === t.id ? 'border-teal-500 text-teal-400 bg-teal-500/5' : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <form id="swp-form" onSubmit={e => { e.preventDefault(); onSave(form as any); }} className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6">

          {/* ── QUOTATION DETAILS ── */}
          {tab === 'details' && (
            <div className="space-y-5">
              {/* Client + Bill Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Client Name *">
                  <input required value={form.clientName} onChange={e => set('clientName', e.target.value)} className={inputCls} placeholder="Client full name" />
                </Field>
                <Field label="Bill Address">
                  <input value={form.billAddress} onChange={e => set('billAddress', e.target.value)} className={inputCls} placeholder="Billing address" />
                </Field>
              </div>

              {/* Rep + State + City */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Field label="Representative Name">
                  <input value={form.representativeName} onChange={e => set('representativeName', e.target.value)} className={inputCls} />
                </Field>
                <Field label="Representative No">
                  <input value={form.representativeNo} onChange={e => set('representativeNo', e.target.value)} className={inputCls} placeholder="Phone number" />
                </Field>
                <Field label="State">
                  <select value={form.state} onChange={e => set('state', e.target.value)} className={inputCls}>
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="City">
                  <input value={form.city} onChange={e => set('city', e.target.value)} className={inputCls} placeholder="City" />
                </Field>
              </div>

              {/* Remarks */}
              <Field label="Remarks">
                <input value={form.remarks} onChange={e => set('remarks', e.target.value)} className={inputCls} placeholder="Any remarks..." />
              </Field>

              {/* Pump System Fields */}
              <div className="border-t border-white/10 pt-5">
                <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-wider">Pump System & Pricing</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <Field label="Select Solar Water Pump *" className="col-span-2 md:col-span-1 lg:col-span-2">
                    <select required value={form.selectSolarWaterPump} onChange={e => set('selectSolarWaterPump', e.target.value)} className={inputCls}>
                      {SWP_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Meter Head Value">
                    <input value={form.meterHeadValue} onChange={e => set('meterHeadValue', e.target.value)} className={inputCls} placeholder="e.g. 30 MTR" />
                  </Field>
                  <Field label="Cost (₹) *">
                    <input type="number" min={0} required value={form.cost || ''} onChange={e => set('cost', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="e.g. 150000" />
                  </Field>
                  <Field label="Markup Amount (₹)">
                    <input type="number" min={0} value={form.markupAmount || ''} onChange={e => set('markupAmount', parseFloat(e.target.value) || 0)} className={inputCls} placeholder="0" />
                  </Field>
                  <Field label="Total Amount">
                    <div className={calcCls}>₹{fmt(form.totalAmount)}</div>
                  </Field>
                  <Field label="GST (8.9%)">
                    <div className={calcCls}>₹{fmt(form.gst89)}</div>
                  </Field>
                </div>
              </div>

              {/* Project Amount + Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border border-teal-500/20 rounded-2xl p-5">
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Total Project Amount</p>
                  <p className="text-teal-400 font-bold text-2xl">₹{fmt(form.projectAmount)}</p>
                  <p className="text-slate-500 text-xs mt-1">Cost + Markup + GST 8.9%</p>
                </div>
                <Field label="Status">
                  <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                    <option value="">-- Select --</option>
                    {['Pending', 'Approved', 'Rejected', 'Under Review'].map(s => <option key={s}>{s}</option>)}
                  </select>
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
                        <button type="button" onClick={addSpec} className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 text-teal-400 flex items-center justify-center hover:bg-teal-500/30 transition-all">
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

          {/* ── FINANCIAL ── */}
          {tab === 'financial' && (
            <div>
              <div className="grid grid-cols-[1fr_1fr_auto] gap-3 mb-3">
                {['Item Description', 'Quantity', ''].map(h => (
                  <div key={h} className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">{h}</div>
                ))}
              </div>
              <div className="space-y-3">
                {form.financialItems.map((row, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center">
                    <input value={row.description} onChange={e => updateFin(i, 'description', e.target.value)} className={inputCls} placeholder="Item description" />
                    <input value={row.quantity} onChange={e => updateFin(i, 'quantity', e.target.value)} className={inputCls} placeholder="e.g. 3 or 1 set" />
                    <div className="flex gap-1">
                      {i === form.financialItems.length - 1 && (
                        <button type="button" onClick={addFin} className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 text-teal-400 flex items-center justify-center hover:bg-teal-500/30 transition-all">
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                      <button type="button" onClick={() => removeFin(i)} className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all">
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ── TERMS ── */}
          {tab === 'terms' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Field label="System Information">
                  <input value={form.systemInformation} onChange={e => set('systemInformation', e.target.value)} className={inputCls} placeholder="System info..." />
                </Field>
                <Field label="Delivery">
                  <input value={form.delivery} onChange={e => set('delivery', e.target.value)} className={inputCls} placeholder="Delivery details..." />
                </Field>
              </div>

              <div>
                <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-wider">Terms & Conditions</h3>
                <div className="space-y-3">
                  {form.termsConditions.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 items-center">
                      <input value={item} onChange={e => updateTerm(i, e.target.value)} className={`${inputCls} flex-1`} placeholder="Term / condition..." />
                      <div className="flex gap-1">
                        {i === form.termsConditions.length - 1 && (
                          <button type="button" onClick={addTerm} className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 text-teal-400 flex items-center justify-center hover:bg-teal-500/30 transition-all">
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
          )}
          {/* ── FINANCE / EMI ── */}
          {tab === 'finance' && (
            <div className="space-y-6">
              {/* Enable Finance Toggle */}
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-5">
                <div>
                  <p className="text-white font-semibold">Enable Finance / EMI Option</p>
                  <p className="text-slate-400 text-sm mt-1">Offer loan / EMI facility to your customer through a finance partner.</p>
                </div>
                <button
                  type="button"
                  onClick={() => set('financeEnabled', !form.financeEnabled)}
                  className={`relative w-14 h-7 rounded-full transition-all duration-300 ${form.financeEnabled ? 'bg-teal-500' : 'bg-slate-600'}`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300 ${form.financeEnabled ? 'left-8' : 'left-1'}`} />
                </button>
              </div>

              {form.financeEnabled && (
                <div className="space-y-5">
                  {/* Finance Partner */}
                  <Field label="Finance Partner">
                    <select value={form.financePartner} onChange={e => set('financePartner', e.target.value)} className={inputCls}>
                      <option value="">-- Select Partner --</option>
                      {FINANCE_PARTNERS.map(p => <option key={p}>{p}</option>)}
                    </select>
                  </Field>

                  {/* Loan Details */}
                  <div className="bg-teal-500/5 border border-teal-500/20 rounded-2xl p-5 space-y-4">
                    <h3 className="text-teal-400 font-bold text-sm uppercase flex items-center gap-2">
                      <CreditCard className="w-4 h-4" /> Loan & EMI Calculator
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Total Loan Amount (₹)">
                        <input type="number" min={0} value={form.loanAmount || ''}
                          onChange={e => set('loanAmount', parseFloat(e.target.value) || 0)}
                          className={inputCls} placeholder={`e.g. ${Math.round(form.projectAmount)}`} />
                      </Field>
                      <Field label="Down Payment (₹)">
                        <input type="number" min={0} value={form.downPayment || ''}
                          onChange={e => set('downPayment', parseFloat(e.target.value) || 0)}
                          className={inputCls} placeholder="e.g. 50000" />
                      </Field>
                      <Field label="Interest Rate (% p.a.)">
                        <input type="number" min={0} max={50} step={0.1} value={form.interestRate || ''}
                          onChange={e => set('interestRate', parseFloat(e.target.value) || 0)}
                          className={inputCls} placeholder="e.g. 10.5" />
                      </Field>
                      <Field label="Tenure (Months)">
                        <input type="number" min={1} max={360} value={form.tenureMonths || ''}
                          onChange={e => set('tenureMonths', parseInt(e.target.value) || 1)}
                          className={inputCls} placeholder="e.g. 60" />
                      </Field>
                    </div>

                    {/* EMI Result */}
                    <div className="grid grid-cols-3 gap-3 mt-2">
                      <div className="bg-teal-500/10 border border-teal-500/30 rounded-xl p-4 text-center">
                        <p className="text-slate-400 text-xs mb-1">Principal</p>
                        <p className="text-teal-400 font-bold text-lg">₹{fmt(Math.max(0, (form.loanAmount || 0) - (form.downPayment || 0)))}</p>
                      </div>
                      <div className="bg-teal-500/10 border border-teal-500/30 rounded-xl p-4 text-center col-span-2">
                        <p className="text-slate-400 text-xs mb-1 flex items-center justify-center gap-1"><Calculator className="w-3 h-3" /> Monthly EMI</p>
                        <p className="text-teal-400 font-bold text-2xl">₹{fmt(form.emiAmount || 0)}</p>
                        <p className="text-slate-500 text-xs mt-1">for {form.tenureMonths} months @ {form.interestRate}% p.a.</p>
                      </div>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-slate-300 text-sm font-semibold mb-2">Repayment Summary</p>
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div>
                          <p className="text-slate-400">Total Amount Payable</p>
                          <p className="text-white font-semibold mt-0.5">₹{fmt((form.emiAmount || 0) * (form.tenureMonths || 0))}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Total Interest</p>
                          <p className="text-red-400 font-semibold mt-0.5">₹{fmt(Math.max(0, ((form.emiAmount || 0) * (form.tenureMonths || 0)) - Math.max(0, (form.loanAmount || 0) - (form.downPayment || 0))))}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Down Payment</p>
                          <p className="text-green-400 font-semibold mt-0.5">₹{fmt(form.downPayment || 0)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Finance Partner Note */}
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
                    <p className="text-yellow-300 text-xs font-semibold mb-1">Note on Finance Integration</p>
                    <p className="text-slate-400 text-xs">EMI values shown are indicative. Final rates and terms are subject to approval by the selected finance partner. Customer's eligibility and documentation may vary.</p>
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

// ─── View Modal ───────────────────────────────────────────────────────────────

function ViewQuotation({ q, onClose }: { q: SolarWaterPumpQuotation; onClose: () => void }) {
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
    .cover-bg { position: absolute; inset: 0; background-image: url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop'); background-size: cover; background-position: center; opacity: 0.3; z-index: 1; mix-blend-mode: luminosity; }
    .cover-content { position: relative; z-index: 2; padding: 50px; display: flex; flex-direction: column; height: 100%; box-sizing: border-box; }
    body { font-family: 'Outfit', sans-serif; margin: 0; padding: 0; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @page { size: A4; margin: 0; }
    .page { width: 210mm; min-height: 297mm; padding: 20mm; box-sizing: border-box; position: relative; background: #ffffff; overflow: hidden; }
    @media screen { body { background: #64748b; padding: 40px 0; display: flex; flex-direction: column; align-items: center; gap: 40px; } .page { box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); } }
    @media print { body { background: #fff; padding: 0; display: block; } .page { page-break-after: always; box-shadow: none; margin: 0; } .page:last-child { page-break-after: auto; } }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #14b8a6; padding-bottom: 15px; margin-bottom: 25px; }
    .header h1 { margin: 0; font-size: 28px; color: #0f172a; font-weight: 800; }
    .header p { margin: 5px 0 0; color: #64748b; font-size: 14px; }
    .header-right { text-align: right; }
    .header-right h2 { margin: 0; font-size: 18px; color: #14b8a6; }
    .header-right p { margin: 5px 0 0; color: #0f172a; font-weight: 600; }
    .section-title { font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .section-title span { color: #14b8a6; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 20px; }
    .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }
    .card-label { font-size: 10px; color: #64748b; text-transform: uppercase; font-weight: 700; margin-bottom: 4px; }
    .card-value { font-size: 13px; font-weight: 700; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 25px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
    th { background: #f1f5f9; color: #475569; font-weight: 700; text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; }
    td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #334155; }
    .total-box { background: #f0fdfa; border: 1px solid #5eead4; border-radius: 8px; padding: 15px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .total-label { font-size: 14px; font-weight: 700; color: #0f766e; margin-bottom: 2px; }
    .total-value { font-size: 22px; font-weight: 800; color: #0f172a; }
    .list-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 20px; }
    ul { margin: 0; padding-left: 18px; }
    li { margin-bottom: 6px; font-size: 11px; color: #334155; line-height: 1.4; }
    .footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 10px; color: #94a3b8; }
    .slide-heading { font-size: 42px; font-weight: 800; color: #0f172a; margin-bottom: 10px; text-align: center; }
    .slide-heading span { color: #14b8a6; }
    .slide-sub { font-size: 16px; color: #64748b; margin-bottom: 40px; text-align: center; }
    .pres-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; width: 100%; text-align: left; margin-top: 20px; max-width: 800px; margin-left: auto; margin-right: auto; }
    .pres-card { background: #ffffff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; border-radius: 16px; padding: 25px; }
    .pres-card-title { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
    .pres-card-title span { color: #14b8a6; }
    .pres-card-desc { font-size: 13px; color: #475569; line-height: 1.6; }
    .pres-icon { width: 48px; height: 48px; background: #f0fdfa; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; }
    .pres-icon svg { width: 24px; height: 24px; color: #14b8a6; }
  </style>
</head>
<body>
  <div class="page cover-page">
    <div class="cover-bg"></div>
    <div class="cover-content">
      <img src="${baseUrl}/logo.png" alt="Kriish Solar Energy" style="max-height: 80px; margin-bottom: auto; align-self: flex-start; object-fit: contain;" onerror="this.style.display='none'" />
      <div style="margin-top: auto; margin-bottom: 40px;">
        <h1 style="font-size: 48px; color: #fff; margin: 0 0 10px; font-weight: 800; line-height: 1.1;">SOLAR WATER PUMP<br><span style="color: #14b8a6;">QUOTATION</span></h1>
        <p style="font-size: 20px; color: #cbd5e1; margin: 0 0 30px;">Empowering your agricultural needs with clean energy.</p>
        <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 25px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.2); display: inline-block;">
          <div style="font-size: 12px; color: #94a3b8; text-transform: uppercase; font-weight: 700; margin-bottom: 5px;">Prepared For</div>
          <div style="font-size: 24px; color: #fff; font-weight: 700; margin-bottom: 15px;">${q.clientName || 'Valued Client'}</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
              <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase;">Quotation No.</div>
              <div style="font-size: 15px; color: #fff; font-weight: 600;">${q.quotationNo}</div>
            </div>
            <div>
              <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase;">Date</div>
              <div style="font-size: 15px; color: #fff; font-weight: 600;">${new Date(q.date).toLocaleDateString('en-IN')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="page">
    <div class="header">
      <div style="display:flex; align-items:center; gap:15px;">
        <img src="${baseUrl}/logo.png" alt="Logo" style="height: 40px; object-fit: contain;" onerror="this.style.display='none'" />
        <div><h1 style="font-size:24px; margin:0; color:#0f172a; font-weight:800;">Kriish Solar Energy</h1><p style="margin:0; color:#64748b; font-size:13px;">Private Limited</p></div>
      </div>
      <div class="header-right"><h2>Water Pump Quotation</h2><p>${q.quotationNo}</p></div>
    </div>
    <div class="section-title">Client <span>Details</span></div>
    <div class="grid-4">
      <div class="card"><div class="card-label">Client Name</div><div class="card-value">${q.clientName || '-'}</div></div>
      <div class="card"><div class="card-label">Date</div><div class="card-value">${new Date(q.date).toLocaleDateString('en-IN')}</div></div>
      <div class="card"><div class="card-label">Pump System</div><div class="card-value">${q.selectSolarWaterPump}</div></div>
      <div class="card"><div class="card-label">Meter Head</div><div class="card-value">${q.meterHeadValue || '-'}</div></div>
      <div class="card"><div class="card-label">Representative</div><div class="card-value">${q.representativeName || '-'}</div></div>
      <div class="card"><div class="card-label">Rep. Phone</div><div class="card-value">${q.representativeNo || '-'}</div></div>
      <div class="card"><div class="card-label">City</div><div class="card-value">${q.city || '-'}</div></div>
      <div class="card"><div class="card-label">State</div><div class="card-value">${q.state || '-'}</div></div>
    </div>
    <div class="section-title">Financial <span>Summary</span></div>
    <div class="grid-4">
      <div class="card"><div class="card-label">Base Cost</div><div class="card-value">₹${fmt(q.cost)}</div></div>
      <div class="card"><div class="card-label">Markup Amount</div><div class="card-value">₹${fmt(q.markupAmount || 0)}</div></div>
      <div class="card"><div class="card-label">Total Amount</div><div class="card-value">₹${fmt(q.totalAmount)}</div></div>
      <div class="card"><div class="card-label">GST (8.9%)</div><div class="card-value">₹${fmt(q.gst89)}</div></div>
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
    
    <div class="section-title">Financial <span>Items</span></div>
    <table>
      <thead><tr><th style="width: 70%">Item Description</th><th style="width: 30%">Quantity</th></tr></thead>
      <tbody>
        ${q.financialItems?.map(f => `<tr><td style="font-weight:600">${f.description}</td><td>${f.quantity}</td></tr>`).join('') || ''}
      </tbody>
    </table>

    <div class="grid-2">
      <div>
        <div class="section-title">Additional <span>Info</span></div>
        <div class="list-box">
          <div style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">System Information</div>
          <div style="font-size: 12px; margin-bottom: 12px; color: #475569;">${q.systemInformation || 'Standard'}</div>
          <div style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">Delivery</div>
          <div style="font-size: 12px; color: #475569;">${q.delivery || 'Standard'}</div>
        </div>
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
      </div>
      <div>
        <div class="section-title">Terms & <span>Conditions</span></div>
        <div class="list-box"><ul style="padding-left: 15px;">${q.termsConditions.slice(0, 8).map(t => `<li>${t}</li>`).join('')}</ul></div>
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
        <div class="pres-card-title">Pump <span>Controller</span></div>
        <div class="pres-card-desc">Advanced solar pump controllers ensuring smooth operation and maximum water output.</div>
      </div>
      <div class="pres-card">
        <div class="pres-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 10V7a4 4 0 0 1 8 0v3"/><rect x="4" y="10" width="16" height="10" rx="2" ry="2"/><line x1="12" y1="14" x2="12" y2="16"/></svg></div>
        <div class="pres-card-title">BOS & <span>Cables</span></div>
        <div class="pres-card-desc">Premium submersible cables and DC/AC wiring with specialized conduits for durability.</div>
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
          <h3 style="margin: 0 0 10px; font-size: 26px; font-weight: 800; color: #fff; line-height: 1.2;">Let's Build Your<br><span style="color: #14b8a6;">Solar Future.</span></h3>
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
    setTimeout(() => { win.print(); }, 500);
  };
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-4xl my-8 shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-white font-bold text-xl">Solar Water Pump Quotation</h2>
            <p className="text-teal-400 font-mono text-sm mt-0.5">{q.quotationNo}</p>
          </div>
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              q.status === 'Approved' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
              q.status === 'Rejected' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
              'bg-teal-500/20 text-teal-300 border-teal-500/30'
            }`}>{q.status || 'Pending'}</span>
            <button onClick={handlePrint} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded-lg text-teal-300 hover:bg-teal-500/30 transition-all text-sm font-semibold">
              <Printer className="w-4 h-4" /> Print / PDF
            </button>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="p-6 space-y-6" ref={printRef}>
          {/* Print Header */}
          <div className="hidden print:block mb-6">
            <h1 style={{color:'#0d9488'}}>Kriish Solar Energy Pvt. Ltd.</h1>
            <p>Solar Water Pump Quotation — {q.quotationNo}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Client Name', value: q.clientName },
              { label: 'Date', value: new Date(q.date).toLocaleDateString('en-IN') },
              { label: 'Pump System', value: q.selectSolarWaterPump },
              { label: 'Meter Head', value: q.meterHeadValue },
              { label: 'City', value: q.city },
              { label: 'State', value: q.state },
              { label: 'Representative', value: q.representativeName },
              { label: 'Rep. No.', value: q.representativeNo },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/5 rounded-xl p-3">
                <p className="text-slate-400 text-xs">{label}</p>
                <p className="text-white font-semibold text-sm mt-0.5">{value || '—'}</p>
              </div>
            ))}
          </div>

          {/* Financial */}
          <div className="bg-teal-500/5 border border-teal-500/20 rounded-2xl p-5">
            <h3 className="text-teal-400 font-bold mb-4 text-sm uppercase">Financial Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Base Cost', value: q.cost },
                { label: 'Markup', value: q.markupAmount },
                { label: 'Total Amount', value: q.totalAmount },
                { label: 'GST 8.9%', value: q.gst89 },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/5 rounded-xl p-3">
                  <p className="text-slate-400 text-xs">{label}</p>
                  <p className="text-white font-semibold text-sm">₹{fmt(value)}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 bg-teal-500/10 border border-teal-500/30 rounded-xl p-4 flex items-center justify-between">
              <p className="text-teal-300 font-semibold">Total Project Amount</p>
              <p className="text-teal-400 font-bold text-xl">₹{fmt(q.projectAmount)}</p>
            </div>
            {/* Finance / EMI Info */}
            {q.financeEnabled && (
              <div className="mt-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
                <p className="text-yellow-300 font-semibold text-sm flex items-center gap-2 mb-3"><CreditCard className="w-4 h-4" /> Finance / EMI Details</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  {q.financePartner && <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Finance Partner</p><p className="text-white font-semibold mt-0.5">{q.financePartner}</p></div>}
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Down Payment</p><p className="text-white font-semibold mt-0.5">₹{fmt(q.downPayment || 0)}</p></div>
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Interest Rate</p><p className="text-white font-semibold mt-0.5">{q.interestRate}% p.a.</p></div>
                  <div className="bg-white/5 rounded-lg p-3"><p className="text-slate-400 text-xs">Tenure</p><p className="text-white font-semibold mt-0.5">{q.tenureMonths} months</p></div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 col-span-2">
                    <p className="text-slate-400 text-xs">Monthly EMI</p>
                    <p className="text-yellow-400 font-bold text-lg mt-0.5">₹{fmt(q.emiAmount || 0)}/mo</p>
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
                  <th className="px-4 py-3 text-left text-slate-400 text-xs font-semibold">Parts / Material</th>
                  <th className="px-4 py-3 text-left text-slate-400 text-xs font-semibold">Make</th>
                  <th className="px-4 py-3 text-left text-slate-400 text-xs font-semibold">Specification</th>
                </tr></thead>
                <tbody className="divide-y divide-white/5">
                  {q.specifications.map((s, i) => (
                    <tr key={i}><td className="px-4 py-3 text-white">{s.parts}</td><td className="px-4 py-3 text-slate-300">{s.make}</td><td className="px-4 py-3 text-slate-400">{s.specification}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Financial Items */}
          <div>
            <h3 className="text-slate-300 font-bold mb-3 text-sm uppercase">Financial Items</h3>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead><tr className="bg-white/5">
                  <th className="px-4 py-3 text-left text-slate-400 text-xs font-semibold">Item Description</th>
                  <th className="px-4 py-3 text-left text-slate-400 text-xs font-semibold">Quantity</th>
                </tr></thead>
                <tbody className="divide-y divide-white/5">
                  {q.financialItems.map((f, i) => (
                    <tr key={i}><td className="px-4 py-3 text-white">{f.description}</td><td className="px-4 py-3 text-slate-300">{f.quantity}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Terms */}
          <div>
            {(q.systemInformation || q.delivery) && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                {q.systemInformation && <div className="bg-white/5 rounded-xl p-3"><p className="text-slate-400 text-xs mb-1">System Information</p><p className="text-white text-sm">{q.systemInformation}</p></div>}
                {q.delivery && <div className="bg-white/5 rounded-xl p-3"><p className="text-slate-400 text-xs mb-1">Delivery</p><p className="text-white text-sm">{q.delivery}</p></div>}
              </div>
            )}
            <h3 className="text-slate-300 font-bold mb-3 text-sm uppercase">Terms & Conditions</h3>
            <ul className="space-y-2">
              {q.termsConditions.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />{t}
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

export function SolarWaterPumpQuotationPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { solarWaterPumpQuotations, addSolarWaterPumpQuotation, updateSolarWaterPumpQuotation, removeSolarWaterPumpQuotation } = useAdminData();

  const [view, setView] = useState<'list' | 'add' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingQ, setViewingQ] = useState<SolarWaterPumpQuotation | null>(null);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  if (!user) return null;

  const filtered = solarWaterPumpQuotations.filter(q =>
    q.clientName.toLowerCase().includes(search.toLowerCase()) ||
    q.quotationNo.toLowerCase().includes(search.toLowerCase()) ||
    q.representativeName.toLowerCase().includes(search.toLowerCase())
  );

  const editingQ = editingId ? solarWaterPumpQuotations.find(q => q.id === editingId) : null;

  const handleSaveNew = (data: any) => {
    addSolarWaterPumpQuotation({ ...data, createdBy: user.name, createdByRole: user.role === 'admin' ? 'Admin' : 'Partner' });
    setView('list');
  };
  const handleSaveEdit = (data: any) => {
    if (editingId) updateSolarWaterPumpQuotation(editingId, data);
    setView('list'); setEditingId(null);
  };

  if (view === 'add') {
    return <QuotationForm title="New Solar Water Pump Quotation" initial={emptyForm(user.name, user.role === 'admin' ? 'Admin' : 'Partner') as any} onSave={handleSaveNew} onCancel={() => setView('list')} />;
  }
  if (view === 'edit' && editingQ) {
    return <QuotationForm title={`Edit — ${editingQ.quotationNo}`} initial={editingQ} onSave={handleSaveEdit} onCancel={() => { setView('list'); setEditingId(null); }} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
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
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Solar Water Pump Quotation</h1>
              <p className="text-slate-400 text-xs mt-0.5">Manage pump quotations</p>
            </div>
            <span className="px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-teal-300 text-xs font-semibold">
              {solarWaterPumpQuotations.length} Total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400"><Shield className="w-4 h-4" />{user.name}</div>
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
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by client, quotation no, representative…"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 transition-all text-sm" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <Filter className="w-3.5 h-3.5" /> Financial Year: 2026-27
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              Month: {new Date().toLocaleString('default', { month: 'short' })}
            </div>
          </div>
          <button onClick={() => setView('add')}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold rounded-xl hover:from-teal-400 hover:to-cyan-400 transition-all shadow-lg text-sm whitespace-nowrap">
            <Plus className="w-4 h-4" /> New Quotation
          </button>
        </div>

        {/* Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/3">
                  {['Action', 'Date', 'Client Name', 'Quotation No', 'Project Size HP', 'Per HP Rate (Final Amount)', 'Representative Name', 'Representative No', 'Created By', 'Location', 'Status'].map(h => (
                    <th key={h} className="px-4 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <AnimatePresence>
                  {filtered.map((q, i) => (
                    <motion.tr key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.03 }} className="hover:bg-white/3 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => { setEditingId(q.id); setView('edit'); }} className="w-8 h-8 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center justify-center text-yellow-400 hover:bg-yellow-500/30 transition-all" title="Edit">
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setViewingQ(q)} className="w-8 h-8 bg-teal-500/20 border border-teal-500/30 rounded-lg flex items-center justify-center text-teal-400 hover:bg-teal-500/30 transition-all" title="View">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          {deleteConfirm === q.id ? (
                            <>
                              <button onClick={() => { removeSolarWaterPumpQuotation(q.id); setDeleteConfirm(null); }} className="w-8 h-8 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-all"><Check className="w-3.5 h-3.5" /></button>
                              <button onClick={() => setDeleteConfirm(null)} className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 transition-all"><X className="w-3.5 h-3.5" /></button>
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
                      <td className="px-4 py-4"><span className="text-teal-400 font-mono text-sm">{q.quotationNo}</span></td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.selectSolarWaterPump}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">₹{fmt(q.cost)}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.representativeName}</td>
                      <td className="px-4 py-4 text-slate-400 text-sm">{q.representativeNo}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.createdBy}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm whitespace-nowrap">{q.city}{q.state ? `, ${q.state}` : ''}</td>
                      <td className="px-4 py-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                          q.status === 'Approved' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
                          q.status === 'Rejected' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                          'bg-teal-500/20 text-teal-300 border-teal-500/30'
                        }`}>{q.status || 'Pending'}</span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <Droplets className="w-14 h-14 mx-auto mb-4 opacity-20" />
              <p className="font-semibold">No Record Found</p>
              <p className="text-sm mt-1">Click "New Quotation" to create your first solar water pump quotation.</p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-white/5 text-xs text-slate-500">
              <span>Items per page: 10</span>
              <span>{Math.min(10, filtered.length)} of {filtered.length}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
