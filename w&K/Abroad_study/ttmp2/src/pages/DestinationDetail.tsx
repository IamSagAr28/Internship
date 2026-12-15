import { useState } from 'react';
import { destinations, universities } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
  params: Record<string, string>;
}

export default function DestinationDetail({ navigate, params }: Props) {
  const [activeTab, setActiveTab] = useState('overview');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const dest = destinations.find(d => d.id === params.id) || destinations[0];
  const destUniversities = universities.filter(u => u.country === dest.name || (dest.name === 'United Kingdom' && u.country === 'UK') || (dest.name === 'United States' && u.country === 'USA'));

  const tabs = ['overview', 'universities', 'visa', 'costs', 'faqs'];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[480px] flex items-end">
        <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1437]/95 via-[#0b1437]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 w-full">
          <button onClick={() => navigate('destinations')} className="flex items-center gap-2 text-white/50 text-sm mb-4 hover:text-white transition-colors">
            ← All Destinations
          </button>
          <div className="flex items-end gap-6">
            <span className="text-6xl">{dest.flag}</span>
            <div>
              <p className="text-[#e8a735] font-medium text-sm mb-1">{dest.tagline}</p>
              <h1 className="font-display text-5xl md:text-6xl text-white font-bold">Study in {dest.name}</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 mt-6">
            {[
              ['🎓', dest.universities + ' Universities'],
              ['👥', dest.students + ' Int\'l Students'],
              ['💰', 'Tuition: ' + dest.avgTuition],
              ['🏠', 'Living: ' + dest.livingCost],
              ['🗣️', dest.language],
            ].map(([icon, text]) => (
              <div key={text as string} className="flex items-center gap-2 text-white/80 text-sm">
                <span>{icon}</span><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky tabs */}
      <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'text-[#e8a735] border-b-2 border-[#e8a735]'
                    : 'text-[#0b1437]/60 hover:text-[#0b1437]'
                }`}
              >
                {tab === 'faqs' ? 'FAQs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-4 gold-underline">Overview</h2>
                  <p className="text-[#0b1437]/70 leading-relaxed">{dest.overview}</p>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-4">Education System</h3>
                  <p className="text-[#0b1437]/70 leading-relaxed">{dest.educationSystem}</p>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-4">Why Study in {dest.name}?</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {dest.highlights.map(h => (
                      <div key={h} className="flex items-start gap-3 p-4 bg-[#f5f0e8] rounded-xl">
                        <span className="text-[#e8a735] text-lg">✓</span>
                        <span className="text-[#0b1437]/80 text-sm">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-4">Popular Courses</h3>
                  <div className="flex flex-wrap gap-2">
                    {dest.popularCourses.map(c => (
                      <button key={c} onClick={() => navigate('courses')} className="px-4 py-2 bg-[#0b1437] text-white text-sm rounded-full hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-4">Admission Process</h3>
                  <div className="space-y-3">
                    {dest.admissionProcess.map((step, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-[#e8a735] text-[#0b1437] font-bold text-sm flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </div>
                        <span className="text-[#0b1437]/80 text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'universities' && (
              <div>
                <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 gold-underline">Top Universities</h2>
                {dest.topUniversities.map((name, i) => (
                  <div key={i} className="flex items-center justify-between p-5 border-b border-gray-100 last:border-0 hover:bg-[#f5f0e8] rounded-xl transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#0b1437] text-white flex items-center justify-center text-lg font-bold font-display">
                        #{i + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-[#0b1437]">{name}</div>
                        <div className="text-[#0b1437]/50 text-xs">{dest.name}</div>
                      </div>
                    </div>
                    <button onClick={() => navigate('universities')} className="text-[#e8a735] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      View →
                    </button>
                  </div>
                ))}
                <div className="mt-6">
                  <button onClick={() => navigate('universities')} className="w-full py-3 border-2 border-[#0b1437] text-[#0b1437] font-semibold rounded-xl hover:bg-[#0b1437] hover:text-white transition-colors">
                    Browse All Universities in {dest.name}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'visa' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl text-[#0b1437] font-bold gold-underline">Visa Information</h2>
                <div className="bg-[#0b1437] text-white rounded-2xl p-6">
                  <h3 className="font-display text-xl font-bold mb-3 text-[#e8a735]">Student Visa Requirements</h3>
                  <p className="text-white/80 leading-relaxed">{dest.visaInfo}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#0b1437] font-bold mb-4">Eligibility Requirements</h3>
                  {dest.eligibility.map((req, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 border-b border-gray-100 last:border-0">
                      <span className="text-[#e8a735] font-bold">→</span>
                      <span className="text-[#0b1437]/80 text-sm">{req}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-[#f5f0e8] rounded-2xl p-6">
                  <h3 className="font-display text-xl text-[#0b1437] font-bold mb-3">Work Opportunities</h3>
                  <p className="text-[#0b1437]/70 leading-relaxed">{dest.workOpportunities}</p>
                </div>
              </div>
            )}

            {activeTab === 'costs' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl text-[#0b1437] font-bold gold-underline">Cost of Studying</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="bg-[#0b1437] text-white rounded-2xl p-6">
                    <div className="text-[#e8a735] text-3xl mb-2">💰</div>
                    <div className="font-display text-2xl font-bold">{dest.avgTuition}</div>
                    <div className="text-white/60 text-sm mt-1">Average Tuition per Year</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-2xl p-6">
                    <div className="text-3xl mb-2">🏠</div>
                    <div className="font-display text-2xl font-bold text-[#0b1437]">{dest.livingCost}</div>
                    <div className="text-[#0b1437]/60 text-sm mt-1">Average Living Cost per Year</div>
                  </div>
                </div>
                <table className="rounded-xl overflow-hidden text-sm">
                  <thead>
                    <tr><th>Expense Category</th><th>Monthly Cost</th><th>Annual Cost</th></tr>
                  </thead>
                  <tbody>
                    {[
                      ['Accommodation', '₹40,000–80,000', '₹4.8–9.6L'],
                      ['Food & Groceries', '₹15,000–25,000', '₹1.8–3L'],
                      ['Transportation', '₹5,000–12,000', '₹60K–1.4L'],
                      ['Health Insurance', '₹3,000–8,000', '₹36K–96K'],
                      ['Books & Supplies', '₹3,000–8,000', '₹36K–96K'],
                      ['Personal & Misc.', '₹8,000–20,000', '₹96K–2.4L'],
                    ].map(([cat, monthly, annual]) => (
                      <tr key={cat}><td>{cat}</td><td>{monthly}</td><td className="font-semibold text-[#e8a735]">{annual}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'faqs' && (
              <div>
                <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 gold-underline">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {dest.faqs.map((faq, i) => (
                    <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-[#f5f0e8] transition-colors"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      >
                        <span className="font-semibold text-[#0b1437] pr-4">{faq.q}</span>
                        <span className="text-[#e8a735] text-xl flex-shrink-0">{openFaq === i ? '−' : '+'}</span>
                      </button>
                      {openFaq === i && (
                        <div className="px-5 pb-5 text-[#0b1437]/70 text-sm leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-[#0b1437] text-white rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold mb-2">Get Expert Guidance</h3>
              <p className="text-white/60 text-sm mb-4">Talk to our {dest.name} specialists for free.</p>
              <button onClick={() => navigate('counselling')} className="w-full py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors text-sm">
                Book Free Counselling
              </button>
              <button onClick={() => navigate('counselling')} className="w-full mt-2 py-3 border border-white/20 text-white font-medium rounded-xl hover:border-white/40 transition-colors text-sm">
                Chat with Counsellor
              </button>
            </div>

            <div className="bg-[#f5f0e8] rounded-2xl p-5">
              <h3 className="font-semibold text-[#0b1437] mb-3 text-sm">Quick Facts</h3>
              {[
                ['🌐', 'Capital', dest.capital],
                ['🗣️', 'Language', dest.language],
                ['💵', 'Currency', dest.currency],
                ['📅', 'Intake', 'Feb/Sep (varies)'],
                ['🎓', 'Universities', dest.universities],
              ].map(([icon, label, value]) => (
                <div key={label as string} className="flex justify-between py-2 border-b border-[#0b1437]/10 last:border-0 text-sm">
                  <span className="text-[#0b1437]/50">{icon} {label}</span>
                  <span className="font-semibold text-[#0b1437]">{value}</span>
                </div>
              ))}
            </div>

            <div className="border-2 border-[#e8a735] rounded-2xl p-5">
              <h3 className="font-semibold text-[#0b1437] mb-3 text-sm">✅ Eligibility Check</h3>
              <p className="text-[#0b1437]/60 text-xs mb-3">Check if you qualify for universities in {dest.name}</p>
              <button onClick={() => navigate('tools')} className="w-full py-2.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl text-sm">
                Check Eligibility →
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-semibold text-[#0b1437] mb-3 text-sm">📊 Cost Calculator</h3>
              <p className="text-[#0b1437]/60 text-xs mb-3">Estimate your total study abroad cost</p>
              <button onClick={() => navigate('tools')} className="w-full py-2.5 border border-[#0b1437] text-[#0b1437] font-bold rounded-xl text-sm hover:bg-[#0b1437] hover:text-white transition-colors">
                Calculate Cost →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
