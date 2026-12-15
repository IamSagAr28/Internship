import { useState, useEffect, useRef, useCallback } from 'react'

// ── Image constants ──────────────────────────────────────────────────────────
const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1566501206188-5dd0cf160a0e?w=1800&h=1080&fit=crop&auto=format',
  about: 'https://images.unsplash.com/photo-1758797316894-c25b94e8426a?w=900&h=1100&fit=crop&auto=format',
  classHatha: 'https://images.unsplash.com/photo-1701709488066-8d32fe5871b8?w=900&h=1100&fit=crop&auto=format',
  classVinyasa: 'https://images.unsplash.com/photo-1602192446604-8ba7ee80d252?w=700&h=900&fit=crop&auto=format',
  classYin: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop&auto=format',
  classKundalini: 'https://images.unsplash.com/photo-1604078893234-ff3a1a5d5292?w=600&h=700&fit=crop&auto=format',
  instructorGurpreet: 'https://images.unsplash.com/photo-1681230817196-5141f1f9535e?w=700&h=900&fit=crop&auto=format',
  instructorSimran: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=700&h=900&fit=crop&auto=format',
  instructorNavneet: 'https://images.unsplash.com/photo-1650284178711-f1c13222f793?w=700&h=900&fit=crop&auto=format',
  pullQuoteBand: 'https://images.unsplash.com/photo-1753586269937-498c84cc9685?w=1200&h=700&fit=crop&auto=format',
  mosaicA: 'https://images.unsplash.com/photo-1617391484407-e58218dee463?w=700&h=900&fit=crop&auto=format',
  mosaicB: 'https://images.unsplash.com/photo-1529693662653-9d480530a697?w=1200&h=700&fit=crop&auto=format',
  mosaicC: 'https://images.unsplash.com/photo-1765418933180-bc86d212ab88?w=800&h=1000&fit=crop&auto=format',
  mosaicD: 'https://images.unsplash.com/photo-1760060711927-bcfb68cfe51e?w=600&h=900&fit=crop&auto=format',
  contactBg: 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=900&h=1100&fit=crop&auto=format',
  studioInterior: 'https://images.unsplash.com/photo-1761971975973-cbb3e59263de?w=1200&h=700&fit=crop&auto=format',
  studioDetail: 'https://images.unsplash.com/photo-1761971975724-31001b4de0bf?w=700&h=900&fit=crop&auto=format',
  workshopMeditation: 'https://images.unsplash.com/photo-1778694276944-66df489166e6?w=700&h=900&fit=crop&auto=format',
  herbalTea: 'https://images.unsplash.com/photo-1648455321715-e8ed86188c0e?w=700&h=900&fit=crop&auto=format',
  yogaMat: 'https://images.unsplash.com/photo-1767605524203-b942b7fa91b5?w=700&h=900&fit=crop&auto=format',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1400&h=800&fit=crop&auto=format',
  rishikesh: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop&auto=format',
}

// ── Data ─────────────────────────────────────────────────────────────────────
const classes = [
  {
    name: 'Hatha Foundation',
    sanskrit: 'हठ योग',
    transliteration: 'Haṭha Yoga',
    level: 'All Levels',
    duration: '60 min',
    desc: 'The original science of the body. Deliberate posture, conscious breath, and held stillness — taught as they were passed down through the classical Indian tradition, not reimagined for trend.',
    img: IMAGES.classHatha,
    color: '#1a3328',
  },
  {
    name: 'Vinyasa Flow',
    sanskrit: 'विन्यास',
    transliteration: 'Vinyāsa',
    level: 'Intermediate',
    duration: '75 min',
    desc: 'Movement as moving meditation. Each transition is an opportunity to arrive — building heat, strength, and an unbroken thread of breath from the first posture to the last.',
    img: IMAGES.classVinyasa,
    color: '#2a4d3c',
  },
  {
    name: 'Yin & Restore',
    sanskrit: 'यिन योग',
    transliteration: 'Yin Yoga',
    level: 'Open to All',
    duration: '90 min',
    desc: 'Deeply rooted in Chinese meridian theory and the Indian concept of prana, these long-held postures release the body at the connective tissue level. A practice of patience and surrender.',
    img: IMAGES.classYin,
    color: '#3d6b55',
  },
  {
    name: 'Kundalini Rising',
    sanskrit: 'कुण्डलिनी',
    transliteration: 'Kuṇḍalinī',
    level: 'All Levels',
    duration: '90 min',
    desc: 'Kriyas, pranayama, mantra, and mudra drawn directly from the Kundalini lineage as taught in the Punjab tradition. A complete practice for nervous system regulation and inner awakening.',
    img: IMAGES.classKundalini,
    color: '#1a3328',
  },
]

const schedule = [
  { day: 'Monday',    time: '06:30', class: 'Hatha Foundation',  instructor: 'Gurpreet Kaur',  spots: 4  },
  { day: 'Monday',    time: '18:00', class: 'Vinyasa Flow',       instructor: 'Simran Kaur',    spots: 8  },
  { day: 'Tuesday',   time: '07:00', class: 'Yin & Restore',      instructor: 'Gurpreet Kaur',  spots: 12 },
  { day: 'Wednesday', time: '06:30', class: 'Kundalini Rising',   instructor: 'Navneet Kaur',   spots: 6  },
  { day: 'Wednesday', time: '19:00', class: 'Hatha Foundation',   instructor: 'Simran Kaur',    spots: 3  },
  { day: 'Thursday',  time: '08:00', class: 'Vinyasa Flow',       instructor: 'Gurpreet Kaur',  spots: 9  },
  { day: 'Friday',    time: '07:00', class: 'Yin & Restore',      instructor: 'Navneet Kaur',   spots: 14 },
  { day: 'Saturday',  time: '09:00', class: 'Kundalini Rising',   instructor: 'Gurpreet Kaur',  spots: 5  },
  { day: 'Sunday',    time: '10:00', class: 'Hatha Foundation',   instructor: 'Simran Kaur',    spots: 7  },
]

const instructors = [
  {
    name: 'Gurpreet Kaur',
    title: 'Founder & Lead Teacher',
    specialty: 'Hatha · Kundalini · Pranayama',
    quote: '"ਯੋਗ ਜੀਵਨ ਦਾ ਰਾਹ ਹੈ।"',
    quoteTranslation: 'Yoga is the way of life.',
    bio: "Gurpreet grew up in a household where yoga was not a fitness routine but a morning ritual. Trained across Punjab, Rishikesh, and Mysore over more than a decade, she is one of a rare few Indian-born instructors teaching in the UK — bringing the practice not as an export, but as a living inheritance.",
    img: IMAGES.instructorGurpreet,
    cert: 'E-RYT 500',
  },
  {
    name: 'Simran Kaur',
    title: 'Senior Teacher',
    specialty: 'Vinyasa · Anatomy · Alignment',
    quote: '"श्वास ही जीवन है।"',
    quoteTranslation: 'The breath is life itself.',
    bio: "Simran bridges the precision of modern movement science with the depth of her classical training. Her Vinyasa sessions are structured, exacting, and quietly transformative — each student leaves having understood their body more clearly than when they arrived.",
    img: IMAGES.instructorSimran,
    cert: 'RYT 300',
  },
  {
    name: 'Navneet Kaur',
    title: 'Yin & Restorative Specialist',
    specialty: 'Yin · Yoga Nidra · Sound',
    quote: '"विश्राम भी एक साधना है।"',
    quoteTranslation: 'Rest, too, is a discipline.',
    bio: "Navneet approaches rest as a discipline. A certified Yoga Nidra guide and sound healing practitioner, her restorative sessions create genuine conditions for the nervous system to downregulate — not just relax, but genuinely recover.",
    img: IMAGES.instructorNavneet,
    cert: 'RYT 300',
  },
]

const testimonials = [
  {
    quote: "I have studied yoga for over eight years in different studios across London and Europe. What sets The Kaur's apart is the depth — Gurpreet teaches from lived knowledge, not a training manual. The difference is felt immediately.",
    name: 'Kavitha Nair',
    role: 'Practitioner of 8 years · Member since 2022',
    initial: 'K',
  },
  {
    quote: "As someone who came to yoga as a complete beginner, I was nervous about joining. Within two weeks I felt completely at home. The classes are rigorous without being intimidating, and the community here is unlike anything I have experienced.",
    name: 'Fiona McDermott',
    role: 'Monthly member since 2023',
    initial: 'F',
  },
  {
    quote: "Navneet's Yin sessions have resolved shoulder tension I had carried for four years. I have referred three colleagues already. This studio delivers what most only promise.",
    name: 'Jasleen Dhaliwal',
    role: 'Student since 2021',
    initial: 'J',
  },
]

