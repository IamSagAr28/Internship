import { useState, useRef, useEffect } from 'react';
import { CertificateShowcase } from './components/CertificateShowcase';
import {
  AWSLogo,
  GoogleCloudLogo,
  MicrosoftLogo,
  IBMLogo,
  MetaLogo,
  MITLogo,
  CaltechLogo,
  PurdueLogo,
  WhartonLogo,
  PMILogo,
  ECCouncilLogo,
  CompTIALogo,
  IITKanpurLogo,
  BoeingLogo,
  ShellLogo,
  AccentureLogo,
  PMICertBadge,
  AWSCertBadge,
  AzureCertBadge,
  SecurityCertBadge,
  CaltechCertBadge,
  PurdueCertBadge,
} from './components/VendorLogos';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Program {
  id: number;
  title: string;
  partner: string;
  duration: string;
  mode: string;
  rating: number;
  reviews: number;
  price: string;
  tag: string;
  img: string;
  accent: string;
  badge?: string;
  badgeType: 'caltech' | 'mit' | 'purdue' | 'wharton' | 'aws' | 'pmi';
  examCode: string;
  voucherText: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROGRAMS: Program[] = [
  {
    id: 1, tag: 'Cloud',
    title: 'Post Graduate Program in Cloud Computing',
    partner: 'Caltech CTME', duration: '11 Months', mode: 'Live Online',
    rating: 4.8, reviews: 2841, price: '$3,999', img: '1451187580459-43490279c0fa',
    accent: '#2563eb', badge: 'Top Rated',
    badgeType: 'caltech',
    examCode: 'AWS SAA-C03 & Azure AZ-104',
    voucherText: '$300 Exam Voucher Included',
  },
  {
    id: 2, tag: 'Security',
    title: 'Post Graduate Program in Cybersecurity',
    partner: 'MIT SCC', duration: '6 Months', mode: 'Live Online',
    rating: 4.7, reviews: 1923, price: '$2,999', img: '1550751827-4bd374c3f58b',
    accent: '#7c3aed', badge: 'New',
    badgeType: 'mit',
    examCode: 'EC-Council CEH v13 / CompTIA',
    voucherText: 'Official CEH Exam Included',
  },
  {
    id: 3, tag: 'Data',
    title: 'Data Science Bootcamp with Python & ML',
    partner: 'Purdue University', duration: '9 Months', mode: 'Blended',
    rating: 4.9, reviews: 4512, price: '$1,799', img: '1504868584819-f8e8b4b6d7e3',
    accent: '#059669', badge: 'Bestseller',
    badgeType: 'purdue',
    examCode: 'Purdue & IBM Joint AI Certificate',
    voucherText: 'Dual Verified Credentials',
  },
  {
    id: 4, tag: 'AI',
    title: 'AI & Machine Learning Bootcamp',
    partner: 'Wharton Online', duration: '11 Months', mode: 'Live Online',
    rating: 4.8, reviews: 3201, price: '$3,499', img: '1677442136019-21780ecad995',
    accent: '#d97706', badge: 'Top Rated',
    badgeType: 'wharton',
    examCode: 'Wharton Executive AI Capstone',
    voucherText: 'Official Executive Digital Badge',
  },
  {
    id: 5, tag: 'DevOps',
    title: 'DevOps Engineer Master Program',
    partner: 'AWS Authorized', duration: '12 Months', mode: 'Self-Paced',
    rating: 4.6, reviews: 2087, price: '$1,299', img: '1667372393119-3d4c48d07fc9',
    accent: '#dc2626',
    badgeType: 'aws',
    examCode: 'AWS Certified DevOps Pro (DOP-C02)',
    voucherText: '$300 AWS Exam Voucher Included',
  },
  {
    id: 6, tag: 'PM',
    title: 'PMP® Certification Training Program',
    partner: 'PMI Authorized', duration: '3 Months', mode: 'Live Online',
    rating: 4.9, reviews: 6401, price: '$899', img: '1552664730-d307ca884978',
    accent: '#0891b2', badge: 'Most Popular',
    badgeType: 'pmi',
    examCode: 'Official PMI PMP® (35 Contact Hours)',
    voucherText: '$575 PMI Exam Voucher Included',
  },
];

const FREE_COURSES = [
  { title: 'Python for Beginners', hours: '3h 20m', lessons: 12, enrolled: '284K', img: '1526379095098-d400fd0bf935', cat: 'Programming' },
  { title: 'AWS Cloud Practitioner', hours: '4h 10m', lessons: 16, enrolled: '197K', img: '1451187580459-43490279c0fa', cat: 'Cloud' },
  { title: 'Agile & Scrum Fundamentals', hours: '2h 45m', lessons: 10, enrolled: '321K', img: '1552664730-d307ca884978', cat: 'Management' },
  { title: 'Digital Marketing 101', hours: '3h 30m', lessons: 14, enrolled: '156K', img: '1460925895917-afdab827c52f', cat: 'Marketing' },
];

const TESTIMONIALS = [
  {
    name: 'Sarah Chen', role: 'Senior Cloud Architect, AWS', hike: '+47%',
    avatar: '1494790108755-2616b9c2d6d7', course: 'Cloud Computing PG Program',
    quote: "Three months after graduating, I received a 47% salary hike and moved into my dream role. The caliber of instruction — MIT faculty, real-world projects — is unlike anything I'd experienced before.",
  },
  {
    name: 'Marcus Johnson', role: 'Data Science Lead, Goldman Sachs', hike: '+62%',
    avatar: '1472099645785-5658abf4ff4e', course: 'Data Science Bootcamp',
    quote: 'I transitioned from finance analyst to data science lead in under a year. The mentorship quality and curriculum depth exceeded every expectation.',
  },
  {
    name: 'Priya Patel', role: 'Cybersecurity Manager, KPMG', hike: '+38%',
    avatar: '1438761681033-6461ffad8d80', course: 'Cybersecurity Specialist',
    quote: 'Access to MIT faculty and a global peer network made all the difference. I passed CISSP on my first attempt and was promoted within 6 months.',
  },
];

const PARTNER_ITEMS = [
  { name: 'MIT Professional Education', logo: <MITLogo className="h-6" /> },
  { name: 'Caltech CTME', logo: <CaltechLogo className="h-6" /> },
  { name: 'Purdue University', logo: <PurdueLogo className="h-6" /> },
  { name: 'Wharton Online', logo: <WhartonLogo className="h-6" /> },
  { name: 'Amazon Web Services', logo: <AWSLogo className="h-6" /> },
  { name: 'Google Cloud', logo: <GoogleCloudLogo className="h-6" /> },
  { name: 'Microsoft Learn', logo: <MicrosoftLogo className="h-6" /> },
  { name: 'IBM Skills Network', logo: <IBMLogo className="h-6" /> },
  { name: 'PMI® Premier Partner', logo: <PMILogo className="h-6" /> },
  { name: 'EC-Council Cybersecurity', logo: <ECCouncilLogo className="h-6" /> },
  { name: 'CompTIA Authorized', logo: <CompTIALogo className="h-6" /> },
  { name: 'Meta Technologies', logo: <MetaLogo className="h-6" /> },
  { name: 'IIT Kanpur', logo: <IITKanpurLogo className="h-6" /> },
];

const REASONS = [
  { n: '01', title: 'World-Class Faculty', body: 'Learn directly from MIT, Wharton, Caltech, and Purdue instructors in live, interactive sessions.', icon: '🎓', img: '1524178232363-1fb2b075b655' },
  { n: '02', title: 'Accredited Industry Certificates', body: 'Co-created credentials recognized by 1,500+ hiring partners with verifiable tamper-proof blockchain hashes.', icon: '🏆', img: '1588072432836-e10032774350' },
  { n: '03', title: 'Career Services & Placement', body: 'Resume reviews, mock interviews, LinkedIn audits, and direct recruiter referrals — all included.', icon: '💼', img: '1571260899304-425eee4c7efc' },
  { n: '04', title: '1-on-1 Live Mentoring', body: 'Weekly 1-on-1 sessions with senior practitioners who guide your learning and career transitions.', icon: '🎯', img: '1531482615713-2afd69097998' },
  { n: '05', title: 'Flexible Schedule', body: 'Weekday evenings, weekends, or fully self-paced — learn around your life, not the other way.', icon: '⏰', img: '1517245386807-bb43f82c33c4' },
  { n: '06', title: 'Lifetime Access & Alumni Network', body: 'Updated curriculum, global alumni directory, and course recordings — yours forever after enrollment.', icon: '♾️', img: '1427504494785-3a9ca7044f45' },
];

// ─── Scroll Reveal Hook ────────────────────────────────────────────────────────

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

// ─── 3D Mouse Tilt Hook ───────────────────────────────────────────────────────

function use3DTilt(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg) scale(1.02) translateY(-6px)`;
      el.style.boxShadow = `${-x * 20}px ${-y * 20}px 60px rgba(0,0,0,0.25)`;
    };
    const handleLeave = () => {
      el.style.transform = '';
      el.style.boxShadow = '';
    };
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [ref]);
}

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState('0');

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        // Parse number
        const num = parseFloat(target.replace(/[^0-9.]/g, ''));
        const prefix = target.match(/^\$/) ? '$' : '';
        const suf = target.replace(/[0-9.$]/g, '');
        const duration = 1800;
        const steps = 60;
        const stepVal = num / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += stepVal;
          if (current >= num) { current = num; clearInterval(timer); }
          const formatted = Number.isInteger(num) ? Math.floor(current).toLocaleString() : current.toFixed(0);
          setDisplayed(`${prefix}${formatted}${suf}`);
        }, duration / steps);
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{displayed}{suffix}</span>;
}

// ─── Utility ──────────────────────────────────────────────────────────────────

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className={`w-3 h-3 ${i < Math.floor(n) ? 'star' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function Chip({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`pill border ${dark ? 'border-white/15 text-white/60' : 'border-black/10 text-gray-500'}`}>
      {children}
    </span>
  );
}

// ─── Announcement Banner ──────────────────────────────────────────────────────

function Banner() {
  const [on, setOn] = useState(true);
  if (!on) return null;
  const msg = '         🎉 Limited offer — 40% off all programs, ends Sunday   •   New MIT PG Program in AI & ML now enrolling   •   Free trial classes available on every program ';
  return (
    <div className="bg-gradient-to-r from-[#0a1628] via-[#0f1f3d] to-[#0a1628] border-b border-white/5 overflow-hidden relative" style={{ height: 36 }}>
      <div className="scan-line" />
      <div className="ticker-track inline-flex items-center h-full">
        <span className="text-white/70 text-xs font-medium">{msg}{msg}</span>
      </div>
      <button
        onClick={() => setOn(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
        aria-label="Dismiss"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ focusSearch }: { focusSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-glass shadow-sm' : 'bg-white/95 backdrop-blur-md border-b border-black/[0.06]'}`}>
      <div className="max-w-7xl mx-auto px-5 h-[60px] flex items-center gap-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0 group">
          <span className="w-7 h-7 rounded-[7px] bg-[#ff6b2b] grid place-items-center ring-glow transition-all group-hover:scale-110">
            <span className="text-white font-display font-black text-[13px] leading-none">S</span>
          </span>
          <span className="font-display font-bold text-[#0f1f3d] text-[17px] tracking-tight">
            Simpli<span className="text-[#ff6b2b]">learn</span>
          </span>
        </a>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1">
          {['Programs', 'Business', 'Live Learning', 'Certifications', 'Resources'].map((l) => (
            <div
              key={l}
              className="relative"
              onMouseEnter={() => setDrop(l)}
              onMouseLeave={() => setDrop('')}
            >
              <button className="flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium text-gray-600 hover:text-[#0f1f3d] rounded-lg hover:bg-gray-50 transition-all">
                {l}
                {['Programs', 'Certifications', 'Resources'].includes(l) && (
                  <svg className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${drop === l ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>

              {drop === l && ['Programs', 'Certifications', 'Resources'].includes(l) && (
                <div
                  className="absolute top-full left-0 pt-2"
                  onMouseEnter={() => setDrop(l)}
                  onMouseLeave={() => setDrop('')}
                  style={{ animation: 'bounce-in 0.2s ease forwards' }}
                >
                  <div className="bg-white border border-black/[0.06] rounded-2xl shadow-2xl shadow-black/10 py-1.5 w-56 overflow-hidden">
                    {/* Top glow accent */}
                    <div className="h-0.5 mx-3 mb-1.5 rounded-full bg-gradient-to-r from-transparent via-[#ff6b2b]/40 to-transparent" />
                    {['Cloud Computing', 'Data Science', 'AI & Machine Learning', 'Cybersecurity', 'DevOps', 'Project Management', 'Full Stack Dev'].map((item) => (
                      <button key={item} className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-[13px] text-gray-600 hover:bg-orange-50 hover:text-[#ff6b2b] transition-all group">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-200 group-hover:bg-[#ff6b2b] transition-colors shrink-0" />
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={focusSearch}
            className="hidden md:flex items-center gap-2 text-[13px] text-gray-400 border border-black/[0.08] rounded-full px-3.5 py-1.5 hover:border-[#ff6b2b]/50 hover:text-gray-600 transition-all bg-gray-50/50 hover:bg-orange-50/50"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </button>
          <button className="hidden md:block text-[13px] font-medium text-gray-600 px-3.5 py-1.5 hover:text-[#0f1f3d] rounded-lg hover:bg-gray-50 transition-colors">
            Sign In
          </button>
          <button className="btn-glow text-[13px] font-semibold bg-[#ff6b2b] text-white px-5 py-2 rounded-full shadow-md shadow-orange-200/50 transition-all">
            Get Started
          </button>
          <button className="lg:hidden text-gray-500 p-1" onClick={() => setOpen(!open)}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-md px-5 py-4 flex flex-col gap-1">
          {['Programs', 'Business', 'Live Learning', 'Certifications', 'Resources'].map((l) => (
            <button key={l} className="text-left px-3 py-2.5 text-[13px] text-gray-600 hover:text-[#ff6b2b] rounded-lg hover:bg-orange-50 transition-colors">{l}</button>
          ))}
          <div className="flex gap-2 pt-3 mt-1 border-t border-black/[0.06]">
            <button className="flex-1 py-2 text-[13px] font-medium border border-black/[0.08] rounded-full text-gray-600">Sign In</button>
            <button className="flex-1 py-2 text-[13px] font-semibold bg-[#ff6b2b] text-white rounded-full">Get Started</button>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) {
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const SUGGESTS = ['Python Programming', 'AWS Solutions Architect', 'PMP Certification', 'Data Science', 'Machine Learning'];
  use3DTilt(cardRef as React.RefObject<HTMLElement>);

  return (
    <section className="relative bg-[#0a1628] overflow-hidden noise min-h-[640px] flex items-center">
      {/* Animated dot grid */}
      <div className="absolute inset-0 dot-grid-animated opacity-60 pointer-events-none" />

      {/* Floating orbs */}
      <div className="orb-1 absolute top-[-100px] left-[-60px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,43,0.35) 0%, transparent 65%)' }} />
      <div className="orb-2 absolute bottom-[-80px] right-[-40px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 65%)' }} />
      <div className="orb-3 absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, rgba(255,107,43,0.1) 0%, transparent 60%)' }} />

      {/* Glow line */}
      <div className="absolute bottom-0 left-0 right-0 glow-line" />

      {/* Large ghost number */}
      <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 select-none pointer-events-none">
        <span className="bg-num">3M</span>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-20 md:py-28 w-full relative z-10">
        <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-center">

          {/* Left */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-7 reveal reveal-left">
              <span className="inline-flex items-center gap-1.5 bg-[#ff6b2b]/15 border border-[#ff6b2b]/30 text-[#ff9a5c] pill ring-glow">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b2b] pulse-dot" />
                2,000+ live classes monthly
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-black text-white leading-[1.05] mb-6 reveal" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)', transitionDelay: '0.1s' }}>
              Learn from the<br />
              <em className="not-italic gradient-text">world's best</em><br />
              advance faster.
            </h1>

            <p className="text-white/45 text-base leading-relaxed max-w-[490px] mb-10 font-light reveal" style={{ transitionDelay: '0.2s' }}>
              MIT, Wharton, Caltech, and Purdue faculty. Live mentoring. Career services. 3 million professionals already ahead — join them.
            </p>

            {/* Search */}
            <div className="relative max-w-[540px] reveal" style={{ transitionDelay: '0.3s' }}>
              <div className={`flex items-center bg-white rounded-2xl shadow-[0_12px_50px_rgba(0,0,0,0.35)] transition-all duration-300 ${focused ? 'ring-2 ring-[#ff6b2b]/70 shadow-[0_12px_50px_rgba(255,107,43,0.25)]' : ''}`}>
                <svg className="ml-4 shrink-0 text-gray-400" style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  id="hero-search"
                  placeholder="Search programs, skills, certifications…"
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 180)}
                  className="flex-1 px-3 py-4 text-[14px] text-gray-800 placeholder-gray-400 bg-transparent outline-none"
                />
                <button className="btn-glow m-1.5 px-5 py-2.5 bg-[#ff6b2b] text-white text-[13px] font-semibold rounded-[10px]">
                  Search
                </button>
              </div>

              {focused && (
                <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-black/15 border border-black/[0.06] py-1.5 z-30">
                  <p className="px-4 pt-2 pb-1 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Popular right now</p>
                  {SUGGESTS.map(s => (
                    <button key={s} onMouseDown={() => setQ(s)}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-[13px] text-gray-600 hover:bg-orange-50 hover:text-[#ff6b2b] transition-all">
                      <svg className="w-3.5 h-3.5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Trending tags */}
            <div className="flex flex-wrap gap-2 mt-5 items-center reveal" style={{ transitionDelay: '0.4s' }}>
              <span className="text-white/30 text-xs font-medium">Trending:</span>
              {['Cloud Architect', 'Data Analyst', 'DevOps Engineer', 'AI Engineer'].map(t => (
                <button key={t} className="text-[11px] font-medium px-3 py-1 rounded-full border border-white/10 text-white/50 hover:border-[#ff6b2b]/50 hover:text-[#ff9a5c] hover:bg-[#ff6b2b]/10 transition-all">
                  {t}
                </button>
              ))}
            </div>

            {/* Trust badges */}
            {/* Trust badges */}
            <div className="flex items-center gap-4 sm:gap-5 mt-8 pt-8 border-t border-white/8 reveal" style={{ transitionDelay: '0.5s' }}>
              {[
                { num: '3M+', label: 'Learners' },
                { num: '99.2%', label: 'Exam Pass' },
                { num: '97%', label: 'Completion' },
                { num: '150+', label: 'Countries' },
              ].map(b => (
                <div key={b.label} className="text-center">
                  <p className="font-display font-black text-white text-base sm:text-lg leading-none">{b.num}</p>
                  <p className="text-white/35 text-[9px] sm:text-[10px] mt-0.5 font-medium uppercase tracking-wider">{b.label}</p>
                </div>
              ))}
              <div className="w-px h-8 bg-white/10 mx-1" />
              <div className="flex -space-x-2">
                {['1494790108755-2616b9c2d6d7','1472099645785-5658abf4ff4e','1438761681033-6461ffad8d80'].map((id, i) => (
                  <img key={i} src={`https://images.unsplash.com/${id}?w=32&h=32&fit=crop&auto=format`}
                    alt="" className="w-7 h-7 rounded-full border-2 border-[#0a1628] object-cover" />
                ))}
                <span className="w-7 h-7 rounded-full bg-[#ff6b2b] border-2 border-[#0a1628] flex items-center justify-center text-white text-[8px] font-bold">+9K</span>
              </div>
            </div>
          </div>

          {/* Right — 3D floating card */}
          <div className="hidden lg:block relative perspective-1000 reveal-right" style={{ transitionDelay: '0.2s' }}>
            <div ref={cardRef} className="relative rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]" style={{ aspectRatio: '4/5', cursor: 'default', transition: 'transform 0.4s ease, box-shadow 0.4s ease' }}>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=1000&fit=crop&auto=format"
                alt="Learners collaborating"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0a1628 0%, rgba(10,22,40,0.4) 50%, transparent 100%)' }} />

              {/* Shimmer overlay */}
              <div className="absolute inset-0 shimmer" />

              {/* Live chip */}
              <div className="absolute top-4 left-4 flex items-center gap-2 glass rounded-full px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400 pulse-dot" />
                <span className="text-white text-xs font-medium">Live now · 2,847 watching</span>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-display font-semibold text-sm mb-0.5">Cloud Architecture Masterclass</p>
                <p className="text-white/50 text-xs">Dr. James Wilson · MIT CTME</p>
              </div>
            </div>

            {/* Stat chip — top right */}
            <div className="absolute -top-4 -right-4 card-3d-shadow bg-white rounded-2xl px-4 py-3 border border-black/[0.06]">
              <p className="font-display font-black text-[#0f1f3d] text-2xl leading-none gradient-text">97%</p>
              <p className="text-gray-400 text-[11px] mt-0.5 font-medium">Completion rate</p>
            </div>

            {/* Exam Pass Guarantee Badge — middle right */}
            <div className="absolute top-1/2 -right-8 -translate-y-1/2 card-3d-shadow bg-white rounded-2xl p-3 border border-black/[0.06] flex items-center gap-3">
              <PMICertBadge className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-display font-bold text-[#0f1f3d] text-xs leading-none">99.2% Pass Rate</p>
                <p className="text-emerald-600 text-[9px] font-semibold mt-0.5">Exam Voucher Included</p>
              </div>
            </div>

            {/* Learner chip — bottom left */}
            <div className="absolute -bottom-4 -left-4 card-3d-shadow bg-white rounded-2xl px-4 py-3 border border-black/[0.06] flex items-center gap-3">
              <div className="flex -space-x-2">
                {['1494790108755-2616b9c2d6d7', '1472099645785-5658abf4ff4e', '1438761681033-6461ffad8d80'].map((id, i) => (
                  <img key={i} src={`https://images.unsplash.com/${id}?w=32&h=32&fit=crop&auto=format`}
                    alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                ))}
                <span className="w-7 h-7 rounded-full bg-[#ff6b2b] border-2 border-white flex items-center justify-center text-white text-[9px] font-bold">+9K</span>
              </div>
              <div>
                <p className="font-display font-bold text-[#0f1f3d] text-sm leading-none">Enrolled today</p>
                <p className="text-gray-400 text-[10px] mt-0.5">Be one of them</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Partners Marquee ─────────────────────────────────────────────────────────

function Partners() {
  const repeated = [...PARTNER_ITEMS, ...PARTNER_ITEMS];
  return (
    <section className="py-14 bg-white border-b border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold text-[#ff6b2b] uppercase tracking-[0.2em]">
            Official Academic & Industry Partners
          </p>
          <p className="text-[#0f1f3d] font-display font-bold text-base mt-0.5">
            Credentials awarded directly by leading universities & enterprise vendors
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>100% Authorized & Verified Certifications</span>
        </div>
      </div>
      <div className="flex overflow-hidden">
        <div className="marquee-track gap-5 items-center py-2">
          {repeated.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gray-50/80 hover:bg-white border border-black/[0.06] hover:border-[#ff6b2b]/40 hover:shadow-lg shadow-black/5 transition-all duration-300 shrink-0 cursor-default group"
              title={p.name}
            >
              <div className="group-hover:scale-105 transition-transform">
                {p.logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Featured Programs ────────────────────────────────────────────────────────

function Programs() {
  const TABS = ['All', 'Cloud', 'Security', 'Data', 'AI', 'DevOps', 'PM'];
  const [tab, setTab] = useState('All');
  const filtered = tab === 'All' ? PROGRAMS : PROGRAMS.filter(p => p.tag === tab);
  useReveal();

  const renderCertBadge = (type: string) => {
    switch (type) {
      case 'caltech': return <CaltechCertBadge className="w-12 h-12" />;
      case 'mit': return <SecurityCertBadge className="w-12 h-12" />;
      case 'purdue': return <PurdueCertBadge className="w-12 h-12" />;
      case 'wharton': return <div className="p-1 rounded-xl bg-white/90 shadow-md"><WhartonLogo className="h-5" /></div>;
      case 'aws': return <AWSCertBadge className="w-12 h-12" />;
      case 'pmi': return <PMICertBadge className="w-12 h-12" />;
      default: return null;
    }
  };

  return (
    <section className="py-24 px-5 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="reveal-left">
            <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Featured Programs</p>
            <h2 className="font-display font-black text-[#0f1f3d] leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              Programs built for<br />real career outcomes.
            </h2>
          </div>
          <a href="#certificates-section" className="text-[13px] font-semibold text-[#ff6b2b] flex items-center gap-1.5 hover-ul self-start sm:self-auto pb-0.5 shrink-0 reveal-right">
            Explore Certificates & Exam Vouchers
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-black/[0.08] mb-10 overflow-x-auto scrollbar-hide reveal">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative px-5 py-3 text-[13px] font-medium shrink-0 transition-all ${tab === t ? 'text-[#ff6b2b] tab-line' : 'text-gray-400 hover:text-gray-700'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <article key={p.id}
              className={`reveal reveal-scale card-3d-shadow bg-white rounded-3xl overflow-hidden border border-black/[0.05] group cursor-pointer ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: '16/9' }}>
                <img
                  src={`https://images.unsplash.com/${p.img}?w=600&h=340&fit=crop&auto=format`}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(10,22,40,0.75) 100%)' }} />
                {/* Shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer" />
                {p.badge && (
                  <span className="absolute top-3 left-3 pill text-white text-[10px] shadow-lg" style={{ background: p.accent }}>
                    {p.badge}
                  </span>
                )}
                {/* Examination badge floating in top right */}
                <div className="absolute top-2.5 right-2.5 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-xl z-10">
                  {renderCertBadge(p.badgeType)}
                </div>
                {/* Partner badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-white font-display font-semibold text-sm truncate drop-shadow-md">{p.partner}</span>
                  <span className="pill glass text-white border border-white/20 shrink-0 ml-2">{p.mode}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                {/* Examination & Voucher inclusion strip */}
                <div className="flex items-center justify-between gap-2 mb-3 px-3 py-1.5 rounded-xl bg-orange-50/80 border border-orange-200/60 text-[11px]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-orange-600 font-bold shrink-0">🛡️</span>
                    <span className="font-semibold text-gray-800 truncate text-[11px]">{p.examCode}</span>
                  </div>
                  <span className="shrink-0 text-[10px] font-extrabold text-emerald-700 bg-emerald-100/90 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {p.voucherText}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[#0f1f3d] text-[15px] leading-snug mb-3 line-clamp-2 group-hover:text-[#ff6b2b] transition-colors duration-300">
                  {p.title}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <Stars n={p.rating} />
                  <span className="text-[12px] font-semibold text-gray-700">{p.rating}</span>
                  <span className="text-[12px] text-gray-400">({p.reviews.toLocaleString()} reviews)</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/[0.06]">
                  <div>
                    <p className="font-display font-black text-[#0f1f3d] text-xl">{p.price}</p>
                    <p className="text-gray-400 text-[11px] mt-0.5">{p.duration}</p>
                  </div>
                  <button className="btn-glow px-4 py-2 text-[12px] font-semibold rounded-full bg-gray-50 border border-black/[0.08] text-gray-600 hover:bg-[#ff6b2b] hover:text-white hover:border-[#ff6b2b]">
                    Explore →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function Stats() {
  const ROWS = [
    { num: '3M+', label: 'Active learners across 170 countries', sub: 'and growing every day', icon: '🌍' },
    { num: '97%', label: 'Course completion rate', sub: 'industry-leading consistency', icon: '✅' },
    { num: '$120K', label: 'Avg salary after graduation', sub: 'median, across all programs', icon: '💰' },
    { num: '92%', label: 'Got hired within 6 months', sub: 'with our career services', icon: '🚀' },
  ];

  return (
    <section className="relative bg-[#0a1628] overflow-hidden py-24 px-5 noise">
      {/* Animated background */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="orb-1 absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none -translate-y-1/4 translate-x-1/4"
        style={{ background: 'radial-gradient(circle, rgba(255,107,43,0.2) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14 reveal">
          <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-3">By The Numbers</p>
          <h2 className="font-display font-black text-white" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Results that speak <span className="gradient-text">for themselves.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {ROWS.map((s, i) => (
            <div key={s.num}
              className={`stat-card rounded-3xl p-10 md:p-12 relative overflow-hidden reveal-scale`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Scan line on hover */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                <div className="scan-line" />
              </div>

              {/* Ghost number */}
              <div className="absolute bottom-0 right-4 leading-none select-none pointer-events-none font-display font-black text-[140px] text-white opacity-[0.025]">
                {i + 1}
              </div>

              {/* Icon */}
              <span className="text-2xl mb-4 block">{s.icon}</span>

              <p className="font-display font-black mb-3" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, color: i % 2 === 0 ? '#ff6b2b' : '#ffffff' }}>
                <AnimatedCounter target={s.num} />
              </p>
              <p className="text-white text-base font-medium mb-1">{s.label}</p>
              <p className="text-white/35 text-sm font-light">{s.sub}</p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 glow-line opacity-50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];
  useReveal();

  return (
    <section className="py-24 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-start">

          {/* Left — featured */}
          <div className="reveal-left">
            <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Learner Stories</p>
            <h2 className="font-display font-black text-[#0f1f3d] leading-tight mb-12" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              Real outcomes,<br />real people.
            </h2>

            <div className="relative pl-6">
              {/* Vertical rule */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                style={{ background: 'linear-gradient(to bottom, #ff6b2b, rgba(255,107,43,0.1))' }} />

              <div className="quote-mark mb-4 select-none">"</div>

              <blockquote
                key={idx}
                className="font-light text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic"
                style={{ fontFamily: 'Inter', animation: 'flip-in 0.4s ease forwards' }}
              >
                {t.quote}
              </blockquote>

              <div className="flex items-center gap-4 mb-10">
                <div className="relative">
                  <img src={`https://images.unsplash.com/${t.avatar}?w=56&h=56&fit=crop&auto=format`}
                    alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#ff6b2b]/30" />
                  <div className="absolute inset-0 rounded-full ring-2 ring-[#ff6b2b]/20 ring-offset-2" />
                </div>
                <div>
                  <p className="font-display font-bold text-[#0f1f3d] text-[15px]">{t.name}</p>
                  <p className="text-gray-400 text-[13px] mt-0.5">{t.role}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="font-display font-black text-2xl text-green-500 gradient-text" style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t.hike}</p>
                  <p className="text-gray-400 text-[11px] mt-0.5">Salary increase</p>
                </div>
              </div>

              {/* Dots */}
              <div className="flex gap-2.5 items-center">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setIdx(i)}
                    className={`rounded-full transition-all duration-300 ${i === idx ? 'w-7 h-2.5 bg-[#ff6b2b]' : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Right — sidebar list */}
          <div className="space-y-3 pt-24 reveal-right">
            {TESTIMONIALS.map((tt, i) => (
              <button key={tt.name} onClick={() => setIdx(i)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${i === idx
                  ? 'bg-[#0f1f3d] border-[#ff6b2b]/20 shadow-xl shadow-[#0f1f3d]/20'
                  : 'bg-gray-50 border-transparent hover:border-gray-200 hover:bg-white hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-3 mb-2">
                  <img src={`https://images.unsplash.com/${tt.avatar}?w=40&h=40&fit=crop&auto=format`}
                    alt={tt.name} className={`w-9 h-9 rounded-xl object-cover shrink-0 ${i === idx ? 'ring-2 ring-[#ff6b2b]/40' : ''}`} />
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-[13px] truncate ${i === idx ? 'text-white' : 'text-[#0f1f3d]'}`}>{tt.name}</p>
                    <p className={`text-[11px] truncate mt-0.5 ${i === idx ? 'text-white/50' : 'text-gray-400'}`}>{tt.course}</p>
                  </div>
                  <span className={`text-sm font-black shrink-0 ${i === idx ? 'text-[#ff6b2b]' : 'text-green-600'}`}>{tt.hike}</span>
                </div>
                <p className={`text-[12px] line-clamp-2 leading-relaxed ${i === idx ? 'text-white/50' : 'text-gray-400'}`}>
                  "{tt.quote}"
                </p>
              </button>
            ))}

            {/* CTA */}
            <div className="stripe-bg border border-black/[0.06] rounded-2xl p-5 mt-4 hover:shadow-md transition-shadow">
              <p className="font-display font-bold text-[#0f1f3d] text-sm mb-1">50+ video testimonials</p>
              <p className="text-gray-400 text-[12px] mb-3">Watch real learners share their journeys</p>
              <button className="btn-glow flex items-center gap-2 px-4 py-2 bg-[#ff6b2b] text-white text-[12px] font-semibold rounded-full">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                Watch Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reasons ──────────────────────────────────────────────────────────────────

function Reasons() {
  useReveal();
  return (
    <section className="py-24 px-5 bg-[#fafaf9] border-t border-black/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start">

          {/* Sticky label */}
          <div className="lg:sticky lg:top-24 reveal-left">
            <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Why Simplilearn</p>
            <h2 className="font-display font-black text-[#0f1f3d] leading-tight mb-6" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              Built for<br />serious learners.
            </h2>
            <p className="text-gray-400 text-[15px] leading-relaxed mb-8">
              Every feature exists to move you forward — faster and further than any other platform.
            </p>
            <div className="relative rounded-2xl overflow-hidden card-3d-shadow">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&auto=format"
                alt="Learning" className="w-full object-cover img-zoom rounded-2xl" style={{ aspectRatio: '3/2' }} />
              <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(180deg, transparent 50%, #0f1f3d 100%)' }} />
              <div className="absolute inset-0 shimmer rounded-2xl" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-display font-semibold text-sm">ISO Certified Platform</p>
                <p className="text-white/50 text-[11px] mt-0.5">Trusted by 3M+ professionals globally</p>
              </div>
            </div>
          </div>

          {/* Reasons list */}
          <div className="divide-y divide-black/[0.06]">
            {REASONS.map((r, i) => (
              <div key={r.n}
                className={`flex flex-col sm:flex-row gap-5 py-6 group cursor-default reveal`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="relative w-full sm:w-28 h-24 sm:h-20 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-black/[0.06] group-hover:shadow-md transition-all">
                  <img
                    src={`https://images.unsplash.com/photo-${r.img}?w=240&h=180&fit=crop&auto=format`}
                    alt={r.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2 text-xs drop-shadow">{r.icon}</span>
                  <span className="absolute top-1.5 right-2 font-display font-extrabold text-[10px] text-white/90 bg-black/50 px-1.5 py-0.5 rounded backdrop-blur">
                    {r.n}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-[#0f1f3d] text-base md:text-lg mb-1.5 group-hover:text-[#ff6b2b] transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed">{r.body}</p>
                </div>
                <div className="hidden sm:block ml-auto self-center opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0 group-hover:translate-x-0 translate-x-2">
                  <svg className="w-5 h-5 text-[#ff6b2b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Enterprise ───────────────────────────────────────────────────────────────

function Enterprise() {
  useReveal();
  return (
    <section className="py-24 px-5 bg-[#0a1628] relative overflow-hidden noise">
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" />
      <div className="orb-2 absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.08] pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(circle, #ff6b2b 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      {/* Glow line top */}
      <div className="absolute top-0 left-0 right-0 glow-line opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="reveal-left">
            <span className="pill bg-[#ff6b2b]/15 border border-[#ff6b2b]/30 text-[#ff9a5c] mb-6 inline-flex">
              Enterprise Solutions
            </span>
            <h2 className="font-display font-black text-white leading-tight mb-5" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              Upskill your entire<br /><span className="gradient-text">org, at any scale.</span>
            </h2>
            <p className="text-white/45 text-[15px] leading-relaxed mb-10">
              From 10 to 100,000 employees — custom learning paths, dedicated account management, group discounts, and real-time progress dashboards.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-10">
              {['Custom learning paths', 'Dedicated consultant', 'Up to 40% group discount', 'Real-time dashboards', 'Instructor-led options', 'LMS integration'].map((f, i) => (
                <div key={f} className={`flex items-center gap-2.5 reveal`} style={{ transitionDelay: `${i * 0.05}s` }}>
                  <div className="w-5 h-5 rounded-full bg-[#ff6b2b]/20 border border-[#ff6b2b]/30 grid place-items-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-[#ff6b2b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/60 text-[13px]">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="btn-glow px-6 py-3 bg-[#ff6b2b] text-white text-[13px] font-semibold rounded-full shadow-lg shadow-orange-900/30">
                Request a Demo
              </button>
              <button className="px-6 py-3 border border-white/15 text-white text-[13px] font-medium rounded-full hover:bg-white/8 hover:border-white/30 transition-all">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right — client blocks */}
          <div className="flex flex-col gap-4 reveal-right">
            {[
              {
                name: 'BOEING',
                logo: <BoeingLogo className="h-6" />,
                n: '12,000+',
                desc: 'aerospace engineers trained in digital transformation and cloud architecture'
              },
              {
                name: 'SHELL',
                logo: <ShellLogo className="h-6" />,
                n: '8,500+',
                desc: 'professionals upskilled in multi-cloud infrastructure and predictive data analytics'
              },
              {
                name: 'ACCENTURE',
                logo: <AccentureLogo className="h-6" />,
                n: '45,000+',
                desc: 'consultants certified across emerging AI technologies and agile practices'
              },
            ].map((c, i) => (
              <div key={c.name}
                className={`flex items-start gap-5 glass rounded-2xl p-6 hover:border-[#ff6b2b]/40 transition-all group reveal`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="p-3 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  {c.logo}
                </div>
                <div>
                  <p className="font-display font-black text-[#ff6b2b] text-2xl leading-none mb-1.5 group-hover:scale-105 transition-transform inline-block">{c.n}</p>
                  <p className="text-white/60 text-[13px] leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Free SkillUp ─────────────────────────────────────────────────────────────

function SkillUp() {
  useReveal();
  return (
    <section className="py-24 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="reveal-left">
            <div className="flex items-center gap-3 mb-3">
              <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em]">SkillUp</p>
              <span className="pill bg-teal-50 text-teal-700 border border-teal-100">Free</span>
            </div>
            <h2 className="font-display font-black text-[#0f1f3d] leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              Start today.<br />No cost, no catch.
            </h2>
          </div>
          <a href="#" className="text-[13px] font-semibold text-[#ff6b2b] flex items-center gap-1.5 hover-ul pb-0.5 shrink-0 reveal-right">
            Browse all free courses
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FREE_COURSES.map((c, i) => (
            <article key={c.title}
              className={`card-3d-shadow bg-[#fafaf9] border border-black/[0.05] rounded-2xl overflow-hidden cursor-pointer group reveal-scale`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: '16/10' }}>
                <img src={`https://images.unsplash.com/${c.img}?w=400&h=250&fit=crop&auto=format`}
                  alt={c.title} className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[#0f1f3d]/50 backdrop-blur-[2px]">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl scale-75 group-hover:scale-100 transition-transform duration-300">
                    <svg className="w-5 h-5 text-[#ff6b2b] ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
                {/* Free badge */}
                <span className="absolute top-2 right-2 pill bg-teal-500 text-white text-[9px]">FREE</span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-[0.12em] mb-2">{c.cat}</p>
                <h3 className="font-display font-bold text-[#0f1f3d] text-[14px] leading-snug mb-3 group-hover:text-[#ff6b2b] transition-colors">{c.title}</h3>
                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-3 border-t border-black/[0.06]">
                  <span>{c.hours} · {c.lessons} lessons</span>
                  <span className="font-semibold text-teal-600">{c.enrolled} enrolled</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [fd, setFd] = useState({ name: '', email: '', phone: '', program: '' });
  const [done, setDone] = useState(false);
  useReveal();

  return (
    <section className="py-24 px-5 bg-[#fafaf9] border-t border-black/[0.06] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ff6b2b 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[360px_1fr] gap-16 items-start">

          {/* Left */}
          <div className="reveal-left">
            <p className="text-[#ff6b2b] text-xs font-semibold uppercase tracking-[0.15em] mb-3">Talk to Us</p>
            <h2 className="font-display font-black text-[#0f1f3d] leading-tight mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
              A real advisor.<br />Not a bot.
            </h2>
            <p className="text-gray-400 text-[14px] leading-relaxed mb-10">
              Our learning advisors take the time to understand your goals and find the program that's genuinely right for you.
            </p>

            <div className="space-y-1">
              {[
                { icon: '💬', label: 'Live Chat', val: 'Available 24/7 · Avg reply 2 min', color: 'bg-blue-50 border-blue-100' },
                { icon: '📞', label: 'Call Us', val: '+1-844-532-7688 · Mon–Fri, 9am–8pm', color: 'bg-green-50 border-green-100' },
                { icon: '✉️', label: 'Email', val: 'support@simplilearn.com', color: 'bg-purple-50 border-purple-100' },
                { icon: '🗓️', label: 'Book a Call', val: 'Free 30-min career counseling', color: 'bg-orange-50 border-orange-100' },
              ].map((item, i) => (
                <div key={item.label}
                  className={`flex items-center gap-4 py-4 border-b border-black/[0.06] last:border-0 group hover:translate-x-1 transition-transform reveal`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <span className={`text-xl w-10 h-10 ${item.color} border rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>{item.icon}</span>
                  <div>
                    <p className="font-medium text-[#0f1f3d] text-[14px]">{item.label}</p>
                    <p className="text-gray-400 text-[12px] mt-0.5">{item.val}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-200 ml-auto group-hover:text-[#ff6b2b] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="card-3d-shadow bg-white border border-black/[0.05] rounded-3xl p-8 md:p-10 reveal-right">
            {done ? (
              <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full grid place-items-center text-3xl border border-green-100 bounce-in">✓</div>
                <div>
                  <h3 className="font-display font-bold text-[#0f1f3d] text-xl mb-2">You're all set!</h3>
                  <p className="text-gray-400 text-[14px]">An advisor will reach out within 2 business hours.</p>
                </div>
                <button onClick={() => setDone(false)} className="text-[#ff6b2b] text-[13px] font-semibold hover-ul pb-0.5">
                  Submit another request
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="font-display font-bold text-[#0f1f3d] text-xl mb-2">Free Career Counseling</h3>
                  <p className="text-gray-400 text-[13px]">No pressure. No spam. Just honest advice from someone who knows the industry.</p>
                </div>
                <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="grid sm:grid-cols-2 gap-4">
                  {[
                    { k: 'name', label: 'Full Name', type: 'text', ph: 'Alex Johnson' },
                    { k: 'email', label: 'Work Email', type: 'email', ph: 'alex@company.com' },
                    { k: 'phone', label: 'Phone', type: 'tel', ph: '+1 (555) 000-0000' },
                  ].map(f => (
                    <div key={f.k} className={f.k === 'name' ? 'sm:col-span-2' : ''}>
                      <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">{f.label}</label>
                      <input type={f.type} placeholder={f.ph} required
                        className="w-full border border-black/[0.08] rounded-xl px-4 py-3 text-[13px] text-gray-700 outline-none focus:border-[#ff6b2b] focus:ring-2 focus:ring-[#ff6b2b]/15 transition-all bg-gray-50/50 hover:border-gray-300"
                        value={fd[f.k as keyof typeof fd]}
                        onChange={e => setFd({ ...fd, [f.k]: e.target.value })}
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Program of Interest</label>
                    <select required className="w-full border border-black/[0.08] rounded-xl px-4 py-3 text-[13px] text-gray-700 outline-none focus:border-[#ff6b2b] focus:ring-2 focus:ring-[#ff6b2b]/15 transition-all bg-gray-50/50 hover:border-gray-300"
                      value={fd.program} onChange={e => setFd({ ...fd, program: e.target.value })}>
                      <option value="">Select a program…</option>
                      {['Cloud Computing', 'Data Science', 'AI & Machine Learning', 'Cybersecurity', 'DevOps', 'Project Management', 'Digital Marketing'].map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2 pt-2">
                    <button type="submit"
                      className="btn-glow w-full py-3.5 bg-[#0f1f3d] text-white text-[14px] font-semibold rounded-xl hover:bg-[#ff6b2b] font-display tracking-wide">
                      Request Free Counseling →
                    </button>
                    <p className="text-center text-[11px] text-gray-400 mt-3">No spam, ever. Unsubscribe anytime.</p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const cols: [string, string[]][] = [
    ['Company', ['About Us', 'Leadership', 'Careers', 'Press & Media', 'Investor Relations', 'Contact']],
    ['Support', ['Help Center', 'Refund Policy', 'Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Accessibility']],
    ['Programs', ['Cloud Computing', 'Data Science', 'AI & ML', 'Cybersecurity', 'DevOps', 'Project Management']],
    ['Top Courses', ['PMP® Certification', 'AWS Solutions Architect', 'Tableau Training', 'Six Sigma', 'CISSP', 'Selenium Testing']],
  ];

  return (
    <footer className="bg-[#05101e] text-white relative overflow-hidden">
      {/* Top gradient bar */}
      <div className="h-0.5 w-full glow-line opacity-60" />

      {/* Background orb */}
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] rounded-full opacity-[0.03] pointer-events-none -translate-x-1/2"
        style={{ background: 'radial-gradient(circle, #ff6b2b 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-5 pt-16 pb-8 relative z-10">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4 group">
              <span className="w-7 h-7 rounded-[7px] bg-[#ff6b2b] grid place-items-center group-hover:scale-110 transition-transform ring-glow">
                <span className="text-white font-display font-black text-[13px]">S</span>
              </span>
              <span className="font-display font-bold text-white text-[17px] tracking-tight">
                Simpli<span className="text-[#ff6b2b]">learn</span>
              </span>
            </div>
            <p className="text-white/35 text-[13px] leading-relaxed mb-6 max-w-[220px]">
              The world's leading online bootcamp for digital economy skills.
            </p>
            <div className="flex gap-2">
              {['𝕏', 'in', '▶', 'f'].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 grid place-items-center hover:bg-[#ff6b2b] hover:border-[#ff6b2b] transition-all text-white/50 text-xs font-bold hover:scale-110 hover:shadow-lg hover:shadow-orange-900/30">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map(([heading, links]) => (
            <div key={heading}>
              <h5 className="font-display font-bold text-white/50 text-[10px] uppercase tracking-[0.18em] mb-4">{heading}</h5>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-white/35 text-[13px] hover:text-white hover:translate-x-1 transition-all inline-block">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certs row */}
        <div className="border-t border-white/6 pt-8 mb-8">
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-4">
            Authorized Training Accreditations & Global Examination Partnerships
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {[
              { name: 'PMI Premier ATP', role: 'Partner #3147', color: 'border-amber-500/30 text-amber-300' },
              { name: 'EC-Council ATC', role: 'Security Circle', color: 'border-red-500/30 text-red-300' },
              { name: 'AWS Advanced', role: 'Training Partner', color: 'border-orange-500/30 text-orange-300' },
              { name: 'Microsoft Partner', role: 'Apps & Cloud', color: 'border-blue-500/30 text-blue-300' },
              { name: 'Google Cloud', role: 'Authorized Partner', color: 'border-emerald-500/30 text-emerald-300' },
              { name: 'CompTIA Plat.', role: 'Authorized Provider', color: 'border-rose-500/30 text-rose-300' },
              { name: 'ISO 27001:2022', role: 'InfoSec Certified', color: 'border-indigo-500/30 text-indigo-300' },
              { name: 'GDPR & SOC 2', role: 'Privacy Audited', color: 'border-teal-500/30 text-teal-300' },
            ].map(c => (
              <div key={c.name} className={`rounded-xl border ${c.color} bg-white/[0.03] p-2.5 text-center hover:bg-white/[0.07] transition-all cursor-default`}>
                <p className="font-display font-bold text-[11px] leading-snug">{c.name}</p>
                <p className="text-[8px] text-white/40 mt-0.5 uppercase tracking-wider">{c.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-white/25 text-[12px]">
            © 2026 Simplilearn Americas Inc. · 201 Spear Street, Suite 1100, San Francisco, CA 94105
          </p>
          <div className="flex gap-3">
            {['App Store', 'Google Play'].map(s => (
              <button key={s} className="flex items-center gap-2 border border-white/8 rounded-xl px-3 py-2 hover:bg-white/6 hover:border-white/20 transition-all group">
                <span className="text-sm group-hover:scale-110 transition-transform">{s === 'App Store' ? '🍎' : '▶'}</span>
                <div className="text-left">
                  <p className="text-white/25 text-[9px] leading-none">Download on</p>
                  <p className="text-white/60 text-[11px] font-semibold">{s}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Live Chat ────────────────────────────────────────────────────────────────

function Chat() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="card-3d-shadow bg-white rounded-2xl border border-black/[0.06] w-[300px] overflow-hidden"
          style={{ animation: 'bounce-in 0.3s ease forwards' }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0f1f3d] to-[#1a3460] px-4 py-3.5 flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-[#ff6b2b] rounded-full grid place-items-center text-base ring-glow">👋</div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-[#0f1f3d] pulse-dot" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-[13px]">Learning Advisor</p>
              <p className="text-white/40 text-[11px]">Online · ~2 min reply</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            <div className="bg-gray-50 rounded-xl rounded-tl-none p-3 mb-4 text-[13px] text-gray-600 leading-relaxed border border-black/[0.05]">
              Hi there 👋 I can help you find the right program for your goals. Where are you in your career?
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {['Career change', 'Upskilling', 'Certification', 'Enterprise'].map(o => (
                <button key={o} onClick={() => setMsg(o)}
                  className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-gray-50 border border-black/[0.08] text-gray-600 hover:bg-[#ff6b2b] hover:text-white hover:border-[#ff6b2b] transition-all">
                  {o}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                id="chat-input"
                className="flex-1 border border-black/[0.08] rounded-xl px-3 py-2 text-[12px] outline-none focus:border-[#ff6b2b] focus:ring-2 focus:ring-[#ff6b2b]/10 text-gray-700 placeholder-gray-400 transition-all"
                placeholder="Type a message…"
                value={msg}
                onChange={e => setMsg(e.target.value)}
              />
              <button className="btn-glow w-8 h-8 bg-[#ff6b2b] rounded-xl grid place-items-center shrink-0">
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAB */}
      <div className="relative">
        {!open && <div className="chat-ping absolute inset-0 rounded-full bg-[#ff6b2b]" />}
        <button
          onClick={() => setOpen(!open)}
          id="chat-fab"
          className="btn-glow relative w-[52px] h-[52px] bg-[#ff6b2b] rounded-full grid place-items-center shadow-2xl shadow-orange-400/30 transition-all hover:scale-110"
          aria-label="Open chat"
        >
          {open
            ? <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            : <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
          }
        </button>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  const focusSearch = () => {
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => inputRef.current?.focus(), 400);
  };

  // Global scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Banner />
      <Navbar focusSearch={focusSearch} />
      <Hero inputRef={inputRef} />
      <Partners />
      <Programs />
      <CertificateShowcase />
      <Stats />
      <Testimonials />
      <Reasons />
      <Enterprise />
      <SkillUp />
      <Contact />
      <Footer />
      <Chat />
    </div>
  );
}
