import { useState } from 'react';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const serviceDetails = {
  loans: {
    title: 'Education Loans',
    icon: '💰',
    desc: 'Finance your overseas education with competitive interest rates and flexible repayment terms from India\'s top banks.',
    providers: [
      { name: 'SBI Scholar Loan', rate: '8.95% p.a.', limit: '₹1.5 Cr', collateral: '> ₹7.5L', features: ['No processing fee for premier institutes', 'Tax benefit under 80E', 'Moratorium period available'] },
      { name: 'HDFC Credila', rate: '10.5% p.a.', limit: '₹1 Cr', collateral: 'Case-by-case', features: ['Doorstep service', 'Fast approval (7 days)', 'Part disbursement available'] },
      { name: 'Avanse Financial', rate: '11% p.a.', limit: '₹75L', collateral: 'Optional', features: ['100% tuition + living costs', 'Online process', 'Co-applicant optional'] },
      { name: 'MPOWER Financing', rate: '13% p.a.', limit: '₹40L', collateral: 'None required', features: ['No collateral, no co-signer', 'US/Canada universities', 'US dollar disbursement'] },
    ]
  },
  accommodation: {
    title: 'Accommodation',
    icon: '🏠',
    desc: 'Find safe and comfortable housing options near your university, from campus dormitories to private apartments.',
    providers: [
      { name: 'University Halls (On-Campus)', rate: '₹30K–60K/month', limit: 'Limited availability', collateral: 'Apply early', features: ['Safest option', 'Utilities included', 'Community support'] },
      { name: 'Purpose-Built Student Accommodation', rate: '₹35K–80K/month', limit: 'Major cities only', collateral: 'Deposit required', features: ['Modern facilities', 'Bills included', 'Student community'] },
      { name: 'Private Flat/House Share', rate: '₹20K–50K/month', limit: 'Flexible', collateral: '1-2 months deposit', features: ['More independence', 'Lower cost', 'Flexible terms'] },
      { name: 'Homestay', rate: '₹25K–45K/month', limit: 'Host family', collateral: 'None', features: ['Cultural immersion', 'Meals often included', 'Safe and supervised'] },
    ]
  },
  insurance: {
    title: 'Health Insurance',
    icon: '🏥',
    desc: 'Mandatory and recommended health insurance options for international students studying abroad.',
    providers: [
      { name: 'OSHC (Australia)', rate: '₹1,200–2,000/month', limit: 'Mandatory', collateral: 'Required for visa', features: ['Full medical cover', 'Hospital + pharmacy', 'Mental health included'] },
      { name: 'NHS Surcharge (UK)', rate: '₹2,100/year', limit: 'Mandatory', collateral: 'Paid with visa', features: ['Full NHS access', 'All treatments covered', 'No additional premium'] },
      { name: 'Care First Student', rate: '₹800–1,500/month', limit: 'Optional', collateral: 'Recommended for USA/Canada', features: ['Emergency coverage', 'Repatriation', 'Telemedicine'] },
    ]
  },
  forex: {
    title: 'Forex & Banking',
    icon: '💱',
    desc: 'Send money abroad, manage forex cards, and set up international banking for a seamless financial transition.',
    providers: [
      { name: 'Niyo Global Card', rate: '0% forex markup', limit: 'Up to ₹10L/year', collateral: 'None', features: ['Zero forex fees', 'Free ATM withdrawals', 'Multi-currency'] },
      { name: 'Wise (formerly TransferWise)', rate: '0.4–0.7%', limit: 'Unlimited', collateral: 'None', features: ['Best exchange rates', 'Fast transfers', 'Multiple currencies'] },
      { name: 'Thomas Cook Forex Card', rate: '0–2%', limit: 'Up to $25,000', collateral: 'RBI limit applies', features: ['Multi-currency card', 'Emergency assistance', 'ATM withdrawals'] },
      { name: 'ICICI Bank Student Savings', rate: 'Standard rates', limit: 'As per RBI LRS', collateral: 'None', features: ['Dedicated student account', 'Online remittance', 'FD for admission fee'] },
    ]
  },
};

export default function Services({ navigate }: Props) {
  const [activeTab, setActiveTab] = useState<keyof typeof serviceDetails>('loans');

  const service = serviceDetails[activeTab];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">Complete Student Support</p>
          <h1 className="font-display text-5xl text-white font-bold mb-4">Student <span className="italic text-[#e8a735]">Services</span></h1>
          <p className="text-white/60 max-w-xl mx-auto">Everything you need from education loans to accommodation — we support your journey every step of the way.</p>
        </div>
      </section>

      {/* Service tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto py-2">
          {Object.entries(serviceDetails).map(([key, s]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as keyof typeof serviceDetails)}
              className={`px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition-colors ${
                activeTab === key ? 'bg-[#0b1437] text-white' : 'text-[#0b1437]/60 hover:text-[#0b1437] hover:bg-gray-50'
              }`}
            >
              {s.icon} {s.title}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">{service.icon} {service.title}</h2>
          <p className="text-[#0b1437]/60 max-w-2xl">{service.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {service.providers.map((p, i) => (
            <div key={i} className="bg-white border-2 border-gray-100 rounded-2xl p-6 card-hover hover:border-[#e8a735]/50">
              <h3 className="font-display text-[#0b1437] font-bold text-xl mb-3">{p.name}</h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  ['Interest / Fee', p.rate],
                  ['Limit', p.limit],
                  ['Collateral', p.collateral],
                ].map(([label, value]) => (
                  <div key={label} className="bg-[#f5f0e8] rounded-xl p-2.5 text-center">
                    <div className="font-bold text-[#0b1437] text-sm">{value}</div>
                    <div className="text-[#0b1437]/50 text-xs mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
              <ul className="space-y-1.5 mb-4">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#0b1437]/70">
                    <span className="text-[#e8a735]">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('counselling')} className="w-full py-2.5 bg-[#0b1437] text-white text-sm font-bold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                Get Assistance →
              </button>
            </div>
          ))}
        </div>

        {/* Additional services grid */}
        <div className="mt-12">
          <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-6">More Pre-Departure Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '📋', title: 'Document Apostille', desc: 'HRD attested documents for study abroad' },
              { icon: '✈️', title: 'Flight Booking', desc: 'Discounted student fares with flexible dates' },
              { icon: '📱', title: 'SIM Card Guidance', desc: 'Best prepaid plans for international students' },
              { icon: '👔', title: 'Orientation Program', desc: 'Pre-departure briefing & alumni connects' },
              { icon: '🏦', title: 'Blocked Account (Germany)', desc: 'Set up your Sperrkonto for German visa' },
              { icon: '📦', title: 'Baggage & Shipping', desc: 'Guidance on excess baggage & courier services' },
              { icon: '🎓', title: 'Alumni Network', desc: 'Connect with KiAspireAbroad alumni abroad' },
              { icon: '🛡️', title: 'Travel Insurance', desc: 'Comprehensive coverage for the journey' },
            ].map(s => (
              <div key={s.title} className="bg-[#f5f0e8] rounded-2xl p-4 text-center card-hover cursor-pointer" onClick={() => navigate('counselling')}>
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="font-semibold text-[#0b1437] text-sm mb-1">{s.title}</div>
                <div className="text-[#0b1437]/50 text-xs">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
