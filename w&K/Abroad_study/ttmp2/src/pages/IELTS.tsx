import { useState } from 'react';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const modules = [
  { name: 'Listening', icon: '🎧', tips: ['Practice with BBC podcasts', 'Listen for keywords', 'Read questions before audio', 'Focus on note completion tasks'] },
  { name: 'Reading', icon: '📖', tips: ['Skim before reading detail', 'Identify question types', 'Watch for paraphrasing', 'Manage time per passage (20 min)'] },
  { name: 'Writing', icon: '✍️', tips: ['Task 1: 150+ words, 20 min', 'Task 2: 250+ words, 40 min', 'Use formal academic vocabulary', 'Structure paragraphs clearly'] },
  { name: 'Speaking', icon: '🎤', tips: ['Speak fluently, not fast', 'Use discourse markers', 'Expand on answers', 'Record and review yourself'] },
];

const bandRequirements = [
  { country: '🇦🇺 Australia', student: '6.0–6.5', pr: '6.5–7.0' },
  { country: '🇬🇧 United Kingdom', student: '6.0–7.0', pr: '6.5+' },
  { country: '🇺🇸 United States', student: '6.5–7.0', pr: 'N/A' },
  { country: '🇨🇦 Canada', student: '6.0–6.5', pr: '6.0 all bands' },
  { country: '🇮🇪 Ireland', student: '6.0–6.5', pr: '6.5+' },
  { country: '🇳🇿 New Zealand', student: '6.0–6.5', pr: '6.5+' },
  { country: '🇩🇪 Germany', student: '6.0–6.5', pr: 'Language preferred' },
];

