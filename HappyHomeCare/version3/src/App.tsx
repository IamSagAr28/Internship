import { useState } from 'react'

// ─── Icons (inline SVG components) ───────────────────────────────────────────

function IconHeart({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  )
}
function IconShield({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}
function IconStar({ className = 'w-5 h-5', filled = true }) {
  return (
    <svg className={className} fill={filled ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
}
function IconPhone({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  )
}
function IconMapPin({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}
function IconChevronDown({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  )
}
function IconArrowRight({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  )
}
function IconCheck({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}
function IconUsers({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  )
}
function IconClipboard({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
    </svg>
  )
}
function IconHome({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  )
}
function IconBrain({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  )
}
function IconActivity({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  )
}
function IconCar({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  )
}
function IconMoon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
    </svg>
  )
}
function IconHospital({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  )
}
function IconMenu({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  )
}
function IconX({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: <IconHome className="w-7 h-7" />,
    title: 'Personal Care',
    desc: 'Bathing, grooming, dressing, and mobility assistance tailored to maintain dignity and independence.',
    color: 'bg-teal-50 text-[#0d7377]',
    link: '#',
  },
  {
    icon: <IconHeart className="w-7 h-7" />,
    title: 'Companion Care',
    desc: 'Meaningful social interaction, activities, errands, and emotional support to combat isolation.',
    color: 'bg-amber-50 text-amber-700',
    link: '#',
  },
  {
    icon: <IconBrain className="w-7 h-7" />,
    title: "Dementia & Alzheimer's",
    desc: 'Specialized memory-care support from trained professionals who understand the unique challenges.',
    color: 'bg-purple-50 text-purple-700',
    link: '#',
  },
  {
    icon: <IconActivity className="w-7 h-7" />,
    title: 'Skilled Nursing',
    desc: 'Licensed nurses providing wound care, medication management, vitals monitoring, and IV therapy.',
    color: 'bg-blue-50 text-blue-700',
    link: '#',
  },
  {
    icon: <IconHospital className="w-7 h-7" />,
    title: 'Post-Hospital Care',
    desc: 'Recovery support at home following surgery, illness, or hospitalization to reduce readmission risk.',
    color: 'bg-rose-50 text-rose-700',
    link: '#',
  },
  {
    icon: <IconMoon className="w-7 h-7" />,
    title: 'Respite Care',
    desc: 'Planned or emergency relief for family caregivers so you can rest, recharge, and recover.',
    color: 'bg-indigo-50 text-indigo-700',
    link: '#',
  },
  {
    icon: <IconCar className="w-7 h-7" />,
    title: 'Transportation',
    desc: 'Safe, reliable rides to appointments, social activities, grocery shopping, and more.',
    color: 'bg-green-50 text-green-700',
    link: '#',
  },
  {
    icon: <IconClipboard className="w-7 h-7" />,
    title: 'Physical Therapy',
    desc: 'In-home rehabilitation and therapy programs to restore strength, balance, and functional ability.',
    color: 'bg-orange-50 text-orange-700',
    link: '#',
  },
]

const steps = [
  {
    num: '01',
    title: 'Free Consultation',
    desc: "Speak with a care coordinator about your loved one's needs — completely free, no obligation.",
    img: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop&auto=format',
  },
  {
    num: '02',
    title: 'Personalized Assessment',
    desc: 'A licensed nurse visits your home to evaluate health needs, safety, and daily living requirements.',
    img: 'https://images.unsplash.com/photo-1765896387387-0538bc9f997e?w=400&h=300&fit=crop&auto=format',
  },
  {
    num: '03',
    title: 'Custom Care Plan',
    desc: 'We design a detailed, flexible care plan aligned with your goals, schedule, and budget.',
    img: 'https://images.unsplash.com/photo-1702648156180-25d8be9c9527?w=400&h=300&fit=crop&auto=format',
  },
  {
    num: '04',
    title: 'Care Begins',
    desc: 'Your matched, background-checked caregiver arrives and ongoing support is tracked in real time.',
    img: 'https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?w=400&h=300&fit=crop&auto=format',
  },
]

const testimonials = [
  {
    name: 'Margaret L.',
    location: 'Austin, TX',
    relation: 'Daughter of client',
    quote: "Compass Care changed our family's life. After Mom's stroke, we were overwhelmed. Their team found us a nurse and companion within 48 hours. The care is exceptional — Mom actually looks forward to her caregiver's visits.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1658632302217-984d432b4d38?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Robert K.',
    location: 'Denver, CO',
    relation: 'Son of client',
    quote: "My father has Alzheimer's and we were struggling. Compass's dementia specialists are extraordinary. They not only care for Dad — they taught our whole family how to communicate with him more effectively.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1661285877812-26189771d6d8?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Patricia M.',
    location: 'Orlando, FL',
    relation: 'Spouse of client',
    quote: 'As a caregiver myself, respite care gave me my life back. Knowing my husband was in safe, skilled hands let me sleep, see friends, and return renewed. I cannot recommend this service highly enough.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1658314755707-1fbdf7c40145?w=80&h=80&fit=crop&auto=format',
  },
]

const faqs = [
  {
    q: 'How quickly can care begin?',
    a: 'In most cases, we can arrange care within 24 to 48 hours of your initial consultation. Emergency situations are handled as a priority — call us and we will do everything possible to help immediately.',
  },
  {
    q: 'Does Medicare or insurance cover home care?',
    a: 'Medicare Part A covers limited skilled nursing and therapy after a hospital stay. Medicaid, long-term care insurance, and VA benefits may also apply. Our care coordinators will review your coverage and help you navigate your options at no charge.',
  },
  {
    q: 'How are caregivers screened and selected?',
    a: 'All caregivers undergo a rigorous process: national background check, drug screening, reference verification, skills evaluation, and ongoing continuing education. We are bonded, insured, and compliant with all state licensing requirements.',
  },
  {
    q: "Can I change my caregiver if it's not a good fit?",
    a: "Absolutely. We believe the caregiver-client relationship is foundational to great care. If the match isn't right for any reason, we will find a better fit immediately — no questions asked.",
  },
  {
    q: 'Do you provide care at night or on weekends?',
    a: "Yes. We offer flexible scheduling including mornings, evenings, overnight, weekends, and 24-hour live-in care. We build schedules around your loved one's routine, not ours.",
  },
  {
    q: 'What geographic areas do you serve?',
    a: 'We serve 42 states across the U.S. through a network of 500+ local offices. Use our location finder to identify your nearest care team and confirm service availability in your zip code.',
  },
]

const stats = [
  { value: '25+', label: 'Years of Care' },
  { value: '50,000+', label: 'Clients Served' },
  { value: '500+', label: 'Local Offices' },
  { value: '42', label: 'States Covered' },
]

const navLinks = [
  { label: 'Care Services', href: '#services' },
  { label: 'How It Works', href: '#journey' },
  { label: 'About Us', href: '#about' },
  { label: 'Resources', href: '#faq' },
  { label: 'Careers', href: '#careers' },
]

// ─── Components ───────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 60), { passive: true })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-[#0d7377] flex items-center justify-center">
            <IconHeart className="w-5 h-5 text-white" />
          </div>
          <span
            className={`font-display text-xl font-semibold transition-colors ${
              scrolled ? 'text-[#0f2a3f]' : 'text-white'
            }`}
          >
            Compass<span className="text-[#c8760f]">Care</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#0d7377] ${
                scrolled ? 'text-[#4a5568]' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:18005551234"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              scrolled ? 'text-[#0d7377]' : 'text-white'
            }`}
          >
            <IconPhone className="w-4 h-4" />
            1-800-555-1234
          </a>
          <a
            href="#consultation"
            className="bg-[#c8760f] hover:bg-[#a5600d] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Get Free Assessment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden transition-colors ${scrolled ? 'text-[#0f2a3f]' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white shadow-xl border-t border-gray-100 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#4a5568] font-medium py-1 border-b border-gray-100 hover:text-[#0d7377]"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:18005551234"
            className="flex items-center gap-2 text-[#0d7377] font-semibold mt-2"
          >
            <IconPhone className="w-4 h-4" />
            1-800-555-1234
          </a>
          <a
            href="#consultation"
            className="bg-[#c8760f] text-white text-center font-semibold py-3 rounded-full mt-1"
            onClick={() => setOpen(false)}
          >
            Get Free Assessment
          </a>
        </div>
      )}
    </header>
  )
}

function Hero() {
  const [zip, setZip] = useState('')

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1773227055624-07b515ba87c5?w=1600&h=1000&fit=crop&auto=format"
          alt="Compassionate caregiver assisting senior at home"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a3f]/90 via-[#0f2a3f]/70 to-[#0d7377]/30" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf8f3] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#c8760f] animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Trusted In-Home Care Across America</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.08] mb-6">
            Caring for the{' '}
            <span className="italic font-light text-[#f5c87a]">ones</span>
            <br />
            who raised you.
          </h1>

          <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            Professional, compassionate in-home care for seniors and adults — so your loved ones can age safely, comfortably, and with dignity in the place they call home.
          </p>

          {/* Location finder */}
          <div className="bg-white rounded-2xl p-2 flex gap-2 mb-6 shadow-2xl max-w-lg">
            <div className="flex-1 flex items-center gap-3 px-4">
              <IconMapPin className="w-5 h-5 text-[#0d7377] shrink-0" />
              <input
                type="text"
                placeholder="Enter ZIP code or city..."
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                className="flex-1 text-[#1e2d3d] text-base outline-none placeholder-gray-400 bg-transparent"
              />
            </div>
            <button className="bg-[#0d7377] hover:bg-[#0a5c5f] text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-lg whitespace-nowrap text-sm">
              Find Care
            </button>
          </div>

          {/* Secondary CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href="#consultation"
              className="flex items-center gap-2 bg-[#c8760f] hover:bg-[#a5600d] text-white font-semibold px-6 py-3.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm"
            >
              Request Free Assessment
              <IconArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:18005551234"
              className="flex items-center gap-2 bg-white/15 backdrop-blur-sm hover:bg-white/25 border border-white/30 text-white font-semibold px-6 py-3.5 rounded-full transition-all text-sm"
            >
              <IconPhone className="w-4 h-4" />
              Call Now: 1-800-555-1234
            </a>
          </div>
        </div>
      </div>

      {/* Floating stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#0d7377] rounded-t-2xl px-8 py-5 flex items-center divide-x divide-white/20 w-fit">
            {stats.map((s) => (
              <div key={s.label} className="px-8 first:pl-0 last:pr-0 text-center">
                <div className="text-white font-display text-2xl font-semibold">{s.value}</div>
                <div className="text-white/70 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <div className="bg-[#0d7377] lg:hidden py-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-white font-display text-2xl font-semibold">{s.value}</div>
            <div className="text-white/70 text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TrustBadges() {
  const badges = [
    'ACHC Accredited',
    'Alzheimer\'s Assoc. Partner',
    'HIPAA Compliant',
    'JCAHO Certified',
    'BBB A+ Rating',
    'Newsweek Top Rated',
  ]
  return (
    <div className="bg-[#1e2d3d] py-4">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {badges.map((b) => (
          <div key={b} className="flex items-center gap-2 text-white/60 text-xs font-medium">
            <IconCheck className="w-3.5 h-3.5 text-[#14a3a8]" />
            {b}
          </div>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="py-24 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">Our Care Services</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-4">
            Comprehensive care,{' '}
            <span className="italic font-light">every step</span> of the way
          </h2>
          <p className="text-[#4a5568] text-lg leading-relaxed">
            From personal assistance to specialized medical care, our trained professionals support seniors and adults exactly where and how they need it.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <a
              key={s.title}
              href={s.link}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {s.icon}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0f2a3f] mb-2">{s.title}</h3>
              <p className="text-[#4a5568] text-sm leading-relaxed mb-4">{s.desc}</p>
              <span className="text-[#0d7377] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more <IconArrowRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 bg-[#0f2a3f] hover:bg-[#0d7377] text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Explore All Services
            <IconArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

function DementiaBanner() {
  return (
    <section className="py-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[420px]">
          {/* Image */}
          <div className="relative min-h-72 lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?w=800&h=500&fit=crop&auto=format"
              alt="Caregiver providing compassionate dementia support"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#2d1b69]/20" />
          </div>
          {/* Content */}
          <div className="bg-[#0f2a3f] p-10 lg:p-14 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 rounded-full px-4 py-1.5 w-fit mb-6">
              <IconBrain className="w-4 h-4 text-purple-300" />
              <span className="text-purple-300 text-sm font-medium">Dementia & Memory Care</span>
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-white leading-tight mb-5">
              Expert care for<br />
              <span className="italic font-light text-purple-300">Alzheimer's &amp; Dementia</span>
            </h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Our specially trained memory-care professionals understand how to navigate the unique challenges of cognitive decline — from sundowning and wandering prevention to meaningful engagement and behavioral support. We partner with the Alzheimer's Association to deliver evidence-based care.
            </p>
            <ul className="flex flex-col gap-2 mb-8">
              {['Certified dementia practitioner on every team', 'Structured daily routines to reduce confusion', 'Family coaching and support sessions', '24/7 care availability for safety'].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-white/80 text-sm">
                  <IconCheck className="w-4 h-4 text-purple-300 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3.5 rounded-full w-fit transition-all hover:shadow-lg"
            >
              Get Memory Care Help
              <IconArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="py-24 bg-[#f7f3ec]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-4">
            From first call to{' '}
            <span className="italic font-light">ongoing care</span>
          </h2>
          <p className="text-[#4a5568] text-lg">
            We make it simple. Four steps from your first conversation to compassionate, personalized care at home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="group relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-32 left-full w-full h-px bg-gradient-to-r from-[#0d7377]/40 to-transparent z-10" style={{ width: 'calc(100% + 1.5rem)', transform: 'translateX(-0.75rem)' }} />
              )}

              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a3f]/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 font-display text-5xl font-semibold text-white/20">
                    {step.num}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-[#0d7377] text-xs font-bold uppercase tracking-widest mb-1">Step {step.num}</div>
                  <h3 className="font-display text-xl font-semibold text-[#0f2a3f] mb-2">{step.title}</h3>
                  <p className="text-[#4a5568] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 bg-[#c8760f] hover:bg-[#a5600d] text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 text-base"
          >
            Start Your Free Consultation
            <IconArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  const reasons = [
    {
      icon: <IconShield className="w-7 h-7" />,
      title: 'Rigorously Vetted Caregivers',
      desc: "Every caregiver passes a national background check, drug test, reference verification, and skills evaluation before entering a client's home.",
    },
    {
      icon: <IconUsers className="w-7 h-7" />,
      title: 'Perfect-Match Guarantee',
      desc: "We match caregivers based on skills, personality, schedule, and special requirements. If the fit isn't right, we find a new match immediately.",
    },
    {
      icon: <IconClipboard className="w-7 h-7" />,
      title: 'Registered Nurse Oversight',
      desc: 'A licensed RN supervises all care plans and conducts regular in-home quality visits to ensure standards are consistently met.',
    },
    {
      icon: <IconActivity className="w-7 h-7" />,
      title: 'Real-Time Family Updates',
      desc: "Our secure family portal gives you instant updates on visits, activities completed, and your loved one's condition — accessible 24/7.",
    },
    {
      icon: <IconHeart className="w-7 h-7" />,
      title: 'Flexible, No-Contract Plans',
      desc: 'Start or adjust care at any time. No long-term contracts. Scale up or down as needs change, with care that grows alongside your family.',
    },
    {
      icon: <IconPhone className="w-7 h-7" />,
      title: '24/7 On-Call Support',
      desc: "A live care coordinator is available around the clock — nights, weekends, and holidays. You're never alone when you need guidance.",
    },
  ]

  return (
    <section id="about" className="py-24 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image + Badge */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?w=700&h=900&fit=crop&auto=format"
                alt="Professional nurse providing home care"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 lg:right-8 bg-white rounded-2xl shadow-2xl p-6 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-[#0d7377] flex items-center justify-center">
                  <IconShield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-display text-[#0f2a3f] font-semibold">Background Checked</div>
                  <div className="text-[#4a5568] text-xs">100% of our caregivers</div>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <IconStar key={i} className="w-4 h-4 text-[#c8760f]" />
                ))}
                <span className="text-sm font-semibold text-[#0f2a3f] ml-1">4.9/5</span>
              </div>
              <p className="text-[#4a5568] text-xs">Based on 12,400+ verified reviews</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:pt-8">
            <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">Why CompassCare</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-6">
              Care you can trust,{' '}
              <span className="italic font-light">every single day</span>
            </h2>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-10">
              For over 25 years, families across America have trusted us to provide exceptional, personalized care. Our commitment goes beyond tasks — we're dedicated to preserving quality of life and peace of mind for both clients and their families.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0d7377]/10 text-[#0d7377] flex items-center justify-center shrink-0">
                    {r.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0f2a3f] mb-1 text-sm">{r.title}</h4>
                    <p className="text-[#4a5568] text-xs leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-24 bg-[#0f2a3f] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0d7377]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#c8760f]/10 rounded-full blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#14a3a8] text-sm font-semibold uppercase tracking-widest mb-3">Family Stories</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
            Real families,{' '}
            <span className="italic font-light text-[#f5c87a]">real stories</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`rounded-2xl p-8 border transition-all cursor-pointer ${
                active === i
                  ? 'bg-white border-white shadow-2xl scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
              onClick={() => setActive(i)}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, s) => (
                  <IconStar key={s} className={`w-4 h-4 ${active === i ? 'text-[#c8760f]' : 'text-[#f5c87a]'}`} />
                ))}
              </div>
              <p className={`text-base leading-relaxed mb-6 italic ${active === i ? 'text-[#1e2d3d]' : 'text-white/80'}`}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className={`font-semibold text-sm ${active === i ? 'text-[#0f2a3f]' : 'text-white'}`}>{t.name}</div>
                  <div className={`text-xs ${active === i ? 'text-[#4a5568]' : 'text-white/50'}`}>{t.relation} · {t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary */}
        <div className="flex flex-wrap items-center justify-center gap-8 pt-6 border-t border-white/10">
          <div className="text-center">
            <div className="font-display text-4xl font-semibold text-white">4.9</div>
            <div className="flex gap-0.5 justify-center mt-1">
              {[...Array(5)].map((_, i) => <IconStar key={i} className="w-4 h-4 text-[#c8760f]" />)}
            </div>
            <div className="text-white/50 text-xs mt-1">Overall Rating</div>
          </div>
          <div className="text-center">
            <div className="font-display text-4xl font-semibold text-white">12,400+</div>
            <div className="text-white/50 text-xs mt-2">Verified Reviews</div>
          </div>
          <div className="text-center">
            <div className="font-display text-4xl font-semibold text-white">98%</div>
            <div className="text-white/50 text-xs mt-2">Would Recommend</div>
          </div>
          <div className="text-center">
            <div className="font-display text-4xl font-semibold text-white">96%</div>
            <div className="text-white/50 text-xs mt-2">Client Retention</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LocationFinder() {
  const [zip2, setZip2] = useState('')

  const locations = [
    { city: 'New York, NY', offices: 12, phone: '(212) 555-0100' },
    { city: 'Los Angeles, CA', offices: 9, phone: '(310) 555-0200' },
    { city: 'Chicago, IL', offices: 7, phone: '(312) 555-0300' },
    { city: 'Houston, TX', offices: 8, phone: '(713) 555-0400' },
    { city: 'Phoenix, AZ', offices: 5, phone: '(602) 555-0500' },
    { city: 'Philadelphia, PA', offices: 6, phone: '(215) 555-0600' },
  ]

  return (
    <section className="py-24 bg-[#f7f3ec]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">Find Care Near You</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-5">
              500+ offices,{' '}
              <span className="italic font-light">nationwide</span>
            </h2>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-8">
              We have local care teams in 42 states ready to provide expert, familiar-neighborhood care. Find your nearest CompassCare office and speak with a local coordinator today.
            </p>

            {/* Search */}
            <div className="flex gap-2 mb-8">
              <div className="flex-1 flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3.5">
                <IconMapPin className="w-5 h-5 text-[#0d7377] shrink-0" />
                <input
                  type="text"
                  placeholder="ZIP code or city, state..."
                  value={zip2}
                  onChange={(e) => setZip2(e.target.value)}
                  className="flex-1 text-[#1e2d3d] outline-none placeholder-gray-400 text-sm bg-transparent"
                />
              </div>
              <button className="bg-[#0d7377] hover:bg-[#0a5c5f] text-white font-semibold px-5 py-3.5 rounded-xl transition-all text-sm">
                Search
              </button>
            </div>

            {/* Location list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {locations.map((l) => (
                <a
                  key={l.city}
                  href="#"
                  className="group bg-white rounded-xl p-4 border border-gray-100 hover:border-[#0d7377] hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0d7377]/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#0d7377] transition-colors">
                      <IconMapPin className="w-4 h-4 text-[#0d7377] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0f2a3f] text-sm">{l.city}</div>
                      <div className="text-[#4a5568] text-xs">{l.offices} offices · {l.phone}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Map visual placeholder */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-[#e8f4f8] aspect-[4/3] relative">
              <img
                src="https://images.unsplash.com/photo-1658632302217-984d432b4d38?w=700&h=500&fit=crop&auto=format"
                alt="CompassCare local office team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a3f]/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur rounded-xl p-5">
                  <div className="font-display text-xl font-semibold text-[#0f2a3f] mb-1">Can't find your area?</div>
                  <p className="text-[#4a5568] text-sm mb-4">We're expanding rapidly. Call us — we'll connect you with the nearest available team.</p>
                  <a href="tel:18005551234" className="flex items-center gap-2 text-[#0d7377] font-semibold text-sm">
                    <IconPhone className="w-4 h-4" />
                    1-800-555-1234
                  </a>
                </div>
              </div>
            </div>

            {/* Stats floating */}
            <div className="absolute -top-5 -right-5 bg-[#c8760f] text-white rounded-2xl p-5 shadow-xl text-center">
              <div className="font-display text-3xl font-semibold">42</div>
              <div className="text-white/80 text-xs mt-0.5">States served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Consultation() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', zip: '', care: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  const careTypes = [
    'Senior / Elderly Care', 'Personal Care', 'Companion Care',
    'Dementia / Alzheimer\'s', 'Post-Hospital Recovery', 'Respite Care',
    'Skilled Nursing', 'Physical Therapy', 'Other',
  ]

  return (
    <section id="consultation" className="py-24 bg-[#faf8f3] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#0d7377]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">Free Assessment</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-5">
              Get your free care{' '}
              <span className="italic font-light">consultation today</span>
            </h2>
            <p className="text-[#4a5568] text-lg leading-relaxed mb-8">
              Our licensed care coordinators are ready to answer your questions, assess your needs, and guide you to the best care options — at no cost, no pressure, no obligation.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {[
                { icon: <IconPhone className="w-5 h-5" />, title: 'Speak with a real person', sub: 'Not a chatbot — a licensed care coordinator.' },
                { icon: <IconClipboard className="w-5 h-5" />, title: 'Personalized care review', sub: 'We assess your exact situation and goals.' },
                { icon: <IconShield className="w-5 h-5" />, title: '100% confidential', sub: 'Your information is never shared or sold.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#0d7377]/10 text-[#0d7377] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f2a3f] text-sm">{item.title}</div>
                    <div className="text-[#4a5568] text-xs mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#0d7377] rounded-2xl p-6 text-white">
              <div className="text-sm font-medium text-white/70 mb-1">Prefer to call directly?</div>
              <a href="tel:18005551234" className="font-display text-3xl font-semibold flex items-center gap-3 hover:text-[#f5c87a] transition-colors">
                <IconPhone className="w-7 h-7" />
                1-800-555-1234
              </a>
              <div className="text-white/60 text-xs mt-2">Available 7 days a week, 7am – 10pm (local time)</div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-[#0d7377]/10 flex items-center justify-center mx-auto mb-5">
                  <IconCheck className="w-8 h-8 text-[#0d7377]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0f2a3f] mb-3">Request Received!</h3>
                <p className="text-[#4a5568] leading-relaxed">
                  A care coordinator will call you within <strong>2 business hours</strong>. For urgent needs, please call us directly at <a href="tel:18005551234" className="text-[#0d7377] font-semibold">1-800-555-1234</a>.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-semibold text-[#0f2a3f] mb-1">Request Free Assessment</h3>
                <p className="text-[#4a5568] text-sm mb-7">Fill out the form below and we'll reach out within 2 hours.</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">Full Name *</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Smith"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 placeholder-gray-300"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">Phone Number *</label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 placeholder-gray-300"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@example.com"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 placeholder-gray-300"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">ZIP Code *</label>
                      <input
                        required
                        type="text"
                        value={form.zip}
                        onChange={(e) => setForm({ ...form, zip: e.target.value })}
                        placeholder="e.g. 90210"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 placeholder-gray-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">Type of Care Needed *</label>
                    <select
                      required
                      value={form.care}
                      onChange={(e) => setForm({ ...form, care: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 bg-white"
                    >
                      <option value="">Select care type...</option>
                      {careTypes.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide block mb-1.5">Additional Details</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your loved one's situation, schedule needs, or any questions..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1e2d3d] outline-none focus:border-[#0d7377] focus:ring-2 focus:ring-[#0d7377]/10 placeholder-gray-300 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#0d7377] hover:bg-[#0a5c5f] text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg text-base flex items-center justify-center gap-2"
                  >
                    Request My Free Assessment
                    <IconArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-[#4a5568] text-xs text-center leading-relaxed">
                    By submitting, you agree to our <a href="#" className="text-[#0d7377] underline">Privacy Policy</a>. We respect your privacy and never share your information.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 bg-[#f7f3ec]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#0d7377] text-sm font-semibold uppercase tracking-widest mb-3">Common Questions</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f2a3f] leading-tight mb-4">
            Frequently asked{' '}
            <span className="italic font-light">questions</span>
          </h2>
          <p className="text-[#4a5568] text-lg">
            We know choosing care is a big decision. Here are the answers families ask us most.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border overflow-hidden transition-all ${
                open === i ? 'border-[#0d7377]/30 shadow-md' : 'border-gray-100'
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-[#0f2a3f] text-base">{faq.q}</span>
                <span className={`text-[#0d7377] shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}>
                  <IconChevronDown className="w-5 h-5" />
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-[#4a5568] leading-relaxed text-sm border-t border-gray-50 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-[#4a5568] mb-4">Still have questions?</p>
          <a
            href="tel:18005551234"
            className="inline-flex items-center gap-2 text-[#0d7377] font-semibold hover:text-[#0a5c5f] transition-colors"
          >
            <IconPhone className="w-5 h-5" />
            Call 1-800-555-1234 — we're here to help
          </a>
        </div>
      </div>
    </section>
  )
}

function Careers() {
  return (
    <section id="careers" className="py-20 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-80">
          <div className="bg-[#c8760f] p-10 lg:p-14 flex flex-col justify-center">
            <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">Join Our Team</p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-white leading-tight mb-5">
              Make a difference.<br />
              <span className="italic font-light">Build a career</span> in care.
            </h2>
            <p className="text-white/80 leading-relaxed mb-7">
              We're always looking for compassionate, skilled professionals to join our caregiving team. Enjoy competitive pay, flexible scheduling, free training, and a purpose-driven work environment.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['Flexible Hours', 'Paid Training', 'Health Benefits', 'Career Growth'].map((b) => (
                <span key={b} className="bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                  {b}
                </span>
              ))}
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-[#c8760f] font-semibold px-6 py-3.5 rounded-full w-fit hover:bg-amber-50 transition-all hover:shadow-lg"
            >
              View Open Positions
              <IconArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="relative min-h-72 lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?w=700&h=500&fit=crop&auto=format"
              alt="Compassionate caregiver smiling with patient"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#c8760f]/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const footerLinks = {
    'Care Services': ['Personal Care', 'Companion Care', 'Dementia Care', 'Skilled Nursing', 'Post-Hospital Care', 'Respite Care', 'Physical Therapy', 'Transportation'],
    'Company': ['About Us', 'Leadership Team', 'Locations', 'Newsroom', 'Careers', 'Franchise Info'],
    'Resources': ['Care Blog', 'Family Guide', 'Medicare & Insurance', 'FAQ', 'Caregiver Resources', 'Find Local Office'],
    'Legal': ['Privacy Policy', 'Terms of Service', 'HIPAA Notice', 'Accessibility', 'Non-Discrimination'],
  }

  return (
    <footer className="bg-[#0f2a3f] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#0d7377] flex items-center justify-center">
                <IconHeart className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-semibold">
                Compass<span className="text-[#c8760f]">Care</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Trusted in-home care for seniors and adults across America. Licensed, insured, and dedicated to exceptional care since 1999.
            </p>
            <div className="flex flex-col gap-2">
              <a href="tel:18005551234" className="flex items-center gap-2 text-[#14a3a8] text-sm font-semibold hover:text-white transition-colors">
                <IconPhone className="w-4 h-4" />
                1-800-555-1234
              </a>
              <a href="mailto:care@compasscare.com" className="text-white/50 text-xs hover:text-white/80 transition-colors">
                care@compasscare.com
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4">{title}</h4>
              <ul className="flex flex-col gap-2">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/50 text-sm hover:text-white/90 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditations */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 py-6 border-t border-white/10 border-b border-white/10 mb-6">
          {['ACHC Accredited', 'Alzheimer\'s Association Partner', 'JCAHO Certified', 'BBB A+ Rated', 'HIPAA Compliant'].map((b) => (
            <div key={b} className="flex items-center gap-1.5 text-white/40 text-xs">
              <IconShield className="w-3 h-3 text-[#0d7377]" />
              {b}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © 2024 CompassCare Home Health Services, Inc. All rights reserved.
          </p>
          <p className="text-white/30 text-xs text-center sm:text-right">
            Licensed in 42 states. CompassCare is not a licensed medical provider and does not offer medical diagnosis or treatment.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <TrustBadges />
      <Services />
      <DementiaBanner />
      <Journey />
      <WhyUs />
      <Testimonials />
      <LocationFinder />
      <Consultation />
      <FAQ />
      <Careers />
      <Footer />
    </div>
  )
}
