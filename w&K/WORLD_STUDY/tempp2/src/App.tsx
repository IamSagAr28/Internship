import { useState, useEffect, useRef } from "react"

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    const els = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale")
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const startedRef = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          let start = 0
          const duration = 1800
          const step = (timestamp: number) => {
            if (!start) start = timestamp
            const progress = Math.min((timestamp - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(step)
            else setCount(target)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const CATEGORY_DATA = [
  { name: "Generative AI", icon: "🤖", color: "from-violet-600 to-purple-700", accent: "#7c3aed", certs: [
    { name: "ChatGPT for Business Professionals", duration: "4 Weeks", level: "Beginner", hot: true },
    { name: "Prompt Engineering Certification", duration: "3 Weeks", level: "Beginner", hot: true },
    { name: "Generative AI Fundamentals (Google)", duration: "5 Weeks", level: "Beginner", hot: false },
    { name: "AI-Powered Automation Specialist", duration: "6 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "AI & Machine Learning", icon: "🧠", color: "from-indigo-600 to-blue-700", accent: "#4338ca", certs: [
    { name: "TensorFlow Developer Certificate", duration: "10 Weeks", level: "Intermediate", hot: true },
    { name: "AWS Machine Learning Specialty", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "Microsoft Azure AI Engineer (AI-102)", duration: "8 Weeks", level: "Intermediate", hot: true },
    { name: "IBM Data Science Professional", duration: "10 Weeks", level: "Beginner", hot: false },
    { name: "Deep Learning Specialization (Coursera)", duration: "14 Weeks", level: "Advanced", hot: false },
  ]},
  { name: "Cyber Security", icon: "🛡️", color: "from-red-600 to-rose-700", accent: "#dc2626", certs: [
    { name: "CompTIA Security+", duration: "8 Weeks", level: "Beginner", hot: true },
    { name: "CISSP — Certified Information Systems Security", duration: "16 Weeks", level: "Advanced", hot: false },
    { name: "CEH — Certified Ethical Hacker", duration: "10 Weeks", level: "Intermediate", hot: true },
    { name: "CompTIA CySA+", duration: "8 Weeks", level: "Intermediate", hot: false },
    { name: "CISM — Certified Information Security Manager", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "CompTIA PenTest+", duration: "8 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "Project Management", icon: "📋", color: "from-orange-500 to-amber-600", accent: "#d97706", certs: [
    { name: "PMP — Project Management Professional", duration: "12 Weeks", level: "Advanced", hot: true },
    { name: "CAPM — Certified Associate in PM", duration: "8 Weeks", level: "Beginner", hot: false },
    { name: "PRINCE2 Foundation & Practitioner", duration: "8 Weeks", level: "Intermediate", hot: false },
    { name: "PMI-ACP — Agile Certified Practitioner", duration: "10 Weeks", level: "Intermediate", hot: true },
    { name: "PgMP — Program Management Professional", duration: "14 Weeks", level: "Advanced", hot: false },
  ]},
  { name: "Data Science & Analytics", icon: "📊", color: "from-cyan-600 to-teal-700", accent: "#0891b2", certs: [
    { name: "Google Data Analytics Professional", duration: "8 Weeks", level: "Beginner", hot: true },
    { name: "Microsoft Power BI Data Analyst (PL-300)", duration: "6 Weeks", level: "Intermediate", hot: true },
    { name: "Tableau Desktop Specialist", duration: "5 Weeks", level: "Beginner", hot: false },
    { name: "AWS Certified Data Analytics Specialty", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "SAS Certified Data Scientist", duration: "12 Weeks", level: "Advanced", hot: false },
  ]},
  { name: "Business & Leadership", icon: "💼", color: "from-slate-600 to-gray-700", accent: "#475569", certs: [
    { name: "Certified Business Analysis Professional (CBAP)", duration: "10 Weeks", level: "Advanced", hot: false },
    { name: "Six Sigma Green Belt", duration: "8 Weeks", level: "Intermediate", hot: true },
    { name: "Six Sigma Black Belt", duration: "14 Weeks", level: "Advanced", hot: false },
    { name: "SHRM Certified Professional", duration: "12 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "Product & Design", icon: "🎨", color: "from-pink-500 to-rose-600", accent: "#ec4899", certs: [
    { name: "Google UX Design Professional Certificate", duration: "8 Weeks", level: "Beginner", hot: true },
    { name: "Certified Product Manager (AIPMM)", duration: "8 Weeks", level: "Intermediate", hot: false },
    { name: "Figma Professional Design Certification", duration: "4 Weeks", level: "Beginner", hot: false },
    { name: "SAFe Product Owner / Product Manager", duration: "6 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "Cloud & DevOps", icon: "☁️", color: "from-blue-500 to-indigo-600", accent: "#2563eb", certs: [
    { name: "AWS Certified Solutions Architect – Associate", duration: "10 Weeks", level: "Intermediate", hot: true },
    { name: "Microsoft AZ-900 Azure Fundamentals", duration: "6 Weeks", level: "Beginner", hot: true },
    { name: "Google Cloud Professional Architect", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "Certified Kubernetes Administrator (CKA)", duration: "8 Weeks", level: "Advanced", hot: false },
    { name: "AWS Certified DevOps Engineer", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "HashiCorp Terraform Associate", duration: "6 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "Software Development", icon: "💻", color: "from-emerald-600 to-green-700", accent: "#059669", certs: [
    { name: "Oracle Java SE 17 Developer", duration: "10 Weeks", level: "Intermediate", hot: false },
    { name: "Python Institute PCEP / PCAP", duration: "6 Weeks", level: "Beginner", hot: true },
    { name: "Microsoft Azure Developer (AZ-204)", duration: "10 Weeks", level: "Intermediate", hot: false },
    { name: "Full Stack Web Developer (Meta)", duration: "12 Weeks", level: "Intermediate", hot: true },
    { name: "Node.js Application Developer", duration: "8 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "IT Service & Architecture", icon: "🏗️", color: "from-amber-600 to-orange-700", accent: "#b45309", certs: [
    { name: "ITIL 4 Foundation", duration: "4 Weeks", level: "Beginner", hot: true },
    { name: "ITIL 4 Managing Professional", duration: "12 Weeks", level: "Advanced", hot: false },
    { name: "COBIT 2019 Foundation", duration: "5 Weeks", level: "Intermediate", hot: false },
    { name: "TOGAF 9 Enterprise Architecture", duration: "8 Weeks", level: "Advanced", hot: false },
    { name: "Cisco CCNA 200-301", duration: "8 Weeks", level: "Intermediate", hot: true },
    { name: "Cisco CCNP Enterprise", duration: "16 Weeks", level: "Advanced", hot: false },
  ]},
  { name: "Agile & Scrum", icon: "🔄", color: "from-teal-500 to-cyan-600", accent: "#0d9488", certs: [
    { name: "Certified ScrumMaster (CSM)", duration: "3 Weeks", level: "Beginner", hot: true },
    { name: "SAFe 6.0 Agilist (SA)", duration: "4 Weeks", level: "Intermediate", hot: true },
    { name: "PMI-ACP Agile Certified Practitioner", duration: "10 Weeks", level: "Intermediate", hot: false },
    { name: "Certified Scrum Product Owner (CSPO)", duration: "3 Weeks", level: "Beginner", hot: false },
    { name: "Kanban Management Professional (KMP)", duration: "4 Weeks", level: "Intermediate", hot: false },
  ]},
  { name: "Digital Marketing", icon: "📣", color: "from-yellow-500 to-amber-600", accent: "#ca8a04", certs: [
    { name: "Google Ads Search Certification", duration: "3 Weeks", level: "Beginner", hot: false },
    { name: "Google Analytics 4 (GA4) Certification", duration: "3 Weeks", level: "Beginner", hot: true },
    { name: "HubSpot Marketing Hub Certification", duration: "4 Weeks", level: "Beginner", hot: true },
    { name: "Meta Social Media Marketing Professional", duration: "6 Weeks", level: "Beginner", hot: false },
    { name: "SEMrush SEO Fundamentals Certification", duration: "3 Weeks", level: "Beginner", hot: false },
  ]},
  { name: "Quality Management", icon: "✅", color: "from-green-600 to-emerald-700", accent: "#16a34a", certs: [
    { name: "Six Sigma Green Belt (ASQ)", duration: "8 Weeks", level: "Intermediate", hot: true },
    { name: "Six Sigma Black Belt (ASQ)", duration: "14 Weeks", level: "Advanced", hot: false },
    { name: "ISO 9001:2015 Lead Auditor", duration: "5 Weeks", level: "Intermediate", hot: false },
    { name: "Lean Six Sigma Yellow Belt", duration: "3 Weeks", level: "Beginner", hot: false },
    { name: "Certified Quality Engineer (CQE)", duration: "10 Weeks", level: "Advanced", hot: false },
  ]},
]

const PROCESS_STEPS = [
  { num: "01", icon: "💬", title: "Speak to an Advisor", desc: "Free 30-min consultation to map your ideal certification path." },
  { num: "02", icon: "🎯", title: "Select a Certification", desc: "Pick from 50+ globally recognized IT certifications." },
  { num: "03", icon: "💳", title: "Pay for the Exam", desc: "Pay only the exam fee upfront. Training is completely risk-free." },
  { num: "04", icon: "📅", title: "Schedule the Exam", desc: "We handle Pearson VUE / Prometric booking for you." },
  { num: "05", icon: "🏆", title: "100% Pass Guarantee", desc: "Intensive coaching, mocks, and live sessions until you pass." },
  { num: "06", icon: "🎓", title: "Get Certified", desc: "Earn your globally recognised cert and advance your career." },
]

const TESTIMONIALS = [
  { name: "Rahul Mehta", role: "Cloud Engineer, Infosys", cert: "AWS Solutions Architect", text: "I passed AWS SAA on my first attempt and landed a 40% salary hike within two months. The pay-after-you-pass model meant zero financial risk.", avatar: "RM", avatarBg: "from-blue-500 to-indigo-600" },
  { name: "Priya Sharma", role: "Cyber Security Analyst, TCS", cert: "CompTIA Security+", text: "End-to-end service is incredible — exam scheduling, mock tests, live doubt sessions. Cleared Security+ with distinction on my first try.", avatar: "PS", avatarBg: "from-violet-500 to-purple-600" },
  { name: "David Okafor", role: "Network Admin, Accenture", cert: "Cisco CCNA", text: "I had failed CCNA twice before. ITCertiHelp's structured coaching and 100% pass guarantee changed everything. Cleared with flying colors.", avatar: "DO", avatarBg: "from-amber-500 to-orange-600" },
]

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Intermediate: "bg-blue-50 text-blue-700 border-blue-200",
  Advanced: "bg-purple-50 text-purple-700 border-purple-200",
}

// ── MEGA DROPDOWN ─────────────────────────────────────────────────────────────
function CertMegaMenu({ onSelect }: { onSelect: (i: number) => void }) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[860px] max-w-[95vw] rounded-3xl overflow-hidden z-50"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(37,99,235,0.12)",
        boxShadow: "0 32px 80px rgba(15,23,42,0.14), 0 0 0 1px rgba(37,99,235,0.06)",
        animation: "megaIn 0.22s cubic-bezier(0.16,1,0.3,1) forwards",
      }}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100" style={{ background: "linear-gradient(135deg, #f8faff, #f0f4ff)" }}>
        <div>
          <span className="text-gray-900 font-black text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>All Certifications</span>
          <span className="ml-3 text-[11px] text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-full">50+ Courses · Pay After You Pass</span>
        </div>
        <a href="#certifications" className="text-[11px] font-black text-blue-600 hover:text-white border border-blue-200 hover:bg-blue-600 hover:border-blue-600 px-3 py-1.5 rounded-lg transition-all" onClick={() => onSelect(0)}>
          Browse All →
        </a>
      </div>
      <div className="grid grid-cols-4 gap-0 p-4" style={{ background: "#fff" }}>
        {CATEGORY_DATA.map((cat, i) => (
          <a key={cat.name} href="#certifications" onClick={() => onSelect(i)}
            className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-blue-50 transition-all cursor-pointer">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform group-hover:scale-110"
              style={{ background: `${cat.accent}15`, border: `1px solid ${cat.accent}25` }}>
              {cat.icon}
            </div>
            <div className="min-w-0">
              <div className="text-gray-800 text-xs font-bold leading-tight group-hover:text-blue-700 transition-colors truncate">{cat.name}</div>
              <div className="text-gray-400 text-[10px] mt-0.5">{cat.certs.length} courses</div>
              {cat.certs.some(c => c.hot) && (
                <span className="inline-block mt-1 text-[9px] font-black text-red-500 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded-full">🔥 Hot</span>
              )}
            </div>
          </a>
        ))}
      </div>
      <div className="flex items-center gap-6 px-6 py-3 border-t border-gray-100" style={{ background: "#f8faff" }}>
        <span className="text-gray-400 text-[11px]">✅ 100% Pass Guarantee</span>
        <span className="text-gray-400 text-[11px]">💳 Pay After You Pass</span>
        <span className="text-gray-400 text-[11px]">🎓 Official Vendor Certs</span>
        <a href="#contact" className="ml-auto text-[11px] font-black text-white px-4 py-2 rounded-xl shimmer-btn"
          style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}>
          Free Consultation →
        </a>
      </div>
    </div>
  )
}

// ── HERO CERT DASHBOARD (right side) ─────────────────────────────────────────
function HeroDashboard() {
  const certs = [
    { icon: "☁️", name: "AWS Solutions Architect", level: "Associate", progress: 87, color: "#f59e0b", bg: "#fffbeb", border: "#fde68a" },
    { icon: "🛡️", name: "CompTIA Security+", level: "Beginner", progress: 100, color: "#10b981", bg: "#ecfdf5", border: "#a7f3d0" },
    { icon: "🧠", name: "TensorFlow Developer", level: "Intermediate", progress: 62, color: "#6366f1", bg: "#eef2ff", border: "#c7d2fe" },
    { icon: "📋", name: "PMP Certified", level: "Advanced", progress: 45, color: "#f43f5e", bg: "#fff1f2", border: "#fecdd3" },
  ]
  return (
    <div className="relative w-full" style={{ perspective: "1000px" }}>
      {/* Main dashboard card */}
      <div className="cert-card-light rounded-3xl overflow-hidden"
        style={{ background: "#fff", border: "1px solid #e2e8f0", boxShadow: "0 32px 80px rgba(15,23,42,0.12), 0 8px 24px rgba(15,23,42,0.06)" }}>
        {/* Dashboard header */}
        <div className="px-6 py-5 border-b border-gray-100" style={{ background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 100%)" }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-black uppercase tracking-widest text-blue-500 mb-1">My Learning Path</div>
              <div className="text-gray-900 font-black text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>Certification Dashboard</div>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-700 text-[11px] font-black">On Track</span>
            </div>
          </div>
        </div>

        {/* Cert list */}
        <div className="p-5 space-y-4">
          {certs.map((c, i) => (
            <div key={i} className="group hover:scale-[1.01] transition-transform">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}>{c.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-gray-800 text-xs font-bold truncate">{c.name}</div>
                  <div className="text-gray-400 text-[10px]">{c.level}</div>
                </div>
                <div className="text-xs font-black flex-shrink-0" style={{ color: c.color }}>
                  {c.progress === 100 ? "✅ Done" : `${c.progress}%`}
                </div>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden ml-12">
                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${c.progress}%`, background: `linear-gradient(90deg, ${c.color}99, ${c.color})` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="px-5 pb-5">
          <div className="rounded-2xl p-4 flex items-center gap-4" style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}>
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🎓</div>
            <div className="flex-1">
              <div className="text-white text-xs font-black">Ready to get certified?</div>
              <div className="text-blue-200 text-[10px]">Pay only after you pass your exam</div>
            </div>
            <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-blue-600 font-black text-xs flex-shrink-0">→</div>
          </div>
        </div>
      </div>

      {/* Floating badge: top-right */}
      <div className="hero-float-a absolute -top-5 -right-6 bg-white rounded-2xl px-4 py-3 flex items-center gap-3"
        style={{ boxShadow: "0 16px 40px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.06)" }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)" }}>🏆</div>
        <div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pass Rate</div>
          <div className="text-lg font-black text-gray-900" style={{ fontFamily: "Outfit, sans-serif" }}>98.7%</div>
        </div>
      </div>

      {/* Floating badge: bottom-left */}
      <div className="hero-float-b absolute -bottom-4 -left-8 bg-white rounded-2xl px-4 py-3"
        style={{ boxShadow: "0 16px 40px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.06)", maxWidth: "200px" }}>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[10px] text-gray-500 font-bold">Just certified</span>
        </div>
        <div className="text-gray-900 text-xs font-black">Priya S. → CompTIA Security+</div>
        <div className="flex gap-0.5 mt-1">{[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-[10px]">★</span>)}</div>
      </div>

      {/* Floating live users */}
      <div className="hero-float-gentle absolute top-1/2 -left-10 -translate-y-1/2 bg-white rounded-2xl px-3 py-2.5 flex items-center gap-2"
        style={{ boxShadow: "0 8px 32px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.05)" }}>
        <div className="flex -space-x-2">
          {["#3b82f6","#8b5cf6","#f59e0b"].map((c, i) => (
            <div key={i} className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white text-[8px] font-black flex-shrink-0"
              style={{ background: c }}>
              {["R","P","D"][i]}
            </div>
          ))}
        </div>
        <div>
          <div className="text-gray-900 text-[10px] font-black">247 studying</div>
          <div className="text-gray-400 text-[9px]">right now</div>
        </div>
      </div>
    </div>
  )
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [typedIndex, setTypedIndex] = useState(0)
  const TYPED_WORDS = ["Certified.", "Promoted.", "Hired.", "Unstoppable."]

  useScrollReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTypedIndex(i => (i + 1) % TYPED_WORDS.length), 2600)
    return () => clearInterval(t)
  }, [])

  const openMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current)
    setMegaOpen(true)
  }
  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 120)
  }
  const handleCatSelect = (i: number) => {
    setActiveCategory(i)
    setMegaOpen(false)
    setTimeout(() => document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" }), 80)
  }

  const cat = CATEGORY_DATA[activeCategory]

  const faqs = [
    { q: 'What does "Pay After You Pass" mean?', a: "You only pay our service fee after receiving your certification. If you don't pass, you owe us nothing beyond the exam registration cost — full refund guaranteed." },
    { q: "How does the 100% Pass Guarantee work?", a: "Our coaches work with you through practice exams, live sessions, and personalised study plans. If you don't pass on the first attempt, we continue coaching at no extra charge." },
    { q: "How long does certification take?", a: "Most certifications complete in 4–14 weeks depending on your background and the level. We build a custom timeline for every student." },
    { q: "Are certifications globally recognised?", a: "Yes. All certs are issued by official vendors (CompTIA, Microsoft, AWS, Cisco, Google, PMI, etc.) and recognised by employers worldwide." },
    { q: "Do I need prior IT experience?", a: "Not for entry-level tracks. Our advisors match you to the right starting point — from absolute beginner to seasoned professional." },
  ]

  return (
    <div className="min-h-screen font-sans" style={{ background: "#f9fafb" }}>

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #eef2ff 0%, #f0f9ff 40%, #fafafa 100%)", minHeight: "100vh" }}>

        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", animation: "orb-drift 22s ease-in-out infinite" }} />
          <div className="absolute -bottom-32 -left-24 w-[500px] h-[500px] rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)", animation: "orb-drift-b 28s ease-in-out infinite" }} />
          {/* Grid dots */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#1d4ed8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        {/* ── NAV ── */}
        <nav className={`relative z-30 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-200/80" : ""}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-5">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}>
                <span className="text-white font-black text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>IT</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "Outfit, sans-serif" }}>
                ITCerti<span style={{ backgroundImage: "linear-gradient(135deg, #1d4ed8, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Help</span>
              </span>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
                <button
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-blue-700 transition-colors px-4 py-2 rounded-xl hover:bg-blue-50"
                  onClick={() => document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" })}>
                  Certifications
                  <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180 text-blue-600" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {megaOpen && (
                  <div onMouseEnter={openMega} onMouseLeave={closeMega}>
                    <CertMegaMenu onSelect={handleCatSelect} />
                  </div>
                )}
              </div>
              {["How It Works", "Why Us", "Success Stories"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm font-semibold text-gray-600 hover:text-blue-700 transition-colors px-4 py-2 rounded-xl hover:bg-blue-50">{l}</a>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="#contact" className="text-sm font-semibold text-gray-600 hover:text-blue-700 px-4 py-2 rounded-xl hover:bg-blue-50 transition-all">Free Consult</a>
              <a href="#contact" className="shimmer-btn btn-lift text-sm font-bold text-white px-5 py-2.5 rounded-xl transition-all shadow-md"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)", boxShadow: "0 4px 20px rgba(59,126,248,0.35)" }}>
                Get Certified →
              </a>
            </div>

            {/* Mobile toggle */}
            <button className="lg:hidden text-gray-700 p-2 rounded-xl bg-white border border-gray-200 shadow-sm" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <div className={`w-5 h-0.5 bg-gray-700 mb-1.5 transition-all ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-5 h-0.5 bg-gray-700 mb-1.5 transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <div className={`w-5 h-0.5 bg-gray-700 transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="relative z-20 lg:hidden bg-white border-y border-gray-200 px-6 py-5 shadow-sm">
            {["Certifications","How It Works","Why Us","Success Stories","Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                className="block py-2.5 text-sm font-semibold text-gray-700 hover:text-blue-700"
                onClick={() => setMobileMenuOpen(false)}>{l}</a>
            ))}
            <a href="#contact" className="shimmer-btn mt-4 block w-full text-center font-bold py-3 rounded-xl text-sm text-white"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}
              onClick={() => setMobileMenuOpen(false)}>Book Free Consultation</a>
          </div>
        )}

        {/* ── HERO BODY ── */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-20 lg:pt-16 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* LEFT */}
            <div>
              {/* Trust pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold mb-8 badge-pulse"
                style={{ background: "#eef2ff", border: "1px solid #c7d2fe", color: "#4338ca" }}>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#f59e0b" }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#f59e0b" }} />
                </span>
                100% Pass Guarantee · Pay After You Pass
              </div>

              {/* Headline */}
              <h1 className="font-black text-gray-900 tracking-tight mb-4" style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(2.6rem,5vw,4.2rem)", lineHeight: 1.06 }}>
                Get IT Certified.<br />
                Pay Only<br />
                <span className="relative">
                  <span style={{ backgroundImage: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 50%, #db2777 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    When You Pass.
                  </span>
                  {/* Underline squiggle */}
                  <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 300 6" preserveAspectRatio="none">
                    <path d="M0 3 Q75 0 150 3 Q225 6 300 3" stroke="url(#ugrad)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="ugrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#1d4ed8"/>
                        <stop offset="50%" stopColor="#7c3aed"/>
                        <stop offset="100%" stopColor="#db2777"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              {/* Typewriter line */}
              <div className="flex items-center gap-3 mt-6 mb-6" style={{ height: "2.8rem" }}>
                <span className="text-gray-500 font-medium text-lg">Get</span>
                <div className="relative overflow-hidden flex-1" style={{ height: "2.6rem" }}>
                  {TYPED_WORDS.map((w, i) => (
                    <span key={w} className="absolute left-0 font-black transition-all duration-500"
                      style={{
                        fontFamily: "Outfit, sans-serif", fontSize: "clamp(1.3rem,2.5vw,1.9rem)",
                        backgroundImage: "linear-gradient(135deg, #1d4ed8, #7c3aed)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                        transform: i === typedIndex ? "translateY(0)" : i < typedIndex ? "translateY(-110%)" : "translateY(110%)",
                        opacity: i === typedIndex ? 1 : 0,
                        top: "50%", marginTop: "-0.95em",
                      }}>
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
                End-to-end IT certification support — expert advisor, intensive coaching, exam booking, and a{" "}
                <span className="text-gray-700 font-semibold">guaranteed pass.</span>{" "}
                <span className="text-blue-600 font-semibold">Zero financial risk.</span>
              </p>

              {/* CTA row */}
              <div className="flex flex-wrap gap-3 mb-10">
                <a href="#contact" className="shimmer-btn btn-lift inline-flex items-center gap-2.5 font-black px-7 py-4 rounded-2xl text-sm text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)", boxShadow: "0 8px 32px rgba(59,126,248,0.4)" }}>
                  Book Free Consultation <span>→</span>
                </a>
                <button className="btn-lift inline-flex items-center gap-2 font-bold px-7 py-4 rounded-2xl text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all"
                  onClick={() => document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" })}>
                  Browse 50+ Certs ↓
                </button>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { v: 12000, suffix: "+", l: "Professionals Certified", icon: "👥" },
                  { v: 98, suffix: ".7%", l: "First-Attempt Pass Rate", icon: "✅" },
                  { v: 50, suffix: "+", l: "Certifications", icon: "🎓" },
                ].map((s) => (
                  <div key={s.l} className="bg-white rounded-2xl p-4 text-center border border-gray-100 hover:shadow-md transition-all cursor-default"
                    style={{ boxShadow: "0 2px 8px rgba(15,23,42,0.05)" }}>
                    <div className="text-xl mb-0.5">{s.icon}</div>
                    <div className="text-lg font-black text-gray-900" style={{ fontFamily: "Outfit, sans-serif" }}>
                      <AnimatedCounter target={s.v} suffix={s.suffix} />
                    </div>
                    <div className="text-gray-400 text-[10px] leading-tight">{s.l}</div>
                  </div>
                ))}
              </div>

              {/* Trust logos row */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] text-gray-400 font-semibold mr-1">Official exams:</span>
                {["CompTIA","Microsoft","AWS","Cisco","Google","PMI"].map((p) => (
                  <span key={p} className="text-[11px] font-bold text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-all cursor-default"
                    style={{ boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>{p}</span>
                ))}
              </div>
            </div>

            {/* RIGHT: Dashboard */}
            <div className="relative hidden lg:block pl-6">
              <HeroDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5, #7c3aed)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { v: 12000, suffix: "+", l: "Professionals Certified", icon: "👥" },
              { v: 98, suffix: ".7%", l: "First-Attempt Pass Rate", icon: "✅" },
              { v: 50, suffix: "+", l: "Certifications Offered", icon: "🎓" },
              { v: 4, suffix: ".9 ★", l: "Average Student Rating", icon: "⭐" },
            ].map((s, i) => (
              <div key={i} className="text-center py-2 lg:border-r border-white/20 last:border-0 reveal-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-3xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
                  <AnimatedCounter target={s.v} suffix={s.suffix} />
                </div>
                <div className="text-blue-200 text-sm mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY US ══ */}
      <section id="why-us" className="py-24 lg:py-32 overflow-hidden" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16 reveal-up">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-full border border-blue-100">Why ITCertiHelp</span>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-6 mb-5 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
              The Smarter Way to<br />
              <span style={{ backgroundImage: "linear-gradient(135deg, #1d4ed8, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Get Certified</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">We've removed every barrier between you and your IT certification.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { icon: "🏆", title: "100% Pass Guarantee", desc: "If you don't pass on your first attempt, we continue coaching at zero extra cost — until you do. Our 98.7% first-attempt pass rate backs this promise.", tag: "Unlimited re-coaching", highlight: false, bg: "bg-gradient-to-br from-blue-50 to-indigo-50", border: "border-blue-100", tagColor: "text-blue-700 bg-blue-100" },
              { icon: "💳", title: "Pay After You Pass", desc: "Zero financial risk. Pay our service fee only after you receive your official certification. Exam registration is your only upfront cost.", tag: "No pass = No charge", highlight: true, bg: "", border: "", tagColor: "text-white/90 bg-white/20" },
              { icon: "🛡️", title: "End-to-End Services", desc: "From your first advisory call to collecting your certificate — we handle exam booking, scheduling, intensive coaching, and post-certification career guidance.", tag: "Full-cycle support", highlight: false, bg: "bg-gradient-to-br from-amber-50 to-orange-50", border: "border-amber-100", tagColor: "text-amber-700 bg-amber-100" },
            ].map((c, i) => (
              <div key={c.title}
                className={`step-card-3d rounded-3xl p-9 border transition-all reveal-scale ${c.highlight ? "text-white shadow-2xl scale-[1.03]" : `${c.bg} ${c.border} hover:shadow-xl`}`}
                style={c.highlight ? { background: "linear-gradient(135deg, #1d4ed8, #4f46e5)", boxShadow: "0 32px 80px rgba(59,126,248,0.35)", animationDelay: `${i * 150}ms` } : { animationDelay: `${i * 150}ms` }}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-7 ${c.highlight ? "bg-white/20" : "bg-white shadow-md"}`}>{c.icon}</div>
                <h3 className={`text-2xl font-black mb-4 ${c.highlight ? "text-white" : "text-gray-900"}`} style={{ fontFamily: "Outfit, sans-serif" }}>{c.title}</h3>
                <p className={`leading-relaxed text-sm mb-7 ${c.highlight ? "text-blue-100" : "text-gray-500"}`}>{c.desc}</p>
                <span className={`inline-flex items-center gap-2 text-xs font-black px-4 py-2 rounded-full ${c.tagColor}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />{c.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CERTIFICATIONS ══ */}
      <section id="certifications" className="py-24 lg:py-32 overflow-hidden" style={{ background: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12 reveal-up">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-full border border-blue-100">Course Catalog</span>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-6 mb-5 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>Explore All Certifications</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">50+ globally recognised certifications across 13 domains — all under our Pay After You Pass model.</p>
          </div>
          <div className="flex flex-col lg:flex-row gap-7">
            <aside className="lg:w-72 flex-shrink-0 reveal-left">
              <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden sticky top-4" style={{ boxShadow: "0 4px 24px rgba(15,23,42,0.07)" }}>
                <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
                  <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">Categories</span>
                </div>
                <ul className="divide-y divide-gray-50 max-h-[640px] overflow-y-auto scrollbar-none">
                  {CATEGORY_DATA.map((c, i) => (
                    <li key={c.name}>
                      <button onClick={() => setActiveCategory(i)}
                        className={`w-full flex items-center justify-between px-5 py-3.5 text-left transition-all ${activeCategory === i ? "cat-active text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{c.icon}</span>
                          <span className={`text-sm font-semibold ${activeCategory === i ? "text-blue-700" : ""}`}>{c.name}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${activeCategory === i ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-400"}`}>{c.certs.length}</span>
                          {activeCategory === i && <span className="text-blue-500 font-black">›</span>}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <div className="flex-1 min-w-0 reveal-right">
              <div className={`rounded-3xl p-7 mb-6 bg-gradient-to-r ${cat.color} text-white flex items-center gap-5`}
                style={{ boxShadow: `0 12px 40px ${cat.accent}40` }}>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">{cat.icon}</div>
                <div>
                  <h3 className="text-2xl font-black" style={{ fontFamily: "Outfit, sans-serif" }}>{cat.name}</h3>
                  <p className="text-white/70 text-sm mt-0.5">{cat.certs.length} certifications available — all Pay After You Pass</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {cat.certs.map((cert, i) => (
                  <div key={i} className="cert-card bg-white rounded-2xl border border-gray-200 p-6 cursor-pointer group"
                    style={{ boxShadow: "0 2px 8px rgba(15,23,42,0.05)" }}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <h4 className="font-bold text-gray-900 text-sm leading-snug group-hover:text-blue-700 transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>{cert.name}</h4>
                      {cert.hot && (
                        <span className="hot-badge flex-shrink-0 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wide text-white"
                          style={{ background: "linear-gradient(135deg, #ef4444, #dc2626)" }}>Hot 🔥</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-[11px] font-bold border px-2.5 py-1 rounded-full ${LEVEL_COLORS[cert.level]}`}>{cert.level}</span>
                        <span className="text-gray-400 text-[11px]">⏱ {cert.duration}</span>
                      </div>
                      <span className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">Pay After Pass</span>
                    </div>
                    <button
                      className="w-full text-sm font-black py-3 rounded-xl border-2 border-blue-200 text-blue-600 hover:text-white hover:border-transparent transition-all"
                      onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "linear-gradient(135deg, #1d4ed8, #4f46e5)"; b.style.color = "white"; b.style.borderColor = "transparent" }}
                      onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = ""; b.style.color = ""; b.style.borderColor = "" }}
                      onClick={(e) => { e.stopPropagation(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) }}>
                      Enrol Now →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" className="py-24 lg:py-32 overflow-hidden" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16 reveal-up">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-full border border-blue-100">Process</span>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-6 mb-5 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>Your Certification Journey</h2>
            <p className="text-gray-500 max-w-md mx-auto text-lg">Six steps from zero to certified — we guide you every step of the way.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i}
                className="step-card-3d group relative rounded-3xl p-8 border border-gray-200 bg-white transition-all duration-300 overflow-hidden reveal-scale cursor-default"
                style={{ boxShadow: "0 2px 12px rgba(15,23,42,0.06)", animationDelay: `${i * 100}ms` }}
                onMouseEnter={(e) => { const d = e.currentTarget as HTMLDivElement; d.style.background = "linear-gradient(135deg, #1d4ed8, #4f46e5)"; d.style.borderColor = "transparent"; d.style.boxShadow = "0 32px 80px rgba(59,126,248,0.3)" }}
                onMouseLeave={(e) => { const d = e.currentTarget as HTMLDivElement; d.style.background = ""; d.style.borderColor = ""; d.style.boxShadow = "" }}>
                <div className="absolute top-4 right-6 text-6xl font-black opacity-[0.04] select-none" style={{ fontFamily: "Outfit, sans-serif" }}>{step.num}</div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-blue-50 group-hover:bg-white/20 border border-blue-100 group-hover:border-white/20 rounded-2xl flex items-center justify-center text-2xl transition-all mb-5">{step.icon}</div>
                  <div className="text-xs font-black text-blue-600 group-hover:text-blue-200 uppercase tracking-widest mb-2 transition-colors">Step {step.num}</div>
                  <h3 className="text-lg font-black text-gray-900 group-hover:text-white mb-2.5 transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>{step.title}</h3>
                  <p className="text-gray-500 group-hover:text-blue-100 text-sm leading-relaxed transition-colors">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 reveal-up">
            <a href="#contact" className="shimmer-btn btn-lift inline-flex items-center gap-3 font-black px-10 py-4 rounded-2xl text-sm text-white shadow-lg"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)", boxShadow: "0 12px 40px rgba(59,126,248,0.35)" }}>
              Start Your Journey — Free Consultation →
            </a>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section id="success-stories" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: "linear-gradient(160deg, #eef2ff 0%, #f0f9ff 60%, #f8fafc 100%)" }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 right-0 w-80 h-80 rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)", animation: "orb-drift 18s ease-in-out infinite" }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="text-center mb-16 reveal-up">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-full border border-blue-100">Success Stories</span>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-6 mb-5 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
              Real People.<br />
              <span style={{ backgroundImage: "linear-gradient(135deg, #1d4ed8, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Real Results.</span>
            </h2>
            <p className="text-gray-500 max-w-md mx-auto text-lg">Join 12,000+ IT professionals who transformed their careers with ITCertiHelp.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-gray-200 cursor-default reveal-scale transition-all hover:-translate-y-2 hover:shadow-xl"
                style={{ boxShadow: "0 4px 20px rgba(15,23,42,0.07)", animationDelay: `${i * 150}ms` }}>
                <div className="text-4xl font-black mb-3" style={{ fontFamily: "Georgia, serif", color: "#c7d2fe" }}>"</div>
                <div className="flex gap-0.5 mb-4">{[1,2,3,4,5].map(j => <span key={j} className="text-amber-400 text-sm">★</span>)}</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-7 italic">{t.text}</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${t.avatarBg} rounded-full flex items-center justify-center text-white text-sm font-black shadow flex-shrink-0`}>{t.avatar}</div>
                  <div>
                    <div className="text-gray-900 font-black text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                    <div className="text-blue-600 text-[11px] mt-0.5 font-bold">{t.cert}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="py-24 lg:py-32" style={{ background: "#fff" }}>
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-14 reveal-up">
            <span className="text-blue-600 text-xs font-black uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-full border border-blue-100">FAQ</span>
            <h2 className="text-4xl font-black text-gray-900 mt-6 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>Common Questions</h2>
          </div>
          <div className="space-y-3 reveal-up delay-200">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border transition-all"
                style={{ borderColor: openFaq === i ? "#93c5fd" : "#e5e7eb", boxShadow: openFaq === i ? "0 8px 24px rgba(59,130,246,0.1)" : "" }}>
                <button className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-blue-50/50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="font-bold text-gray-900 text-sm pr-4" style={{ fontFamily: "Outfit, sans-serif" }}>{faq.q}</span>
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-black text-lg transition-all duration-300 ${openFaq === i ? "rotate-45 text-white" : "text-blue-600 bg-blue-50"}`}
                    style={openFaq === i ? { background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" } : {}}>+</span>
                </button>
                {openFaq === i && (
                  <div className="faq-body px-6 pb-5 pt-2 text-gray-500 text-sm leading-relaxed border-t border-gray-100">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="py-24 lg:py-32 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 50%, #7c3aed 100%)" }}>
        <div className="absolute inset-0 pointer-events-none hero-grid opacity-20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div className="text-white reveal-left">
              <span className="text-blue-200 text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full bg-white/10 mb-6 inline-block">Book a Free Session</span>
              <h2 className="text-4xl lg:text-5xl font-black mt-5 mb-6 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>Speak to a<br />Certification Advisor</h2>
              <p className="text-blue-100 text-lg mb-9 leading-relaxed max-w-md">Our experts will assess your background, recommend the right certification, and create a custom study plan — completely free.</p>
              <div className="space-y-4 mb-10">
                {["No commitment required","Personalised certification roadmap","Immediate answers to your questions","30-minute 1:1 session with an expert"].map((item) => (
                  <div key={item} className="flex items-center gap-4 text-blue-100 text-sm">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-black flex-shrink-0"
                      style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)" }}>✓</div>
                    {item}
                  </div>
                ))}
              </div>
              <div className="relative rounded-3xl overflow-hidden h-56 border border-white/20">
                <img src="https://images.unsplash.com/photo-1781246081182-b8e658662ebd?w=700&h=350&fit=crop&auto=format" alt="Advisor team" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.55), rgba(79,70,229,0.35))" }} />
                <div className="absolute bottom-5 left-5 text-white">
                  <div className="text-xs font-black uppercase tracking-widest text-blue-300 mb-1">Meet the Team</div>
                  <div className="font-black text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>Industry veterans ready to guide you</div>
                </div>
              </div>
            </div>
            <div className="reveal-right">
              <div className="bg-white rounded-3xl p-9" style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.2)" }}>
                <h3 className="text-2xl font-black text-gray-900 mb-7" style={{ fontFamily: "Outfit, sans-serif" }}>Schedule Your Free Consultation</h3>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    {["First Name","Last Name"].map((label, i) => (
                      <div key={label}>
                        <label className="block text-[11px] font-black text-gray-400 mb-2 uppercase tracking-wider">{label}</label>
                        <input type="text" placeholder={i === 0 ? "John" : "Doe"}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition hover:border-gray-300" />
                      </div>
                    ))}
                  </div>
                  {[{ label: "Email", type: "email", placeholder: "john@example.com" },{ label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" }].map((f) => (
                    <div key={f.label}>
                      <label className="block text-[11px] font-black text-gray-400 mb-2 uppercase tracking-wider">{f.label}</label>
                      <input type={f.type} placeholder={f.placeholder}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition hover:border-gray-300" />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[11px] font-black text-gray-400 mb-2 uppercase tracking-wider">Certification Interest</label>
                    <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition hover:border-gray-300">
                      <option value="">Select a domain</option>
                      {CATEGORY_DATA.map((c) => <option key={c.name}>{c.icon} {c.name}</option>)}
                    </select>
                  </div>
                  <button className="shimmer-btn btn-lift w-full font-black py-4 rounded-2xl text-white text-sm"
                    style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)", boxShadow: "0 12px 40px rgba(59,126,248,0.4)" }}>
                    Book Free Consultation →
                  </button>
                  <p className="text-center text-[11px] text-gray-400">We never share your data. See our <a href="#" className="underline hover:text-gray-600">Privacy Policy</a>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#0f172a" }} className="text-gray-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-9">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}>
                  <span className="text-white font-black text-xs" style={{ fontFamily: "Outfit, sans-serif" }}>IT</span>
                </div>
                <span className="text-lg font-extrabold text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
                  ITCerti<span style={{ backgroundImage: "linear-gradient(135deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Help</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-xs text-gray-500">The only IT certification platform with a 100% pass guarantee and pay-after-you-pass model. Your success is our business.</p>
              <div className="flex gap-2.5">
                {[{ s: "in", icon: "💼" },{ s: "tw", icon: "🐦" },{ s: "yt", icon: "▶" }].map((item) => (
                  <a key={item.s} href="#"
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xs text-gray-400 hover:text-white transition-all font-bold btn-lift"
                    style={{ background: "#1e293b" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#1e293b" }}>
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Top Certs", links: ["CompTIA Security+","AWS SAA","Azure AZ-900","Cisco CCNA","PMP","Six Sigma Green Belt"] },
              { title: "Company", links: ["About Us","How It Works","Success Stories","Blog","Careers","Press"] },
              { title: "Support", links: ["Contact Us","FAQ","Privacy Policy","Terms of Service","Refund Policy","Sitemap"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white text-sm font-black mb-5" style={{ fontFamily: "Outfit, sans-serif" }}>{col.title}</h4>
                <ul className="space-y-3">{col.links.map((l) => <li key={l}><a href="#" className="text-xs hover:text-blue-400 transition-colors">{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">© 2026 ITCertiHelp. All rights reserved.</p>
            <div className="flex items-center gap-5 text-xs text-gray-600">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />All systems operational</span>
              <span>·</span>
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