export default function IELTS({ navigate }: Props) {
  const [activeModule, setActiveModule] = useState('Listening');
  const [practiceScore, setPracticeScore] = useState<Record<string, number>>({ Listening: 0, Reading: 0, Writing: 0, Speaking: 0 });
  const [showCalculator, setShowCalculator] = useState(false);

  const bandScore = Object.values(practiceScore).reduce((a, b) => a + b, 0) / 4;

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-20 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">Test Preparation</p>
            <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-5">
              IELTS <span className="italic text-[#e8a735]">Preparation</span><br />Made Easy
            </h1>
            <p className="text-white/60 text-lg mb-6">Expert guidance, practice materials, and band score strategies to help you achieve your target score.</p>
            <div className="flex gap-4">
              <button onClick={() => navigate('counselling')} className="px-6 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
                Book IELTS Coaching
              </button>
              <button onClick={() => setShowCalculator(true)} className="px-6 py-3 border border-white/30 text-white font-semibold rounded-xl hover:border-[#e8a735] hover:text-[#e8a735] transition-colors">
                Band Calculator
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['Target Band', '7.0+', '🎯'], ['Test Duration', '2h 45min', '⏱️'], ['Validity', '2 Years', '📅'], ['Test Fee', '₹15,700', '💰']].map(([label, value, icon]) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="font-display text-2xl text-white font-bold">{value}</div>
                <div className="text-white/50 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band score requirements */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 gold-underline">IELTS Band Requirements by Country</h2>
          <div className="overflow-x-auto">
            <table className="rounded-xl overflow-hidden text-sm">
              <thead>
                <tr><th>Country</th><th>Student Visa</th><th>PR / Residency</th></tr>
              </thead>
              <tbody>
                {bandRequirements.map(r => (
                  <tr key={r.country}>
                    <td className="font-medium">{r.country}</td>
                    <td className="text-center font-bold text-[#0b1437]">{r.student}</td>
                    <td className="text-center font-bold text-[#e8a735]">{r.pr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Module preparation */}
      <section className="py-14 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">Module-Wise <span className="italic">Preparation</span></h2>
          <p className="text-[#0b1437]/50 mb-8">Click each module for targeted preparation tips</p>

          <div className="flex gap-3 mb-8 flex-wrap">
            {modules.map(m => (
              <button
                key={m.name}
                onClick={() => setActiveModule(m.name)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  activeModule === m.name ? 'bg-[#0b1437] text-white' : 'bg-white text-[#0b1437] hover:bg-[#0b1437]/5'
                }`}
              >
                {m.icon} {m.name}
              </button>
            ))}
          </div>

          {modules.filter(m => m.name === activeModule).map(m => (
            <div key={m.name} className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-4">{m.icon} {m.name}</h3>
                <h4 className="font-semibold text-[#0b1437]/70 text-sm mb-3">Top Tips:</h4>
                <ul className="space-y-3">
                  {m.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#e8a735] text-[#0b1437] flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                      <span className="text-[#0b1437]/70 text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0b1437] rounded-2xl p-6 text-white">
                <h3 className="font-display text-xl font-bold mb-4 text-[#e8a735]">Practice Resources</h3>
                {[
                  { title: 'Official IELTS Practice Tests', type: 'Free', link: '#' },
                  { title: 'Cambridge IELTS Books 1-18', type: 'Paid', link: '#' },
                  { title: 'IELTS.org Sample Papers', type: 'Free', link: '#' },
                  { title: 'British Council IELTS Prep', type: 'Free', link: '#' },
                ].map(r => (
                  <div key={r.title} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <span className="text-white/80 text-sm">{r.title}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${r.type === 'Free' ? 'bg-green-500/20 text-green-400' : 'bg-[#e8a735]/20 text-[#e8a735]'}`}>{r.type}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Test centers & booking */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-4 gold-underline">Book Your IELTS Test</h2>
            <p className="text-[#0b1437]/60 text-sm leading-relaxed mb-6">IELTS is jointly managed by the British Council, IDP IELTS, and Cambridge Assessment English. Tests are available in Academic and General Training formats.</p>
            <div className="space-y-4">
              {[
                { org: 'British Council India', url: 'britishcouncil.in', type: 'Academic & GT', locations: '20+ cities' },
                { org: 'IDP India', url: 'ieltsidpindia.com', type: 'Academic & GT', locations: '35+ cities' },
              ].map(c => (
                <div key={c.org} className="border-2 border-gray-100 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#0b1437]">{c.org}</div>
                    <div className="text-xs text-[#0b1437]/50 mt-1">{c.type} · {c.locations}</div>
                  </div>
                  <a href="#" className="px-4 py-2 bg-[#0b1437] text-white text-xs font-bold rounded-lg">Book Now</a>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#e8a735]/10 border border-[#e8a735]/30 rounded-xl">
              <p className="text-[#0b1437]/80 text-sm"><strong>💡 Tip:</strong> IELTS test dates are available throughout the year. Book at least 4-6 weeks in advance for your preferred date and center.</p>
            </div>
          </div>
          <div className="bg-[#0b1437] rounded-2xl p-6">
            <h3 className="font-display text-xl text-white font-bold mb-4">Our IELTS Coaching Programs</h3>
            <div className="space-y-4">
              {[
                { name: 'Weekend Crash Course', duration: '2 Weekends', price: '₹4,999', includes: 'All modules + mock test' },
                { name: 'Online Self-Paced', duration: '30 days access', price: '₹2,499', includes: 'Video lessons + practice' },
                { name: '1-on-1 Coaching', duration: '10 sessions', price: '₹12,999', includes: 'Personal tutor + feedback' },
              ].map(p => (
                <div key={p.name} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-white">{p.name}</span>
                    <span className="text-[#e8a735] font-bold">{p.price}</span>
                  </div>
                  <div className="text-white/50 text-xs">{p.duration} · {p.includes}</div>
                  <button onClick={() => navigate('counselling')} className="mt-3 w-full py-2 bg-[#e8a735] text-[#0b1437] font-bold text-sm rounded-lg hover:bg-[#f5c55a] transition-colors">
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band Calculator Modal */}
      {showCalculator && (
        <div className="modal-overlay" onClick={() => setShowCalculator(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-8" onClick={e => e.stopPropagation()}>
            <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-2">IELTS Band Calculator</h2>
            <p className="text-[#0b1437]/50 text-sm mb-6">Enter your raw scores to estimate your overall band.</p>
            <div className="space-y-4">
              {Object.keys(practiceScore).map(module => (
                <div key={module}>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">{module} Band Score</label>
                  <input
                    type="range"
                    min="0" max="9" step="0.5"
                    value={practiceScore[module]}
                    onChange={e => setPracticeScore(prev => ({ ...prev, [module]: Number(e.target.value) }))}
                    className="w-full accent-[#e8a735]"
                  />
                  <div className="flex justify-between text-xs text-[#0b1437]/50 mt-1">
                    <span>0</span>
                    <span className="font-bold text-[#0b1437]">{practiceScore[module]}</span>
                    <span>9</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-[#0b1437] rounded-xl p-5 text-center">
              <div className="text-white/60 text-sm">Estimated Overall Band</div>
              <div className="font-display text-5xl text-[#e8a735] font-bold">{bandScore.toFixed(1)}</div>
              <div className={`text-sm mt-1 ${bandScore >= 7 ? 'text-green-400' : bandScore >= 6 ? 'text-yellow-400' : 'text-red-400'}`}>
                {bandScore >= 7 ? 'Excellent! Qualifies for most universities' : bandScore >= 6 ? 'Good – meets minimum requirements' : 'Keep practicing – aim for 6.5+'}
              </div>
            </div>
            <button onClick={() => setShowCalculator(false)} className="w-full mt-4 py-3 border border-gray-200 text-[#0b1437] font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
