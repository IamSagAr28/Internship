import { useState, useEffect, useRef } from 'react'

const IMG = {
  hero:      'https://images.unsplash.com/photo-1698133468654-156bfe8b088e?w=1800&h=2200&fit=crop&auto=format',
  split:     'https://images.unsplash.com/photo-1758565811352-a439bd6f956e?w=1400&h=1000&fit=crop&auto=format',
  dark1:     'https://images.unsplash.com/photo-1663811397261-916af74a9363?w=1200&h=1500&fit=crop&auto=format',
  dark2:     'https://images.unsplash.com/photo-1663811396777-05505d999151?w=1200&h=900&fit=crop&auto=format',
  concrete:  'https://images.unsplash.com/photo-1782392440011-b0bb69d31a26?w=1400&h=1000&fit=crop&auto=format',
  minimal1:  'https://images.unsplash.com/photo-1708656919205-1f11fbe4c785?w=1200&h=1500&fit=crop&auto=format',
  minimal2:  'https://images.unsplash.com/photo-1738748444626-ed333be8afc7?w=1200&h=900&fit=crop&auto=format',
  minimal3:  'https://images.unsplash.com/photo-1738748444602-8e95197f4dbd?w=1200&h=900&fit=crop&auto=format',
  black1:    'https://images.unsplash.com/photo-1622372738946-62e02505feb3?w=1200&h=1000&fit=crop&auto=format',
  moody:     'https://images.unsplash.com/photo-1663811396551-e639caee6e62?w=2000&h=1000&fit=crop&auto=format',
}

const works = [
  { n: '001', title: 'OBSIDIAN', sub: 'Belgravia, London', year: '2024', tag: 'Residential', img: IMG.dark1 },
  { n: '002', title: 'RAWHAUS', sub: 'Berlin, Germany',   year: '2024', tag: 'Loft',        img: IMG.split },
  { n: '003', title: 'MONOLITH', sub: 'Tokyo, Japan',     year: '2023', tag: 'Residential', img: IMG.minimal1 },
  { n: '004', title: 'STRATA',   sub: 'New York, USA',    year: '2023', tag: 'Penthouse',   img: IMG.concrete },
  { n: '005', title: 'NOCTURNE', sub: 'Paris, France',    year: '2024', tag: 'Apartment',   img: IMG.dark2 },
  { n: '006', title: 'BASALT',   sub: 'Melbourne, AU',    year: '2023', tag: 'Residential', img: IMG.minimal2 },
]

const svcs = [
  ['SPATIAL PLANNING',     'We dissect how you inhabit space before we draw a single line. Every metre earns its existence.'],
  ['MATERIAL SELECTION',   'Stone, metal, wood — sourced raw, specified precisely. We work with the material\'s nature, not against it.'],
  ['JOINERY & CRAFT',      'Bespoke cabinetry built by hand in partner workshops. No catalogue components in our kitchens.'],
  ['LIGHT ENGINEERING',    'Task, ambient, accent — layered with precision so the space performs at any hour.'],
  ['FULL EXECUTION',       'We manage every contractor, craftsperson, and delivery. One point of contact, zero shortcuts.'],
]

function useInView(th = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: th })
    o.observe(el); return () => o.disconnect()
  }, [])
  return { ref, v }
}

function Reveal({ children, d = 0, cls = '' }: { children: React.ReactNode; d?: number; cls?: string }) {
  const { ref, v } = useInView()
  return (
    <div ref={ref} className={cls} style={{ opacity: v ? 1 : 0, transform: v ? 'none' : 'translateY(40px)', transition: `opacity 0.7s ${d}ms, transform 0.7s ${d}ms` }}>
      {children}
    </div>
  )
}

