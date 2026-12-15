import { useState, useEffect, useRef } from 'react'

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1566501206188-5dd0cf160a0e?w=1800&h=1080&fit=crop&auto=format',
  heroMobile: 'https://images.unsplash.com/photo-1602192446604-8ba7ee80d252?w=800&h=1200&fit=crop&auto=format',
  about: 'https://images.unsplash.com/photo-1650284178711-f1c13222f793?w=900&h=1100&fit=crop&auto=format',
  mistyMountain: 'https://images.unsplash.com/photo-1784807889837-4491aa2eeb88?w=900&h=1100&fit=crop&auto=format',
  groupClass: 'https://images.unsplash.com/photo-1683056255281-e52a141924f0?w=800&h=600&fit=crop&auto=format',
  instructor: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=700&h=900&fit=crop&auto=format',
  sunsetPose: 'https://images.unsplash.com/photo-1602192446604-8ba7ee80d252?w=700&h=900&fit=crop&auto=format',
  dock: 'https://images.unsplash.com/photo-1617391484407-e58218dee463?w=800&h=600&fit=crop&auto=format',
  groupMeditation: 'https://images.unsplash.com/photo-1778694276998-4cfd1f84bfe1?w=1200&h=700&fit=crop&auto=format',
  stones: 'https://images.unsplash.com/photo-1772899778463-876b9e7c8508?w=600&h=700&fit=crop&auto=format',
  beach: 'https://images.unsplash.com/photo-1592580715317-19adca36288e?w=700&h=900&fit=crop&auto=format',
  groupPose: 'https://images.unsplash.com/photo-1529693662653-9d480530a697?w=1200&h=700&fit=crop&auto=format',
  handstand: 'https://images.unsplash.com/photo-1760060711927-bcfb68cfe51e?w=600&h=900&fit=crop&auto=format',
  woods: 'https://images.unsplash.com/photo-1554244933-d876deb6b2ff?w=700&h=900&fit=crop&auto=format',
  meditation: 'https://images.unsplash.com/photo-1610295272575-7376b67b3e96?w=800&h=600&fit=crop&auto=format',
}

const classes = [
  {
    name: 'Classical Hatha',
    level: 'All Levels',
    duration: '60 min',
    desc: 'Rooted in the original teachings of Patanjali, this practice builds a steady foundation through conscious posture, deliberate breath, and sustained inner attention. Suitable for every stage of life.',
    img: IMAGES.mistyMountain,
    color: '#1a3328',
  },
  {
    name: 'Vinyasa Flow',
    level: 'Intermediate',
    duration: '75 min',
    desc: 'A dynamic sequence where breath leads movement. Each transition is considered, each pose purposeful. Build strength and suppleness while cultivating a meditation in motion.',
    img: IMAGES.sunsetPose,
    color: '#2a4d3c',
  },
  {
    name: 'Yin & Restore',
    level: 'All Levels',
    duration: '90 min',
    desc: 'Long, supported holds release tension held deep in the connective tissue. Paired with guided breathwork, this practice invites the nervous system into genuine rest and recovery.',
    img: IMAGES.dock,
    color: '#3d6b55',
  },
  {
    name: 'Pranayama & Meditation',
    level: 'All Levels',
    duration: '60 min',
    desc: 'Dedicated breathwork — Nadi Shodhana, Kapalabhati, and Ujjayi — followed by seated meditation. Learn to work with the breath as both anchor and teacher in daily life.',
    img: IMAGES.stones,
    color: '#1a3328',
  },
]

const schedule = [
  { day: 'Monday', time: '06:30', class: 'Hatha Flow', instructor: 'Gurpreet Kaur', spots: 4 },
  { day: 'Monday', time: '18:00', class: 'Vinyasa Rise', instructor: 'Simran Kaur', spots: 8 },
  { day: 'Tuesday', time: '07:00', class: 'Yin & Restore', instructor: 'Gurpreet Kaur', spots: 12 },
  { day: 'Wednesday', time: '06:30', class: 'Kundalini Awakening', instructor: 'Navneet Kaur', spots: 6 },
  { day: 'Wednesday', time: '19:00', class: 'Hatha Flow', instructor: 'Simran Kaur', spots: 3 },
  { day: 'Thursday', time: '08:00', class: 'Vinyasa Rise', instructor: 'Gurpreet Kaur', spots: 9 },
  { day: 'Friday', time: '07:00', class: 'Yin & Restore', instructor: 'Navneet Kaur', spots: 14 },
  { day: 'Saturday', time: '09:00', class: 'Kundalini Awakening', instructor: 'Gurpreet Kaur', spots: 5 },
  { day: 'Sunday', time: '10:00', class: 'Hatha Flow', instructor: 'Simran Kaur', spots: 7 },
]

