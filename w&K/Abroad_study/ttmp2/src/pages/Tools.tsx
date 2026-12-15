import { useState } from 'react';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const tools = [
  { id: 'course-finder', title: 'Course Finder', icon: '🎯', desc: 'Find the perfect program based on your profile' },
  { id: 'eligibility', title: 'Eligibility Checker', icon: '✅', desc: 'Check if you meet admission requirements' },
  { id: 'cost-calculator', title: 'Cost Calculator', icon: '💰', desc: 'Estimate total cost of studying abroad' },
  { id: 'scholarship-finder', title: 'Scholarship Finder', icon: '🎓', desc: 'Discover scholarships you qualify for' },
  { id: 'deadline-tracker', title: 'Deadline Tracker', icon: '📅', desc: 'Track important application deadlines' },
  { id: 'compare', title: 'University Comparison', icon: '⚖️', desc: 'Compare up to 3 universities side by side' },
];

export default function Tools({ navigate }: Props) {
  const [activeTool, setActiveTool] = useState('course-finder');

  // Course Finder state
  const [cf, setCf] = useState({ level: '', subject: '', country: '', budget: '', ielts: '' });

  // Eligibility state
  const [el, setEl] = useState({ gpa: '', backlogs: '', ielts: '', gre: '', workExp: '' });

  // Cost Calculator state
  const [cc, setCc] = useState({ country: 'Australia', duration: '2', lifestyle: 'moderate' });
  const costs: Record<string, Record<string, number>> = {
    Australia: { tuition: 2500000, living: 1000000 },
    UK: { tuition: 3200000, living: 1100000 },
    USA: { tuition: 3800000, living: 1400000 },
    Canada: { tuition: 1800000, living: 900000 },
    Germany: { tuition: 50000, living: 800000 },
    Ireland: { tuition: 1600000, living: 1000000 },
    'New Zealand': { tuition: 1600000, living: 850000 },
  };
  const costData = costs[cc.country] || costs['Australia'];
  const livingMultiplier = cc.lifestyle === 'frugal' ? 0.75 : cc.lifestyle === 'comfortable' ? 1.25 : 1;
  const totalCost = (costData.tuition + costData.living * livingMultiplier) * Number(cc.duration);

  // Deadlines
  const deadlines = [
    { course: 'MBA – University of Melbourne', country: '🇦🇺', deadline: 'Nov 30, 2025', daysLeft: 41, status: 'urgent' },
    { course: 'MSc CS – University of Toronto', country: '🇨🇦', deadline: 'Jan 15, 2026', daysLeft: 87, status: 'normal' },
    { course: 'MEng – Imperial College London', country: '🇬🇧', deadline: 'Jun 30, 2026', daysLeft: 253, status: 'safe' },
    { course: 'PhD CS – MIT', country: '🇺🇸', deadline: 'Dec 15, 2025', daysLeft: 56, status: 'urgent' },
    { course: 'MSc ME – TU Munich', country: '🇩🇪', deadline: 'Apr 30, 2026', daysLeft: 192, status: 'safe' },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-14 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Smart Decision Tools</p>
          <h1 className="font-display text-5xl text-white font-bold mb-4">Interactive <span className="italic text-[#e8a735]">Tools</span></h1>
          <p className="text-white/60 max-w-xl mx-auto">Data-driven tools to help you make informed decisions about your study abroad journey.</p>
        </div>
      </section>

      {/* Tool selector */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto">
          {tools.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap rounded-lg transition-colors flex items-center gap-2 ${
                activeTool === t.id ? 'bg-[#0b1437] text-white' : 'text-[#0b1437]/60 hover:text-[#0b1437] hover:bg-gray-50'
              }`}
            >
              {t.icon} {t.title}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Course Finder */}
        {activeTool === 'course-finder' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">🎯 Course Finder</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Tell us about yourself and we'll match you with the best programs.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {[
                { label: 'Degree Level', key: 'level', options: ['Bachelors', 'Masters', 'PhD'] },
                { label: 'Subject Area', key: 'subject', options: ['Business', 'Technology', 'Engineering', 'Health', 'Law', 'Sciences', 'Arts'] },
                { label: 'Destination', key: 'country', options: ['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany'] },
                { label: 'Annual Budget', key: 'budget', options: ['Under ₹15L', '₹15–25L', '₹25–40L', 'Over ₹40L'] },
                { label: 'IELTS Band', key: 'ielts', options: ['5.5', '6.0', '6.5', '7.0', '7.5+'] },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">{f.label}</label>
                  <select value={(cf as any)[f.key]} onChange={e => setCf(p => ({ ...p, [f.key]: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none text-gray-600">
                    <option value="">Select {f.label}</option>
                    {f.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('courses')} className="w-full py-4 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors text-lg">
              Find My Perfect Courses →
            </button>
            <p className="text-center text-[#0b1437]/40 text-xs mt-3">We'll match you from 10,000+ programs worldwide</p>
          </div>
        )}

        {/* Eligibility Checker */}
        {activeTool === 'eligibility' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">✅ Eligibility Checker</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Enter your academic profile to check university eligibility.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Academic GPA / Percentage</label>
                <input type="number" min="0" max="100" value={el.gpa} onChange={e => setEl(p => ({ ...p, gpa: e.target.value }))} placeholder="e.g. 75 (for 75%)" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Number of Backlogs</label>
                <input type="number" min="0" value={el.backlogs} onChange={e => setEl(p => ({ ...p, backlogs: e.target.value }))} placeholder="0" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">IELTS Score (if taken)</label>
                <input type="number" step="0.5" min="0" max="9" value={el.ielts} onChange={e => setEl(p => ({ ...p, ielts: e.target.value }))} placeholder="e.g. 6.5" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">GRE Score (if taken)</label>
                <input type="number" min="260" max="340" value={el.gre} onChange={e => setEl(p => ({ ...p, gre: e.target.value }))} placeholder="e.g. 315" className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Work Experience (years)</label>
                <select value={el.workExp} onChange={e => setEl(p => ({ ...p, workExp: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none text-gray-600">
                  <option value="">Select</option>
                  <option>0 years (Fresher)</option>
                  <option>1–2 years</option>
                  <option>2–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>
            </div>
            {el.gpa && (
              <div className="bg-[#0b1437] rounded-2xl p-6 text-white mb-6">
                <h3 className="font-display text-xl font-bold mb-4 text-[#e8a735]">Your Eligibility Result</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { country: '🇦🇺 Australia', status: Number(el.gpa) >= 65 ? 'Eligible' : 'Borderline', color: Number(el.gpa) >= 65 ? 'green' : 'yellow' },
                    { country: '🇨🇦 Canada', status: Number(el.gpa) >= 70 ? 'Eligible' : 'Borderline', color: Number(el.gpa) >= 70 ? 'green' : 'yellow' },
                    { country: '🇬🇧 UK', status: Number(el.gpa) >= 60 ? 'Eligible' : 'Low', color: Number(el.gpa) >= 60 ? 'green' : 'red' },
                    { country: '🇺🇸 USA', status: Number(el.gpa) >= 75 ? 'Eligible' : 'Borderline', color: Number(el.gpa) >= 75 ? 'green' : 'yellow' },
                    { country: '🇩🇪 Germany', status: Number(el.gpa) >= 60 ? 'Eligible' : 'Low', color: Number(el.gpa) >= 60 ? 'green' : 'red' },
                    { country: '🇮🇪 Ireland', status: Number(el.gpa) >= 60 ? 'Eligible' : 'Borderline', color: Number(el.gpa) >= 60 ? 'green' : 'yellow' },
                  ].map(r => (
                    <div key={r.country} className="bg-white/5 rounded-xl p-3">
                      <div className="font-medium text-sm mb-1">{r.country}</div>
                      <div className={`font-bold text-sm ${r.color === 'green' ? 'text-green-400' : r.color === 'yellow' ? 'text-yellow-400' : 'text-red-400'}`}>
                        {r.status}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-white/40 text-xs mt-4">*This is an indicative assessment. Actual eligibility depends on specific university requirements.</p>
              </div>
            )}
            <button onClick={() => navigate('counselling')} className="w-full py-4 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
              Get Detailed Profile Assessment →
            </button>
          </div>
        )}

        {/* Cost Calculator */}
        {activeTool === 'cost-calculator' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">💰 Study Cost Calculator</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Get an estimated breakdown of your total study abroad cost.</p>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Destination</label>
                <select value={cc.country} onChange={e => setCc(p => ({ ...p, country: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
                  {Object.keys(costs).map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Duration (years)</label>
                <select value={cc.duration} onChange={e => setCc(p => ({ ...p, duration: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
                  <option value="1">1 year</option>
                  <option value="2">2 years</option>
                  <option value="3">3 years</option>
                  <option value="4">4 years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Lifestyle</label>
                <select value={cc.lifestyle} onChange={e => setCc(p => ({ ...p, lifestyle: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
                  <option value="frugal">Frugal</option>
                  <option value="moderate">Moderate</option>
                  <option value="comfortable">Comfortable</option>
                </select>
              </div>
            </div>
            <div className="bg-[#0b1437] rounded-2xl p-6 text-white">
              <h3 className="font-display text-xl text-[#e8a735] font-bold mb-5">Cost Estimate – {cc.country} ({cc.duration} year{Number(cc.duration) > 1 ? 's' : ''})</h3>
              <div className="space-y-4">
                {[
                  ['📚 Tuition Fees', costData.tuition * Number(cc.duration)],
                  ['🏠 Living Costs', Math.round(costData.living * livingMultiplier * Number(cc.duration))],
                  ['✈️ Flights & Setup', 150000],
                  ['📋 Visa & Application', 80000],
                  ['🏥 Insurance', 60000 * Number(cc.duration)],
                ].map(([label, amount]) => (
                  <div key={label as string} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-white/70 text-sm">{label}</span>
                    <span className="font-bold">₹{((amount as number) / 100000).toFixed(1)}L</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2">
                  <span className="font-display text-lg font-bold text-[#e8a735]">Total Estimated Cost</span>
                  <span className="font-display text-3xl font-bold text-[#e8a735]">₹{(totalCost / 100000).toFixed(0)}L</span>
                </div>
              </div>
              <p className="text-white/30 text-xs mt-4">*These are indicative estimates. Actual costs may vary based on university, location, and lifestyle choices.</p>
            </div>
            <button onClick={() => navigate('services')} className="w-full mt-5 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
              Explore Education Loan Options →
            </button>
          </div>
        )}

        {/* Deadline Tracker */}
        {activeTool === 'deadline-tracker' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">📅 Application Deadline Tracker</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Stay on top of important university application deadlines.</p>
            <div className="space-y-3">
              {deadlines.map((d, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border-2 ${
                  d.status === 'urgent' ? 'border-red-200 bg-red-50' :
                  d.status === 'normal' ? 'border-yellow-200 bg-yellow-50' :
                  'border-green-200 bg-green-50'
                }`}>
                  <div className="text-2xl">{d.country}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#0b1437] text-sm">{d.course}</div>
                    <div className="text-[#0b1437]/50 text-xs mt-0.5">Deadline: {d.deadline}</div>
                  </div>
                  <div className={`text-right ${d.status === 'urgent' ? 'text-red-600' : d.status === 'normal' ? 'text-yellow-700' : 'text-green-700'}`}>
                    <div className="font-bold text-lg">{d.daysLeft}</div>
                    <div className="text-xs">days left</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#f5f0e8] rounded-xl text-sm text-[#0b1437]/70">
              <strong>💡 Pro Tip:</strong> Apply at least 2-3 months before the deadline to allow time for document preparation, SOP writing, and potential rejections/reapplications.
            </div>
            <button onClick={() => navigate('counselling')} className="w-full mt-4 py-3 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
              Get Help with Your Applications →
            </button>
          </div>
        )}

        {/* Scholarship Finder */}
        {activeTool === 'scholarship-finder' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">🎓 Scholarship Finder</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Answer a few questions to discover scholarships you may qualify for.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {[
                { label: 'Destination Country', options: ['Australia', 'UK', 'USA', 'Canada', 'Germany', 'Ireland', 'New Zealand'] },
                { label: 'Degree Level', options: ['Bachelors', 'Masters', 'PhD'] },
                { label: 'Academic Performance', options: ['First Class (75%+)', 'Second Class (60-75%)', 'Below 60%'] },
                { label: 'Field of Study', options: ['STEM', 'Business', 'Humanities', 'Social Sciences', 'Law', 'Medicine'] },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">{f.label}</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none text-gray-600">
                    <option value="">Select {f.label}</option>
                    {f.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('scholarships')} className="w-full py-4 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors text-lg">
              Find My Scholarships →
            </button>
          </div>
        )}

        {/* University Comparison */}
        {activeTool === 'compare' && (
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">⚖️ University Comparison</h2>
            <p className="text-[#0b1437]/50 text-sm mb-8">Compare universities side by side to make an informed choice.</p>
            <div className="text-center py-10 bg-[#f5f0e8] rounded-2xl">
              <div className="text-5xl mb-3">⚖️</div>
              <p className="text-[#0b1437]/60 mb-4">Select universities from the directory to compare them here</p>
              <button onClick={() => navigate('universities')} className="px-6 py-3 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                Go to University Directory →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
