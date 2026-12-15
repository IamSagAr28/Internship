import { useState, useEffect } from 'react';
import { DESTINATIONS, UNIVERSITIES, SCHOLARSHIPS, TESTIMONIALS, BLOG_POSTS, STATS, EVENTS } from '../data/constants';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'course' | 'university' | 'destination'>('course');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [heroImage, setHeroImage] = useState(0);
  const [countersVisible, setCountersVisible] = useState(false);

  const heroImages = [
    'https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=1600&h=900&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=1600&h=900&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&h=900&fit=crop&auto=format',
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroImage(h => (h + 1) % heroImages.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(a => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCountersVisible(true); },
      { threshold: 0.3 }
    );
    const el = document.getElementById('stats-section');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType === 'university') onNavigate('universities');
    else if (searchType === 'destination') onNavigate('destination-australia');
    else onNavigate('universities');
  };

  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[640px] max-h-[900px] overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === heroImage ? 1 : 0 }}
          >
            <img src={img} alt="Students" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="hero-overlay absolute inset-0" />

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-12 w-72 h-72 rounded-full bg-[#E84B1A]/15 blur-3xl" />
        <div className="absolute bottom-1/4 left-8 w-48 h-48 rounded-full bg-[#F59E0B]/15 blur-2xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center pt-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E84B1A]/20 border border-[#E84B1A]/40 rounded-full text-[#FF8C65] text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#E84B1A] inline-block" />
              Trusted by 45,000+ Students
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6">
              Your Dream
              <br />
              <span className="italic text-[#F59E0B]">University</span>
              <br />
              Awaits Abroad
            </h1>

            <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Expert guidance for studying in Australia, UK, USA, Canada, Germany and more. Free counselling, scholarship support, and end-to-end application help.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl max-w-2xl">
              <div className="flex rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                {(['course', 'university', 'destination'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSearchType(type)}
                    className={`px-3 py-2 text-xs font-semibold capitalize transition-colors ${searchType === type ? 'bg-[#0B1B3E] text-white' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={`Search for a ${searchType}…`}
                className="flex-1 px-4 py-2 text-gray-800 text-sm outline-none placeholder:text-gray-400 min-w-0"
              />
              <button type="submit" className="bg-[#E84B1A] hover:bg-[#d43e10] text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors whitespace-nowrap">
                Search →
              </button>
            </form>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['MBA in UK', 'CS in USA', 'Engineering Germany', 'Nursing Australia', 'MBA Canada'].map(q => (
                <button
                  key={q}
                  onClick={() => nav('universities')}
                  className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white/90 text-xs rounded-full border border-white/20 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroImage(i)}
              className={`h-1 rounded-full transition-all duration-300 ${i === heroImage ? 'w-8 bg-[#E84B1A]' : 'w-2 bg-white/40'}`}
            />
          ))}
        </div>

        {/* Floating stat cards */}
        <div className="absolute bottom-8 right-8 hidden xl:flex flex-col gap-3 z-10">
          <div className="bg-white/95 backdrop-blur rounded-xl p-3 shadow-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-lg">✅</div>
            <div>
              <div className="text-[#0B1B3E] font-bold text-sm">98.5% Visa Success</div>
              <div className="text-gray-400 text-xs">Highest in industry</div>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur rounded-xl p-3 shadow-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-lg">🏆</div>
            <div>
              <div className="text-[#0B1B3E] font-bold text-sm">₹120 Cr+ in Scholarships</div>
              <div className="text-gray-400 text-xs">Secured for students</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section id="stats-section" className="bg-[#0B1B3E] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {STATS.map((stat, i) => (
              <div key={stat.label} className={`stat-animate`} style={{ animationDelay: `${i * 0.1}s`, opacity: countersVisible ? 1 : 0 }}>
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-white/50 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POPULAR DESTINATIONS ===== */}
      <section className="py-20 px-6 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label text-[#E84B1A] mb-2">Where Will You Study?</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
                Popular Study
                <br />
                <span className="italic text-[#E84B1A]">Destinations</span>
              </h2>
            </div>
            <button onClick={() => nav('universities')} className="hidden md:flex items-center gap-2 text-[#E84B1A] font-semibold text-sm hover:gap-3 transition-all">
              Explore All <span>→</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {DESTINATIONS.slice(0, 7).map((dest, i) => (
              <button
                key={dest.id}
                onClick={() => nav(`destination-${dest.id}`)}
                className={`dest-card rounded-2xl overflow-hidden group cursor-pointer text-left ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                style={{ minHeight: i === 0 ? '340px' : '200px' }}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover"
                  style={{ minHeight: 'inherit' }}
                />
                <div className="absolute inset-0 z-10 flex flex-col justify-end p-5">
                  <div className="text-3xl mb-1">{dest.flag}</div>
                  <div className="text-white font-bold text-lg leading-tight">{dest.name}</div>
                  <div className="text-white/70 text-sm mt-1">{dest.universities} Universities</div>
                  {i === 0 && (
                    <div className="mt-2">
                      <div className="text-white/60 text-xs">{dest.tagline}</div>
                      <div className="mt-3 inline-flex items-center gap-1.5 bg-[#E84B1A] text-white text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore →
                      </div>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED UNIVERSITIES ===== */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label text-[#E84B1A] mb-2">World-Class Institutions</div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E] mb-3">
              Featured <span className="italic text-[#E84B1A]">Universities</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">Direct partnerships with 750+ universities — guaranteed support for your application.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNIVERSITIES.filter(u => u.featured).slice(0, 6).map(uni => (
              <button
                key={uni.id}
                onClick={() => nav('universities')}
                className="card-lift bg-white border border-gray-100 rounded-2xl overflow-hidden text-left group"
              >
                <div className="relative h-40 bg-gray-100 overflow-hidden">
                  <img src={uni.image} alt={uni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="ribbon bg-[#F59E0B] text-[#0B1B3E]">#{uni.ranking} QS</div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-[#0B1B3E] text-sm leading-tight">{uni.name}</h3>
                      <div className="text-gray-400 text-xs mt-0.5">{uni.city} · {uni.type}</div>
                    </div>
                    <span className="text-2xl flex-shrink-0">{uni.logo}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {uni.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-orange-50 text-[#E84B1A] text-xs rounded-full font-medium">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-50">
                    <span>💰 {uni.tuition}</span>
                    <span>📋 Intake: {uni.intake.join(', ')}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <button onClick={() => nav('universities')} className="bg-[#0B1B3E] hover:bg-[#1A3A6E] text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors">
              Browse All 750+ Universities →
            </button>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 px-6 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-label text-[#E84B1A] mb-2">Simple 5-Step Process</div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
              How We Help
              <br />
              <span className="italic text-[#E84B1A]">You Succeed</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              { step: '01', icon: '🎯', title: 'Free Counselling', desc: 'One-on-one session with an expert to understand your profile, goals, and best-fit destinations.' },
              { step: '02', icon: '🔍', title: 'Profile Evaluation', desc: 'Academic background, test scores, work experience — we identify the best universities for you.' },
              { step: '03', icon: '📝', title: 'Application Support', desc: 'SOP writing, LOR guidance, scholarship search, and complete application review.' },
              { step: '04', icon: '✈️', title: 'Visa Assistance', desc: 'Complete visa documentation, financial proof guidance, and mock visa interviews.' },
              { step: '05', icon: '🎓', title: 'Pre-Departure', desc: 'Accommodation, forex, insurance, banking setup, and orientation before you fly.' },
            ].map((s, i) => (
              <div key={s.step} className="relative">
                {i < 4 && <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-[#E84B1A]/40 to-transparent z-0" />}
                <div className="relative z-10 bg-white rounded-2xl p-6 text-center border border-gray-100 card-lift">
                  <div className="w-14 h-14 bg-[#0B1B3E] rounded-xl flex items-center justify-center text-2xl mx-auto mb-3">
                    {s.icon}
                  </div>
                  <div className="text-[#E84B1A] font-bold text-xs uppercase tracking-widest mb-1">{s.step}</div>
                  <div className="font-bold text-[#0B1B3E] text-sm mb-2">{s.title}</div>
                  <div className="text-gray-400 text-xs leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => nav('counselling')} className="bg-[#E84B1A] hover:bg-[#d43e10] text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors shadow-lg">
              Book My Free Counselling Session →
            </button>
          </div>
        </div>
      </section>

      {/* ===== POPULAR COURSES ===== */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label text-[#E84B1A] mb-2">Top Programs</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
                Popular <span className="italic text-[#E84B1A]">Courses</span>
              </h2>
            </div>
            <button onClick={() => nav('universities')} className="hidden md:flex items-center gap-2 text-[#E84B1A] font-semibold text-sm hover:gap-3 transition-all">
              All Courses <span>→</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: '💻', name: 'Computer Science & IT', unis: '420+ programs', destinations: 'USA, UK, Canada, Germany', color: 'from-blue-600 to-indigo-700', avg: '₹28 Lakhs/year' },
              { icon: '📊', name: 'Business & MBA', unis: '380+ programs', destinations: 'UK, Australia, Canada, USA', color: 'from-orange-500 to-red-600', avg: '₹32 Lakhs/year' },
              { icon: '⚙️', name: 'Engineering', unis: '510+ programs', destinations: 'Germany, USA, Canada, Australia', color: 'from-green-600 to-teal-700', avg: '₹22 Lakhs/year' },
              { icon: '🏥', name: 'Medicine & Healthcare', unis: '180+ programs', destinations: 'UK, Australia, New Zealand, Ireland', color: 'from-pink-500 to-rose-600', avg: '₹38 Lakhs/year' },
              { icon: '⚖️', name: 'Law', unis: '160+ programs', destinations: 'UK, USA, Australia, Canada', color: 'from-purple-600 to-violet-700', avg: '₹30 Lakhs/year' },
              { icon: '🎨', name: 'Arts, Design & Media', unis: '240+ programs', destinations: 'UK, USA, Australia', color: 'from-amber-500 to-orange-600', avg: '₹24 Lakhs/year' },
            ].map(course => (
              <button
                key={course.name}
                onClick={() => nav('universities')}
                className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all group card-lift text-left"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {course.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[#0B1B3E] group-hover:text-[#E84B1A] transition-colors">{course.name}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{course.unis} · {course.destinations}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-[#0B1B3E] font-semibold text-sm">{course.avg}</div>
                  <div className="text-gray-400 text-xs">avg tuition</div>
                </div>
                <span className="text-gray-300 group-hover:text-[#E84B1A] transition-colors text-lg">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SCHOLARSHIPS ===== */}
      <section className="py-20 px-6 bg-[#0B1B3E]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label text-[#F59E0B] mb-2">Fund Your Education</div>
              <h2 className="font-serif text-4xl md:text-5xl text-white">
                Top <span className="italic text-[#F59E0B]">Scholarships</span>
              </h2>
              <p className="text-white/60 mt-3 max-w-sm">We've helped students secure ₹120 Cr+ in scholarships. Let us find the right one for you.</p>
            </div>
            <button onClick={() => nav('scholarships')} className="hidden md:flex items-center gap-2 text-[#F59E0B] font-semibold text-sm hover:gap-3 transition-all">
              All Scholarships <span>→</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SCHOLARSHIPS.slice(0, 3).map(sch => (
              <div key={sch.id} className="bg-white/8 border border-white/10 rounded-2xl p-6 card-lift hover:bg-white/12 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#E84B1A]/15 flex items-center justify-center text-2xl">🏆</div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${sch.status === 'Closing Soon' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                    {sch.status}
                  </span>
                </div>
                <h3 className="text-white font-bold text-sm leading-tight mb-1">{sch.name}</h3>
                <div className="text-[#F59E0B] font-bold text-lg mb-2">{sch.amountINR}</div>
                <p className="text-white/55 text-xs leading-relaxed mb-4 line-clamp-2">{sch.description}</p>
                <div className="flex items-center justify-between text-xs text-white/50 pt-3 border-t border-white/10">
                  <span>⏰ Deadline: {sch.deadline}</span>
                  <span>{sch.level}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button onClick={() => nav('scholarships')} className="border border-white/20 hover:border-[#F59E0B] text-white hover:text-[#F59E0B] font-semibold px-8 py-3.5 rounded-full text-sm transition-colors">
              View All Scholarships →
            </button>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 px-6 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label text-[#E84B1A] mb-2">Real Success Stories</div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
              Students Who
              <br />
              <span className="italic text-[#E84B1A]">Made It</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <div
                key={t.id}
                className={`bg-white rounded-2xl p-6 border-2 transition-all duration-300 card-lift ${i === activeTestimonial % 3 ? 'border-[#E84B1A] shadow-xl' : 'border-transparent'}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#E84B1A]/20" />
                  <div>
                    <div className="font-bold text-[#0B1B3E] text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.from} → {t.destination}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-[#F59E0B] text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 italic">"{t.review}"</p>
                {t.scholarship && (
                  <div className="mt-3 inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    🏆 {t.scholarship}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.slice(3, 5).map(t => (
              <div key={t.id} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift flex gap-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#E84B1A]/20 flex-shrink-0" />
                <div>
                  <div className="font-bold text-[#0B1B3E] text-sm">{t.name} · <span className="text-gray-400 font-normal">{t.destination}</span></div>
                  <div className="flex gap-0.5 my-1">
                    {Array.from({ length: t.rating }).map((_, j) => <span key={j} className="text-[#F59E0B] text-xs">★</span>)}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 italic">"{t.review}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENTS ===== */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label text-[#E84B1A] mb-2">Join Us Live</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
                Upcoming <span className="italic text-[#E84B1A]">Events</span>
              </h2>
            </div>
            <button onClick={() => nav('events')} className="hidden md:flex items-center gap-2 text-[#E84B1A] font-semibold text-sm hover:gap-3 transition-all">
              All Events <span>→</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EVENTS.slice(0, 3).map(event => (
              <button
                key={event.id}
                onClick={() => nav('events')}
                className="card-lift bg-[#FAFAF5] rounded-2xl overflow-hidden text-left group"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-[#0B1B3E] text-white text-xs font-semibold px-2.5 py-1 rounded-full">{event.type}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${event.mode === 'Online' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{event.mode}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0B1B3E] text-sm leading-tight mb-2 group-hover:text-[#E84B1A] transition-colors">{event.title}</h3>
                  <div className="flex flex-col gap-1 text-xs text-gray-500 mb-3">
                    <span>📅 {event.date} · {event.time}</span>
                    <span>📍 {event.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mr-3">
                      <div className="bg-[#E84B1A] h-1.5 rounded-full" style={{ width: `${(event.registered / event.seats) * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{event.seats - event.registered} left</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BLOG ===== */}
      <section className="py-20 px-6 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label text-[#E84B1A] mb-2">Expert Insights</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0B1B3E]">
                From Our <span className="italic text-[#E84B1A]">Blog</span>
              </h2>
            </div>
            <button onClick={() => nav('blog')} className="hidden md:flex items-center gap-2 text-[#E84B1A] font-semibold text-sm hover:gap-3 transition-all">
              All Articles <span>→</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map(post => (
              <button
                key={post.id}
                onClick={() => nav('blog')}
                className="card-lift bg-white rounded-2xl overflow-hidden text-left group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#E84B1A] text-white text-xs font-semibold px-2.5 py-1 rounded-full">{post.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0B1B3E] text-sm leading-snug mb-2 group-hover:text-[#E84B1A] transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400 pt-3 border-t border-gray-50">
                    <span>{post.author}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime} read</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 px-6 bg-[#E84B1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#0B1B3E] blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="font-serif text-4xl md:text-5xl text-white mb-4">
            Ready to Start Your
            <br />
            <span className="italic">Study Abroad Journey?</span>
          </div>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Get a free profile evaluation and expert guidance from our experienced counsellors. Over 45,000 students have trusted us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => nav('counselling')}
              className="bg-white text-[#E84B1A] font-bold px-8 py-4 rounded-full text-sm hover:bg-gray-50 transition-colors shadow-xl"
            >
              Book Free Counselling →
            </button>
            <button
              onClick={() => nav('tools')}
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              Try Our Study Tools
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