const instructors = [
  {
    name: 'Gurpreet Kaur',
    title: 'Founder & Lead Instructor',
    specialty: 'Classical Hatha · Pranayama · Meditation',
    bio: 'Gurpreet has practised yoga since childhood, shaped by the traditions passed down through her family in Punjab. Trained formally in India, she brings both lineage and lived experience to every class — teaching not as a performance, but as an honest sharing of a practice that has genuinely changed her life.',
    img: IMAGES.about,
    cert: 'RYT 500',
  },
  {
    name: 'Simran Kaur',
    title: 'Vinyasa & Alignment Instructor',
    specialty: 'Vinyasa · Postural Alignment · Breathwork',
    bio: 'Simran brings a grounded, anatomy-informed approach to movement. Her classes are precise without being clinical — she understands how the body learns, and creates space for students to feel genuinely strong and capable in their own skin.',
    img: IMAGES.instructor,
    cert: 'RYT 200',
  },
  {
    name: 'Navneet Kaur',
    title: 'Restorative & Yin Specialist',
    specialty: 'Yin Yoga · Yoga Nidra · Nervous System Reset',
    bio: 'Navneet\'s practice centres on the body\'s innate capacity to recover. A certified yoga nidra facilitator with a background in holistic health, she guides students into a quality of stillness that many have never experienced before — and find themselves returning to, week after week.',
    img: IMAGES.woods,
    cert: 'RYT 300',
  },
]

const testimonials = [
  {
    quote: 'I have practised yoga for years, but this was the first time it felt truly connected to where it came from. Gurpreet teaches from a place of genuine knowledge — not a script.',
    name: 'Amara Singh',
    role: 'Student since 2022',
  },
  {
    quote: 'The atmosphere here is unlike any studio I have visited. It is calm, considered, and unpretentious. I came for the yoga and stayed for the community.',
    name: 'Priya Mehta',
    role: 'Monthly member',
  },
  {
    quote: 'Navneet\'s restorative sessions genuinely changed how I sleep and how I handle stress. I did not expect results so quickly, or so quietly.',
    name: 'Jasleen Dhaliwal',
    role: 'Student since 2023',
  },
  {
    quote: 'As someone who grew up with yoga as a family practice, it matters to me that the teaching here is authentic. This is the real thing.',
    name: 'Harpreet Sandhu',
    role: 'Student since 2021',
  },
]