const faqs = [
  {
    q: "I have never practised yoga before. Where should I start?",
    a: "Hatha Foundation is the natural entry point — it is designed for every level and teaches the foundational postures, breath techniques, and principles that underpin every other class we offer. We recommend attending at least three sessions before trying other styles.",
  },
  {
    q: "What makes The Kaur's Yoga different from other studios?",
    a: "The teaching here comes from the source. Gurpreet trained in India across multiple classical lineages before bringing her practice to London. That lineage is present in the way classes are structured, sequenced, and taught — not as a performance of tradition, but as an honest continuation of it.",
  },
  {
    q: "Do I need to bring my own mat and equipment?",
    a: "All mats, blocks, bolsters, straps, and blankets are provided and sanitised after every class. You are welcome to bring your own mat if you prefer. Comfortable, breathable clothing is all you need.",
  },
  {
    q: "How many students are in each class?",
    a: "We cap all classes at 16 students. This is a deliberate choice — it allows each teacher to give meaningful attention to every person in the room, and it keeps the atmosphere intimate and focused.",
  },
  {
    q: "Can I pause or cancel my monthly membership?",
    a: "Yes. Monthly memberships can be paused for up to 30 days with no penalty, and cancelled with 7 days' notice. We do not believe in holding people to commitments that no longer serve them.",
  },
  {
    q: "Are classes suitable during pregnancy?",
    a: "We ask that you speak with your midwife or GP before attending if you are pregnant. We do not currently offer a dedicated prenatal programme, though we are happy to discuss modifications and class suitability on an individual basis — please contact us directly.",
  },
]

const whyUs = [
  {
    heading: 'Taught from the lineage, not a syllabus',
    body: "Gurpreet did not learn yoga in a teacher-training weekend. She absorbed it over more than a decade of daily practice under teachers in Punjab, Rishikesh, and Mysore. That depth is in every class.",
  },
  {
    heading: 'Small classes — never more than 16',
    body: "Every class has a ceiling of 16 students. This is a non-negotiable. It ensures you receive real attention, real corrections, and a relationship with your teacher — not just a spot on a packed studio floor.",
  },
  {
    heading: 'Four complete disciplines under one roof',
    body: "Hatha, Vinyasa, Yin, and Kundalini are each their own world. Most studios offer fragments. We teach each style as a full, coherent system — with its own theory, sequencing logic, and purpose.",
  },
  {
    heading: 'No trends. No fusion. No compromises.',
    body: "You will not find aerial yoga, yoga sculpt, or hot yoga here. What you will find is the practice as it was intended — precise, cumulative, and quietly life-changing.",
  },
  {
    heading: 'A community, not a customer base',
    body: "Our students know each other's names. Many have been coming for years. We deliberately keep the studio small so that belonging is possible — not just marketed at you.",
  },
  {
    heading: 'Honest about where we are',
    body: "Our lead instructor's certification is still in progress. We say so plainly. In the meantime, her 18+ years of practice and direct lineage training speak for themselves.",
  },
]

const workshops = [
  {
    date: 'Sat 6 Sep 2026',
    title: 'Pranayama Intensive',
    subtitle: 'The Breath as a Complete Practice',
    desc: 'A full-day immersion in the classical breathwork techniques of the Hatha tradition — Nadi Shodhana, Kapalabhati, Bhramari, and the rarely-taught Kumbhaka retention practices.',
    duration: 'Full day · 09:00–17:00',
    price: '£95',
    spots: 12,
    img: IMAGES.workshopMeditation,
  },
  {
    date: 'Sun 21 Sep 2026',
    title: 'Yoga Nidra Immersion',
    subtitle: 'The Art of Conscious Sleep',
    desc: "Led by Navneet Kaur, this afternoon workshop introduces the complete practice of Yoga Nidra — the 45-minute guided meditation said to deliver the restorative equivalent of four hours of sleep.",
    duration: 'Half day · 13:00–17:00',
    price: '£55',
    spots: 14,
    img: IMAGES.herbalTea,
  },
  {
    date: 'Sat 11 Oct 2026',
    title: 'Kundalini Kriya Day',
    subtitle: 'Energy, Mantra & the Subtle Body',
    desc: "A structured introduction to the Kundalini system — kriyas for specific outcomes, mantra as a meditative technology, and an honest conversation about what this practice is and is not.",
    duration: 'Full day · 09:30–16:30',
    price: '£95',
    spots: 10,
    img: IMAGES.yogaMat,
  },
]

const firstVisitSteps = [
  {
    number: '01',
    heading: 'Choose your first class',
    body: "If you are new to yoga, start with Hatha Foundation. If you have a regular practice, any class works. Browse the timetable and pick a session that fits your week.",
  },
  {
    number: '02',
    heading: 'Arrive ten minutes early',
    body: "We ask new students to arrive before the class begins. This gives you time to meet your teacher, settle into the space, and let us know about any injuries.",
  },
  {
    number: '03',
    heading: 'Everything is provided',
    body: "Mats, blocks, bolsters, straps, and blankets are all available and freshly sanitised. Bring comfortable clothing, a water bottle, and — if you prefer — your own mat.",
  },
  {
    number: '04',
    heading: 'Stay for tea after class',
    body: "We brew chai after every morning session and herbal tea after evening classes. Some of the most useful conversations happen in those 20 minutes.",
  },
]

const plans = [
  {
    name: 'Single Class',
    price: '£18',
    per: 'per session',
    badge: 'First class free',
    features: ['Drop-in flexibility', 'All class styles', 'Mat & props provided', 'Community access'],
    cta: 'Book a Session',
    featured: false,
  },
  {
    name: 'Monthly Practice',
    price: '£89',
    per: 'per month',
    badge: null,
    features: ['Unlimited classes', 'Priority booking', 'Workshops included', '20% off private sessions', 'Studio community events'],
    cta: 'Begin Your Practice',
    featured: true,
  },
  {
    name: 'Annual Sadhana',
    price: '£799',
    per: 'per year',
    badge: null,
    features: ['Everything in Monthly', '2 private sessions per year', 'Annual retreat early access', 'Founding member status', 'Unlimited membership pause'],
    cta: 'Commit to the Practice',
    featured: false,
  },
]

// Patanjali's 8 Limbs
const ashtangaLimbs = [
  {
    number: '01',
    name: 'Yama',
    sanskrit: 'यम',
    meaning: 'Ethical Restraints',
    desc: "The five moral precepts for living in harmony with others — non-violence (Ahimsa), truthfulness, non-stealing, celibacy, and non-possessiveness. The foundation of all yogic practice.",
  },
  {
    number: '02',
    name: 'Niyama',
    sanskrit: 'नियम',
    meaning: 'Personal Observances',
    desc: "Five inner disciplines: purity, contentment, self-discipline, self-study, and surrender to a higher power. The private counterpart to the outward ethics of Yama.",
  },
  {
    number: '03',
    name: 'Asana',
    sanskrit: 'आसन',
    meaning: 'Posture',
    desc: "The physical postures most people know as 'yoga'. In Patanjali's system, Asana is only the third of eight limbs — a vehicle for steadiness and ease, not an end in itself.",
  },
  {
    number: '04',
    name: 'Pranayama',
    sanskrit: 'प्राणायाम',
    meaning: 'Breath Regulation',
    desc: "The science of the breath — extending, retaining, and directing prana (life force) through the body. Taught by Gurpreet as a complete practice in its own right, not an afterthought.",
  },
  {
    number: '05',
    name: 'Pratyahara',
    sanskrit: 'प्रत्याहार',
    meaning: 'Withdrawal of the Senses',
    desc: "The practice of turning attention inward, away from external stimulation. The bridge between the outer (Asana, Pranayama) and inner (Dharana, Dhyana, Samadhi) limbs.",
  },
  {
    number: '06',
    name: 'Dharana',
    sanskrit: 'धारणा',
    meaning: 'Concentration',
    desc: "Fixing the mind on a single point — an object, a mantra, the breath, a flame. The deliberate narrowing of attention that precedes meditation.",
  },
  {
    number: '07',
    name: 'Dhyana',
    sanskrit: 'ध्यान',
    meaning: 'Meditation',
    desc: "When concentration becomes effortless and continuous, Dharana becomes Dhyana. Not 'trying to meditate' — but the natural state when the preceding limbs are practised sincerely.",
  },
  {
    number: '08',
    name: 'Samadhi',
    sanskrit: 'समाधि',
    meaning: 'Absorption',
    desc: "The final limb. Complete absorption of the meditator into the object of meditation. The dissolution of the distinction between observer and observed. Not a goal to grasp, but a fruit of sustained practice.",
  },
]

const lineageStops = [
  {
    city: 'Punjab',
    country: 'India',
    desc: "Where Gurpreet grew up. Yoga as morning ritual, not fitness class — absorbed as a natural part of daily life alongside her father and grandmother.",
    year: '2000–2006',
    icon: '◈',
  },
  {
    city: 'Rishikesh',
    country: 'India',
    desc: "The spiritual capital of yoga on the banks of the Ganges. Advanced Hatha and Pranayama training under a direct lineage teacher. 400-hour residential.",
    year: '2007–2010',
    icon: '◈',
  },
  {
    city: 'Mysore',
    country: 'India',
    desc: "Home of the Ashtanga tradition. Study of sequencing, anatomy from the yogic perspective, and Kundalini under Punjabi teachers living in the south.",
    year: '2011–2014',
    icon: '◈',
  },
  {
    city: 'London',
    country: 'United Kingdom',
    desc: "The Kaur's Yoga opens in Notting Hill. Not an import — a continuation. The full depth of the Indian tradition, brought intact to one of the world's great cities.",
    year: '2015–present',
    icon: '◈',
  },
]

