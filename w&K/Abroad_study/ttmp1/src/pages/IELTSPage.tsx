import { useState } from 'react';
import { IELTS_TIPS } from '../data/constants';

interface IELTSPageProps {
  onNavigate: (page: string) => void;
}

export default function IELTSPage({ onNavigate }: IELTSPageProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [mockScore, setMockScore] = useState({ listening: 7, reading: 6.5, writing: 6, speaking: 7 });
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '', testDate: '', testType: 'ielts-academic' });
  const [submitted, setSubmitted] = useState(false);

  const overallBand = ((mockScore.listening + mockScore.reading + mockScore.writing + mockScore.speaking) / 4).toFixed(1);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const tests = [
    { name: 'IELTS Academic', icon: '🎓', max: 9, desc: 'For university admissions', best: 'UK, Australia, Canada, NZ' },
    { name: 'IELTS General', icon: '💼', max: 9, desc: 'For work/immigration visas', best: 'Canada PR, Australia PR' },
    { name: 'TOEFL iBT', icon: '💻', max: 120, desc: 'Preferred by US universities', best: 'USA, Canada' },
    { name: 'PTE Academic', icon: '⚡', max: 90, desc: 'Computer-based, fastest results', best: 'Australia, UK' },
    { name: 'Duolingo English', icon: '🦉', max: 160, desc: 'Online, affordable', best: 'USA, Canada' },
  ];

  const resources = [
    { title: 'IELTS Academic Reading Practice Set 1', type: 'Practice Paper', level: 'Band 6–7', link: '#' },
    { title: 'Writing Task 2 — 50 Sample Essays', type: 'Study Guide', level: 'Band 7+', link: '#' },
    { title: 'Speaking Part 2 — 200 Cue Card Topics', type: 'Study Guide', level: 'All Levels', link: '#' },
    { title: 'Listening Practice Test — Cambridge 18', type: 'Practice Paper', level: 'Band 6–8', link: '#' },
    { title: 'Academic Word List (AWL) Flashcards', type: 'Vocabulary', level: 'Band 6+', link: '#' },
    { title: 'IELTS Grammar for Writing — B2/C1', type: 'Grammar Guide', level: 'Band 6.5+', link: '#' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1B3E] to-[#1A3A6E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">English Proficiency Tests</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            IELTS & Test <span className="italic text-[#F59E0B]">Preparation</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl mb-6">
            Achieve your target score with expert coaching, practice materials, and free mock tests.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="bg-white/10 px-4 py-2 rounded-xl text-white text-sm">📝 Free Practice Tests</div>
            <div className="bg-white/10 px-4 py-2 rounded-xl text-white text-sm">🎯 Expert Coaching</div>
            <div className="bg-white/10 px-4 py-2 rounded-xl text-white text-sm">📚 Study Materials</div>
            <div className="bg-white/10 px-4 py-2 rounded-xl text-white text-sm">📅 Test Booking Help</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Test types */}
        <div className="mb-12">
          <h2 className="font-serif text-3xl text-[#0B1B3E] mb-6">Compare English Proficiency Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {tests.map(test => (
              <div key={test.name} className="bg-white rounded-2xl p-5 border border-gray-100 card-lift text-center">
                <div className="text-3xl mb-2">{test.icon}</div>
                <div className="font-bold text-[#0B1B3E] text-sm mb-1">{test.name}</div>
                <div className="text-[#E84B1A] font-bold text-lg mb-2">Max: {test.max}</div>
                <div className="text-gray-400 text-xs mb-1">{test.desc}</div>
                <div className="text-xs font-medium text-[#0B1B3E]/60 bg-gray-50 rounded-lg px-2 py-1">Best for: {test.best}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Band calculator */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-bold text-[#0B1B3E] text-xl mb-5">🎯 IELTS Band Score Calculator</h2>
              <div className="space-y-5">
                {(['listening', 'reading', 'writing', 'speaking'] as const).map(section => (
                  <div key={section}>
                    <div className="flex justify-between items-center mb-2">
                      <label className="font-medium text-[#0B1B3E] text-sm capitalize">{section}</label>
                      <span className="font-bold text-[#E84B1A] text-lg">{mockScore[section]}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={9}
                      step={0.5}
                      value={mockScore[section]}
                      onChange={e => setMockScore(prev => ({ ...prev, [section]: parseFloat(e.target.value) }))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-300 mt-1">
                      <span>1</span><span>4</span><span>6</span><span>7.5</span><span>9</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-4 bg-[#0B1B3E] rounded-xl text-center">
                <div className="text-white/70 text-sm">Estimated Overall Band Score</div>
                <div className="text-5xl font-bold text-white my-2">{overallBand}</div>
                <div className={`text-sm font-semibold ${parseFloat(overallBand) >= 7 ? 'text-green-400' : parseFloat(overallBand) >= 6 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {parseFloat(overallBand) >= 7.5 ? '✅ Excellent — Eligible for most universities' :
                   parseFloat(overallBand) >= 6.5 ? '✅ Good — Eligible for most programs' :
                   parseFloat(overallBand) >= 6 ? '⚠️ Conditional offers possible' :
                   '❌ Needs improvement — Consider prep course'}
                </div>
              </div>
            </div>

            {/* IELTS section tips */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-bold text-[#0B1B3E] text-xl mb-5">📚 Section-by-Section Tips</h2>
              <div className="flex gap-2 mb-5 flex-wrap">
                {IELTS_TIPS.map((tip, i) => (
                  <button
                    key={tip.section}
                    onClick={() => setActiveSection(i)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${activeSection === i ? 'bg-[#E84B1A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {tip.section}
                  </button>
                ))}
              </div>
              <div className="bg-[#FAFAF5] rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="font-bold text-[#0B1B3E] text-lg">{IELTS_TIPS[activeSection].section}</div>
                  <div className="flex items-center gap-2">
                    <span className="bg-[#E84B1A] text-white text-xs font-bold px-2.5 py-1 rounded-full">Target: Band {IELTS_TIPS[activeSection].score}</span>
                    <span className="bg-[#0B1B3E] text-white text-xs px-2.5 py-1 rounded-full">{IELTS_TIPS[activeSection].timePerQuestion}</span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {IELTS_TIPS[activeSection].tips.map(tip => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <span className="text-[#E84B1A] font-bold mt-0.5">→</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Practice resources */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-bold text-[#0B1B3E] text-xl mb-5">📥 Free Practice Resources</h2>
              <div className="space-y-3">
                {resources.map(r => (
                  <div key={r.title} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className="w-10 h-10 bg-[#E84B1A]/10 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                      {r.type === 'Practice Paper' ? '📄' : r.type === 'Study Guide' ? '📚' : r.type === 'Vocabulary' ? '🔤' : '📖'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#0B1B3E] text-sm truncate">{r.title}</div>
                      <div className="flex gap-2 mt-0.5">
                        <span className="text-xs text-gray-400">{r.type}</span>
                        <span className="text-xs text-[#E84B1A] font-medium">{r.level}</span>
                      </div>
                    </div>
                    <button className="text-[#E84B1A] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Download →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Booking form */}
          <div className="space-y-5">
            <div className="bg-[#0B1B3E] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">📅 Book Your IELTS Test</h3>
              {submitted ? (
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">✅</div>
                  <div className="font-bold text-lg mb-1">Booking Request Sent!</div>
                  <div className="text-white/70 text-sm">Our team will contact you within 24 hours to confirm your IELTS booking.</div>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={bookingForm.name}
                    onChange={e => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 text-sm outline-none focus:border-[#F59E0B]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={bookingForm.email}
                    onChange={e => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 text-sm outline-none focus:border-[#F59E0B]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={bookingForm.phone}
                    onChange={e => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 text-sm outline-none focus:border-[#F59E0B]"
                  />
                  <select
                    value={bookingForm.testType}
                    onChange={e => setBookingForm(prev => ({ ...prev, testType: e.target.value }))}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#F59E0B] [&>option]:text-gray-800"
                  >
                    <option value="ielts-academic">IELTS Academic</option>
                    <option value="ielts-general">IELTS General Training</option>
                    <option value="toefl">TOEFL iBT</option>
                    <option value="pte">PTE Academic</option>
                    <option value="duolingo">Duolingo English Test</option>
                  </select>
                  <input
                    type="date"
                    value={bookingForm.testDate}
                    onChange={e => setBookingForm(prev => ({ ...prev, testDate: e.target.value }))}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#F59E0B]"
                  />
                  <button type="submit" className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold py-3 rounded-xl text-sm transition-colors">
                    Book Test →
                  </button>
                </form>
              )}
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-bold text-[#0B1B3E] mb-3">🏆 Our IELTS Results</h3>
              <div className="space-y-3">
                {[
                  { label: 'Students achieved Band 7+', value: '78%' },
                  { label: 'Average improvement', value: '+1.5 bands' },
                  { label: 'Students enrolled', value: '12,000+' },
                  { label: 'Avg preparation time', value: '8 weeks' },
                ].map(s => (
                  <div key={s.label} className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">{s.label}</span>
                    <span className="font-bold text-[#E84B1A]">{s.value}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onNavigate('counselling')} className="mt-4 w-full bg-[#0B1B3E] text-white font-semibold py-2.5 rounded-xl text-sm">
                Enroll in IELTS Coaching
              </button>
            </div>

            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
              <div className="font-bold text-[#0B1B3E] mb-2">💡 Pro Tip</div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Most universities accept IELTS scores up to 2 years old. Book your test at least 3 months before the application deadline to allow time for a re-take if needed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