const plans = [
  {
    name: 'Drop-In Class',
    price: '£18',
    per: 'per session · no commitment',
    features: ['Attend any single class', 'All four class styles available', 'Mat and props provided', 'Access to the student community'],
    cta: 'Reserve a Spot',
    featured: false,
  },
  {
    name: 'Monthly Practice',
    price: '£89',
    per: 'per month · cancel anytime',
    features: ['Unlimited weekly classes', 'Priority class booking', 'Seasonal workshops included', '15% off private sessions', 'Invited to community gatherings'],
    cta: 'Begin Your Practice',
    featured: true,
  },
  {
    name: 'Annual Membership',
    price: '£799',
    per: 'per year · best value',
    features: ['Everything in Monthly', 'Two private one-to-one sessions', 'Early access to retreats and events', 'Founding member recognition', 'Dedicated progress check-ins'],
    cta: 'Join for the Year',
    featured: false,
  },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('All')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const filteredSchedule = activeTab === 'All' ? schedule : schedule.filter(s => s.day === activeTab)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div style={{ fontFamily: "'Work Sans', sans-serif", background: 'var(--cream)', color: 'var(--text-body)' }}>

      {/* ── NAV ── */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'background 0.4s, box-shadow 0.4s, padding 0.4s',
          background: scrolled ? 'rgba(26,51,40,0.97)' : 'transparent',
          boxShadow: scrolled ? '0 2px 32px rgba(0,0,0,0.18)' : 'none',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: scrolled ? '14px 32px' : '22px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'padding 0.4s' }}>
          <div style={{ cursor: 'pointer' }} onClick={() => scrollTo('hero')}>
            <div style={{ fontFamily: "'Fraunces', serif", color: '#e0c47a', fontSize: 22, fontWeight: 600, letterSpacing: '0.02em', lineHeight: 1.1 }}>
              The Kaur's
            </div>
            <div style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 11, fontWeight: 300, letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: 1 }}>
              Yoga
            </div>
          </div>

          <div style={{ display: 'flex', gap: 36, alignItems: 'center' }} className="hidden-mobile">
            {['About', 'Classes', 'Schedule', 'Instructors', 'Pricing', 'Contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? '#d4c4a8' : 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'color 0.2s', padding: '4px 0' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#e0c47a')}
                onMouseLeave={e => (e.currentTarget.style.color = scrolled ? '#d4c4a8' : 'rgba(255,255,255,0.85)')}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo('pricing')}
              style={{ background: '#c8a84b', color: '#1a3328', border: 'none', padding: '10px 24px', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e0c47a'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#c8a84b'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Join Now
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(m => !m)}
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: 5, padding: 4 }}
            className="mobile-menu-btn"
            aria-label="Menu"
          >
            <span style={{ display: 'block', width: 24, height: 1.5, background: '#e0c47a', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
            <span style={{ display: 'block', width: 24, height: 1.5, background: '#e0c47a', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
            <span style={{ display: 'block', width: 24, height: 1.5, background: '#e0c47a', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
          </button>
        </div>

        {menuOpen && (
          <div style={{ background: 'rgba(26,51,40,0.98)', padding: '16px 32px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['About', 'Classes', 'Schedule', 'Instructors', 'Pricing', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#d4c4a8', fontSize: 15, fontWeight: 400, letterSpacing: '0.06em', textAlign: 'left', padding: '4px 0' }}>
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" ref={heroRef} style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden' }}>
        <img
          src={IMAGES.hero}
          alt="Yoga practice in warm, natural light"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(26,51,40,0.72) 0%, rgba(0,0,0,0.25) 50%, rgba(44,26,14,0.65) 100%)' }} />

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', height: '100%', padding: '0 8% 10%', maxWidth: 900 }}>
          <div style={{ borderLeft: '2px solid #c8a84b', paddingLeft: 24, marginBottom: 32 }}>
            <p style={{ fontFamily: "'Work Sans', sans-serif", color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, margin: '0 0 14px' }}>
              Authentic Indian Yoga · London
            </p>
            <h1 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 400, lineHeight: 1.0, margin: 0, letterSpacing: '-0.01em' }}>
              The Kaur's<br />
              <span style={{ fontStyle: 'italic', color: '#e0c47a' }}>Yoga</span>
            </h1>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 'clamp(15px, 2vw, 19px)', lineHeight: 1.7, maxWidth: 480, fontWeight: 300, marginBottom: 40 }}>
            Traditional yoga practice taught with genuine depth — breath, posture, and stillness as they were always intended to be. A welcoming studio for all levels, guided by an instructor who carries the living tradition.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button
              onClick={() => scrollTo('classes')}
              style={{ background: '#c8a84b', color: '#1a3328', border: 'none', padding: '15px 36px', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e0c47a'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#c8a84b'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              View Classes
            </button>
            <button
              onClick={() => scrollTo('about')}
              style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.5)', padding: '15px 36px', fontSize: 13, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8a84b'; e.currentTarget.style.color = '#e0c47a' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.color = '#fff' }}
            >
              About the Studio
            </button>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(to top, var(--cream), transparent)' }} />

        <div style={{ position: 'absolute', right: 40, bottom: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,0.4)' }} />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>Scroll</p>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: '#1a3328', padding: '40px 8%' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24, textAlign: 'center' }}>
          {[
            { val: '12+', label: 'Years of Teaching' },
            { val: '1,200+', label: 'Students Taught' },
            { val: '4', label: 'Class Disciplines' },
            { val: '3', label: 'Qualified Instructors' },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{ fontFamily: "'Fraunces', serif", color: '#c8a84b', fontSize: 44, fontWeight: 400, lineHeight: 1 }}>{stat.val}</div>
              <div style={{ color: 'rgba(212,196,168,0.7)', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 8, fontWeight: 400 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: '120px 8%', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <img
              src={IMAGES.about}
              alt="Gurpreet Kaur, founder of The Kaur's Yoga"
              style={{ width: '100%', height: 640, objectFit: 'cover', display: 'block' }}
            />
            <div style={{ position: 'absolute', bottom: -28, right: -28, width: 200, height: 200, border: '1px solid #c8a84b', zIndex: -1 }} />
            <div style={{ position: 'absolute', top: 32, left: -20, background: '#1a3328', color: '#c8a84b', padding: '16px 24px', fontFamily: "'Work Sans', sans-serif" }}>
              <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 4 }}>Est.</div>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 400, lineHeight: 1 }}>2008</div>
            </div>
          </div>

          <div>
            <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 20 }}>About the Studio</p>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#1a3328', margin: '0 0 28px', letterSpacing: '-0.01em' }}>
              Yoga as it was <br />
              <span style={{ fontStyle: 'italic' }}>meant to be taught.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: '#5a4a3a', marginBottom: 20, fontWeight: 300 }}>
              The Kaur's Yoga was founded on a simple conviction: that yoga is most powerful when it is taught by someone who has genuinely lived it. Gurpreet brings years of personal practice rooted in Indian tradition — not imported from a weekend course, but shaped by years of study, cultural inheritance, and a deep respect for where this practice truly comes from.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: '#5a4a3a', marginBottom: 36, fontWeight: 300 }}>
              We hold small, considered classes where every student is seen. Whether you are arriving for the very first time or returning to a practice you stepped away from, you will find a pace that is right for you and a teacher who is genuinely invested in your progress.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {['Classical Indian lineage taught with lived understanding', 'Intimate classes of up to 14 — quality over quantity', 'Welcoming to complete beginners and experienced practitioners alike'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{ width: 6, height: 6, background: '#c8a84b', borderRadius: '50%', marginTop: 7, flexShrink: 0 }} />
                  <span style={{ fontSize: 15, color: '#3a3028', lineHeight: 1.5, fontWeight: 400 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL BLEED PARALLAX BAND ── */}
      <section style={{ position: 'relative', height: 480, overflow: 'hidden' }}>
        <img
          src={IMAGES.groupMeditation}
          alt="Peaceful meditation practice in a serene natural setting"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,51,40,0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 8%' }}>
          <p style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', color: '#e0c47a', fontSize: 'clamp(22px, 4vw, 42px)', fontWeight: 300, lineHeight: 1.4, maxWidth: 700, margin: 0 }}>
            "Yoga is the journey of the self, through the self, to the self."
          </p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: 20 }}>— The Bhagavad Gita</p>
        </div>
      </section>

      {/* ── CLASSES ── */}
      <section id="classes" style={{ padding: '120px 8%', background: '#f0ebe0', maxWidth: '100%' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>What We Offer</p>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#1a3328', margin: 0 }}>
                Our disciplines
              </h2>
            </div>
            <p style={{ color: '#7a6a5a', fontSize: 15, lineHeight: 1.7, maxWidth: 380, fontWeight: 300, margin: 0 }}>
              Every class integrates breath, movement, and awareness — rooted in classical method, taught with patience and genuine care.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2 }}>
            {classes.map((cls, i) => (
              <ClassCard key={i} cls={cls} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE ── */}
      <section id="schedule" style={{ padding: '120px 8%', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: 56 }}>
          <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>Join Us</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#1a3328', margin: 0 }}>
            Weekly timetable
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {days.map(day => (
            <button
              key={day}
              onClick={() => setActiveTab(day)}
              style={{
                background: activeTab === day ? '#1a3328' : 'transparent',
                color: activeTab === day ? '#e0c47a' : '#7a6a5a',
                border: `1px solid ${activeTab === day ? '#1a3328' : '#d4c4a8'}`,
                padding: '8px 18px',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {day}
            </button>
          ))}
        </div>

        <div style={{ border: '1px solid #d4c4a8', overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1.5fr 1.5fr 80px', background: '#1a3328', padding: '14px 24px', gap: 16 }}>
            {['Day', 'Time', 'Class', 'Instructor', 'Spots'].map(h => (
              <span key={h} style={{ color: '#c8a84b', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 500 }}>{h}</span>
            ))}
          </div>
          {filteredSchedule.map((row, i) => (
            <ScheduleRow key={i} row={row} even={i % 2 === 0} />
          ))}
        </div>
      </section>

      {/* ── INSTRUCTORS ── */}
      <section id="instructors" style={{ background: '#1a3328', padding: '120px 8%' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>The Teachers</p>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#fff', margin: 0 }}>
                The people behind the practice
              </h2>
            </div>
            <p style={{ color: 'rgba(212,196,168,0.7)', fontSize: 15, lineHeight: 1.7, maxWidth: 380, fontWeight: 300, margin: 0 }}>
              Our instructors do not simply teach yoga — they practise it seriously, continuously, and with genuine reverence for the tradition.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
            {instructors.map((inst, i) => (
              <InstructorCard key={i} inst={inst} />
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE MOSAIC ── */}
      <section style={{ padding: '0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '360px 360px', overflow: 'hidden' }}>
        {[
          { src: IMAGES.beach, alt: 'Yoga practitioner in grounded seated pose', span: 'span 1' },
          { src: IMAGES.groupPose, alt: 'Group yoga class practising together outdoors', span: 'span 2' },
          { src: IMAGES.handstand, alt: 'Advanced yoga pose demonstrating strength and balance', span: 'span 2' },
          { src: IMAGES.meditation, alt: 'Silent seated meditation in natural light', span: 'span 1' },
        ].map((item, i) => (
          <MosaicImage key={i} src={item.src} alt={item.alt} gridColumn={item.span} />
        ))}
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: '#f0ebe0', padding: '120px 8%', textAlign: 'center' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 48 }}>From Our Students</p>

          <div style={{ minHeight: 180, transition: 'opacity 0.4s' }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(22px, 3vw, 32px)', fontStyle: 'italic', color: '#1a3328', lineHeight: 1.5, fontWeight: 300, marginBottom: 32 }}>
              "{testimonials[activeTestimonial].quote}"
            </div>
            <div style={{ color: '#7a6a5a', fontSize: 13, letterSpacing: '0.1em', fontWeight: 500 }}>
              {testimonials[activeTestimonial].name}
            </div>
            <div style={{ color: '#b0a090', fontSize: 12, marginTop: 4, fontWeight: 400 }}>
              {testimonials[activeTestimonial].role}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 40 }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{ width: i === activeTestimonial ? 28 : 8, height: 8, background: i === activeTestimonial ? '#c8a84b' : '#d4c4a8', border: 'none', borderRadius: 4, cursor: 'pointer', padding: 0, transition: 'all 0.3s' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: '120px 8%', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>Memberships & Passes</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, color: '#1a3328', margin: 0 }}>
            Clear, straightforward pricing
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2, alignItems: 'stretch' }}>
          {plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} />
          ))}
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section id="contact" style={{ background: '#1a3328', padding: '120px 8%', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', opacity: 0.15 }}>
          <img src={IMAGES.mistyMountain} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 20 }}>Get in Touch</p>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 400, lineHeight: 1.1, color: '#fff', margin: '0 0 32px' }}>
                We would love to <br />
                <span style={{ fontStyle: 'italic', color: '#e0c47a' }}>hear from you.</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 40 }}>
                {[
                  { label: 'Location', val: '42 Garden Lane, Notting Hill, London W11 3JQ' },
                  { label: 'Phone', val: '+44 20 7123 4567' },
                  { label: 'Email', val: 'hello@thekauryoga.co.uk' },
                  { label: 'Hours', val: 'Mon–Fri 06:30–20:30 · Sat–Sun 08:00–17:00' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <span style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500, minWidth: 70, paddingTop: 2 }}>{item.label}</span>
                    <span style={{ color: 'rgba(212,196,168,0.8)', fontSize: 15, lineHeight: 1.6 }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ color: 'rgba(212,196,168,0.7)', fontSize: 15, lineHeight: 1.7, fontWeight: 300, marginBottom: 36 }}>
                Not sure which class is right for you? Have a question about your practice? Send us a message and we will respond within one working day — personally, not automatically.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0e2218', padding: '56px 8% 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 56, paddingBottom: 56, borderBottom: '1px solid rgba(200,168,75,0.15)' }}>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", color: '#e0c47a', fontSize: 26, fontWeight: 600, marginBottom: 4 }}>The Kaur's</div>
              <div style={{ fontFamily: "'Fraunces', serif", color: 'rgba(255,255,255,0.6)', fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', marginBottom: 20 }}>Yoga</div>
              <p style={{ color: 'rgba(212,196,168,0.55)', fontSize: 14, lineHeight: 1.7, fontWeight: 300, maxWidth: 260 }}>
                A small, considered yoga studio in Notting Hill. Classical Indian practice taught with authenticity, warmth, and genuine care.
              </p>
            </div>
            {[
              { title: 'Practice', links: ['Hatha Flow', 'Vinyasa Rise', 'Yin & Restore', 'Kundalini'] },
              { title: 'Studio', links: ['About Us', 'Our Instructors', 'Schedule', 'Pricing'] },
              { title: 'Connect', links: ['Instagram', 'Facebook', 'Newsletter', 'Contact'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ color: '#c8a84b', fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 20 }}>{col.title}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map(link => (
                    <a key={link} href="#" style={{ color: 'rgba(212,196,168,0.55)', fontSize: 14, textDecoration: 'none', fontWeight: 300, transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#c8a84b')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(212,196,168,0.55)')}>
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <p style={{ color: 'rgba(212,196,168,0.35)', fontSize: 12, margin: 0 }}>
              © 2026 The Kaur's Yoga · London, UK
            </p>
            <p style={{ color: 'rgba(212,196,168,0.35)', fontSize: 12, margin: 0 }}>
              Privacy · Terms · Cookie Policy
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

function ClassCard({ cls }: { cls: typeof classes[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', height: 480, overflow: 'hidden', cursor: 'pointer' }}
    >
      <img
        src={cls.img}
        alt={cls.name}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(10,26,18,0.92) 0%, rgba(10,26,18,0.3) 50%, transparent 100%)`, transition: 'opacity 0.3s' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 32, transform: hovered ? 'translateY(-8px)' : 'translateY(0)', transition: 'transform 0.4s ease' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ color: '#c8a84b', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 500 }}>{cls.level}</span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: '0.1em' }}>{cls.duration}</span>
        </div>
        <h3 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 28, fontWeight: 400, margin: '0 0 12px', lineHeight: 1.1 }}>{cls.name}</h3>
        <p style={{ color: 'rgba(212,196,168,0.75)', fontSize: 14, lineHeight: 1.6, fontWeight: 300, margin: '0 0 20px', opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(10px)', transition: 'opacity 0.4s, transform 0.4s' }}>
          {cls.desc}
        </p>
        <div style={{ height: 1, background: '#c8a84b', width: hovered ? '100%' : '32px', transition: 'width 0.4s ease' }} />
      </div>
    </div>
  )
}

function ScheduleRow({ row, even }: { row: typeof schedule[0], even: boolean }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '120px 1fr 1.5fr 1.5fr 80px',
        padding: '16px 24px',
        gap: 16,
        alignItems: 'center',
        background: hovered ? '#f7f1e8' : even ? '#fff' : '#faf7f2',
        transition: 'background 0.2s',
        cursor: 'pointer',
        borderBottom: '1px solid #ede4d4',
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 600, color: '#1a3328', letterSpacing: '0.03em' }}>{row.day}</span>
      <span style={{ fontFamily: "'Fraunces', serif", fontSize: 18, color: '#c8a84b', fontWeight: 400 }}>{row.time}</span>
      <span style={{ fontSize: 14, fontWeight: 500, color: '#2c1a0e' }}>{row.class}</span>
      <span style={{ fontSize: 14, color: '#7a6a5a', fontWeight: 300 }}>{row.instructor}</span>
      <span style={{ fontSize: 12, color: row.spots <= 4 ? '#c0392b' : '#3d6b55', fontWeight: 500, letterSpacing: '0.05em' }}>
        {row.spots} left
      </span>
    </div>
  )
}

function InstructorCard({ inst }: { inst: typeof instructors[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', marginBottom: 24 }}>
        <img
          src={inst.img}
          alt={inst.name}
          style={{ width: '100%', height: 420, objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 0.6s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', top: 20, right: 20, background: '#c8a84b', color: '#1a3328', padding: '6px 14px', fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {inst.cert}
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,26,18,0.5) 0%, transparent 60%)', opacity: hovered ? 1 : 0, transition: 'opacity 0.4s' }} />
      </div>
      <div style={{ borderTop: hovered ? '2px solid #c8a84b' : '1px solid rgba(200,168,75,0.25)', transition: 'border 0.3s', paddingTop: 20 }}>
        <h3 style={{ fontFamily: "'Fraunces', serif", color: '#fff', fontSize: 24, fontWeight: 400, margin: '0 0 4px' }}>{inst.name}</h3>
        <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500, margin: '0 0 8px' }}>{inst.title}</p>
        <p style={{ color: 'rgba(212,196,168,0.5)', fontSize: 12, letterSpacing: '0.1em', margin: '0 0 16px', fontStyle: 'italic' }}>{inst.specialty}</p>
        <p style={{ color: 'rgba(212,196,168,0.65)', fontSize: 14, lineHeight: 1.7, fontWeight: 300, margin: 0 }}>{inst.bio}</p>
      </div>
    </div>
  )
}

function MosaicImage({ src, alt, gridColumn }: { src: string, alt: string, gridColumn: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ gridColumn, overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
    >
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease', transform: hovered ? 'scale(1.05)' : 'scale(1)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,51,40,0.35)', opacity: hovered ? 1 : 0, transition: 'opacity 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 1, background: '#c8a84b' }} />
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
      style={{
        padding: '48px 40px',
        background: plan.featured ? '#1a3328' : hovered ? '#f0ebe0' : '#fff',
        border: plan.featured ? 'none' : `1px solid ${hovered ? '#c8a84b' : '#ede4d4'}`,
        transition: 'all 0.3s',
        cursor: 'pointer',
        position: 'relative',
        transform: plan.featured ? 'none' : hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {plan.featured && (
        <div style={{ position: 'absolute', top: -1, left: 40, background: '#c8a84b', color: '#1a3328', padding: '5px 16px', fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Most Popular
        </div>
      )}
      <p style={{ color: plan.featured ? '#c8a84b' : '#c8a84b', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 20 }}>{plan.name}</p>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 }}>
        <span style={{ fontFamily: "'Fraunces', serif", fontSize: 52, fontWeight: 400, color: plan.featured ? '#fff' : '#1a3328', lineHeight: 1 }}>{plan.price}</span>
      </div>
      <p style={{ color: plan.featured ? 'rgba(212,196,168,0.55)' : '#b0a090', fontSize: 12, marginBottom: 36, fontWeight: 400 }}>{plan.per}</p>
      <div style={{ height: 1, background: plan.featured ? 'rgba(200,168,75,0.2)' : '#ede4d4', marginBottom: 32 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
        {plan.features.map(f => (
          <div key={f} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: plan.featured ? 'rgba(200,168,75,0.2)' : '#f0ebe0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#c8a84b', display: 'block' }} />
            </span>
            <span style={{ fontSize: 14, color: plan.featured ? 'rgba(212,196,168,0.8)' : '#5a4a3a', fontWeight: 300 }}>{f}</span>
          </div>
        ))}
      </div>
      <button
        style={{
          width: '100%',
          padding: '14px',
          background: plan.featured ? '#c8a84b' : 'transparent',
          color: plan.featured ? '#1a3328' : '#1a3328',
          border: `1.5px solid ${plan.featured ? '#c8a84b' : '#1a3328'}`,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#e0c47a'; e.currentTarget.style.borderColor = '#e0c47a' }}
        onMouseLeave={e => { e.currentTarget.style.background = plan.featured ? '#c8a84b' : 'transparent'; e.currentTarget.style.borderColor = plan.featured ? '#c8a84b' : '#1a3328' }}
      >
        {plan.cta}
      </button>
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div style={{ padding: '48px', border: '1px solid rgba(200,168,75,0.3)', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 28, color: '#e0c47a', marginBottom: 12 }}>Message Received</div>
        <p style={{ color: 'rgba(212,196,168,0.7)', fontWeight: 300 }}>Thank you for reaching out. We will be in touch within one working day.</p>
      </div>
    )
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(200,168,75,0.2)',
    borderRadius: 0,
    color: '#d4c4a8',
    padding: '14px 18px',
    fontSize: 14,
    fontFamily: "'Work Sans', sans-serif",
    fontWeight: 300,
    outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s',
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input
        placeholder="Your name"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        required
        style={inputStyle}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.6)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)')}
      />
      <input
        type="email"
        placeholder="Email address"
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
        required
        style={inputStyle}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.6)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)')}
      />
      <textarea
        placeholder="Your message"
        rows={5}
        value={form.message}
        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
        required
        style={{ ...inputStyle, resize: 'vertical' }}
        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.6)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,168,75,0.2)')}
      />
      <button
        type="submit"
        style={{ background: '#c8a84b', color: '#1a3328', border: 'none', padding: '15px', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
        onMouseEnter={e => (e.currentTarget.style.background = '#e0c47a')}
        onMouseLeave={e => (e.currentTarget.style.background = '#c8a84b')}
      >
        Send Message
      </button>
    </form>
  )
}