// ── Scroll reveal hook ─────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          obs.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

// ── Count-up hook ───────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [started, target, duration])

  return { ref, count }
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('All')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [activeLimb, setActiveLimb] = useState<number | null>(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSent, setNewsletterSent] = useState(false)
  const [parallaxY, setParallaxY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  // Scroll effects
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      setParallaxY(window.scrollY * 0.35)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Testimonial auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [])

  // Global scroll reveal — observe all .reveal elements
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const filteredSchedule = activeTab === 'All' ? schedule : schedule.filter(s => s.day === activeTab)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  // Colors
  const C = {
    forest: '#1a3328',
    forestMid: '#2a4d3c',
    forestDeep: '#0e2218',
    gold: '#c8a84b',
    goldLight: '#e0c47a',
    cream: '#F5EDD8',
    creamMid: '#EDE3CC',
    warmWhite: '#FDFAF4',
    saffron: '#E8863A',
    text: '#3a3028',
    muted: '#7a6a5a',
    faint: '#b0a090',
  }

  return (
    <div style={{ fontFamily: "'Work Sans', sans-serif", background: C.cream, color: C.text }}>

      {/* ── NAV ── */}
      <nav
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          transition: 'background 0.5s, box-shadow 0.5s, padding 0.4s',
          background: scrolled ? 'rgba(14,34,24,0.97)' : 'transparent',
          boxShadow: scrolled ? '0 2px 40px rgba(0,0,0,0.22)' : 'none',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: scrolled ? '14px 40px' : '22px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'padding 0.4s' }}>
          {/* Logo */}
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }} onClick={() => scrollTo('hero')}>
            {/* Om symbol */}
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              border: `1px solid rgba(200,168,75,0.5)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Cormorant Garamond', serif",
              color: C.gold, fontSize: 20, lineHeight: 1,
              flexShrink: 0,
              transition: 'border-color 0.3s',
            }}>
              ॐ
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", color: C.gold, fontSize: 20, fontWeight: 600, letterSpacing: '0.02em', lineHeight: 1.1 }}>
                The Kaur's
              </div>
              <div style={{ fontFamily: "'Work Sans', sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 9, fontWeight: 400, letterSpacing: '0.35em', textTransform: 'uppercase', marginTop: 1 }}>
                Yoga · London
              </div>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden-mobile" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {['About', 'Classes', 'Schedule', 'Workshops', 'Instructors', 'Pricing', 'Contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? 'rgba(212,196,168,0.85)' : 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s', padding: '4px 0', position: 'relative' }}
                onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.color = scrolled ? 'rgba(212,196,168,0.85)' : 'rgba(255,255,255,0.8)')}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo('pricing')}
              style={{ background: C.saffron, color: '#fff', border: 'none', padding: '10px 24px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#C96B1E'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = C.saffron; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Join Now
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(m => !m)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: 5, padding: 4 }}
            className="mobile-menu-btn"
            aria-label="Menu"
          >
            <span style={{ display: 'block', width: 24, height: 1.5, background: C.gold, transition: 'transform 0.3s', transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
            <span style={{ display: 'block', width: 24, height: 1.5, background: C.gold, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
            <span style={{ display: 'block', width: 24, height: 1.5, background: C.gold, transition: 'transform 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: 'rgba(14,34,24,0.99)', padding: '16px 32px 32px', borderTop: '1px solid rgba(200,168,75,0.15)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {['About', 'Classes', 'Schedule', 'Workshops', 'Instructors', 'Pricing', 'Contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  style={{ background: 'none', border: 'none', borderBottom: '1px solid rgba(200,168,75,0.08)', cursor: 'pointer', color: 'rgba(212,196,168,0.85)', fontSize: 14, fontWeight: 400, letterSpacing: '0.06em', textAlign: 'left', padding: '14px 0' }}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollTo('pricing')}
                style={{ marginTop: 20, background: C.saffron, color: '#fff', border: 'none', padding: '13px', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}
              >
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" ref={heroRef} style={{ position: 'relative', height: '100vh', minHeight: 640, overflow: 'hidden' }}>
        {/* Parallax image */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <img
            src={IMAGES.hero}
            alt="Woman in a grounded yoga pose — the foundation of The Kaur's practice"
            style={{
              width: '100%', height: '115%',
              objectFit: 'cover', objectPosition: 'center top',
              transform: `translateY(${parallaxY}px)`,
              willChange: 'transform',
            }}
          />
        </div>

        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(14,34,24,0.80) 0%, rgba(0,0,0,0.2) 55%, rgba(44,26,14,0.70) 100%)' }} />

        {/* Smoke particles decoration */}
        {[1,2,3].map(i => (
          <div
            key={i}
            className="smoke-particle"
            style={{
              width: 80 + i * 40, height: 80 + i * 40,
              bottom: `${15 + i * 8}%`, right: `${8 + i * 6}%`,
              animationDelay: `${i * 1.8}s`,
              animationDuration: `${5 + i}s`,
            }}
          />
        ))}

        {/* Hero content */}
        <div
          className="hero-text"
          style={{ position: 'absolute', bottom: '10%', left: '8%', right: '8%', zIndex: 2, maxWidth: 800 }}
        >
          {/* Saffron top label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
            <div style={{ width: 40, height: 1, background: C.saffron }} />
            <p style={{ fontFamily: "'Work Sans', sans-serif", color: C.saffron, fontSize: 11, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 500, margin: 0 }}>
              Classical yoga · Taught from the source
            </p>
          </div>

          <div style={{ borderLeft: '2px solid rgba(200,168,75,0.6)', paddingLeft: 28, marginBottom: 36 }}>
            {/* Sanskrit decorative */}
            <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.35)', fontSize: 'clamp(14px,2vw,20px)', letterSpacing: '0.15em', marginBottom: 8 }}>
              योग · साधना · परम्परा
            </div>
            <h1 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 'clamp(52px, 8.5vw, 100px)', fontWeight: 400, lineHeight: 0.95, margin: 0, letterSpacing: '-0.02em' }}>
              The Kaur's<br />
              <span style={{ fontStyle: 'italic', color: C.goldLight }}>Yoga</span>
            </h1>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 'clamp(15px, 2vw, 19px)', lineHeight: 1.75, maxWidth: 520, fontWeight: 300, marginBottom: 44 }}>
            A London studio rooted in India's living yogic tradition. Not a reinterpretation — a direct continuation, taught by those who grew up inside it.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button
              onClick={() => scrollTo('classes')}
              style={{ background: C.gold, color: C.forest, border: 'none', padding: '15px 40px', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.25s, transform 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = C.goldLight; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Explore Our Classes
            </button>
            <button
              onClick={() => scrollTo('about')}
              style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.4)', padding: '15px 40px', fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.goldLight }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.color = '#fff' }}
            >
              Our Story
            </button>
          </div>
        </div>

        {/* Bottom fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 140, background: `linear-gradient(to top, ${C.cream}, transparent)` }} />

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', right: 40, bottom: 90, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 1, height: 64, background: 'rgba(255,255,255,0.3)' }} />
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 9, letterSpacing: '0.4em', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>Scroll</p>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: C.forest, padding: '48px 8%', position: 'relative', overflow: 'hidden' }}>
        {/* Mandala bg decoration */}
        <div style={{ position: 'absolute', right: -80, top: -80, width: 320, height: 320, opacity: 0.06 }}>
          <div className="mandala-ring" style={{ width: '100%', height: '100%', top: 0, left: 0 }} />
          <div className="mandala-ring" style={{ width: '70%', height: '70%', top: '15%', left: '15%', animationDirection: 'reverse', animationDuration: '80s' }} />
        </div>
        <div className="stats-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, textAlign: 'center' }}>
          {[
            { val: 18, suffix: '+', label: 'Years of Practice' },
            { val: 1200, suffix: '+', label: 'Students Guided' },
            { val: 4, suffix: '', label: 'Classical Styles' },
            { val: 16, suffix: '', label: 'Max Class Size' },
          ].map(stat => (
            <StatItem key={stat.label} stat={stat} goldColor={C.gold} />
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: '110px 8%', background: C.warmWhite }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'start' }} className="grid-2col">
            <div style={{ position: 'sticky', top: 120 }} className="reveal-left">
              <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>Why This Studio</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 3.5vw, 52px)', fontWeight: 400, lineHeight: 1.1, color: C.forest, margin: '0 0 24px' }}>
                Six things<br />
                worth knowing<br />
                <span style={{ fontStyle: 'italic' }}>before you visit.</span>
              </h2>
              <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.8, fontWeight: 300 }}>
                There are many yoga studios in London. Most offer a fine experience. These are the specific reasons students choose to practise here — and stay.
              </p>
              {/* Saffron accent line */}
              <div style={{ width: 48, height: 2, background: C.saffron, marginTop: 32, opacity: 0.7 }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: C.creamMid }} className="grid-why">
              {whyUs.map((item, i) => (
                <WhyCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: '120px 8%', background: C.cream }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="grid-2col">
          <div style={{ position: 'relative' }} className="reveal-left">
            <img
              src={IMAGES.about}
              alt="Traditional yoga practice in an authentic Indian setting"
              style={{ width: '100%', height: 660, objectFit: 'cover', display: 'block' }}
            />
            {/* Gold border decoration */}
            <div style={{ position: 'absolute', bottom: -28, right: -28, width: 200, height: 200, border: '1px solid rgba(200,168,75,0.4)', zIndex: -1 }} />
            {/* Est. badge */}
            <div style={{ position: 'absolute', top: 32, left: -20, background: C.forest, color: C.gold, padding: '16px 24px', fontFamily: "'Work Sans', sans-serif" }}>
              <div style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', marginBottom: 4, opacity: 0.7 }}>Est.</div>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 400, lineHeight: 1 }}>2015</div>
            </div>
            {/* Sanskrit quote overlay */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px', background: 'linear-gradient(to top, rgba(14,34,24,0.85), transparent)' }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(224,196,122,0.8)', fontSize: 16, fontStyle: 'italic', letterSpacing: '0.1em' }}>
                "योगश्चित्तवृत्तिनिरोधः"
              </div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, letterSpacing: '0.2em', marginTop: 4 }}>
                Yoga is the cessation of the fluctuations of the mind. — Patanjali
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>The Practice Behind the Studio</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: '0 0 28px', letterSpacing: '-0.01em' }}>
              Yoga as it was meant<br />
              <span style={{ fontStyle: 'italic' }}>to be taught.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: '#5a4a3a', marginBottom: 22, fontWeight: 300 }}>
              Most yoga in the West has been translated, adapted, and filtered through many hands before it reaches the studio floor. At The Kaur's, we have worked to close that distance.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: '#5a4a3a', marginBottom: 36, fontWeight: 300 }}>
              Gurpreet Kaur trained directly in India — in Punjab, Rishikesh, and Mysore — under teachers who received the practice the same way: in person, over years, without shortcuts. She is one of a small number of Indian-born yoga teachers practising in London.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {[
                'Classical lineage — Hatha, Vinyasa, Yin, and Kundalini taught in their original form',
                'Intimate classes of 16 students — every student receives genuine attention',
                'A welcoming studio for complete beginners and advanced practitioners alike',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{ width: 6, height: 6, background: C.saffron, borderRadius: '50%', marginTop: 8, flexShrink: 0 }} />
                  <span style={{ fontSize: 15, color: '#3a3028', lineHeight: 1.55 }}>{item}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => scrollTo('lineage')}
              style={{ background: 'transparent', color: C.forest, border: `1.5px solid ${C.forest}`, padding: '12px 28px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.background = C.forest; e.currentTarget.style.color = C.goldLight }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.forest }}
            >
              Trace the Lineage ↓
            </button>
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE BAND ── */}
      <section style={{ position: 'relative', height: 640, overflow: 'hidden' }}>
        {/* Parallax background */}
        <img
          src={IMAGES.pullQuoteBand}
          alt="Yoga practice in warm morning sunlight"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '130%', objectFit: 'cover', objectPosition: 'center 30%', transform: `translateY(${parallaxY * 0.2}px)` }}
        />
        {/* Layered overlays for depth */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(14,34,24,0.55) 0%, rgba(14,34,24,0.82) 50%, rgba(14,34,24,0.55) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, rgba(14,34,24,0.5) 100%)' }} />

        {/* Content */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 8%' }}>
          {/* Om symbol — large atmospheric */}
          <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.22)', fontSize: 'clamp(64px,10vw,120px)', lineHeight: 1, marginBottom: 8, userSelect: 'none' }}>
            ॐ
          </div>

          {/* Decorative divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 36 }}>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, rgba(200,168,75,0.5))' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.saffron, opacity: 0.7 }} />
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, rgba(200,168,75,0.5))' }} />
          </div>

          {/* Quote */}
          <p className="reveal" style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', color: '#fff', fontSize: 'clamp(22px, 3.5vw, 42px)', fontWeight: 300, lineHeight: 1.55, maxWidth: 780, margin: 0, letterSpacing: '-0.01em' }}>
            <span style={{ color: C.goldLight }}>&ldquo;</span>Yoga is the journey of the self,<br />through the self, to the self.<span style={{ color: C.goldLight }}>&rdquo;</span>
          </p>

          {/* Decorative divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 36, marginBottom: 20 }}>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, rgba(200,168,75,0.5))' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.saffron, opacity: 0.7 }} />
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, rgba(200,168,75,0.5))' }} />
          </div>

          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', margin: 0 }}>— Bhagavad Gita · Chapter 6</p>
        </div>
      </section>

      {/* ── STUDIO INTERIOR ── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 640 }} className="grid-2col">
        {/* Left — image with floating badge */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=900&h=1100&fit=crop&auto=format"
            alt="The Kaur's Yoga studio — warm wooden floor, natural light, minimal decor"
            style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 640, display: 'block', objectPosition: 'center' }}
          />
          {/* Subtle overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,34,24,0.7) 0%, rgba(14,34,24,0.1) 60%, transparent 100%)' }} />
          {/* Floating stat badge */}
          <div style={{ position: 'absolute', bottom: 40, left: 40, background: 'rgba(14,34,24,0.92)', backdropFilter: 'blur(12px)', border: '1px solid rgba(200,168,75,0.2)', padding: '20px 28px' }}>
            <div style={{ fontFamily: "'Fraunces', serif", color: C.goldLight, fontSize: 40, fontWeight: 400, lineHeight: 1 }}>16</div>
            <div style={{ color: 'rgba(212,196,168,0.6)', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: 6 }}>Max students per class</div>
          </div>
          {/* Top-right label */}
          <div style={{ position: 'absolute', top: 32, right: 32, background: C.saffron, color: '#fff', padding: '6px 16px', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            Notting Hill · W11
          </div>
        </div>

        {/* Right — content */}
        <div style={{ background: C.forest, padding: '72px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="reveal-right">
          <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>The Space</div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(30px, 2.8vw, 48px)', fontWeight: 400, lineHeight: 1.15, color: '#fff', margin: '0 0 24px' }}>
            A studio built for<br />
            <span style={{ fontStyle: 'italic', color: C.goldLight }}>practice, not performance.</span>
          </h2>
          <p style={{ color: 'rgba(212,196,168,0.68)', fontSize: 15, lineHeight: 1.85, fontWeight: 300, marginBottom: 36 }}>
            A converted Victorian townhouse in Notting Hill. North-facing skylights, reclaimed teak floors, bare walls. The space is deliberately spare — because the work happens inside the student, not in the surroundings.
          </p>

          {/* Feature rows with icon boxes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: '1px solid rgba(200,168,75,0.1)' }}>
            {[
              { icon: '◈', label: 'Reclaimed teak floor', sub: 'Warm, forgiving, and genuine' },
              { icon: '◈', label: 'North-facing skylights', sub: 'Consistent, non-glaring natural light all day' },
              { icon: '◈', label: 'Climate controlled', sub: '18–21°C maintained year-round for optimal practice' },
              { icon: '◈', label: 'Full facilities on site', sub: 'Changing rooms, showers, and secure storage' },
            ].map((feat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 18, padding: '18px 0', borderBottom: '1px solid rgba(200,168,75,0.08)' }}>
                <div style={{ color: C.saffron, fontSize: 12, marginTop: 2, flexShrink: 0, opacity: 0.7 }}>{feat.icon}</div>
                <div>
                  <div style={{ color: 'rgba(212,196,168,0.9)', fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{feat.label}</div>
                  <div style={{ color: 'rgba(212,196,168,0.45)', fontSize: 12, fontWeight: 300, lineHeight: 1.5 }}>{feat.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLASSES ── */}
      <section id="classes" style={{ padding: '120px 8%', background: '#EDE3CC' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div className="reveal">
              <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>The Curriculum</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: 0 }}>
                Four paths,<br />
                <span style={{ fontStyle: 'italic' }}>one tradition.</span>
              </h2>
            </div>
            <p className="reveal delay-2" style={{ color: C.muted, fontSize: 15, lineHeight: 1.75, maxWidth: 400, fontWeight: 300, margin: 0 }}>
              Each class style is taught as its own complete discipline — not a genre, but a method with a history, a purpose, and a correct way to practise.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2 }}>
            {classes.map((cls, i) => (
              <ClassCard key={i} cls={cls} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE ── */}
      <section id="schedule" style={{ padding: '120px 8%', background: C.warmWhite }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ marginBottom: 56 }} className="reveal">
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>When We Practise</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: 0 }}>
              Weekly timetable
            </h2>
          </div>

          {/* Day filter */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
            {days.map(day => (
              <button
                key={day}
                onClick={() => setActiveTab(day)}
                style={{
                  background: activeTab === day ? C.forest : 'transparent',
                  color: activeTab === day ? C.goldLight : C.muted,
                  border: `1px solid ${activeTab === day ? C.forest : '#D9CCAE'}`,
                  padding: '8px 18px', fontSize: 11, fontWeight: 500, letterSpacing: '0.1em',
                  textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                {day}
              </button>
            ))}
          </div>

          <div style={{ border: '1px solid #D9CCAE', overflow: 'hidden' }}>
            <div className="schedule-header" style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1.5fr 1.5fr 80px', background: C.forest, padding: '14px 24px', gap: 16 }}>
              {['Day', 'Time', 'Class', 'Teacher', 'Spaces'].map(h => (
                <span key={h} style={{ color: C.gold, fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 500 }}>{h}</span>
              ))}
            </div>
            {filteredSchedule.map((row, i) => (
              <ScheduleRow key={i} row={row} even={i % 2 === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY — 8 LIMBS ── */}
      <section style={{ padding: '120px 8%', background: C.forest, position: 'relative', overflow: 'hidden' }}>
        {/* Mandala decoration */}
        <div style={{ position: 'absolute', right: -120, top: '50%', transform: 'translateY(-50%)', width: 480, height: 480, opacity: 0.04, pointerEvents: 'none' }}>
          {[1,2,3,4].map(i => (
            <div key={i} className="mandala-ring" style={{ width: `${100/i * i * 25}%`, height: `${100/i * i * 25}%`, top: `${(i-1)*12.5}%`, left: `${(i-1)*12.5}%` }} />
          ))}
        </div>

        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }} className="reveal">
            <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.35)', fontSize: 'clamp(18px,3vw,32px)', letterSpacing: '0.2em', marginBottom: 20 }}>
              अष्टांग योग
            </div>
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>Patanjali's Framework</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: '#fff', margin: '0 0 20px' }}>
              The Eight Limbs<br />
              <span style={{ fontStyle: 'italic', color: C.goldLight }}>of Ashtanga Yoga</span>
            </h2>
            <p style={{ color: 'rgba(212,196,168,0.6)', fontSize: 16, lineHeight: 1.75, maxWidth: 560, margin: '0 auto', fontWeight: 300 }}>
              Written by Patanjali over 2,000 years ago, the Yoga Sutras describe a complete path — not just a physical practice. Most studios teach only the third limb. We teach with all eight in mind.
            </p>
          </div>

          {/* Interactive 8 Limbs grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(200,168,75,0.1)' }} className="limbs-grid">
            {ashtangaLimbs.map((limb, i) => (
              <LimbCard
                key={i}
                limb={limb}
                active={activeLimb === i}
                onClick={() => setActiveLimb(activeLimb === i ? null : i)}
              />
            ))}
          </div>

          {/* Active limb expanded detail */}
          {activeLimb !== null && (
            <div style={{
              marginTop: 1, background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(200,168,75,0.15)',
              padding: '40px 48px',
              display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, alignItems: 'center',
              animation: 'fadeInUp 0.4s ease both',
            }} className="grid-2col">
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.45)', fontSize: 64, lineHeight: 1, marginBottom: 12 }}>
                  {ashtangaLimbs[activeLimb].sanskrit}
                </div>
                <div style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 28, fontWeight: 400, lineHeight: 1.1, marginBottom: 6 }}>
                  {ashtangaLimbs[activeLimb].name}
                </div>
                <div style={{ color: C.saffron, fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {ashtangaLimbs[activeLimb].meaning}
                </div>
              </div>
              <p style={{ color: 'rgba(212,196,168,0.72)', fontSize: 16, lineHeight: 1.85, fontWeight: 300 }}>
                {ashtangaLimbs[activeLimb].desc}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── LINEAGE JOURNEY ── */}
      <section id="lineage" style={{ padding: '120px 8%', background: '#EDE3CC', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }} className="reveal">
            <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.4)', fontSize: 'clamp(16px,2.5vw,28px)', letterSpacing: '0.2em', marginBottom: 16 }}>
              परम्परा का पथ
            </div>
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>The Path of Lineage</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: '0 0 20px' }}>
              From the source<br />
              <span style={{ fontStyle: 'italic' }}>to Notting Hill.</span>
            </h2>
            <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.75, maxWidth: 520, margin: '0 auto', fontWeight: 300 }}>
              Gurpreet's training was not a certificate course. It was a decade-long journey across three Indian cities, each one deepening the practice before the next.
            </p>
          </div>

          {/* Lineage track */}
          <div className="lineage-track" style={{ display: 'flex', alignItems: 'flex-start', gap: 0, position: 'relative' }}>
            {/* Connecting line */}
            <div style={{ position: 'absolute', top: 24, left: '12.5%', right: '12.5%', height: 1, background: `linear-gradient(to right, ${C.saffron}, ${C.gold}, ${C.forestLight}, ${C.forest})`, opacity: 0.4 }} className="hide-mobile" />

            {lineageStops.map((stop, i) => (
              <div key={i} className={`reveal delay-${i + 1}`} style={{ flex: 1, textAlign: 'center', padding: '0 24px', position: 'relative' }}>
                {/* Node */}
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  border: `2px solid ${i === lineageStops.length - 1 ? C.gold : C.saffron}`,
                  background: i === lineageStops.length - 1 ? C.forest : C.cream,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px',
                  color: i === lineageStops.length - 1 ? C.gold : C.saffron,
                  fontSize: 18,
                  boxShadow: i === lineageStops.length - 1 ? `0 0 0 6px rgba(200,168,75,0.12)` : 'none',
                  position: 'relative', zIndex: 2,
                }}>
                  {i === lineageStops.length - 1 ? '◈' : '◦'}
                </div>
                <div style={{ fontFamily: "'Fraunces', serif", color: C.forest, fontSize: 22, fontWeight: 400, marginBottom: 4 }}>{stop.city}</div>
                <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>{stop.country} · {stop.year}</div>
                <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.7, fontWeight: 300, maxWidth: 200, margin: '0 auto' }}>{stop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTRUCTORS ── */}
      <section id="instructors" style={{ background: C.forest, padding: '120px 8%' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ marginBottom: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
            <div className="reveal">
              <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>Who Teaches Here</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: '#fff', margin: 0 }}>
                Teachers who carry<br />
                <span style={{ fontStyle: 'italic', color: C.goldLight }}>the lineage.</span>
              </h2>
            </div>
            <p className="reveal delay-2" style={{ color: 'rgba(212,196,168,0.65)', fontSize: 15, lineHeight: 1.75, maxWidth: 400, fontWeight: 300, margin: 0 }}>
              Every teacher here trained extensively before they taught. What you receive in class is drawn from years of dedicated personal practice.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            {instructors.map((inst, i) => (
              <InstructorCard key={i} inst={inst} delay={i * 0.12} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKSHOPS ── */}
      <section id="workshops" style={{ padding: '120px 8%', background: C.cream }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div className="reveal">
              <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>Upcoming</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: 0 }}>
                Workshops<br />
                <span style={{ fontStyle: 'italic' }}>&amp; intensives.</span>
              </h2>
            </div>
            <p className="reveal delay-2" style={{ color: C.muted, fontSize: 15, lineHeight: 1.75, maxWidth: 400, fontWeight: 300, margin: 0 }}>
              Beyond the weekly timetable — deeper explorations of specific practices, for those who want to go further than a single session allows.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 2 }}>
            {workshops.map((ws, i) => (
              <WorkshopCard key={i} ws={ws} />
            ))}
          </div>
        </div>
      </section>

      {/* ── KERALA RETREAT ── */}
      <section style={{ position: 'relative', minHeight: 540, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <img
          src={IMAGES.kerala}
          alt="Kerala backwaters — location of The Kaur's annual yoga retreat"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '110%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(14,34,24,0.92) 45%, rgba(14,34,24,0.35) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, padding: '80px 8%', maxWidth: 700 }} className="reveal">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{ width: 40, height: 1, background: C.saffron }} />
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600 }}>Annual Retreat · Kerala, India</div>
          </div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#fff', margin: '0 0 20px' }}>
            Five days. The backwaters.<br />
            <span style={{ fontStyle: 'italic', color: C.goldLight }}>The practice taken deeper.</span>
          </h2>
          <p style={{ color: 'rgba(212,196,168,0.72)', fontSize: 16, lineHeight: 1.8, fontWeight: 300, marginBottom: 36, maxWidth: 500 }}>
            Our annual Kerala retreat returns in March 2027. Small group. A traditional Ayurvedic setting on the backwaters. Daily Hatha and Pranayama, evening philosophy sessions, and complete immersion in the culture that gave birth to yoga.
          </p>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              style={{ background: C.saffron, color: '#fff', border: 'none', padding: '14px 36px', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#C96B1E')}
              onMouseLeave={e => (e.currentTarget.style.background = C.saffron)}
            >
              Join the Waitlist
            </button>
            <span style={{ color: 'rgba(212,196,168,0.5)', fontSize: 13, fontWeight: 300 }}>March 2027 · Limited to 12 guests</span>
          </div>
        </div>
      </section>

      {/* ── IMAGE MOSAIC ── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '340px 340px', overflow: 'hidden' }} className="mosaic-grid">
        {[
          { src: IMAGES.mosaicA, alt: 'Student in meditative seated posture on a dock at dawn', span: 'span 1' },
          { src: IMAGES.mosaicB, alt: 'Group yoga session outdoors in morning light',            span: 'span 2' },
          { src: IMAGES.mosaicC, alt: 'Practitioner with arms outstretched in a misty landscape', span: 'span 2' },
          { src: IMAGES.mosaicD, alt: 'Advanced balance posture by the water',                   span: 'span 1' },
        ].map((item, i) => (
          <MosaicImage key={i} src={item.src} alt={item.alt} gridColumn={item.span} />
        ))}
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: C.warmWhite, padding: '120px 8%', textAlign: 'center' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 48 }}>In Their Words</div>

          <div style={{ minHeight: 220, position: 'relative' }}>
            {/* Quote mark */}
            <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.15)', fontSize: 120, lineHeight: 1, position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', userSelect: 'none' }}>"</div>

            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(18px, 2.8vw, 28px)', fontStyle: 'italic', color: C.forest, lineHeight: 1.6, fontWeight: 300, marginBottom: 36, position: 'relative', zIndex: 1 }}>
              "{testimonials[activeTestimonial].quote}"
            </div>

            {/* Avatar initial */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.gold, fontFamily: "'Fraunces', serif", fontSize: 18 }}>
                {testimonials[activeTestimonial].initial}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ color: C.text, fontSize: 13, letterSpacing: '0.1em', fontWeight: 600 }}>
                  {testimonials[activeTestimonial].name}
                </div>
                <div style={{ color: C.faint, fontSize: 12, marginTop: 2 }}>
                  {testimonials[activeTestimonial].role}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 40 }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{ width: i === activeTestimonial ? 28 : 8, height: 8, background: i === activeTestimonial ? C.gold : '#D9CCAE', border: 'none', borderRadius: 4, cursor: 'pointer', padding: 0, transition: 'all 0.35s' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FIRST VISIT ── */}
      <section style={{ padding: '120px 8%', background: C.forest }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }} className="reveal">
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>New to The Kaur's</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: '#fff', margin: '0 0 20px' }}>
              What to expect<br />
              <span style={{ fontStyle: 'italic', color: C.goldLight }}>on your first visit.</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 2 }}>
            {firstVisitSteps.map((step, i) => (
              <FirstVisitCard key={i} step={step} isLast={i === firstVisitSteps.length - 1} delay={i * 0.1} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 64 }}>
            <p style={{ color: 'rgba(212,196,168,0.5)', fontSize: 14, fontWeight: 300, marginBottom: 24 }}>
              Still have questions? Every new student is welcome to a free 15-minute call with Gurpreet before their first session.
            </p>
            <button
              onClick={() => scrollTo('contact')}
              style={{ background: 'transparent', color: C.goldLight, border: '1px solid rgba(200,168,75,0.4)', padding: '13px 36px', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,168,75,0.4)'; e.currentTarget.style.color = C.goldLight }}
            >
              Arrange a Call
            </button>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: '120px 8%', background: C.cream }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }} className="reveal">
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>Membership</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: '0 0 20px' }}>
              Invest in the practice<br />
              <span style={{ fontStyle: 'italic' }}>not just a class pass.</span>
            </h2>
            <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.75, maxWidth: 520, margin: '0 auto', fontWeight: 300 }}>
              We offer three simple options. No contracts you cannot leave. No upsells.
            </p>
          </div>

          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, background: '#D9CCAE' }}>
            {plans.map((plan, i) => (
              <PricingCard key={i} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ background: C.forest, padding: '80px 8%', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }} className="reveal">
          <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.3)', fontSize: 36, marginBottom: 16 }}>ॐ</div>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 400, color: '#fff', margin: '0 0 12px' }}>
            The monthly letter
          </h3>
          <p style={{ color: 'rgba(212,196,168,0.6)', fontSize: 15, fontWeight: 300, marginBottom: 36 }}>
            One email per month. Practice notes, upcoming workshops, and the occasional reflection from the studio.
          </p>

          {newsletterSent ? (
            <div style={{ padding: '24px', border: '1px solid rgba(200,168,75,0.25)', color: C.goldLight, fontFamily: "'Fraunces', serif", fontSize: 20, fontStyle: 'italic' }}>
              Thank you. We will be in touch. 🙏
            </div>
          ) : (
            <form
              onSubmit={e => { e.preventDefault(); setNewsletterSent(true) }}
              style={{ display: 'flex', gap: 0, maxWidth: 420, margin: '0 auto' }}
            >
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                required
                style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(200,168,75,0.25)', borderRight: 'none', color: '#d4c4a8', padding: '14px 20px', fontSize: 14, fontFamily: "'Work Sans', sans-serif", fontWeight: 300, outline: 'none' }}
              />
              <button
                type="submit"
                style={{ background: C.saffron, color: '#fff', border: 'none', padding: '14px 24px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s', whiteSpace: 'nowrap' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#C96B1E')}
                onMouseLeave={e => (e.currentTarget.style.background = C.saffron)}
              >
                Subscribe
              </button>
            </form>
          )}
          <p style={{ color: 'rgba(212,196,168,0.3)', fontSize: 12, marginTop: 16 }}>Unsubscribe at any time. No spam, ever.</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ background: C.warmWhite, padding: '120px 8%' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ marginBottom: 64, textAlign: 'center' }} className="reveal">
            <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>Common Questions</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 58px)', fontWeight: 400, lineHeight: 1.05, color: C.forest, margin: 0 }}>
              What you may<br />
              <span style={{ fontStyle: 'italic' }}>want to know.</span>
            </h2>
          </div>

          <div style={{ border: '1px solid #D9CCAE', overflow: 'hidden' }}>
            {faqs.map((faq, i) => (
              <FaqItem
                key={i}
                faq={faq}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                isLast={i === faqs.length - 1}
              />
            ))}
          </div>

          <p style={{ textAlign: 'center', color: C.muted, fontSize: 14, marginTop: 36, fontWeight: 300, lineHeight: 1.7 }}>
            Have a question not answered here?{' '}
            <button
              onClick={() => scrollTo('contact')}
              style={{ background: 'none', border: 'none', color: C.forest, fontSize: 14, fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              Write to us directly.
            </button>
          </p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: C.forest, padding: '120px 8%', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', opacity: 0.12 }}>
          <img src={IMAGES.contactBg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{ maxWidth: 1320, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div className="reveal-left">
              <div style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.45em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>Visit the Studio</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 54px)', fontWeight: 400, lineHeight: 1.1, color: '#fff', margin: '0 0 32px' }}>
                Your practice<br />
                <span style={{ fontStyle: 'italic', color: C.goldLight }}>begins here.</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 40 }}>
                {[
                  { label: 'Location', val: '42 Garden Lane, Notting Hill, London W11 3JQ' },
                  { label: 'Phone',    val: '+44 20 7123 4567' },
                  { label: 'Email',    val: 'hello@thekauryoga.co.uk' },
                  { label: 'Hours',    val: 'Mon–Fri 06:00–21:00 · Sat–Sun 08:00–18:00' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <span style={{ color: C.saffron, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, minWidth: 70, paddingTop: 2 }}>{item.label}</span>
                    <span style={{ color: 'rgba(212,196,168,0.78)', fontSize: 15, lineHeight: 1.6 }}>{item.val}</span>
                  </div>
                ))}
              </div>

              {/* Namaste sign-off */}
              <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(200,168,75,0.15)' }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.35)', fontSize: 28, letterSpacing: '0.1em' }}>नमस्ते</div>
                <div style={{ color: 'rgba(212,196,168,0.4)', fontSize: 12, letterSpacing: '0.2em', marginTop: 4 }}>Namaste · We see you</div>
              </div>
            </div>

            <div className="reveal-right">
              <p style={{ color: 'rgba(212,196,168,0.65)', fontSize: 15, lineHeight: 1.8, fontWeight: 300, marginBottom: 36 }}>
                Whether you are new to yoga, returning to practice, or looking for a studio that takes the tradition seriously — we would be glad to hear from you. We respond to all enquiries within one working day.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.forestDeep, padding: '64px 8% 32px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 56, paddingBottom: 56, borderBottom: '1px solid rgba(200,168,75,0.12)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(200,168,75,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cormorant Garamond', serif", color: C.gold, fontSize: 18 }}>ॐ</div>
                <div>
                  <div style={{ fontFamily: "'Fraunces', serif", color: C.goldLight, fontSize: 22, fontWeight: 600 }}>The Kaur's</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase' }}>Yoga · London</div>
                </div>
              </div>
              <p style={{ color: 'rgba(212,196,168,0.45)', fontSize: 14, lineHeight: 1.75, fontWeight: 300, maxWidth: 260 }}>
                Classical yoga rooted in the Indian tradition, taught in the heart of Notting Hill. Small classes. Deep practice. Genuine instruction.
              </p>
              {/* Social icons row */}
              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                {['IG', 'FB', 'YT'].map(s => (
                  <a
                    key={s}
                    href="#"
                    style={{ width: 36, height: 36, border: '1px solid rgba(200,168,75,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(212,196,168,0.5)', fontSize: 11, fontWeight: 600, textDecoration: 'none', transition: 'all 0.25s', letterSpacing: '0.05em' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)'; e.currentTarget.style.color = 'rgba(212,196,168,0.5)' }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: 'Classes',  links: ['Hatha Foundation', 'Vinyasa Flow', 'Yin & Restore', 'Kundalini Rising'] },
              { title: 'Studio',   links: ['About the Studio', 'Our Teachers', 'Timetable', 'Workshops', 'Membership'] },
              { title: 'Connect',  links: ['Instagram', 'Facebook', 'Newsletter', 'Contact Us'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ color: C.saffron, fontSize: 9, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>{col.title}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map(link => (
                    <a
                      key={link}
                      href="#"
                      style={{ color: 'rgba(212,196,168,0.45)', fontSize: 14, textDecoration: 'none', fontWeight: 300, transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(212,196,168,0.45)')}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <p style={{ color: 'rgba(212,196,168,0.3)', fontSize: 12, margin: 0 }}>
              © 2026 The Kaur's Yoga · Notting Hill, London
            </p>
            <p style={{ color: 'rgba(212,196,168,0.3)', fontSize: 12, margin: 0 }}>
              Privacy Policy · Terms of Use · Cookie Settings
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function StatItem({ stat, goldColor }: { stat: { val: number; suffix: string; label: string }; goldColor: string }) {
  const { ref, count } = useCountUp(stat.val)
  return (
    <div ref={ref} style={{ animation: 'countUp 0.6s ease both' }}>
      <div style={{ fontFamily: "'Fraunces', serif", color: goldColor, fontSize: 'clamp(40px,5vw,56px)', fontWeight: 400, lineHeight: 1 }}>
        {count}{stat.suffix}
      </div>
      <div style={{ color: 'rgba(212,196,168,0.6)', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: 10, fontWeight: 400 }}>{stat.label}</div>
    </div>
  )
}

function ClassCard({ cls, delay }: { cls: typeof classes[0]; delay: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={`reveal`}
      style={{ transitionDelay: `${delay}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative', height: 500, overflow: 'hidden', cursor: 'pointer' }}>
        <img
          src={cls.img}
          alt={cls.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease', transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,26,18,0.95) 0%, rgba(10,26,18,0.25) 55%, transparent 100%)', transition: 'opacity 0.3s' }} />

        {/* Sanskrit label top-right */}
        <div style={{ position: 'absolute', top: 20, right: 20, textAlign: 'right' }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.55)', fontSize: 20, letterSpacing: '0.05em' }}>{cls.sanskrit}</div>
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', fontStyle: 'italic' }}>{cls.transliteration}</div>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 28px', transform: hovered ? 'translateY(-8px)' : 'translateY(0)', transition: 'transform 0.4s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ color: '#E8863A', fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600 }}>{cls.level}</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{cls.duration}</span>
          </div>
          <h3 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 30, fontWeight: 400, margin: '0 0 12px', lineHeight: 1.05 }}>{cls.name}</h3>
          <p style={{ color: 'rgba(212,196,168,0.72)', fontSize: 14, lineHeight: 1.65, fontWeight: 300, margin: '0 0 20px', opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(12px)', transition: 'opacity 0.4s, transform 0.4s' }}>
            {cls.desc}
          </p>
          <div style={{ height: 1, background: '#E8863A', width: hovered ? '100%' : '32px', transition: 'width 0.5s ease' }} />
        </div>
      </div>
    </div>
  )
}

