import { useState, useEffect, useRef } from 'react'

const IMGS = {
  hero: 'https://images.unsplash.com/photo-1682888813913-e13f18692019?w=2400&h=1400&fit=crop&auto=format',
  about: 'https://images.unsplash.com/photo-1671197244266-73129c97c096?w=1400&h=1800&fit=crop&auto=format',
  portfolio1: 'https://images.unsplash.com/photo-1683629357963-adf2b1fa9ad9?w=1200&h=900&fit=crop&auto=format',
  portfolio2: 'https://images.unsplash.com/photo-1682888813789-c39fe30921e2?w=1200&h=1500&fit=crop&auto=format',
  portfolio3: 'https://images.unsplash.com/photo-1656402887556-e727ffe1f6d7?w=1200&h=900&fit=crop&auto=format',
  portfolio4: 'https://images.unsplash.com/photo-1683629357935-f3f4777ddf41?w=1200&h=900&fit=crop&auto=format',
  portfolio5: 'https://images.unsplash.com/photo-1682888813795-192fca4a10d9?w=1200&h=1400&fit=crop&auto=format',
  portfolio6: 'https://images.unsplash.com/photo-1725257928373-dc6d2ac7b145?w=1200&h=900&fit=crop&auto=format',
  services: 'https://images.unsplash.com/photo-1631048501619-a27088a3bb70?w=1600&h=1000&fit=crop&auto=format',
  process: 'https://images.unsplash.com/photo-1682888818718-74b9ffa75907?w=1400&h=1000&fit=crop&auto=format',
  cta: 'https://images.unsplash.com/photo-1560184897-0e5d96d86acd?w=2400&h=1200&fit=crop&auto=format',
}

const projects = [
  { id: 1, name: 'The Whitmore Residence', location: 'Kensington, London', year: '2024', style: 'Nordic Minimalist', img: IMGS.portfolio1, tall: false },
  { id: 2, name: 'Casa del Arco', location: 'Madrid, Spain', year: '2024', style: 'Contemporary Classic', img: IMGS.portfolio2, tall: true },
  { id: 3, name: 'Maple & Stone', location: 'Toronto, Canada', year: '2023', style: 'Warm Industrial', img: IMGS.portfolio3, tall: false },
  { id: 4, name: 'The Edgewater Suite', location: 'Chicago, USA', year: '2023', style: 'Transitional Luxury', img: IMGS.portfolio4, tall: false },
  { id: 5, name: 'Villa Serena', location: 'Amalfi Coast, Italy', year: '2024', style: 'Mediterranean Modern', img: IMGS.portfolio5, tall: true },
  { id: 6, name: 'The Harbour Loft', location: 'Sydney, Australia', year: '2023', style: 'Open Plan Living', img: IMGS.portfolio6, tall: false },
]

const services = [
  { num: '01', title: 'Full Kitchen Design', desc: 'End-to-end spatial planning, material selection, and bespoke cabinetry design crafted around your lifestyle and aesthetic vision.' },
  { num: '02', title: 'Material Curation', desc: 'Hand-selected stones, hardwoods, metals, and finishes sourced from our network of the world\'s finest artisan suppliers.' },
  { num: '03', title: 'Lighting Architecture', desc: 'Layered lighting strategies that define mood, functionality, and visual depth — from task zones to atmospheric accent layers.' },
  { num: '04', title: 'Appliance Integration', desc: 'Seamless specification and integration of premium appliances with concealed installation and custom surround joinery.' },
  { num: '05', title: 'Project Management', desc: 'White-glove coordination with contractors, craftspeople, and suppliers from first sketch to final snag and handover.' },
]

const steps = [
  { num: '01', title: 'Discovery', desc: 'We begin with an in-depth consultation — understanding how you live, cook, entertain, and what spaces truly inspire you.' },
  { num: '02', title: 'Concept', desc: 'A curated mood board, spatial plan, and material palette that captures the essence of your dream kitchen.' },
  { num: '03', title: 'Design Development', desc: 'Technical drawings, 3D visualizations, and precise specifications refined through collaborative review cycles.' },
  { num: '04', title: 'Craftsmanship', desc: 'Trusted artisans bring the design to life with meticulous attention to every joint, surface, and detail.' },
  { num: '05', title: 'Handover', desc: 'A thorough final walkthrough, complete documentation, and ongoing support as you settle into your new space.' },
]

