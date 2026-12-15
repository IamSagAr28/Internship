import { useState } from 'react';
import { DESTINATIONS, UNIVERSITIES, COURSES } from '../data/constants';

interface ToolsPageProps {
  onNavigate: (page: string) => void;
}

export default function ToolsPage({ onNavigate }: ToolsPageProps) {
  const [activeTool, setActiveTool] = useState('finder');

  // Course Finder state
  const [finderDest, setFinderDest] = useState('all');
  const [finderSubject, setFinderSubject] = useState('all');
  const [finderLevel, setFinderLevel] = useState('all');
  const [finderBudget, setFinderBudget] = useState(3000000);
  const [finderResults, setFinderResults] = useState<typeof COURSES | null>(null);

  // Eligibility checker state
  const [eligGPA, setEligGPA] = useState(7.5);
  const [eligIELTS, setEligIELTS] = useState(6.5);
  const [eligExp, setEligExp] = useState(2);
  const [eligResult, setEligResult] = useState<null | { suitable: string[]; stretch: string[] }>(null);

  // Cost calculator state
  const [calcCountry, setCalcCountry] = useState('australia');
  const [calcDuration, setCalcDuration] = useState(2);
  const [calcLifestyle, setCalcLifestyle] = useState('moderate');

  // Deadline tracker state
  const deadlines = [
    { course: 'MS Computer Science — MIT', deadline: 'Dec 15, 2024', daysLeft: 46, status: 'Open' },
    { course: 'MBA Finance — University of Toronto', deadline: 'Nov 1, 2024', daysLeft: 16, status: 'Closing Soon' },
    { course: 'MSc Mechanical Eng — TU Munich', deadline: 'May 31, 2025', daysLeft: 162, status: 'Open' },
    { course: 'BCL — University of Oxford', deadline: 'Jan 10, 2025', daysLeft: 72, status: 'Open' },
    { course: 'MDS — University of Melbourne', deadline: 'Oct 31, 2024', daysLeft: 10, status: 'Closing Very Soon' },
    { course: 'MSc Data Science — University of Toronto', deadline: 'Nov 1, 2024', daysLeft: 16, status: 'Closing Soon' },
  ];

  const runCourseFinder = () => {
    const results = COURSES.filter(c => {
      const matchDest = finderDest === 'all' || c.country === finderDest;
      const matchSubj = finderSubject === 'all' || c.subject.toLowerCase().includes(finderSubject.toLowerCase());
      const matchLevel = finderLevel === 'all' || c.level === finderLevel;
      return matchDest && matchSubj && matchLevel;
    });
    setFinderResults(results);
  };

  const runEligibilityCheck = () => {
    const suitable: string[] = [];
    const stretch: string[] = [];

    UNIVERSITIES.forEach(u => {
      const acc = parseInt(u.acceptance);
      if (eligGPA >= 7.5 && eligIELTS >= 6.5 && acc > 50) suitable.push(u.name);
      else if (eligGPA >= 7 && eligIELTS >= 6.0) stretch.push(u.name);
    });

    setEligResult({ suitable: suitable.slice(0, 5), stretch: stretch.slice(0, 5) });
  };

  const costDest = DESTINATIONS.find(d => d.id === calcCountry);
  const tuitionBase = calcCountry === 'germany' ? 150000 : calcCountry === 'newzealand' ? 1500000 : calcCountry === 'canada' ? 1800000 : 2000000;
  const livingBase = calcCountry === 'germany' ? 800000 : calcCountry === 'newzealand' ? 900000 : calcCountry === 'canada' ? 1000000 : 1100000;
  const lifestyleMultiplier = calcLifestyle === 'frugal' ? 0.8 : calcLifestyle === 'lavish' ? 1.4 : 1;
  const totalCost = (tuitionBase + livingBase * lifestyleMultiplier) * calcDuration;

  const formatL = (n: number) => `₹${(n / 100000).toFixed(1)} Lakhs`;

  const tools = [
    { id: 'finder', icon: '🔍', label: 'Course Finder' },
    { id: 'eligibility', icon: '✅', label: 'Eligibility Checker' },
    { id: 'calculator', icon: '💰', label: 'Cost Calculator' },
    { id: 'deadlines', icon: '⏰', label: 'Deadline Tracker' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      <div className="bg-[#0B1B3E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Smart Tools</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            Study Abroad <span className="italic text-[#F59E0B]">Tools</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">Interactive tools to help you find the right course, check eligibility, calculate costs, and track deadlines.</p>
        </div>
      </div>

      {/* Tool selector */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto">
          {tools.map(tool => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${activeTool === tool.id ? 'bg-[#E84B1A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <span>{tool.icon}</span>
              {tool.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* COURSE FINDER */}
        {activeTool === 'finder' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="font-serif text-3xl text-[#0B1B3E] mb-1">Course Finder</h2>
              <p className="text-gray-400">Tell us what you're looking for and we'll match you with the best courses.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Destination Country</label>
                  <select value={finderDest} onChange={e => setFinderDest(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-700">
                    <option value="all">Any Country</option>
                    {DESTINATIONS.map(d => <option key={d.id} value={d.id}>{d.flag} {d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Subject Area</label>
                  <select value={finderSubject} onChange={e => setFinderSubject(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-700">
                    <option value="all">Any Subject</option>
                    {['Computer Science', 'Business', 'Engineering', 'Law', 'Medicine', 'Data Science', 'Finance'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Study Level</label>
                  <select value={finderLevel} onChange={e => setFinderLevel(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-700">
                    <option value="all">Any Level</option>
                    <option>Undergraduate</option>
                    <option>Masters</option>
                    <option>Postgraduate</option>
                    <option>PhD</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">
                    Max Tuition: {formatL(finderBudget)}/year
                  </label>
                  <input type="range" min={500000} max={5000000} step={100000} value={finderBudget} onChange={e => setFinderBudget(+e.target.value)} className="w-full mt-2" />
                  <div className="flex justify-between text-xs text-gray-300 mt-1"><span>₹5L</span><span>₹50L</span></div>
                </div>
              </div>

              <button onClick={runCourseFinder} className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold py-3.5 rounded-xl text-sm transition-colors">
                Find Matching Courses →
              </button>
            </div>

            {finderResults !== null && (
              <div className="space-y-3">
                <div className="font-semibold text-[#0B1B3E]">
                  {finderResults.length > 0 ? `Found ${finderResults.length} matching courses` : 'No courses match your criteria — try broadening your search.'}
                </div>
                {finderResults.map(c => {
                  const dest = DESTINATIONS.find(d => d.id === c.country);
                  return (
                    <div key={c.id} className="bg-white rounded-2xl p-5 border border-gray-100 card-lift">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-[#0B1B3E]">{c.name}</h3>
                          <div className="text-gray-400 text-sm">{dest?.flag} {c.university} · {c.duration}</div>
                          <div className="text-[#E84B1A] font-bold text-lg mt-1">{c.tuition}</div>
                        </div>
                        <button onClick={() => onNavigate('counselling')} className="bg-[#0B1B3E] text-white font-semibold px-4 py-2 rounded-full text-xs flex-shrink-0">
                          Apply →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ELIGIBILITY CHECKER */}
        {activeTool === 'eligibility' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="font-serif text-3xl text-[#0B1B3E] mb-1">Eligibility Checker</h2>
              <p className="text-gray-400">Enter your academic profile to check which universities you're likely eligible for.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">GPA / CGPA</label>
                  <span className="font-bold text-[#E84B1A]">{eligGPA}/10</span>
                </div>
                <input type="range" min={5} max={10} step={0.1} value={eligGPA} onChange={e => setEligGPA(+e.target.value)} className="w-full" />
                <div className="flex justify-between text-xs text-gray-300 mt-1"><span>5.0</span><span>10.0</span></div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">IELTS Overall Band</label>
                  <span className="font-bold text-[#E84B1A]">{eligIELTS}</span>
                </div>
                <input type="range" min={4.5} max={9} step={0.5} value={eligIELTS} onChange={e => setEligIELTS(+e.target.value)} className="w-full" />
                <div className="flex justify-between text-xs text-gray-300 mt-1"><span>4.5</span><span>9.0</span></div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">Work Experience (years)</label>
                  <span className="font-bold text-[#E84B1A]">{eligExp} years</span>
                </div>
                <input type="range" min={0} max={10} step={1} value={eligExp} onChange={e => setEligExp(+e.target.value)} className="w-full" />
                <div className="flex justify-between text-xs text-gray-300 mt-1"><span>0</span><span>10+</span></div>
              </div>

              <button onClick={runEligibilityCheck} className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold py-3.5 rounded-xl text-sm transition-colors">
                Check My Eligibility →
              </button>
            </div>

            {eligResult && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
                  <h3 className="font-bold text-green-800 mb-3">✅ Good Fit ({eligResult.suitable.length} universities)</h3>
                  <div className="space-y-2">
                    {eligResult.suitable.map(u => (
                      <div key={u} className="text-green-700 text-sm flex items-center gap-2">
                        <span className="text-green-500">✓</span> {u}
                      </div>
                    ))}
                  </div>
                </div>
                {eligResult.stretch.length > 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5">
                    <h3 className="font-bold text-yellow-800 mb-3">⭐ Stretch / Conditional ({eligResult.stretch.length} universities)</h3>
                    <div className="space-y-2">
                      {eligResult.stretch.map(u => (
                        <div key={u} className="text-yellow-700 text-sm flex items-center gap-2">
                          <span>→</span> {u}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <button onClick={() => onNavigate('counselling')} className="w-full bg-[#0B1B3E] text-white font-bold py-3 rounded-xl text-sm">
                  Get Expert Profile Review →
                </button>
              </div>
            )}
          </div>
        )}

        {/* COST CALCULATOR */}
        {activeTool === 'calculator' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="font-serif text-3xl text-[#0B1B3E] mb-1">Study Cost Calculator</h2>
              <p className="text-gray-400">Estimate the total cost of your study abroad journey.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-5">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Destination Country</label>
                <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                  {DESTINATIONS.map(d => (
                    <button
                      key={d.id}
                      onClick={() => setCalcCountry(d.id)}
                      className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 text-xs font-medium transition-colors ${calcCountry === d.id ? 'border-[#E84B1A] bg-orange-50' : 'border-transparent bg-gray-50 hover:border-gray-200'}`}
                    >
                      <span className="text-2xl">{d.flag}</span>
                      <span className="text-[#0B1B3E] text-center leading-tight">{d.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">Duration</label>
                  <span className="font-bold text-[#E84B1A]">{calcDuration} year{calcDuration > 1 ? 's' : ''}</span>
                </div>
                <input type="range" min={1} max={4} step={1} value={calcDuration} onChange={e => setCalcDuration(+e.target.value)} className="w-full" />
                <div className="flex justify-between text-xs text-gray-300 mt-1"><span>1 yr</span><span>2 yr</span><span>3 yr</span><span>4 yr</span></div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Lifestyle</label>
                <div className="flex gap-2">
                  {[['frugal', '🥗 Frugal'], ['moderate', '🍕 Moderate'], ['lavish', '🍷 Lavish']].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => setCalcLifestyle(val)}
                      className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${calcLifestyle === val ? 'bg-[#E84B1A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#0B1B3E] rounded-2xl p-6 text-white">
              <div className="text-white/60 text-sm mb-1">Estimated Total Cost</div>
              <div className="text-4xl font-bold text-[#F59E0B] mb-4">{formatL(totalCost)}</div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/8 rounded-xl p-3">
                  <div className="text-white/50 text-xs">Tuition ({calcDuration} yr)</div>
                  <div className="font-bold">{formatL(tuitionBase * calcDuration)}</div>
                </div>
                <div className="bg-white/8 rounded-xl p-3">
                  <div className="text-white/50 text-xs">Living Cost ({calcDuration} yr)</div>
                  <div className="font-bold">{formatL(livingBase * lifestyleMultiplier * calcDuration)}</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/50">
                * Estimates only. Actual costs vary by university, city, and individual spending habits. Exchange rates may affect INR equivalent.
              </div>
            </div>

            <button onClick={() => onNavigate('counselling')} className="w-full bg-[#E84B1A] text-white font-bold py-3.5 rounded-xl text-sm">
              Discuss Funding Options with Expert →
            </button>
          </div>
        )}

        {/* DEADLINE TRACKER */}
        {activeTool === 'deadlines' && (
          <div className="space-y-5 max-w-3xl">
            <div>
              <h2 className="font-serif text-3xl text-[#0B1B3E] mb-1">Application Deadline Tracker</h2>
              <p className="text-gray-400">Never miss an application deadline — track all your key dates in one place.</p>
            </div>

            <div className="space-y-3">
              {deadlines.map(d => {
                const urgency = d.daysLeft <= 14 ? 'high' : d.daysLeft <= 30 ? 'medium' : 'low';
                return (
                  <div key={d.course} className={`bg-white rounded-2xl p-5 border-l-4 border border-gray-100 ${urgency === 'high' ? 'border-l-red-500' : urgency === 'medium' ? 'border-l-amber-400' : 'border-l-green-500'}`}>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-[#0B1B3E] text-sm">{d.course}</h3>
                        <div className="text-gray-400 text-xs mt-0.5">Deadline: {d.deadline}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className={`text-2xl font-bold ${urgency === 'high' ? 'text-red-500' : urgency === 'medium' ? 'text-amber-500' : 'text-green-500'}`}>
                          {d.daysLeft}
                        </div>
                        <div className="text-gray-400 text-xs">days left</div>
                      </div>
                    </div>
                    <div className="mt-3 progress-bar">
                      <div
                        className="h-1.5 rounded-full"
                        style={{
                          width: `${Math.max(5, 100 - (d.daysLeft / 180) * 100)}%`,
                          background: urgency === 'high' ? '#EF4444' : urgency === 'medium' ? '#F59E0B' : '#10B981',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#0B1B3E] rounded-2xl p-5 text-white text-center">
              <div className="font-bold text-lg mb-1">Start Your Applications Now</div>
              <p className="text-white/60 text-sm mb-3">Our counsellors can help you prepare and submit applications for all your target universities.</p>
              <button onClick={() => onNavigate('counselling')} className="bg-[#E84B1A] text-white font-bold px-6 py-2.5 rounded-full text-sm">
                Book Free Session →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