function LimbCard({ limb, active, onClick }: { limb: typeof ashtangaLimbs[0]; active: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '32px 28px',
        background: active ? 'rgba(232,134,58,0.15)' : 'rgba(255,255,255,0.03)',
        cursor: 'pointer',
        transition: 'background 0.3s',
        borderLeft: active ? '2px solid #E8863A' : '2px solid transparent',
        position: 'relative',
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
    >
      <div style={{ color: 'rgba(200,168,75,0.3)', fontSize: 11, letterSpacing: '0.3em', marginBottom: 8, fontWeight: 500 }}>{limb.number}</div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", color: active ? 'rgba(232,134,58,0.8)' : 'rgba(200,168,75,0.4)', fontSize: 28, lineHeight: 1, marginBottom: 10, transition: 'color 0.3s' }}>
        {limb.sanskrit}
      </div>
      <div style={{ fontFamily: "'Fraunces', serif", color: active ? '#fff' : 'rgba(255,255,255,0.8)', fontSize: 18, fontWeight: 400, marginBottom: 4, transition: 'color 0.3s' }}>{limb.name}</div>
      <div style={{ color: active ? '#E8863A' : 'rgba(212,196,168,0.45)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500, transition: 'color 0.3s' }}>{limb.meaning}</div>
    </div>
  )
}

function ScheduleRow({ row, even }: { row: typeof schedule[0]; even: boolean }) {
  const [hovered, setHovered] = useState(false)
  const classColors: Record<string, string> = {
    'Hatha Foundation': '#1a3328',
    'Vinyasa Flow': '#2a4d3c',
    'Yin & Restore': '#3d6b55',
    'Kundalini Rising': '#E8863A',
  }
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="schedule-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '120px 1fr 1.5fr 1.5fr 80px',
        padding: '16px 24px', gap: 16, alignItems: 'center',
        background: hovered ? '#F0E8D4' : even ? '#fff' : '#FDFAF4',
        transition: 'background 0.2s', cursor: 'pointer',
        borderBottom: '1px solid #E8DCC8',
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 600, color: '#1a3328', letterSpacing: '0.05em' }}>{row.day}</span>
      <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: '#c8a84b', fontWeight: 400 }}>{row.time}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: classColors[row.class] || '#1a3328', flexShrink: 0 }} />
        <span style={{ fontSize: 13, fontWeight: 500, color: '#2c1a0e' }}>{row.class}</span>
      </span>
      <span className="schedule-instructor" style={{ fontSize: 13, color: '#7a6a5a', fontWeight: 300 }}>{row.instructor}</span>
      <span style={{ fontSize: 11, color: row.spots <= 4 ? '#c0392b' : '#3d6b55', fontWeight: 600, letterSpacing: '0.05em' }}>
        {row.spots} left
      </span>
    </div>
  )
}