const testimonials = [
  {
    quote: 'Alder Interio transformed our kitchen into something we genuinely never want to leave. Every detail is exactly right — the marble, the joinery, the light. It feels like it has always been there.',
    author: 'Harriet Blackwood',
    role: 'Private Client, London',
  },
  {
    quote: 'The level of care and knowledge their team brought was extraordinary. They listened, they challenged us in the best ways, and the result exceeded every expectation we had.',
    author: 'Marco & Elena Ferretti',
    role: 'Private Clients, Milan',
  },
  {
    quote: 'Working with Alder Interio was the single best decision we made during our renovation. Worth every moment of the process.',
    author: 'James Whitmore',
    role: 'Private Client, Toronto',
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{ background: '#faf7f2', color: '#1c1a18' }}>

      {/* ── NAV ── */}
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
          background: navScrolled ? 'rgba(250,247,242,0.92)' : 'transparent',
          backdropFilter: navScrolled ? 'blur(12px)' : 'none',
          borderBottom: navScrolled ? '1px solid rgba(139,111,78,0.18)' : '1px solid transparent',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <span className="font-display" style={{ fontSize: 22, letterSpacing: '-0.02em', color: '#1c1a18' }}>
            Alder Interio
          </span>
          <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
            {['portfolio', 'services', 'process', 'about', 'contact'].map(s => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 500, letterSpacing: '0.08em',
                  textTransform: 'uppercase', color: navScrolled ? '#1c1a18' : '#faf7f2',
                  fontFamily: 'Outfit, sans-serif',
                  transition: 'color 0.2s, opacity 0.2s',
                  opacity: 0.85,
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.color = '#c4a265' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; (e.currentTarget as HTMLElement).style.color = navScrolled ? '#1c1a18' : '#faf7f2' }}
                className="hidden md:inline-block"
              >
                {s}
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              style={{
                background: '#c4a265', color: '#faf7f2', border: 'none',
                padding: '10px 24px', cursor: 'pointer', fontSize: 12,
                letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                fontWeight: 600, transition: 'background 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#a8894e' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#c4a265' }}
              className="hidden md:inline-block"
            >
              Enquire
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: 700, overflow: 'hidden', background: '#1c1a18' }}>
        <img
          src={IMGS.hero}
          alt="Luxury kitchen interior with marble island"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(14,12,10,0.3) 0%, rgba(14,12,10,0.55) 60%, rgba(14,12,10,0.82) 100%)' }} />

        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 6vw 8vh' }}>
          <div style={{ maxWidth: 900 }}>
            <p style={{ color: '#c4a265', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 28, fontWeight: 500 }}>
              Kitchen Interior Design
            </p>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(52px, 7.5vw, 108px)',
                color: '#faf7f2', lineHeight: 1.0,
                letterSpacing: '-0.025em', marginBottom: 36,
              }}
            >
              Where every<br />
              <span style={{ fontStyle: 'italic', color: '#c4a265' }}>detail</span> is<br />
              deliberate.
            </h1>
            <p style={{ color: 'rgba(250,247,242,0.72)', fontSize: 17, maxWidth: 520, lineHeight: 1.7, marginBottom: 48, fontWeight: 300 }}>
              We design kitchens that are as beautiful as they are lived-in — spaces that reflect character, invite gathering, and endure with grace.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button
                onClick={() => scrollTo('portfolio')}
                style={{
                  background: '#c4a265', color: '#faf7f2', border: 'none',
                  padding: '16px 40px', cursor: 'pointer', fontSize: 13,
                  letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                  fontWeight: 600, transition: 'background 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#a8894e' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#c4a265' }}
              >
                View Our Work
              </button>
              <button
                onClick={() => scrollTo('contact')}
                style={{
                  background: 'transparent', color: '#faf7f2',
                  border: '1px solid rgba(250,247,242,0.45)',
                  padding: '16px 40px', cursor: 'pointer', fontSize: 13,
                  letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                  fontWeight: 500, transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#c4a265'; (e.currentTarget as HTMLElement).style.color = '#c4a265' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(250,247,242,0.45)'; (e.currentTarget as HTMLElement).style.color = '#faf7f2' }}
              >
                Start a Project
              </button>
            </div>
          </div>

          {/* Stat row */}
          <div style={{ display: 'flex', gap: 60, marginTop: 64, flexWrap: 'wrap' }}>
            {[['120+', 'Projects Completed'], ['18', 'Years of Practice'], ['12', 'Countries'], ['94%', 'Client Return Rate']].map(([n, l]) => (
              <div key={l}>
                <div className="font-display" style={{ fontSize: 34, color: '#faf7f2', letterSpacing: '-0.02em' }}>{n}</div>
                <div style={{ fontSize: 11, color: 'rgba(250,247,242,0.55)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 40, right: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 2 }}>
          <div style={{ width: 1, height: 64, background: 'rgba(196,162,101,0.6)', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.5)', writingMode: 'vertical-rl' }}>Scroll</span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: '#1c1a18', padding: '18px 0', overflow: 'hidden', borderTop: '1px solid rgba(196,162,101,0.2)' }}>
        <div style={{ display: 'flex', gap: 80, animation: 'marquee 22s linear infinite', whiteSpace: 'nowrap' }}>
          {[...Array(3)].flatMap(() =>
            ['Bespoke Joinery', 'Stone Surfaces', 'Lighting Design', 'Appliance Integration', 'Material Curation', 'Project Management', 'Interior Architecture'].map(t => (
              <span key={Math.random()} style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.4)', fontWeight: 400, display: 'flex', alignItems: 'center', gap: 80 }}>
                {t}
                <span style={{ color: '#c4a265', fontSize: 16 }}>◆</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: '120px 6vw', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 100px', alignItems: 'center' }}>
          <FadeIn>
            <div style={{ position: 'relative' }}>
              <img
                src={IMGS.about}
                alt="Modern kitchen with marble countertop and bar stools"
                style={{ width: '100%', height: 640, objectFit: 'cover', display: 'block', background: '#ece4d6' }}
              />
              <div style={{
                position: 'absolute', bottom: -32, right: -32,
                background: '#faf7f2', border: '1px solid rgba(139,111,78,0.2)',
                padding: '28px 36px', maxWidth: 240,
              }}>
                <p className="font-display" style={{ fontSize: 40, color: '#c4a265', lineHeight: 1 }}>18</p>
                <p style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8b6f4e', marginTop: 6 }}>Years of Distinguished Practice</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div style={{ paddingLeft: 20 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 24 }}>Our Studio</p>
              <h2 className="font-display" style={{ fontSize: 'clamp(36px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 32 }}>
                Kitchens designed<br />
                for how you <span style={{ fontStyle: 'italic' }}>actually</span> live.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: '#5a5248', marginBottom: 20, fontWeight: 300 }}>
                Alder Interio was founded on a simple conviction: the kitchen is the heart of a home, and it deserves the same rigour and imagination as any gallery or institution.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: '#5a5248', marginBottom: 40, fontWeight: 300 }}>
                We work with a small roster of private clients globally, bringing together deep technical knowledge, an impeccable material vocabulary, and an obsessive eye for proportion and detail. Every project is led by a principal designer from concept to completion.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 40px', marginBottom: 48 }}>
                {['London', 'Milan', 'New York', 'Sydney'].map(city => (
                  <div key={city} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 24, height: 1, background: '#c4a265' }} />
                    <span style={{ fontSize: 13, letterSpacing: '0.06em', color: '#8b6f4e' }}>{city}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => scrollTo('contact')}
                style={{
                  background: 'none', border: '1px solid #1c1a18',
                  padding: '14px 36px', cursor: 'pointer', fontSize: 12,
                  letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                  fontWeight: 600, color: '#1c1a18', transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1c1a18'; (e.currentTarget as HTMLElement).style.color = '#faf7f2' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none'; (e.currentTarget as HTMLElement).style.color = '#1c1a18' }}
              >
                Work with us
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" style={{ padding: '80px 0 120px', background: '#f5f0e8' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 6vw' }}>
          <FadeIn>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
              <div>
                <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 16 }}>Selected Work</p>
                <h2 className="font-display" style={{ fontSize: 'clamp(36px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  Our portfolio
                </h2>
              </div>
              <p style={{ fontSize: 14, color: '#8b6f4e', maxWidth: 320, textAlign: 'right', lineHeight: 1.7 }}>
                A selection of completed residential kitchens across four continents.
              </p>
            </div>
          </FadeIn>

          {/* Masonry-style grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 'auto', gap: 24 }}>
            {projects.map((p, i) => (
              <FadeIn key={p.id} delay={i * 80} className={p.tall ? 'row-span-2' : ''}>
                <div
                  style={{
                    position: 'relative', overflow: 'hidden', background: '#ece4d6',
                    cursor: 'pointer', gridRow: p.tall ? 'span 2' : 'span 1',
                  }}
                  className="group"
                  onMouseEnter={e => {
                    const img = e.currentTarget.querySelector('img') as HTMLImageElement
                    const overlay = e.currentTarget.querySelector('.p-overlay') as HTMLElement
                    if (img) img.style.transform = 'scale(1.06)'
                    if (overlay) overlay.style.opacity = '1'
                  }}
                  onMouseLeave={e => {
                    const img = e.currentTarget.querySelector('img') as HTMLImageElement
                    const overlay = e.currentTarget.querySelector('.p-overlay') as HTMLElement
                    if (img) img.style.transform = 'scale(1)'
                    if (overlay) overlay.style.opacity = '0'
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: '100%', height: p.tall ? 660 : 360,
                      objectFit: 'cover', display: 'block',
                      transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }}
                  />
                  <div
                    className="p-overlay"
                    style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(14,12,10,0.85) 0%, rgba(14,12,10,0.2) 50%, transparent 100%)',
                      opacity: 0, transition: 'opacity 0.4s ease',
                      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                      padding: 28,
                    }}
                  >
                    <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 8 }}>{p.style}</p>
                    <h3 className="font-display" style={{ fontSize: 22, color: '#faf7f2', marginBottom: 4 }}>{p.name}</h3>
                    <p style={{ fontSize: 12, color: 'rgba(250,247,242,0.6)', letterSpacing: '0.06em' }}>{p.location} — {p.year}</p>
                  </div>
                  {/* Default label */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 20px', background: 'rgba(14,12,10,0.55)' }}>
                    <p style={{ fontSize: 12, color: 'rgba(250,247,242,0.75)', letterSpacing: '0.06em' }}>{p.name}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: '120px 0', background: '#faf7f2' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 6vw' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 120px', alignItems: 'start' }}>
            <FadeIn>
              <div>
                <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 24 }}>What We Offer</p>
                <h2 className="font-display" style={{ fontSize: 'clamp(36px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 48 }}>
                  A complete design<br />
                  <span style={{ fontStyle: 'italic' }}>service</span>, tailored<br />
                  to your vision.
                </h2>
                <div style={{ position: 'relative', overflow: 'hidden', background: '#ece4d6' }}>
                  <img
                    src={IMGS.services}
                    alt="Elegant kitchen with dining room"
                    style={{ width: '100%', height: 480, objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <div style={{ paddingTop: 80 }}>
                {services.map((s, i) => (
                  <div
                    key={s.num}
                    style={{
                      padding: '32px 0',
                      borderBottom: i < services.length - 1 ? '1px solid rgba(139,111,78,0.2)' : 'none',
                      display: 'grid', gridTemplateColumns: '48px 1fr', gap: 24,
                    }}
                  >
                    <span style={{ fontSize: 11, color: '#c4a265', letterSpacing: '0.1em', fontWeight: 600, paddingTop: 3 }}>{s.num}</span>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10, letterSpacing: '-0.01em' }}>{s.title}</h3>
                      <p style={{ fontSize: 14, lineHeight: 1.75, color: '#6b6057', fontWeight: 300 }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FULL BLEED IMAGE ── */}
      <section style={{ position: 'relative', height: 520, overflow: 'hidden', background: '#1c1a18' }}>
        <img
          src={IMGS.process}
          alt="Large kitchen with table and chairs"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20, padding: '0 6vw', textAlign: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265' }}>Our Commitment</p>
          <h2 className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 72px)', color: '#faf7f2', lineHeight: 1.05, letterSpacing: '-0.025em', maxWidth: 800 }}>
            "Excellence is not a style — it is a standard."
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(250,247,242,0.6)', fontWeight: 300 }}>— Alder Interio Studio</p>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" style={{ padding: '120px 6vw', maxWidth: 1400, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 20 }}>How We Work</p>
            <h2 className="font-display" style={{ fontSize: 'clamp(36px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              The Alder process
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 2, position: 'relative' }}>
          {/* Connecting line */}
          <div style={{ position: 'absolute', top: 36, left: '10%', right: '10%', height: 1, background: 'linear-gradient(to right, transparent, rgba(196,162,101,0.4), transparent)', zIndex: 0 }} />

          {steps.map((step, i) => (
            <FadeIn key={step.num} delay={i * 100}>
              <div style={{ textAlign: 'center', padding: '0 16px', position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: '#f5f0e8', border: '1px solid rgba(196,162,101,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 28px', position: 'relative',
                }}>
                  <span className="font-display" style={{ fontSize: 22, color: '#c4a265', lineHeight: 1 }}>{step.num}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, letterSpacing: '-0.01em' }}>{step.title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.75, color: '#6b6057', fontWeight: 300 }}>{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '100px 6vw', background: '#1c1a18' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <FadeIn>
            <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 48 }}>Client Stories</p>
            <div style={{ minHeight: 200 }}>
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  style={{
                    opacity: activeTestimonial === i ? 1 : 0,
                    position: activeTestimonial === i ? 'relative' : 'absolute',
                    transition: 'opacity 0.7s ease',
                    pointerEvents: activeTestimonial === i ? 'auto' : 'none',
                  }}
                >
                  <blockquote className="font-display" style={{
                    fontSize: 'clamp(20px, 2.2vw, 28px)', color: '#faf7f2',
                    lineHeight: 1.5, fontStyle: 'italic', marginBottom: 40,
                    letterSpacing: '-0.01em',
                  }}>
                    "{t.quote}"
                  </blockquote>
                  <p style={{ fontSize: 14, color: '#c4a265', fontWeight: 600, letterSpacing: '0.06em' }}>{t.author}</p>
                  <p style={{ fontSize: 12, color: 'rgba(250,247,242,0.45)', letterSpacing: '0.08em', marginTop: 4 }}>{t.role}</p>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 48 }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  style={{
                    width: activeTestimonial === i ? 32 : 8,
                    height: 8, border: 'none', cursor: 'pointer',
                    background: activeTestimonial === i ? '#c4a265' : 'rgba(196,162,101,0.3)',
                    transition: 'width 0.3s, background 0.3s',
                  }}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" style={{ position: 'relative', overflow: 'hidden', background: '#1c1a18' }}>
        <img
          src={IMGS.cta}
          alt="Beautiful kitchen dining room"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
        />
        <div style={{ position: 'relative', zIndex: 2, padding: '120px 6vw', maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 120px', alignItems: 'center' }}>
            <FadeIn>
              <div>
                <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 24 }}>Begin Your Project</p>
                <h2 className="font-display" style={{ fontSize: 'clamp(36px, 3.5vw, 56px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#faf7f2', marginBottom: 24 }}>
                  Ready to design<br />
                  your dream<br />
                  <span style={{ fontStyle: 'italic', color: '#c4a265' }}>kitchen?</span>
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(250,247,242,0.65)', fontWeight: 300, maxWidth: 420 }}>
                  We take on a limited number of new projects each year to ensure every client receives our full attention. Reach out to begin the conversation.
                </p>
                <div style={{ marginTop: 48, display: 'flex', gap: 40 }}>
                  {[['hello@alderinterio.com', 'Email'], ['+44 20 7946 0123', 'London Studio']].map(([val, label]) => (
                    <div key={label}>
                      <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 6 }}>{label}</p>
                      <p style={{ fontSize: 14, color: '#faf7f2' }}>{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div style={{ background: 'rgba(250,247,242,0.06)', backdropFilter: 'blur(12px)', border: '1px solid rgba(196,162,101,0.25)', padding: 48 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#faf7f2', marginBottom: 32, letterSpacing: '-0.01em' }}>Send us an enquiry</h3>
                <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {[['Full Name', 'text', 'Jane Smith'], ['Email Address', 'email', 'jane@example.com'], ['Location / City', 'text', 'London, UK']].map(([label, type, placeholder]) => (
                    <div key={String(label)}>
                      <label style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.5)', display: 'block', marginBottom: 8 }}>{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        style={{
                          width: '100%', background: 'rgba(250,247,242,0.08)', border: '1px solid rgba(196,162,101,0.25)',
                          padding: '14px 16px', color: '#faf7f2', fontSize: 14, fontFamily: 'Outfit, sans-serif',
                          outline: 'none', boxSizing: 'border-box',
                        }}
                        onFocus={e => { e.currentTarget.style.borderColor = 'rgba(196,162,101,0.7)' }}
                        onBlur={e => { e.currentTarget.style.borderColor = 'rgba(196,162,101,0.25)' }}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.5)', display: 'block', marginBottom: 8 }}>Tell us about your project</label>
                    <textarea
                      rows={4}
                      placeholder="We're planning a full kitchen renovation..."
                      style={{
                        width: '100%', background: 'rgba(250,247,242,0.08)', border: '1px solid rgba(196,162,101,0.25)',
                        padding: '14px 16px', color: '#faf7f2', fontSize: 14, fontFamily: 'Outfit, sans-serif',
                        outline: 'none', resize: 'vertical', boxSizing: 'border-box',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(196,162,101,0.7)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(196,162,101,0.25)' }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      background: '#c4a265', color: '#faf7f2', border: 'none',
                      padding: '16px', cursor: 'pointer', fontSize: 12,
                      letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                      fontWeight: 600, marginTop: 8, transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#a8894e' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#c4a265' }}
                  >
                    Send Enquiry
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0e0c0a', padding: '60px 6vw 40px', borderTop: '1px solid rgba(196,162,101,0.15)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px 60px', marginBottom: 60 }}>
            <div>
              <span className="font-display" style={{ fontSize: 26, color: '#faf7f2', letterSpacing: '-0.02em' }}>Alder Interio</span>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: 'rgba(250,247,242,0.4)', marginTop: 16, maxWidth: 280, fontWeight: 300 }}>
                Bespoke kitchen interior design for private residential clients worldwide. Est. 2006.
              </p>
              <div style={{ display: 'flex', gap: 16, marginTop: 28 }}>
                {['IG', 'PI', 'LI', 'HO'].map(s => (
                  <div key={s} style={{ width: 36, height: 36, border: '1px solid rgba(196,162,101,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <span style={{ fontSize: 10, color: 'rgba(250,247,242,0.5)', letterSpacing: '0.05em' }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
            {[
              { title: 'Studio', links: ['Our Work', 'Services', 'Process', 'About Us'] },
              { title: 'Contact', links: ['Start a Project', 'Press & Media', 'Careers', 'Stockists'] },
              { title: 'Studios', links: ['London', 'Milan', 'New York', 'Sydney'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c4a265', marginBottom: 20 }}>{col.title}</p>
                {col.links.map(link => (
                  <div key={link} style={{ marginBottom: 12 }}>
                    <span style={{ fontSize: 13, color: 'rgba(250,247,242,0.45)', cursor: 'pointer', transition: 'color 0.2s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(250,247,242,0.85)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(250,247,242,0.45)' }}
                    >{link}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(250,247,242,0.08)', paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontSize: 11, color: 'rgba(250,247,242,0.25)', letterSpacing: '0.06em' }}>© 2026 Alder Interio. All rights reserved.</p>
            <div style={{ display: 'flex', gap: 32 }}>
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(l => (
                <span key={l} style={{ fontSize: 11, color: 'rgba(250,247,242,0.25)', cursor: 'pointer', letterSpacing: '0.06em' }}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @media (max-width: 1024px) {
          section > div, section { padding-left: 5vw !important; padding-right: 5vw !important; }
        }
        @media (max-width: 768px) {
          [style*="grid-template-columns: 1fr 1fr"],
          [style*="grid-template-columns: 2fr 1fr 1fr 1fr"],
          [style*="grid-template-columns: repeat(3, 1fr)"],
          [style*="grid-template-columns: repeat(5, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          [style*="grid-template-columns: repeat(5, 1fr)"] > * {
            display: flex;
            text-align: left;
          }
        }
      `}</style>
    </div>
  )
}
