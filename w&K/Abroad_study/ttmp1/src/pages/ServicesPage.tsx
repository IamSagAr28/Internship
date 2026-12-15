import { useState } from 'react';
import { LOAN_PROVIDERS } from '../data/constants';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

const SERVICES_LIST = [
  { id: 'loans', icon: '🏦', title: 'Education Loans', color: 'from-blue-500 to-blue-700' },
  { id: 'accommodation', icon: '🏠', title: 'Accommodation', color: 'from-green-500 to-green-700' },
  { id: 'insurance', icon: '🏥', title: 'Health Insurance', color: 'from-red-500 to-red-700' },
  { id: 'forex', icon: '💱', title: 'Forex & Banking', color: 'from-purple-500 to-purple-700' },
  { id: 'banking', icon: '💳', title: 'International Banking', color: 'from-indigo-500 to-indigo-700' },
  { id: 'departure', icon: '✈️', title: 'Pre-Departure Prep', color: 'from-orange-500 to-orange-700' },
];

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeService, setActiveService] = useState('loans');
  const [loanAmount, setLoanAmount] = useState(2500000);
  const [loanTenure, setLoanTenure] = useState(10);
  const [loanRate, setLoanRate] = useState(11);

  const emi = Math.round((loanAmount * (loanRate / 1200) * Math.pow(1 + loanRate / 1200, loanTenure * 12)) / (Math.pow(1 + loanRate / 1200, loanTenure * 12) - 1));
  const totalPayment = emi * loanTenure * 12;
  const totalInterest = totalPayment - loanAmount;

  const formatINR = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)} Lakhs`;
    return `₹${n.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      <div className="bg-[#0B1B3E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Complete Support</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            Student <span className="italic text-[#F59E0B]">Services</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">Everything you need before, during, and after your study abroad journey.</p>
        </div>
      </div>

      {/* Service tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-2">
            {SERVICES_LIST.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveService(s.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${activeService === s.id ? 'bg-[#E84B1A] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <span>{s.icon}</span>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* LOANS */}
        {activeService === 'loans' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-serif text-3xl text-[#0B1B3E] mb-2">Education Loan Guide</h2>
                <p className="text-gray-500">Compare India's top education loan providers and calculate your EMI.</p>
              </div>

              <div className="space-y-4">
                {LOAN_PROVIDERS.map(bank => (
                  <div key={bank.name} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-bold text-[#0B1B3E] text-lg">{bank.name}</h3>
                        <div className="text-gray-400 text-sm">Interest Rate: <span className="text-[#E84B1A] font-bold">{bank.rate}</span></div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-400">Max Loan</div>
                        <div className="font-bold text-[#0B1B3E] text-lg">{bank.max}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {bank.features.map(f => (
                        <span key={f} className="px-2.5 py-1 bg-green-50 text-green-700 text-xs rounded-full font-medium flex items-center gap-1">
                          <span className="text-green-500">✓</span>{f}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-gray-400">Collateral: {bank.collateral} · Processing: {bank.processing}</div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <h3 className="font-bold text-[#0B1B3E] mb-2">💡 Education Loan Tax Benefit</h3>
                <p className="text-gray-600 text-sm">Under Section 80E of Income Tax Act, interest paid on education loans is fully deductible for up to 8 years. This can save you ₹50,000–1,50,000 per year in taxes.</p>
              </div>
            </div>

            {/* EMI Calculator */}
            <div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-32">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-5">💰 EMI Calculator</h3>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">Loan Amount</label>
                      <span className="font-bold text-[#E84B1A]">{formatINR(loanAmount)}</span>
                    </div>
                    <input type="range" min={500000} max={15000000} step={100000} value={loanAmount} onChange={e => setLoanAmount(+e.target.value)} className="w-full" />
                    <div className="flex justify-between text-xs text-gray-300 mt-1"><span>₹5L</span><span>₹1.5 Cr</span></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">Interest Rate</label>
                      <span className="font-bold text-[#E84B1A]">{loanRate}%</span>
                    </div>
                    <input type="range" min={9} max={15} step={0.5} value={loanRate} onChange={e => setLoanRate(+e.target.value)} className="w-full" />
                    <div className="flex justify-between text-xs text-gray-300 mt-1"><span>9%</span><span>15%</span></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">Tenure</label>
                      <span className="font-bold text-[#E84B1A]">{loanTenure} years</span>
                    </div>
                    <input type="range" min={3} max={15} step={1} value={loanTenure} onChange={e => setLoanTenure(+e.target.value)} className="w-full" />
                    <div className="flex justify-between text-xs text-gray-300 mt-1"><span>3 yrs</span><span>15 yrs</span></div>
                  </div>
                </div>

                <div className="mt-5 bg-[#0B1B3E] rounded-xl p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Monthly EMI</span>
                    <span className="text-white font-bold text-lg">{formatINR(emi)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Total Payment</span>
                    <span className="text-white font-semibold">{formatINR(totalPayment)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Total Interest</span>
                    <span className="text-[#F59E0B] font-semibold">{formatINR(totalInterest)}</span>
                  </div>
                </div>

                <button onClick={() => onNavigate('counselling')} className="mt-4 w-full bg-[#E84B1A] text-white font-bold py-3 rounded-xl text-sm">
                  Get Loan Assistance →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ACCOMMODATION */}
        {activeService === 'accommodation' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">Student Accommodation Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { type: 'University Dormitory', icon: '🏛️', pros: ['Cheapest option', 'On-campus convenience', 'Social environment', 'All utilities included'], cons: ['Limited privacy', 'Noisy', 'Book early — limited slots'], cost: '₹3–5 Lakhs/year' },
                { type: 'Private Student Housing', icon: '🏢', pros: ['Modern amenities', 'Bills included', 'Student community', 'Near university'], cons: ['More expensive', 'Usually lease-based', 'Variable quality'], cost: '₹5–8 Lakhs/year' },
                { type: 'Private Rental / Shared', icon: '🏠', pros: ['Most privacy', 'Choose location/flatmates', 'Cheaper if shared', 'Flexible'], cons: ['Manage bills separately', 'Need references', 'Bond/deposit required'], cost: '₹3–7 Lakhs/year' },
              ].map(acc => (
                <div key={acc.type} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
                  <div className="text-3xl mb-3">{acc.icon}</div>
                  <h3 className="font-bold text-[#0B1B3E] text-lg mb-1">{acc.type}</h3>
                  <div className="text-[#E84B1A] font-bold mb-3">{acc.cost}</div>
                  <div className="space-y-1 mb-3">
                    {acc.pros.map(p => <div key={p} className="text-xs text-gray-600 flex gap-1.5"><span className="text-green-500">✓</span>{p}</div>)}
                  </div>
                  <div className="space-y-1">
                    {acc.cons.map(c => <div key={c} className="text-xs text-gray-400 flex gap-1.5"><span className="text-red-400">✗</span>{c}</div>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#0B1B3E] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-xl mb-3">🏠 Accommodation Search Platforms</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Unilodgers', 'Student.com', 'Amber Student', 'Spotahome', 'Rightmove (UK)', 'Domain (AU)', 'PadMapper (CA)', 'WG-Gesucht (DE)'].map(p => (
                  <div key={p} className="bg-white/10 rounded-xl px-3 py-2 text-sm text-center">{p}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INSURANCE */}
        {activeService === 'insurance' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">Health Insurance for Students</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { country: '🇦🇺 Australia', scheme: 'OSHC (Overseas Student Health Cover)', mandatory: true, cost: 'AUD 600–700/year', provider: 'Bupa, Medibank, nib, AHM', covers: 'GP visits, hospital, prescriptions, ambulance' },
                { country: '🇬🇧 UK', scheme: 'NHS via Immigration Health Surcharge', mandatory: true, cost: 'GBP 470/year', provider: 'NHS (Government)', covers: 'Full NHS services — GP, hospital, prescriptions (some fees)' },
                { country: '🇺🇸 USA', scheme: 'University Health Insurance Plan', mandatory: 'Often required', cost: 'USD 2,000–4,000/year', provider: 'Aetna, UnitedHealthcare, BCBS', covers: 'Medical, dental, vision (varies by plan)' },
                { country: '🇨🇦 Canada', scheme: 'Provincial Health + supplemental', mandatory: 'Varies by province', cost: 'CAD 600–1,200/year', provider: 'Manulife, Sun Life, Guard.me', covers: 'Medical care + dental + vision' },
                { country: '🇩🇪 Germany', scheme: 'Gesetzliche Krankenversicherung (GKV)', mandatory: true, cost: '€90–110/month', provider: 'AOK, TK, DAK', covers: 'Comprehensive — doctor, hospital, dental basics' },
                { country: '🇮🇪 Ireland', scheme: 'SUSI + Private Insurance', mandatory: 'Recommended', cost: '€350–600/year', provider: 'VHI, Laya Healthcare, Irish Life', covers: 'GP, hospital, dental' },
              ].map(ins => (
                <div key={ins.country} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-[#0B1B3E]">{ins.country}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${ins.mandatory === true ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}>
                      {ins.mandatory === true ? 'Mandatory' : typeof ins.mandatory === 'string' ? ins.mandatory : 'Recommended'}
                    </span>
                  </div>
                  <div className="font-medium text-gray-700 text-sm mb-1">{ins.scheme}</div>
                  <div className="text-[#E84B1A] font-bold mb-2">{ins.cost}</div>
                  <div className="text-xs text-gray-500 mb-1"><span className="font-medium">Provider:</span> {ins.provider}</div>
                  <div className="text-xs text-gray-500"><span className="font-medium">Covers:</span> {ins.covers}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOREX */}
        {activeService === 'forex' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">Forex & Money Transfer Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-4">Best Money Transfer Options</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Wise (TransferWise)', rate: 'Mid-market rate', fee: '0.5–1.5%', speed: '1–2 days', best: 'Best overall' },
                    { name: 'Western Union', rate: '1–3% markup', fee: 'Fixed fee', speed: 'Minutes–hours', best: 'Urgent transfers' },
                    { name: 'Remitly', rate: '0–2% markup', fee: 'Zero on first transfer', speed: 'Minutes–days', best: 'First-time users' },
                    { name: 'Bank Wire Transfer', rate: '2–4% markup', fee: '₹500–2,000', speed: '3–5 days', best: 'Large amounts' },
                    { name: 'Niyo/ISIC Card', rate: 'Near mid-market', fee: 'Zero fees abroad', speed: 'Instant', best: 'Daily expenses' },
                  ].map(opt => (
                    <div key={opt.name} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl">
                      <div>
                        <div className="font-medium text-[#0B1B3E] text-sm">{opt.name}</div>
                        <div className="text-xs text-gray-400">{opt.fee} · {opt.speed}</div>
                      </div>
                      <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">{opt.best}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-4">Germany Blocked Account</h3>
                <div className="bg-[#0B1B3E] rounded-xl p-4 text-white mb-4">
                  <div className="text-sm text-white/70">Required amount</div>
                  <div className="text-3xl font-bold">€11,208</div>
                  <div className="text-xs text-white/50 mt-1">For 2024 visa applications (€934 × 12 months)</div>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    'Fintiba — fastest setup (2–3 days)',
                    'Expatrio — lowest fee (€4.90/month)',
                    'Deutsche Bank — traditional option',
                    'Coracle — includes insurance bundle',
                  ].map(opt => (
                    <div key={opt} className="flex gap-2 text-gray-600">
                      <span className="text-[#E84B1A]">→</span>{opt}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BANKING */}
        {activeService === 'banking' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">International Banking for Students</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { country: '🇦🇺 Australia', banks: ['Commonwealth Bank', 'ANZ', 'Westpac'], tips: 'Open before you arrive online. CBA has good student accounts.' },
                { country: '🇬🇧 UK', banks: ['Monzo', 'Starling', 'HSBC Student'], tips: 'Monzo/Starling are easiest to open. HSBC requires in-person visit.' },
                { country: '🇺🇸 USA', banks: ['Bank of America', 'Chase', 'Citibank'], tips: 'Need SSN or ITIN. Some banks accept student visa + I-20.' },
                { country: '🇨🇦 Canada', banks: ['TD Bank', 'RBC', 'Scotiabank'], tips: 'Most banks offer free student accounts. TD is most Indian-student friendly.' },
                { country: '🇩🇪 Germany', banks: ['N26', 'DKB', 'Deutsche Bank'], tips: 'N26 is fully online and English-friendly. Perfect for expats.' },
                { country: '🇮🇪 Ireland', banks: ['Bank of Ireland', 'AIB', 'Revolut'], tips: 'Revolut is easiest for international students. BOI has good student account.' },
              ].map(b => (
                <div key={b.country} className="bg-white rounded-2xl p-5 border border-gray-100 card-lift">
                  <h3 className="font-bold text-[#0B1B3E] mb-2">{b.country}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {b.banks.map(bank => (
                      <span key={bank} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">{bank}</span>
                    ))}
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed">{b.tips}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRE-DEPARTURE */}
        {activeService === 'departure' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">Pre-Departure Checklist</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: '📄 Documents',
                  items: ['Passport + visa copies (multiple)', 'University offer letter / CoE', 'Academic transcripts', 'IELTS score card', 'Health insurance policy', 'Bank statements', 'Vaccination records', 'Emergency contact list'],
                },
                {
                  title: '💰 Financial',
                  items: ['Carry USD/GBP/AUD 1,500–2,000 as cash', 'Forex card loaded and tested', 'Indian credit/debit card (Visa/Mastercard)', 'Education loan sanction letter', ' 3 months expenses in accessible account', 'Set up online banking'],
                },
                {
                  title: '🏠 Accommodation',
                  items: ['Accommodation confirmed and paid', 'Check-in details confirmed', 'Bedding/kitchen essentials list ready', 'Short-term hotel booking if needed', 'Grocery stores near accommodation identified', 'Public transport routes researched'],
                },
                {
                  title: '✈️ Travel',
                  items: ['Return flights booked (if required for visa)', 'Airport pickup arranged', 'Travel insurance purchased', 'Check baggage allowance (30–40kg for students)', 'Download offline Google Maps', 'Local SIM card plan researched'],
                },
              ].map(section => (
                <div key={section.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">{section.title}</h3>
                  <div className="space-y-2">
                    {section.items.map(item => (
                      <label key={item} className="flex items-start gap-2.5 cursor-pointer group">
                        <input type="checkbox" className="mt-0.5 accent-[#E84B1A]" />
                        <span className="text-sm text-gray-600 group-hover:text-[#0B1B3E] transition-colors">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