function InstructorCard({ inst, delay }: { inst: typeof instructors[0]; delay: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={`reveal`}
      style={{ transitionDelay: `${delay}s`, cursor: 'pointer' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: 'relative', overflow: 'hidden', marginBottom: 24 }}>
        <img
          src={inst.img}
          alt={inst.name}
          style={{ width: '100%', height: 440, objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 0.7s ease', transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', top: 20, right: 20, background: '#E8863A', color: '#fff', padding: '5px 14px', fontSize: 9, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          {inst.cert}
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,26,18,0.65) 0%, transparent 55%)', opacity: hovered ? 1 : 0.6, transition: 'opacity 0.4s' }} />
        {/* Quote overlay on hover */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 20px', opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(12px)', transition: 'all 0.4s' }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(224,196,122,0.9)', fontSize: 15, fontStyle: 'italic', lineHeight: 1.4, marginBottom: 4 }}>{inst.quote}</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: '0.15em' }}>{inst.quoteTranslation}</div>
        </div>
      </div>

      <div style={{ borderTop: hovered ? '2px solid #E8863A' : '1px solid rgba(200,168,75,0.2)', transition: 'border 0.3s', paddingTop: 20 }}>
        <h3 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 24, fontWeight: 400, margin: '0 0 4px' }}>{inst.name}</h3>
        <p style={{ color: '#E8863A', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 600, margin: '0 0 8px' }}>{inst.title}</p>
        <p style={{ color: 'rgba(212,196,168,0.45)', fontSize: 12, letterSpacing: '0.1em', margin: '0 0 16px', fontStyle: 'italic' }}>{inst.specialty}</p>
        <p style={{ color: 'rgba(212,196,168,0.62)', fontSize: 14, lineHeight: 1.75, fontWeight: 300, margin: 0 }}>{inst.bio}</p>
      </div>
    </div>
  )
}

