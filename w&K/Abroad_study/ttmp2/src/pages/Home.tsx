import { useState, useEffect } from 'react';
import { destinations, universities, scholarships, testimonials, events, blogPosts, stats } from '../data';

interface HomeProps {
  navigate: (page: string, params?: Record<string, string>) => void;
}

const ROTATING_HIGHLIGHTS = [
  'Oxford & Cambridge',
  'Top US Ivy League',
  'Australia Go8 Leaders',
  'German Tech Giants',
  'Canadian Co-Op Hubs',
];

export default function Home({ navigate }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCountry, setSearchCountry] = useState('');
  const [searchLevel, setSearchLevel] = useState('');
  const [searchBudget, setSearchBudget] = useState('any');
  const [activeTab, setActiveTab] = useState<'courses' | 'scholarships' | 'eligibility'>('courses');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [academicScore, setAcademicScore] = useState('85');
  const [targetIntake, setTargetIntake] = useState('Fall 2026');
  const [testStatus, setTestStatus] = useState('ielts-done');
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % ROTATING_HIGHLIGHTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = () => {
    navigate('courses');
  };

  const handleScholarshipAction = () => {
    navigate('scholarships');
  };

  const handleCounsellingAction = () => {
    navigate('counselling');
  };

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#070d24]">
        {/* Background Image - Rich, clear, and visible */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 scale-100"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=1080&fit=crop&auto=format')` }}
        />

        {/* Ambient Glowing Radial Mesh Orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#e8a735]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#3b82f6]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-[#0d9488]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Soft Vignette & Gradients: readable text on left, image fully visible in center & right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070d24]/85 via-[#070d24]/50 to-[#070d24]/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070d24] via-transparent to-black/30 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-12 w-full grid lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-grow">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Live Admissions Badge */}
            <div
              className="inline-flex items-center gap-2.5 bg-black/40 backdrop-blur-md border border-[#e8a735]/40 rounded-full px-4 py-1.5 mb-5 hover:border-[#e8a735]/70 transition-colors cursor-pointer shadow-lg"
              onClick={() => navigate('counselling')}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e8a735] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e8a735]" />
              </span>
              <span className="text-[#f5c55a] text-xs font-semibold tracking-wide">
                Fall 2026 &amp; Spring 2027 Admissions Open • 100% Free Mentorship
              </span>
              <span className="text-white/40 text-xs hidden sm:inline">|</span>
              <span className="text-white/80 text-xs hidden sm:inline hover:text-white">Learn More →</span>
            </div>

            {/* Main Title with Dynamic Text Cycler */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-white font-bold leading-[1.12] tracking-tight mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              Step Into <br />
              <span className="relative inline-block my-1">
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#e8a735] via-[#f5c55a] to-[#fed7aa] transition-all duration-500">
                  {ROTATING_HIGHLIGHTS[highlightIndex]}
                </span>
                <span className="block h-1 w-full bg-gradient-to-r from-[#e8a735] to-transparent rounded-full mt-0.5 opacity-80" />
              </span>
              <br />
              With Zero Consultation Fees.
            </h1>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-6 max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              Partnering with <strong className="text-white font-semibold">750+ prestigious global universities</strong>.
              From course selection and statement of purpose to guaranteed visa filing &amp; scholarships, our certified mentors guide you at every step.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={handleCounsellingAction}
                className="relative overflow-hidden group px-7 py-3.5 bg-gradient-to-r from-[#e8a735] via-[#f5c55a] to-[#e8a735] text-[#070d24] font-bold text-sm sm:text-base rounded-xl shadow-[0_4px_24px_rgba(232,167,53,0.4)] hover:shadow-[0_6px_30px_rgba(232,167,53,0.55)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Book Free 1-on-1 Counselling</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>

              <button
                onClick={() => setShowVideoModal(true)}
                className="flex items-center gap-2.5 px-5 py-3.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium text-sm sm:text-base backdrop-blur-sm transition-all hover:border-[#e8a735]/60 hover:text-[#f5c55a] cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center border border-white/20 text-[#e8a735] text-xs">
                  ▶
                </span>
                <span>Student Stories (2 min)</span>
              </button>
            </div>

            {/* Social Proof + Avatar Stack */}
            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-white/10">
              <div className="flex items-center -space-x-2.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#070d24] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#070d24] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
                  alt="Student"
                  className="w-9 h-9 rounded-full border-2 border-[#070d24] object-cover"
                />
                <div className="w-9 h-9 rounded-full border-2 border-[#070d24] bg-[#e8a735] text-[#070d24] text-xs font-bold flex items-center justify-center">
                  +150k
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1 text-[#f5c55a] text-xs">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className="text-white font-bold ml-1 text-xs">4.9 / 5</span>
                </div>
                <p className="text-white/60 text-xs">
                  Trusted by 150,000+ ambitious students worldwide
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 pl-4 border-l border-white/10 text-xs text-white/70">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>98.4% Visa Success Rate</span>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Tab Interactive Search Widget */}
          <div className="lg:col-span-5 relative">
            {/* Live Social Proof Floating Card above search */}
            <div className="hidden sm:flex items-center gap-3 bg-[#0c163a]/95 backdrop-blur-xl border border-emerald-500/30 rounded-2xl px-4 py-2 shadow-xl mb-3 w-fit ml-auto animate-float-slow">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                alt="Admitted Student"
                className="w-8 h-8 rounded-full object-cover border border-emerald-400"
              />
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-emerald-400 font-bold text-[11px] uppercase tracking-wider">Admitted Today</span>
                  <span className="text-white/40 text-[11px]">·</span>
                  <span className="text-white font-semibold text-xs">Ananya S.</span>
                </div>
                <p className="text-[#f5c55a] text-[11px]">Imperial College London · £18.5k Chevening</p>
              </div>
            </div>

            {/* Main Interactive Glass Widget */}
            <div className="relative z-10 bg-white/95 backdrop-blur-2xl rounded-3xl p-6 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-white/60">
              {/* Tab Selector */}
              <div className="flex bg-gray-100/90 p-1 rounded-2xl mb-5">
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'courses'
                      ? 'bg-[#0b1437] text-white shadow-md'
                      : 'text-gray-600 hover:text-[#0b1437]'
                  }`}
                >
                  🎓 Find Course
                </button>
                <button
                  onClick={() => setActiveTab('scholarships')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'scholarships'
                      ? 'bg-[#0b1437] text-white shadow-md'
                      : 'text-gray-600 hover:text-[#0b1437]'
                  }`}
                >
                  💰 Scholarships
                </button>
                <button
                  onClick={() => setActiveTab('eligibility')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'eligibility'
                      ? 'bg-[#0b1437] text-white shadow-md'
                      : 'text-gray-600 hover:text-[#0b1437]'
                  }`}
                >
                  ⚡ Eligibility
                </button>
              </div>

              {/* TAB 1: Find Course */}
              {activeTab === 'courses' && (
                <div className="space-y-3.5 text-left">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Subject or Program
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="e.g. Computer Science, MBA, Data Science, Law..."
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:border-[#e8a735] focus:ring-2 focus:ring-[#e8a735]/20 focus:outline-none transition-all"
                      />
                      <span className="absolute left-3.5 top-3.5 text-gray-400 text-sm">🔍</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Destination
                      </label>
                      <select
                        value={searchCountry}
                        onChange={(e) => setSearchCountry(e.target.value)}
                        className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 font-medium focus:bg-white focus:border-[#e8a735] focus:outline-none transition-all"
                      >
                        <option value="">🌍 All Destinations</option>
                        <option value="usa">🇺🇸 United States</option>
                        <option value="uk">🇬🇧 United Kingdom</option>
                        <option value="australia">🇦🇺 Australia</option>
                        <option value="canada">🇨🇦 Canada</option>
                        <option value="germany">🇩🇪 Germany</option>
                        <option value="ireland">🇮🇪 Ireland</option>
                        <option value="new-zealand">🇳🇿 New Zealand</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Degree Level
                      </label>
                      <select
                        value={searchLevel}
                        onChange={(e) => setSearchLevel(e.target.value)}
                        className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 font-medium focus:bg-white focus:border-[#e8a735] focus:outline-none transition-all"
                      >
                        <option value="">🎓 Any Level</option>
                        <option value="masters">Master's (MS / MA)</option>
                        <option value="bachelors">Bachelor's (BS / BA)</option>
                        <option value="mba">MBA &amp; Management</option>
                        <option value="phd">PhD / Doctorate</option>
                        <option value="diploma">Postgrad Diploma</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Tuition Budget Preference
                    </label>
                    <select
                      value={searchBudget}
                      onChange={(e) => setSearchBudget(e.target.value)}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 font-medium focus:bg-white focus:border-[#e8a735] focus:outline-none transition-all"
                    >
                      <option value="any">💰 Any Budget / Compare All</option>
                      <option value="low">Under ₹15 Lakhs / year</option>
                      <option value="medium">₹15 – ₹25 Lakhs / year</option>
                      <option value="high">₹25+ Lakhs / year</option>
                      <option value="free">🇩🇪 Zero Tuition (Public Universities)</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSearch}
                    className="w-full py-4 bg-[#0b1437] hover:bg-[#152057] text-white font-bold rounded-xl text-sm transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>Explore 10,000+ Programs</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </button>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 font-medium">Trending searches:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['MS CS in USA', 'MBA in UK', 'Canada Tech'].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            setSearchQuery(tag);
                            handleSearch();
                          }}
                          className="px-2.5 py-1 bg-gray-100 hover:bg-[#e8a735]/20 text-[#0b1437] text-[11px] font-semibold rounded-lg transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Scholarships */}
              {activeTab === 'scholarships' && (
                <div className="space-y-4 text-left">
                  <div className="bg-gradient-to-br from-[#fef3c7] to-[#fde68a]/50 p-3.5 rounded-2xl border border-[#f59e0b]/30">
                    <div className="flex items-center gap-2 text-[#92400e] font-bold text-xs">
                      <span>✨ Instant Aid Estimator</span>
                    </div>
                    <p className="text-gray-800 text-xs mt-1">
                      Students with <strong className="text-[#92400e] font-bold">{academicScore}%+</strong> qualify for up to{' '}
                      <strong className="text-emerald-700 font-bold">100% tuition waivers</strong> &amp; living grants!
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      <span>Your Academic Grade / GPA</span>
                      <span className="text-[#0b1437] font-bold text-sm">{academicScore}%</span>
                    </div>
                    <input
                      type="range"
                      min="60"
                      max="98"
                      value={academicScore}
                      onChange={(e) => setAcademicScore(e.target.value)}
                      className="w-full accent-[#e8a735] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                      <span>60% (Pass)</span>
                      <span>75% (Distinction)</span>
                      <span>95%+ (Topper)</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Preferred Country
                    </label>
                    <select
                      value={searchCountry}
                      onChange={(e) => setSearchCountry(e.target.value)}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:border-[#e8a735] focus:outline-none"
                    >
                      <option value="">All Countries (₹500Cr+ Pool)</option>
                      <option value="uk">United Kingdom (Chevening / Vice Chancellor)</option>
                      <option value="usa">USA (Fulbright / Merit Fellowships)</option>
                      <option value="australia">Australia (Destination Aus / RTP)</option>
                      <option value="canada">Canada (Vanier / University Awards)</option>
                    </select>
                  </div>

                  <button
                    onClick={handleScholarshipAction}
                    className="w-full py-4 bg-[#e8a735] hover:bg-[#f5c55a] text-[#070d24] font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Match Available Scholarships →</span>
                  </button>
                </div>
              )}

              {/* TAB 3: Eligibility */}
              {activeTab === 'eligibility' && (
                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Intended Intake
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Fall 2026', 'Spring 2027'].map((intake) => (
                        <button
                          key={intake}
                          type="button"
                          onClick={() => setTargetIntake(intake)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                            targetIntake === intake
                              ? 'bg-[#0b1437] text-white border-[#0b1437]'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {intake}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      English Proficiency Status
                    </label>
                    <select
                      value={testStatus}
                      onChange={(e) => setTestStatus(e.target.value)}
                      className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium focus:border-[#e8a735] focus:outline-none"
                    >
                      <option value="ielts-done">✅ IELTS / TOEFL / PTE Completed (6.5+)</option>
                      <option value="booked">📅 Test Booked / Giving Soon</option>
                      <option value="not-started">✍️ Need Coaching / IELTS Prep</option>
                      <option value="waiver">💡 Looking for University English Waiver</option>
                    </select>
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5">
                    <span className="text-xl">🎯</span>
                    <div>
                      <p className="text-emerald-900 text-xs font-bold">Profile Pre-Qualified!</p>
                      <p className="text-emerald-700 text-[11px]">Eligible for 40+ Top 200 institutions worldwide.</p>
                    </div>
                  </div>

                  <button
                    onClick={handleCounsellingAction}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Get Comprehensive Report (Free) →</span>
                  </button>
                </div>
              )}
            </div>

            {/* Floating Live Visa Badge (Bottom Left) */}
            <div className="hidden sm:flex absolute -bottom-4 -left-4 sm:-left-6 z-20 items-center gap-3 bg-[#0c163a]/95 backdrop-blur-xl border border-[#e8a735]/40 rounded-2xl px-3.5 py-2.5 shadow-2xl animate-float-delayed">
              <div className="w-8 h-8 rounded-xl bg-[#e8a735]/20 flex items-center justify-center text-[#e8a735] text-base font-bold">
                ⚡
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-xs">Australian Subclass 500 Visa</p>
                <p className="text-[#f5c55a] text-[11px] font-medium">Approved in 48 Hours • Monash Univ</p>
              </div>
            </div>
          </div>
        </div>

        {/* Destination Quick Selector Strip */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-[#0b1437]/80 backdrop-blur-xl rounded-2xl p-3 sm:p-4 border border-white/10 flex flex-wrap items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e8a735]" />
              <span className="text-xs text-[#f5c55a] font-bold uppercase tracking-wider">
                Popular Destinations:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { name: 'United States', code: 'usa', flag: '🇺🇸', perk: '3-Yr STEM OPT' },
                { name: 'United Kingdom', code: 'uk', flag: '🇬🇧', perk: '2-Yr Graduate Route' },
                { name: 'Australia', code: 'australia', flag: '🇦🇺', perk: 'Up to 6-Yr Work Visa' },
                { name: 'Canada', code: 'canada', flag: '🇨🇦', perk: 'PGWP Pathway' },
                { name: 'Germany', code: 'germany', flag: '🇩🇪', perk: 'Zero Tuition' },
                { name: 'Ireland', code: 'ireland', flag: '🇮🇪', perk: 'Silicon Docks' },
              ].map((c) => (
                <button
                  key={c.code}
                  onClick={() => navigate('destination-detail', { id: c.code })}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-[#e8a735] hover:text-[#070d24] text-white text-xs font-medium transition-all group cursor-pointer"
                >
                  <span className="text-base">{c.flag}</span>
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-[10px] opacity-70 group-hover:opacity-90 hidden md:inline">({c.perk})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom subtle scroll indicator */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 pointer-events-none">
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-3 h-5 border border-white/30 rounded-full flex justify-center pt-1">
            <div className="w-1 h-1 bg-[#e8a735] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="modal-overlay z-50 p-4" onClick={() => setShowVideoModal(false)}>
          <div
            className="bg-[#0b1437] border border-[#e8a735]/40 rounded-3xl p-6 max-w-2xl w-full text-white shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[#e8a735] text-lg">🎓</span>
                <h3 className="font-display text-xl font-bold text-white">Student Journey &amp; Success Stories</h3>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="text-white/60 hover:text-white text-2xl font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/60 mb-5 border border-white/10 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=700&fit=crop&auto=format"
                alt="Student Story"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070d24] via-transparent to-transparent" />
              <div className="absolute text-center p-6">
                <div className="w-16 h-16 rounded-full bg-[#e8a735] text-[#070d24] flex items-center justify-center text-2xl font-bold mx-auto mb-3 shadow-[0_0_25px_rgba(232,167,53,0.7)] cursor-pointer hover:scale-105 transition-transform">
                  ▶
                </div>
                <h4 className="text-white font-bold text-lg">From Bangalore to Oxford University</h4>
                <p className="text-white/70 text-xs mt-1">How Ankit secured 100% Chevening Scholarship with our mentorship</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-4">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-center">
                <div className="text-[#e8a735] font-display text-xl font-bold">150,000+</div>
                <div className="text-white/60 text-xs">Visas Granted</div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-center">
                <div className="text-[#e8a735] font-display text-xl font-bold">₹500 Cr+</div>
                <div className="text-white/60 text-xs">Scholarships Won</div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-center">
                <div className="text-[#e8a735] font-display text-xl font-bold">100% Free</div>
                <div className="text-white/60 text-xs">Zero Service Fee</div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowVideoModal(false);
                navigate('counselling');
              }}
              className="w-full py-3.5 bg-[#e8a735] hover:bg-[#f5c55a] text-[#070d24] font-bold rounded-xl text-sm transition-all"
            >
              Start Your Free Journey Now →
            </button>
          </div>
        </div>
      )}

      {/* ── STATS TICKER ── */}
      <div className="bg-[#e8a735] py-3 overflow-hidden">
        <div className="ticker-inner">
          {[...stats, ...stats].map((s, i) => (
            <span key={i} className="flex items-center gap-2 mx-8 text-[#0b1437] font-semibold text-sm whitespace-nowrap">
              <span className="font-display font-bold text-base">{s.value}</span>
              <span className="opacity-70">{s.label}</span>
              <span className="mx-4 opacity-30">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── POPULAR DESTINATIONS ── */}
      <section className="py-20 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Where Will You Go?</p>
              <h2 className="font-display text-4xl text-[#0b1437] font-bold">Popular <span className="italic">Destinations</span></h2>
            </div>
            <button onClick={() => navigate('destinations')} className="hidden md:flex items-center gap-2 text-[#0b1437] font-semibold text-sm hover:text-[#e8a735] transition-colors">
              View all destinations →
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {destinations.map((dest, i) => (
              <button
                key={dest.id}
                onClick={() => navigate('destination-detail', { id: dest.id })}
                className={`relative overflow-hidden rounded-2xl group card-hover text-left ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                style={{ minHeight: i === 0 ? '340px' : '160px' }}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1437]/90 via-[#0b1437]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-2xl mb-1">{dest.flag}</div>
                  <h3 className={`font-display text-white font-bold ${i === 0 ? 'text-2xl' : 'text-lg'}`}>{dest.name}</h3>
                  <p className="text-white/70 text-xs mt-1">{dest.universities} universities · {dest.students} students</p>
                  {i === 0 && (
                    <p className="text-white/60 text-sm mt-2 line-clamp-2">{dest.tagline}</p>
                  )}
                </div>
                <div className="absolute top-3 right-3 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore →
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED UNIVERSITIES ── */}
      <section className="py-20 bg-[#0b1437]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">World-Class Institutions</p>
              <h2 className="font-display text-4xl text-white font-bold">Featured <span className="italic text-[#e8a735]">Universities</span></h2>
            </div>
            <button onClick={() => navigate('universities')} className="hidden md:flex items-center gap-2 text-white/60 font-semibold text-sm hover:text-[#e8a735] transition-colors">
              View all →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {universities.slice(0, 6).map(uni => (
              <div key={uni.id} className="bg-[#152057] rounded-2xl overflow-hidden group card-hover cursor-pointer" onClick={() => navigate('universities')}>
                <div className="relative h-40 overflow-hidden">
                  <img src={uni.image} alt={uni.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152057] to-transparent" />
                  <div className="absolute top-3 left-3 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-2.5 py-1 rounded-full">
                    #{uni.ranking} QS
                  </div>
                  <div className="absolute top-3 right-3 bg-[#0b1437]/70 text-white text-xs px-2 py-1 rounded-full">
                    {uni.logo}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold font-display text-lg mb-1">{uni.name}</h3>
                  <p className="text-white/50 text-sm mb-3">{uni.city}, {uni.country}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#e8a735] font-semibold">{uni.tuition}/yr</span>
                    <span className="text-white/40">{uni.programs}+ programs</span>
                    <span className="text-white/40">{uni.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button onClick={() => navigate('universities')} className="px-8 py-3 border border-[#e8a735]/50 text-[#e8a735] font-semibold rounded-xl hover:bg-[#e8a735]/10 transition-colors">
              Browse All 750+ Universities
            </button>
          </div>
        </div>
      </section>

      {/* ── SCHOLARSHIPS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Fund Your Future</p>
              <h2 className="font-display text-4xl text-[#0b1437] font-bold">Top <span className="italic">Scholarships</span></h2>
            </div>
            <button onClick={() => navigate('scholarships')} className="hidden md:flex items-center gap-2 text-[#0b1437] font-semibold text-sm hover:text-[#e8a735] transition-colors">
              View all scholarships →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {scholarships.slice(0, 6).map(s => (
              <div key={s.id} className="border-2 border-gray-100 rounded-2xl p-5 card-hover cursor-pointer hover:border-[#e8a735]/50" onClick={() => navigate('scholarships')}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    s.type === 'Government' ? 'bg-blue-50 text-blue-700' : s.type === 'Merit' ? 'bg-green-50 text-green-700' : 'bg-purple-50 text-purple-700'
                  }`}>
                    {s.type}
                  </div>
                  <span className="text-xl">{destinations.find(d => d.name === s.country || d.name === s.country.replace(' Zealand', ' New Zealand'))?.flag || '🌍'}</span>
                </div>
                <h3 className="font-display text-[#0b1437] font-bold text-lg mb-1 line-clamp-2">{s.name}</h3>
                <p className="text-[#0b1437]/50 text-sm mb-3">{s.provider} · {s.country}</p>
                <div className="bg-[#f5f0e8] rounded-xl p-3 mb-4">
                  <div className="text-[#e8a735] font-display font-bold text-xl">{s.amount}</div>
                  <div className="text-[#0b1437]/60 text-xs mt-0.5">Covers: {s.covers}</div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-red-500 font-medium">⏰ Deadline: {s.deadline}</span>
                  <span className="text-[#0b1437]/50">{s.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Our Process</p>
            <h2 className="font-display text-4xl text-[#0b1437] font-bold">Your Journey to <span className="italic">Global Education</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '🎯', title: 'Free Counselling', desc: 'Meet our expert counsellors. Discuss your goals, academic background, and career aspirations.' },
              { step: '02', icon: '🔍', title: 'Course & Uni Selection', desc: 'We shortlist the best-fit universities and programs based on your profile and preferences.' },
              { step: '03', icon: '📋', title: 'Application Support', desc: 'Complete SOP writing, documentation, and application submission with our step-by-step guidance.' },
              { step: '04', icon: '✈️', title: 'Pre-Departure', desc: 'Visa guidance, accommodation, loans, forex, and orientation to ensure a smooth transition.' },
            ].map(s => (
              <div key={s.step} className="bg-white rounded-2xl p-6 relative overflow-hidden group card-hover">
                <div className="absolute -top-4 -right-4 text-[120px] font-display font-black text-[#0b1437]/5 leading-none select-none">
                  {s.step}
                </div>
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-display text-[#0b1437] font-bold text-xl mb-2">{s.title}</h3>
                <p className="text-[#0b1437]/60 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-4 w-12 h-1 bg-[#e8a735] rounded group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button onClick={() => navigate('counselling')} className="px-8 py-4 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#152057] transition-colors shadow-lg">
              Start Your Journey – It's Free →
            </button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-[#0b1437] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Real Stories</p>
            <h2 className="font-display text-4xl text-white font-bold">Students Who <span className="italic text-[#e8a735]">Made It</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <div key={t.id} className={`bg-[#152057] rounded-2xl p-6 ${i === 1 ? 'md:mt-6' : ''}`}>
                <div className="flex items-center gap-1 mb-4">
                  {Array(5).fill(0).map((_, i) => <span key={i} className="text-[#e8a735] text-sm">★</span>)}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#e8a735]/30" />
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-[#e8a735] text-xs">{t.course}</div>
                    <div className="text-white/40 text-xs">{t.university} · {t.country}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-4 text-white/50 text-sm">
              <span>See 500+ more success stories</span>
              <button onClick={() => navigate('about')} className="text-[#e8a735] font-medium hover:underline">Read all stories →</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Connect & Learn</p>
              <h2 className="font-display text-4xl text-[#0b1437] font-bold">Upcoming <span className="italic">Events</span></h2>
            </div>
            <button onClick={() => navigate('events')} className="hidden md:flex items-center gap-2 text-[#0b1437] font-semibold text-sm hover:text-[#e8a735] transition-colors">
              All events →
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {events.slice(0, 3).map(ev => (
              <div key={ev.id} className="rounded-2xl overflow-hidden border-2 border-gray-100 card-hover cursor-pointer" onClick={() => navigate('events')}>
                <div className="relative h-44 overflow-hidden">
                  <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-[#0b1437] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {ev.type}
                  </div>
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${ev.mode === 'Online' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {ev.mode}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-[#0b1437] font-bold text-lg mb-2 line-clamp-2">{ev.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-[#0b1437]/50 mb-3">
                    <span>📅 {ev.date}</span>
                    <span>🕐 {ev.time}</span>
                  </div>
                  <p className="text-[#0b1437]/60 text-sm line-clamp-2 mb-4">{ev.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-[#0b1437]/40">{ev.registered}/{ev.seats} registered</div>
                    <button className="px-4 py-2 bg-[#0b1437] text-white text-xs font-bold rounded-lg hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                      Register Free
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Expert Insights</p>
              <h2 className="font-display text-4xl text-[#0b1437] font-bold">Latest <span className="italic">Resources</span></h2>
            </div>
            <button onClick={() => navigate('blog')} className="hidden md:flex items-center gap-2 text-[#0b1437] font-semibold text-sm hover:text-[#e8a735] transition-colors">
              View all articles →
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map(post => (
              <div key={post.id} className="bg-white rounded-2xl overflow-hidden card-hover cursor-pointer" onClick={() => navigate('blog')}>
                <div className="relative h-44 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white text-[#0b1437] text-xs font-semibold px-2.5 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-[#0b1437] font-bold text-lg mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-[#0b1437]/60 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-[#0b1437]/40">
                    <span>{post.author}</span>
                    <span>{post.readTime} read</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 bg-[#0b1437] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524820197278-540916411e20?w=1600&h=600&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-4">Ready to Begin?</p>
          <h2 className="font-display text-5xl text-white font-bold mb-5 italic">
            Let's Find Your Perfect University Together
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Book a free 30-minute consultation with our expert counsellors. No commitment, no fees.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => navigate('counselling')} className="px-8 py-4 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors shadow-[0_4px_24px_rgba(232,167,53,0.4)]">
              Book Free Counselling
            </button>
            <button onClick={() => navigate('tools')} className="px-8 py-4 border border-white/30 text-white font-semibold rounded-xl hover:border-[#e8a735] hover:text-[#e8a735] transition-colors">
              Try Our Tools
            </button>
          </div>
          <p className="mt-6 text-white/30 text-sm">Join 1,50,000+ students who trusted kiaspireaabroad</p>
        </div>
      </section>
    </div>
  );
}