const LINE = <div style={{ height: 1, background: 'rgba(240,237,232,0.12)' }} />
const ORANGE = '#ff4d00'
const DIM = 'rgba(240,237,232,0.38)'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeWork, setActiveWork] = useState(0)
  const [hoveredWork, setHoveredWork] = useState<number | null>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const goto = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div style={{ background: '#080808', color: '#f0ede8', minHeight: '100vh' }}>

      {/* ─── NAV ─── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        borderBottom: `1px solid ${scrolled ? 'rgba(240,237,232,0.1)' : 'transparent'}`,
        background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', height: 64, padding: '0 32px', borderBottom: `1px solid ${scrolled ? 'transparent' : 'rgba(240,237,232,0.08)'}` }}>
          <div style={{ display: 'flex', gap: 32 }}>
            {['work', 'services', 'process'].map(s => (
              <button key={s} onClick={() => goto(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: DIM, fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f0ede8')}
                onMouseLeave={e => (e.currentTarget.style.color = DIM)}
              >{s}</button>
            ))}
          </div>
          <span className="bc" style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Alder Interio</span>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 32, alignItems: 'center' }}>
            {['about', 'contact'].map(s => (
              <button key={s} onClick={() => goto(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: DIM, fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f0ede8')}
                onMouseLeave={e => (e.currentTarget.style.color = DIM)}
              >{s}</button>
            ))}
            <div style={{ width: 1, height: 20, background: 'rgba(240,237,232,0.15)' }} />
            <button onClick={() => goto('contact')} style={{ background: ORANGE, color: '#080808', border: 'none', padding: '8px 20px', cursor: 'pointer', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 500, transition: 'opacity 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >Enquire</button>
          </div>
        </div>
      </nav>

      {/* ─── HERO: split screen ─── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh', paddingTop: 64 }}>
        {/* Left — text */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '80px 60px 60px', borderRight: '1px solid rgba(240,237,232,0.08)' }}>
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: ORANGE, marginBottom: 48 }}>Kitchen Interior Design Studio</p>
            <h1 className="bc" style={{ fontSize: 'clamp(80px, 10vw, 148px)', lineHeight: 0.9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: 48 }}>
              CRAFT.<br />
              <span style={{ color: ORANGE, fontStyle: 'italic' }}>FORM.</span><br />
              FUNCTION.
            </h1>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: DIM, maxWidth: 400, fontWeight: 300 }}>
              We design kitchens that strip away everything non-essential — leaving only what belongs. No decoration without purpose. No surface without substance.
            </p>
          </div>

          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(240,237,232,0.08)', border: '1px solid rgba(240,237,232,0.08)', marginBottom: 48 }}>
              {[['120+', 'Projects'], ['18yr', 'Practice'], ['4', 'Continents']].map(([n, l]) => (
                <div key={l} style={{ padding: '24px 20px', background: '#080808' }}>
                  <div className="bc" style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', color: '#f0ede8' }}>{n}</div>
                  <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: DIM, marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => goto('work')} style={{ flex: 1, background: '#f0ede8', color: '#080808', border: 'none', padding: '16px', cursor: 'pointer', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                onMouseEnter={e => (e.currentTarget.style.background = ORANGE)}
                onMouseLeave={e => (e.currentTarget.style.background = '#f0ede8')}
                style2={{ transition: 'background 0.2s' }}
              >View Work</button>
              <button onClick={() => goto('contact')} style={{ flex: 1, background: 'transparent', color: '#f0ede8', border: '1px solid rgba(240,237,232,0.2)', padding: '16px', cursor: 'pointer', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 400, transition: 'border-color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = ORANGE)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(240,237,232,0.2)')}
              >Start Project</button>
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div style={{ position: 'relative', overflow: 'hidden', background: '#111' }}>
          <img src={IMG.hero} alt="Dark black kitchen interior" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
          <div style={{ position: 'absolute', bottom: 40, right: 40 }}>
            <div style={{ background: ORANGE, padding: '16px 24px' }}>
              <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#080808', fontWeight: 600 }}>Est. 2006 · London</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TICKER ─── */}
      <div style={{ borderTop: '1px solid rgba(240,237,232,0.1)', borderBottom: '1px solid rgba(240,237,232,0.1)', overflow: 'hidden', background: '#0f0f0f' }}>
        <div style={{ display: 'flex', animation: 'tick 18s linear infinite', whiteSpace: 'nowrap' }}>
          {[...Array(4)].flatMap(() =>
            ['Kitchen Design', 'Material Curation', 'Bespoke Joinery', 'Lighting Architecture', 'Project Management', 'Stone Surfaces'].map(t => (
              <span key={Math.random()} style={{ display: 'inline-flex', alignItems: 'center', gap: 40, padding: '14px 40px', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: DIM }}>
                {t} <span style={{ color: ORANGE, fontSize: 8 }}>▶</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ─── FEATURED IMAGE STRIP ─── */}
      <section style={{ padding: '80px 0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 2, padding: '0 32px' }}>
          {[IMG.black1, IMG.split, IMG.minimal3, IMG.moody].map((src, i) => (
            <div key={i} style={{ flex: i === 2 ? 2 : 1, height: 400, overflow: 'hidden', background: '#111', flexShrink: 0 }}>
              <img src={src} alt="Kitchen interior" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9, transition: 'transform 0.6s, opacity 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLImageElement).style.opacity = '1' }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLImageElement).style.opacity = '0.9' }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" style={{ padding: '0 32px 120px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, border: '1px solid rgba(240,237,232,0.08)' }}>
          <div style={{ padding: '72px 64px', borderRight: '1px solid rgba(240,237,232,0.08)' }}>
            <Reveal>
              <p style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: ORANGE, marginBottom: 32 }}>The Studio</p>
              <h2 className="bc" style={{ fontSize: 'clamp(48px, 5vw, 80px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: 40 }}>
                DESIGNED<br />
                FROM THE<br />
                <span style={{ color: ORANGE }}>INSIDE OUT.</span>
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: DIM, fontWeight: 300, marginBottom: 20 }}>
                Alder Interio operates as a tight studio of eight — designers, technologists, and material specialists — working on no more than six projects simultaneously.
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: DIM, fontWeight: 300, marginBottom: 48 }}>
                We don't offer packages. We don't work from templates. Every kitchen is resolved from first principles: how the light enters, how you move through the space, what the materials will become with age.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'rgba(240,237,232,0.08)' }}>
                {[['London HQ', '2006'], ['Studio size', '8 people'], ['Avg. project', '6 months'], ['Max. projects', '6 /year']].map(([k, v]) => (
                  <div key={k} style={{ padding: '20px 24px', background: '#080808', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: DIM, letterSpacing: '0.06em' }}>{k}</span>
                    <span className="bc" style={{ fontSize: 22, fontWeight: 700, color: '#f0ede8' }}>{v}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div style={{ position: 'relative', minHeight: 600, background: '#111', overflow: 'hidden' }}>
            <img src={IMG.concrete} alt="Modern kitchen concrete island" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75 }} />
            <div style={{ position: 'absolute', top: 32, left: 32, background: '#080808', padding: '14px 20px', border: `1px solid ${ORANGE}` }}>
              <span className="bc" style={{ fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', color: ORANGE }}>Principal-led studio</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WORK ─── */}
      <section id="work" style={{ padding: '0 32px 120px' }}>
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <div>
              <p style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: ORANGE, marginBottom: 16 }}>Selected Work</p>
              <h2 className="bc" style={{ fontSize: 'clamp(48px, 5vw, 80px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.02em' }}>
                OUR<br />PROJECTS
              </h2>
            </div>
            <p style={{ fontSize: 13, color: DIM, maxWidth: 280, textAlign: 'right', lineHeight: 1.7 }}>
              Six active commissions per year. Each one resolved completely.
            </p>
          </div>
        </Reveal>

        {/* Work list + image preview */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          {/* List */}
          <div style={{ border: '1px solid rgba(240,237,232,0.08)' }}>
            {works.map((w, i) => (
              <div key={w.n}
                onMouseEnter={() => setHoveredWork(i)}
                onMouseLeave={() => setHoveredWork(null)}
                onClick={() => setActiveWork(i)}
                style={{
                  display: 'grid', gridTemplateColumns: '64px 1fr auto',
                  alignItems: 'center', gap: 24, padding: '28px 32px',
                  borderBottom: i < works.length - 1 ? '1px solid rgba(240,237,232,0.08)' : 'none',
                  cursor: 'pointer',
                  background: hoveredWork === i || activeWork === i ? 'rgba(255,77,0,0.06)' : 'transparent',
                  transition: 'background 0.2s',
                }}
              >
                <span style={{ fontSize: 11, color: activeWork === i ? ORANGE : DIM, letterSpacing: '0.1em', fontWeight: 500 }}>{w.n}</span>
                <div>
                  <div className="bc" style={{ fontSize: 26, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em', color: activeWork === i ? '#f0ede8' : 'rgba(240,237,232,0.72)' }}>{w.title}</div>
                  <div style={{ fontSize: 11, color: DIM, letterSpacing: '0.06em', marginTop: 4 }}>{w.sub}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: activeWork === i ? ORANGE : DIM, marginBottom: 4 }}>{w.tag}</div>
                  <div style={{ fontSize: 12, color: DIM }}>{w.year}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Preview */}
          <div style={{ position: 'relative', background: '#111', overflow: 'hidden', minHeight: 520 }}>
            {works.map((w, i) => (
              <img key={w.n} src={w.img} alt={w.title}
                style={{
                  position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
                  opacity: activeWork === i ? 0.9 : 0,
                  transition: 'opacity 0.5s ease',
                }}
              />
            ))}
            <div style={{ position: 'absolute', bottom: 28, left: 28, right: 28 }}>
              <div style={{ background: 'rgba(8,8,8,0.82)', backdropFilter: 'blur(8px)', padding: '20px 24px', border: '1px solid rgba(240,237,232,0.1)' }}>
                <div className="bc" style={{ fontSize: 28, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{works[activeWork].title}</div>
                <div style={{ fontSize: 12, color: DIM, marginTop: 4 }}>{works[activeWork].sub} — {works[activeWork].year}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FULL BLEED ─── */}
      <section style={{ position: 'relative', height: 560, overflow: 'hidden', background: '#080808' }}>
        <img src={IMG.moody} alt="Dark kitchen interior" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 80px' }}>
          <div style={{ maxWidth: 800 }}>
            <div style={{ width: 48, height: 3, background: ORANGE, marginBottom: 36 }} />
            <h2 className="bc" style={{ fontSize: 'clamp(40px, 6vw, 88px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.025em' }}>
              WE BUILD<br />KITCHENS<br />
              <span style={{ color: ORANGE }}>FOR LIFE.</span>
            </h2>
            <p style={{ fontSize: 15, color: DIM, maxWidth: 480, marginTop: 32, lineHeight: 1.75, fontWeight: 300 }}>
              Not for a photoshoot. Not for a trend cycle. For how you actually cook, gather, and exist in your home for the next thirty years.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ padding: '120px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 80, alignItems: 'start' }}>
          <Reveal>
            <div style={{ position: 'sticky', top: 100 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: ORANGE, marginBottom: 20 }}>Capabilities</p>
              <h2 className="bc" style={{ fontSize: 'clamp(48px, 4vw, 70px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.02em', marginBottom: 32 }}>
                WHAT<br />WE DO.
              </h2>
              <div style={{ height: 240, overflow: 'hidden', background: '#111' }}>
                <img src={IMG.minimal1} alt="Minimalist kitchen" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
              </div>
            </div>
          </Reveal>

          <div>
            {svcs.map(([title, desc], i) => (
              <Reveal key={title as string} d={i * 80}>
                <div style={{ borderTop: '1px solid rgba(240,237,232,0.1)', padding: '40px 0', display: 'grid', gridTemplateColumns: '48px 1fr', gap: 32 }}>
                  <span className="bc" style={{ fontSize: 52, fontWeight: 900, color: 'rgba(240,237,232,0.08)', lineHeight: 1 }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="bc" style={{ fontSize: 28, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 14, color: '#f0ede8' }}>{title}</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: DIM, fontWeight: 300 }}>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <div style={{ borderTop: '1px solid rgba(240,237,232,0.1)' }} />
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section id="process" style={{ padding: '80px 32px 120px', background: '#0d0d0d', borderTop: '1px solid rgba(240,237,232,0.08)' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 72 }}>
            <h2 className="bc" style={{ fontSize: 'clamp(48px, 5vw, 80px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.02em' }}>THE PROCESS</h2>
            <div style={{ flex: 1, height: 1, background: 'rgba(240,237,232,0.1)', marginBottom: 8 }} />
            <span style={{ fontSize: 11, color: DIM, letterSpacing: '0.1em', textTransform: 'uppercase' }}>5 Stages</span>
          </div>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 2, background: 'rgba(240,237,232,0.08)' }}>
          {[
            ['DISCOVER', 'Deep listening — how you live, move, cook, and gather. We document everything before we design anything.'],
            ['CONCEPT',  'A spatial concept, material direction, and visual language that captures the entire project in a single document.'],
            ['DEVELOP',  'Technical drawings, 3D models, detailed specifications. Every dimension resolved before a tool touches the site.'],
            ['BUILD',    'Coordinated delivery with vetted craftspeople. We are on-site throughout. No surprises.'],
            ['HANDOVER', 'Complete documentation, care guides, and ongoing support. The relationship continues after move-in.'],
          ].map(([title, desc], i) => (
            <Reveal key={title as string} d={i * 60}>
              <div style={{ background: '#080808', padding: '40px 28px', minHeight: 340 }}>
                <div className="bc" style={{ fontSize: 72, fontWeight: 900, color: 'rgba(255,77,0,0.12)', lineHeight: 1, marginBottom: 24 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div style={{ width: 28, height: 2, background: ORANGE, marginBottom: 20 }} />
                <h3 className="bc" style={{ fontSize: 22, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 16, color: '#f0ede8' }}>{title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.8, color: DIM, fontWeight: 300 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIAL ─── */}
      <section style={{ padding: '120px 80px', borderTop: '1px solid rgba(240,237,232,0.08)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '20vw', fontWeight: 900, color: 'rgba(255,77,0,0.03)', fontFamily: 'Barlow Condensed, sans-serif', textTransform: 'uppercase', letterSpacing: '-0.04em', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          ALDER
        </div>
        <Reveal>
          <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 64, color: ORANGE, lineHeight: 1, marginBottom: 24, fontFamily: 'Georgia, serif' }}>"</div>
            <blockquote className="bc" style={{ fontSize: 'clamp(24px, 3.5vw, 48px)', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.05, letterSpacing: '-0.01em', marginBottom: 48, color: '#f0ede8' }}>
              They don't just design a kitchen. They design a kitchen that no one else could have designed for you.
            </blockquote>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
              <div style={{ width: 40, height: 1, background: ORANGE }} />
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: '#f0ede8', letterSpacing: '0.08em' }}>CLAIRE MOORHOUSE</p>
                <p style={{ fontSize: 11, color: DIM, letterSpacing: '0.08em', marginTop: 4 }}>Private Client, Chelsea, London</p>
              </div>
              <div style={{ width: 40, height: 1, background: ORANGE }} />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(240,237,232,0.08)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {/* Left: Image + info */}
          <div style={{ position: 'relative', minHeight: 680, background: '#111', overflow: 'hidden' }}>
            <img src={IMG.minimal2} alt="Minimalist kitchen" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} />
            <div style={{ position: 'absolute', inset: 0, padding: 56, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: ORANGE, marginBottom: 20 }}>Let's Build Together</p>
                <h2 className="bc" style={{ fontSize: 'clamp(48px, 4vw, 80px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.02em', color: '#f0ede8' }}>
                  START<br />YOUR<br />PROJECT.
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {[['Studio', 'London, UK'], ['Email', 'hello@alderinterio.com'], ['Phone', '+44 20 7946 0123']].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: ORANGE, marginBottom: 6 }}>{k}</div>
                    <div style={{ fontSize: 15, color: '#f0ede8', fontWeight: 300 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ padding: 56, display: 'flex', flexDirection: 'column', justifyContent: 'center', borderLeft: '1px solid rgba(240,237,232,0.08)' }}>
            <Reveal>
              <h3 className="bc" style={{ fontSize: 32, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 40, color: '#f0ede8' }}>Send Enquiry</h3>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[['Full Name', 'text', 'Alex Morgan'], ['Email', 'email', 'alex@example.com'], ['Location', 'text', 'London, UK']].map(([label, type, ph], idx) => (
                  <div key={label as string} style={{ borderBottom: '1px solid rgba(240,237,232,0.1)', paddingBottom: 0 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: '1px solid rgba(240,237,232,0.08)' }}>
                      <label style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: DIM, padding: '20px 0', display: 'flex', alignItems: 'center', borderRight: '1px solid rgba(240,237,232,0.08)', paddingRight: 16 }}>{label}</label>
                      <input type={type as string} placeholder={ph as string}
                        style={{ background: 'transparent', border: 'none', padding: '20px 20px', color: '#f0ede8', fontSize: 14, fontFamily: 'Inter, sans-serif', outline: 'none' }}
                        onFocus={e => { (e.currentTarget.parentElement as HTMLElement).style.borderColor = ORANGE }}
                        onBlur={e => { (e.currentTarget.parentElement as HTMLElement).style.borderColor = 'rgba(240,237,232,0.08)' }}
                      />
                    </div>
                  </div>
                ))}
                <div style={{ borderBottom: '1px solid rgba(240,237,232,0.1)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: '1px solid rgba(240,237,232,0.08)' }}>
                    <label style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: DIM, padding: '20px 0', display: 'flex', alignItems: 'flex-start', borderRight: '1px solid rgba(240,237,232,0.08)', paddingRight: 16, paddingTop: 22 }}>Project</label>
                    <textarea rows={4} placeholder="Tell us about your kitchen project..."
                      style={{ background: 'transparent', border: 'none', padding: '20px', color: '#f0ede8', fontSize: 14, fontFamily: 'Inter, sans-serif', outline: 'none', resize: 'none' }}
                    />
                  </div>
                </div>
                <div style={{ marginTop: 32 }}>
                  <button type="submit" style={{ width: '100%', background: ORANGE, color: '#080808', border: 'none', padding: '20px', cursor: 'pointer', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 600, transition: 'opacity 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                  >Send Enquiry</button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ borderTop: '1px solid rgba(240,237,232,0.1)', padding: '32px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}>
        <span className="bc" style={{ fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#f0ede8' }}>Alder Interio</span>
        <p style={{ fontSize: 11, color: DIM, letterSpacing: '0.08em', textAlign: 'center' }}>© 2026 Alder Interio Studio. All Rights Reserved.</p>
        <div style={{ display: 'flex', gap: 32, justifyContent: 'flex-end' }}>
          {['Privacy', 'Terms', 'IG', 'PI'].map(l => (
            <span key={l} style={{ fontSize: 11, color: DIM, cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = ORANGE)}
              onMouseLeave={e => (e.currentTarget.style.color = DIM as string)}
            >{l}</span>
          ))}
        </div>
      </footer>

      <style>{`
        @keyframes tick {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 900px) {
          section[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
