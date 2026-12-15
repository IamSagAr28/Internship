import { useState } from 'react';
import { DESTINATIONS } from '../data/constants';

interface DestinationPageProps {
  countryId: string;
  onNavigate: (page: string) => void;
}

export default function DestinationPage({ countryId, onNavigate }: DestinationPageProps) {
  const dest = DESTINATIONS.find(d => d.id === countryId) || DESTINATIONS[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'universities' | 'visa' | 'costs' | 'faq'>('overview');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'universities', label: 'Top Universities' },
    { id: 'visa', label: 'Visa & Admission' },
    { id: 'costs', label: 'Costs & Scholarships' },
    { id: 'faq', label: 'FAQs' },
  ] as const;

  const costBreakdown = [
    { label: 'Tuition Fees', range: dest.avgTuition, icon: '📚' },
    { label: 'Accommodation', range: countryId === 'uk' ? '₹5–8 Lakhs/year' : '₹4–6 Lakhs/year', icon: '🏠' },
    { label: 'Food & Groceries', range: '₹2–3 Lakhs/year', icon: '🍽️' },
    { label: 'Transport', range: '₹0.8–1.5 Lakhs/year', icon: '🚌' },
    { label: 'Health Insurance', range: '₹0.5–1.2 Lakhs/year', icon: '🏥' },
    { label: 'Personal & Misc', range: '₹1–2 Lakhs/year', icon: '🛍️' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={dest.heroImage} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B3E]/90 to-[#0B1B3E]/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full pt-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">{dest.flag}</span>
              <div>
                <div className="section-label text-[#F59E0B] mb-1">Study in</div>
                <h1 className="font-serif text-4xl md:text-5xl text-white">{dest.name}</h1>
              </div>
            </div>
            <p className="text-white/75 text-lg max-w-lg">{dest.tagline}</p>
            <div className="flex flex-wrap gap-4 mt-5">
              <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-xl text-white text-sm"><span className="text-[#F59E0B] font-bold">{dest.universities}</span> Universities</div>
              <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-xl text-white text-sm"><span className="text-[#F59E0B] font-bold">{dest.workHours}</span> work allowed</div>
              <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-xl text-white text-sm">📅 Intake: {dest.intakes.join(' & ')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Other destinations quick nav */}
      <div className="bg-white border-b border-gray-100 sticky top-[88px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-2">
            <span className="text-gray-400 text-xs mr-2 whitespace-nowrap">Other destinations:</span>
            {DESTINATIONS.filter(d => d.id !== countryId).map(d => (
              <button
                key={d.id}
                onClick={() => nav(`destination-${d.id}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-orange-50 text-xs font-medium text-gray-600 hover:text-[#E84B1A] whitespace-nowrap transition-colors"
              >
                <span>{d.flag}</span>
                <span>{d.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-[128px] z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-6 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#E84B1A] text-[#E84B1A]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Highlight banner */}
              <div className="bg-[#0B1B3E] text-white rounded-2xl p-6 flex items-center gap-4">
                <div className="w-14 h-14 bg-[#E84B1A] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">✈️</div>
                <div>
                  <div className="font-bold text-lg">{dest.highlight}</div>
                  <div className="text-white/60 text-sm mt-0.5">Key advantage for Indian students</div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-5 text-center border border-gray-100">
                  <div className="text-3xl font-bold text-[#E84B1A]">{dest.stats.ranked}</div>
                  <div className="text-gray-500 text-xs mt-1">QS World Top 50</div>
                </div>
                <div className="bg-white rounded-2xl p-5 text-center border border-gray-100">
                  <div className="text-3xl font-bold text-[#E84B1A]">{dest.stats.students}</div>
                  <div className="text-gray-500 text-xs mt-1">International Students</div>
                </div>
                <div className="bg-white rounded-2xl p-5 text-center border border-gray-100">
                  <div className="text-3xl font-bold text-[#E84B1A]">{dest.stats.acceptance}</div>
                  <div className="text-gray-500 text-xs mt-1">Avg Acceptance Rate</div>
                </div>
              </div>

              {/* Top courses */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">Popular Courses in {dest.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {dest.topCourses.map(c => (
                    <button key={c} onClick={() => nav('universities')} className="px-4 py-2 bg-[#0B1B3E]/5 hover:bg-[#E84B1A] hover:text-white text-[#0B1B3E] text-sm font-medium rounded-full transition-colors">
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scholarship list */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">Top Scholarships</h3>
                <div className="space-y-3">
                  {dest.scholarship.map(s => (
                    <div key={s} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                      <span className="text-xl">🏆</span>
                      <span className="font-medium text-[#0B1B3E] text-sm">{s}</span>
                      <button onClick={() => nav('scholarships')} className="ml-auto text-[#E84B1A] text-xs font-semibold">Learn more →</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-52">
                <div className="font-bold text-[#0B1B3E] text-lg mb-4">Quick Facts</div>
                <div className="space-y-4">
                  {[
                    { label: 'Avg Tuition', value: dest.avgTuition, icon: '💰' },
                    { label: 'Living Costs', value: dest.living, icon: '🏠' },
                    { label: 'Work Rights', value: dest.workHours, icon: '💼' },
                    { label: 'PR Pathway', value: dest.pr, icon: '🛂' },
                    { label: 'IELTS Min.', value: dest.ielts.min, icon: '📝' },
                    { label: 'Intakes', value: dest.intakes.join(', '), icon: '📅' },
                  ].map(f => (
                    <div key={f.label} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>{f.icon}</span>
                        <span>{f.label}</span>
                      </div>
                      <span className="font-semibold text-[#0B1B3E] text-sm text-right">{f.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-3">
                  <button onClick={() => nav('counselling')} className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-semibold py-3 rounded-xl text-sm transition-colors">
                    Get Free Counselling
                  </button>
                  <button onClick={() => nav('universities')} className="w-full border border-[#0B1B3E] text-[#0B1B3E] font-semibold py-3 rounded-xl text-sm hover:bg-[#0B1B3E] hover:text-white transition-colors">
                    Browse Universities
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* UNIVERSITIES TAB */}
        {activeTab === 'universities' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#0B1B3E]">Top Universities in {dest.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {dest.topUnis.map((uni, i) => (
                <div key={uni} className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4 card-lift">
                  <div className="w-12 h-12 rounded-full bg-[#0B1B3E] flex items-center justify-center text-white font-bold flex-shrink-0">
                    #{i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[#0B1B3E]">{uni}</div>
                    <div className="text-gray-400 text-sm">{dest.name}</div>
                  </div>
                  <button onClick={() => nav('universities')} className="text-[#E84B1A] text-sm font-semibold hover:underline">
                    Apply →
                  </button>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => nav('universities')} className="bg-[#0B1B3E] text-white font-semibold px-8 py-3.5 rounded-full text-sm">
                Browse All Universities →
              </button>
            </div>
          </div>
        )}

        {/* VISA TAB */}
        {activeTab === 'visa' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-5">Student Visa — {dest.visa.name}</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Visa Type', value: dest.visa.name },
                    { label: 'Processing Time', value: dest.visa.processing },
                    { label: 'Visa Fee', value: dest.visa.cost },
                    { label: 'IELTS Requirement', value: dest.ielts.preferred },
                  ].map(item => (
                    <div key={item.label} className="flex items-start justify-between gap-3 pb-3 border-b border-gray-50 last:border-0">
                      <span className="text-gray-500 text-sm">{item.label}</span>
                      <span className="font-semibold text-[#0B1B3E] text-sm text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-5">Admission Process</h3>
                <div className="space-y-4">
                  {[
                    'Submit online application with academic documents',
                    'Receive Conditional Offer Letter from university',
                    'Accept offer and pay tuition deposit',
                    'Receive Unconditional Offer / CoE',
                    'Apply for Student Visa with financial proof',
                    'Receive visa approval and book flights',
                    'Pre-departure orientation and checklist',
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#E84B1A] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-gray-600 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-[#0B1B3E] rounded-2xl p-6 text-white sticky top-52">
                <h3 className="font-bold text-xl mb-4">Documents Required</h3>
                <div className="space-y-3">
                  {[
                    'Valid passport (6 months+ validity)',
                    'Offer letter / CoE from university',
                    'Academic transcripts (10th, 12th, Graduation)',
                    'English proficiency test scores (IELTS/TOEFL)',
                    'Financial proof (bank statements, loan sanction)',
                    'Statement of Purpose',
                    'Recommendation Letters (2–3)',
                    'Passport-size photographs',
                    'Health insurance / medical certificates',
                    'Work experience letter (if applicable)',
                  ].map(doc => (
                    <div key={doc} className="flex items-center gap-2.5 text-sm text-white/75">
                      <span className="text-green-400">✓</span>
                      {doc}
                    </div>
                  ))}
                </div>
                <button onClick={() => nav('counselling')} className="mt-6 w-full bg-[#E84B1A] text-white font-semibold py-3 rounded-xl text-sm">
                  Get Visa Help
                </button>
              </div>
            </div>
          </div>
        )}

        {/* COSTS TAB */}
        {activeTab === 'costs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-5">
              <h2 className="font-serif text-3xl text-[#0B1B3E]">Cost of Studying in {dest.name}</h2>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] mb-5">Annual Cost Breakdown</h3>
                <div className="space-y-4">
                  {costBreakdown.map(item => (
                    <div key={item.label} className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-gray-700 text-sm font-medium">{item.label}</span>
                      </div>
                      <span className="font-bold text-[#0B1B3E] text-sm">{item.range}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="font-bold text-[#0B1B3E]">Total Estimated Cost</span>
                    <span className="font-bold text-[#E84B1A] text-lg">{dest.living}</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <h3 className="font-bold text-[#0B1B3E] mb-3">💡 Save with Scholarships</h3>
                <p className="text-gray-600 text-sm mb-4">Students who apply through kiaspireaabroad secure on average ₹8–15 Lakhs in scholarships and financial aid.</p>
                <button onClick={() => nav('scholarships')} className="bg-[#E84B1A] text-white font-semibold px-5 py-2.5 rounded-full text-sm">
                  Find Scholarships →
                </button>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#0B1B3E] mb-4">Education Loan Options</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['HDFC Credila', 'Avanse', 'Auxilo', 'SBI', 'Axis Bank', 'ICICI Bank'].map(bank => (
                    <button key={bank} onClick={() => nav('services')} className="p-3 rounded-xl border border-gray-100 hover:border-[#E84B1A] text-sm font-medium text-gray-600 hover:text-[#E84B1A] transition-colors text-left">
                      🏦 {bank}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-[#0B1B3E] rounded-2xl p-6 text-white">
                <h3 className="font-bold text-xl mb-4">Scholarship Summary</h3>
                <div className="space-y-4">
                  {dest.scholarship.map(s => (
                    <div key={s} className="p-3 bg-white/8 rounded-xl">
                      <div className="font-medium text-sm">{s}</div>
                      <div className="text-white/50 text-xs mt-1">Government-funded</div>
                    </div>
                  ))}
                </div>
                <button onClick={() => nav('scholarships')} className="mt-5 w-full bg-[#F59E0B] text-[#0B1B3E] font-bold py-3 rounded-xl text-sm">
                  Find All Scholarships
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FAQ TAB */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl space-y-4">
            <h2 className="font-serif text-3xl text-[#0B1B3E] mb-6">Frequently Asked Questions</h2>
            {dest.faq.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-semibold text-[#0B1B3E] text-sm">{item.q}</span>
                  <span className={`text-[#E84B1A] text-xl flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4">
                    {item.a}
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-[#E84B1A] rounded-2xl p-6 text-white text-center mt-8">
              <div className="font-bold text-lg mb-2">Have more questions?</div>
              <p className="text-white/80 text-sm mb-4">Our counsellors are ready to answer all your questions about studying in {dest.name}.</p>
              <button onClick={() => nav('counselling')} className="bg-white text-[#E84B1A] font-bold px-6 py-2.5 rounded-full text-sm">
                Ask Our Experts
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="bg-white border-t border-gray-100 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-[#0B1B3E] text-lg">Start your journey to {dest.name} today</div>
            <div className="text-gray-500 text-sm">Free counselling · Application support · Visa help · Scholarship guidance</div>
          </div>
          <button onClick={() => nav('counselling')} className="bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold px-8 py-3.5 rounded-full text-sm transition-colors flex-shrink-0">
            Book Free Counselling →
          </button>
        </div>
      </div>
    </div>
  );
}