function MosaicImage({ src, alt, gridColumn }: { src: string; alt: string; gridColumn: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ gridColumn, overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
    >
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.7s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(14,34,24,0.38)', opacity: hovered ? 1 : 0, transition: 'opacity 0.35s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 44, height: 1, background: '#E8863A' }} />
      </div>
    </div>
  )
}

function PricingCard({ plan }: { plan: typeof plans[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="reveal-scale"
      style={{
        padding: '52px 44px',
        background: plan.featured ? '#1a3328' : hovered ? '#F0E8D4' : '#fff',
        transition: 'all 0.3s', cursor: 'pointer', position: 'relative',
        transform: plan.featured ? 'none' : hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {plan.featured && (
        <div style={{ position: 'absolute', top: -1, left: 44, background: '#E8863A', color: '#fff', padding: '5px 18px', fontSize: 9, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          Most Popular
        </div>
      )}
      {plan.badge && (
        <div style={{ display: 'inline-block', background: 'rgba(232,134,58,0.12)', color: '#E8863A', border: '1px solid rgba(232,134,58,0.3)', padding: '4px 14px', fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
          {plan.badge}
        </div>
      )}

      <p style={{ color: plan.featured ? '#E8863A' : '#E8863A', fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 20 }}>{plan.name}</p>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 }}>
        <span style={{ fontFamily: "'Fraunces', serif", fontSize: 56, fontWeight: 400, color: plan.featured ? '#fff' : '#1a3328', lineHeight: 1 }}>{plan.price}</span>
      </div>
      <p style={{ color: plan.featured ? 'rgba(212,196,168,0.45)' : '#b0a090', fontSize: 12, marginBottom: 36 }}>{plan.per}</p>

      <div style={{ height: 1, background: plan.featured ? 'rgba(200,168,75,0.15)' : '#E8DCC8', marginBottom: 32 }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 44 }}>
        {plan.features.map(f => (
          <div key={f} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: plan.featured ? 'rgba(232,134,58,0.15)' : '#F0E8D4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#E8863A', display: 'block' }} />
            </span>
            <span style={{ fontSize: 14, color: plan.featured ? 'rgba(212,196,168,0.78)' : '#5a4a3a', fontWeight: 300 }}>{f}</span>
          </div>
        ))}
      </div>

      <button
        style={{
          width: '100%', padding: '15px',
          background: plan.featured ? '#E8863A' : 'transparent',
          color: plan.featured ? '#fff' : '#1a3328',
          border: `1.5px solid ${plan.featured ? '#E8863A' : '#1a3328'}`,
          fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = plan.featured ? '#C96B1E' : '#1a3328'; e.currentTarget.style.color = plan.featured ? '#fff' : '#e0c47a'; e.currentTarget.style.borderColor = plan.featured ? '#C96B1E' : '#1a3328' }}
        onMouseLeave={e => { e.currentTarget.style.background = plan.featured ? '#E8863A' : 'transparent'; e.currentTarget.style.color = plan.featured ? '#fff' : '#1a3328'; e.currentTarget.style.borderColor = plan.featured ? '#E8863A' : '#1a3328' }}
      >
        {plan.cta}
      </button>
    </div>
  )
}

function FaqItem({ faq, open, onToggle, isLast }: { faq: typeof faqs[0]; open: boolean; onToggle: () => void; isLast: boolean }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div style={{ borderBottom: isLast ? 'none' : '1px solid #D9CCAE' }}>
      <button
        onClick={onToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '24px 28px', background: open ? '#fff' : hovered ? '#FDFAF4' : '#fff',
          border: 'none', cursor: 'pointer', textAlign: 'left', gap: 24, transition: 'background 0.2s',
        }}
      >
        <span style={{ fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 400, color: '#1a3328', lineHeight: 1.3 }}>
          {faq.q}
        </span>
        <span style={{
          flexShrink: 0, width: 26, height: 26,
          border: `1px solid ${open ? '#E8863A' : '#D9CCAE'}`,
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: open ? '#E8863A' : '#7a6a5a', fontSize: 18, fontWeight: 300,
          transition: 'all 0.3s', transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>
          +
        </span>
      </button>
      {open && (
        <div style={{ padding: '0 28px 28px', background: '#fff', animation: 'fadeInUp 0.3s ease both' }}>
          <div style={{ width: 36, height: 2, background: '#E8863A', marginBottom: 16, opacity: 0.7 }} />
          <p style={{ fontSize: 15, lineHeight: 1.85, color: '#5a4a3a', fontWeight: 300, margin: 0 }}>{faq.a}</p>
        </div>
      )}
    </div>
  )
}

function WhyCard({ item, index }: { item: typeof whyUs[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={`reveal delay-${index + 1}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ padding: '44px 40px', background: hovered ? '#1a3328' : '#fff', transition: 'background 0.35s', cursor: 'default' }}
    >
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: 32, color: hovered ? 'rgba(232,134,58,0.5)' : '#D9CCAE', marginBottom: 20, lineHeight: 1, transition: 'color 0.35s' }}>
        {String(index + 1).padStart(2, '0')}
      </div>
      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 400, color: hovered ? '#fff' : '#1a3328', lineHeight: 1.25, margin: '0 0 14px', transition: 'color 0.35s' }}>
        {item.heading}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.8, color: hovered ? 'rgba(212,196,168,0.65)' : '#7a6a5a', fontWeight: 300, margin: 0, transition: 'color 0.35s' }}>
        {item.body}
      </p>
    </div>
  )
}

function WorkshopCard({ ws }: { ws: typeof workshops[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="reveal-scale"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: '#fff', overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow 0.3s', boxShadow: hovered ? '0 8px 40px rgba(26,51,40,0.12)' : 'none' }}
    >
      <div style={{ position: 'relative', height: 270, overflow: 'hidden' }}>
        <img
          src={ws.img}
          alt={ws.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,51,40,0.25)' }} />
        <div style={{ position: 'absolute', top: 20, left: 20, background: '#E8863A', color: '#fff', padding: '6px 14px', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {ws.date}
        </div>
        <div style={{ position: 'absolute', bottom: 20, right: 20, background: '#1a3328', color: '#e0c47a', padding: '6px 16px', fontSize: 15, fontWeight: 600, fontFamily: "'Fraunces', serif" }}>
          {ws.price}
        </div>
      </div>
      <div style={{ padding: '28px 28px 32px' }}>
        <p style={{ color: '#E8863A', fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 8 }}>{ws.subtitle}</p>
        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 400, color: '#1a3328', margin: '0 0 12px', lineHeight: 1.2 }}>{ws.title}</h3>
        <p style={{ fontSize: 14, lineHeight: 1.75, color: '#7a6a5a', fontWeight: 300, margin: '0 0 20px' }}>{ws.desc}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid #E8DCC8' }}>
          <span style={{ fontSize: 12, color: '#b0a090' }}>{ws.duration}</span>
          <span style={{ fontSize: 11, color: ws.spots <= 6 ? '#c0392b' : '#3d6b55', fontWeight: 600 }}>{ws.spots} spaces remaining</span>
        </div>
        <button
          style={{ marginTop: 18, width: '100%', padding: '13px', background: hovered ? '#1a3328' : 'transparent', color: hovered ? '#e0c47a' : '#1a3328', border: '1.5px solid #1a3328', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s' }}
        >
          Reserve a Place
        </button>
      </div>
    </div>
  )
}

function FirstVisitCard({ step, isLast, delay }: { step: typeof firstVisitSteps[0]; isLast: boolean; delay: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={`reveal`}
      style={{ transitionDelay: `${delay}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          padding: '52px 40px',
          background: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
          borderRight: isLast ? 'none' : '1px solid rgba(200,168,75,0.08)',
          transition: 'background 0.3s', position: 'relative',
        }}
      >
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 56, color: hovered ? 'rgba(232,134,58,0.25)' : 'rgba(200,168,75,0.12)', fontWeight: 400, lineHeight: 1, marginBottom: 24, transition: 'color 0.3s' }}>
          {step.number}
        </div>
        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 400, color: hovered ? '#fff' : 'rgba(255,255,255,0.82)', margin: '0 0 16px', lineHeight: 1.25, transition: 'color 0.3s' }}>
          {step.heading}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: 'rgba(212,196,168,0.55)', fontWeight: 300, margin: 0 }}>
          {step.body}
        </p>
        <div style={{ width: hovered ? 44 : 20, height: 2, background: '#E8863A', marginTop: 28, transition: 'width 0.4s ease', opacity: 0.7 }} />
      </div>
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div style={{ padding: '52px', border: '1px solid rgba(200,168,75,0.25)', textAlign: 'center', animation: 'fadeInUp 0.5s ease both' }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(200,168,75,0.45)', fontSize: 36, marginBottom: 12 }}>🙏</div>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 28, color: '#e0c47a', marginBottom: 12 }}>Thank You</div>
        <p style={{ color: 'rgba(212,196,168,0.6)', fontWeight: 300, fontSize: 15, lineHeight: 1.7 }}>We will be in touch within one working day. Namaste.</p>
      </div>
    )
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(200,168,75,0.18)',
    color: '#d4c4a8',
    padding: '15px 18px',
    fontSize: 14,
    fontFamily: "'Work Sans', sans-serif",
    fontWeight: 300,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.25s',
  }

  return (
    <form onSubmit={e => { e.preventDefault(); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input
        placeholder="Your name"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        required
        style={inputStyle}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(232,134,58,0.5)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.18)')}
      />
      <input
        type="email"
        placeholder="Email address"
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
        required
        style={inputStyle}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(232,134,58,0.5)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.18)')}
      />
      <textarea
        placeholder="Your message"
        rows={5}
        value={form.message}
        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
        required
        style={{ ...inputStyle, resize: 'vertical' }}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(232,134,58,0.5)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.18)')}
      />
      <button
        type="submit"
        style={{ background: '#E8863A', color: '#fff', border: 'none', padding: '15px', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
        onMouseEnter={e => (e.currentTarget.style.background = '#C96B1E')}
        onMouseLeave={e => (e.currentTarget.style.background = '#E8863A')}
      >
        Send Message
      </button>
    </form>
  )
}
