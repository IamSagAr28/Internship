import { useState, useEffect, useRef } from 'react'

/* ── palette ── */
const G   = '#1a3a2a'   // deep forest
const G2  = '#2d5c40'   // mid forest
const SAGE = '#7aaa8a'  // sage
const GOLD = '#b8986a'  // warm gold
const IVRY = '#f7f5f0'  // ivory bg
const IVRY2= '#eeeae2'  // slightly deeper ivory

/* ── images ── */
const I = {
  hero:   'https://images.unsplash.com/photo-1772475385350-d130ebe22bf5?w=1800&h=2200&fit=crop&auto=format',
  wood:   'https://images.unsplash.com/photo-1764526624453-db32c24eca55?w=1400&h=1000&fit=crop&auto=format',
  island: 'https://images.unsplash.com/photo-1764526612515-6b4ab2868a6e?w=1400&h=1800&fit=crop&auto=format',
  sink:   'https://images.unsplash.com/photo-1757532128043-5f52ebb172db?w=1200&h=1400&fit=crop&auto=format',
  stove:  'https://images.unsplash.com/photo-1714836999719-86884fbe3ee2?w=1200&h=900&fit=crop&auto=format',
  dining: 'https://images.unsplash.com/photo-1770646305413-14b76d53a516?w=1400&h=1000&fit=crop&auto=format',
  wide:   'https://images.unsplash.com/photo-1770135878277-73e589248b43?w=2000&h=1000&fit=crop&auto=format',
  fridge: 'https://images.unsplash.com/photo-1732044790214-2930623d3edc?w=1400&h=1000&fit=crop&auto=format',
  white:  'https://images.unsplash.com/photo-1770135878277-73e589248b43?w=1200&h=1500&fit=crop&auto=format',
}

const projects = [
  { id: 1, name: 'Solstice House',     loc: 'Oslo, Norway',      yr: '2024', cat: 'Nordic Warm',       img: I.wood   },
  { id: 2, name: 'The Still Kitchen',  loc: 'Kyoto, Japan',      yr: '2024', cat: 'Wabi-Sabi',          img: I.island },
  { id: 3, name: 'Birch & Stone',      loc: 'Helsinki, Finland', yr: '2023', cat: 'Scandinavian Pure',  img: I.stove  },
  { id: 4, name: 'Morning Light',      loc: 'Copenhagen, DK',    yr: '2024', cat: 'Coastal Calm',       img: I.dining },
  { id: 5, name: 'The Open Table',     loc: 'Auckland, NZ',      yr: '2023', cat: 'Biophilic Living',   img: I.fridge },
]

function useInView(th = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: th })
    o.observe(el); return () => o.disconnect()
  }, [])
  return { ref, v }
}

function Rise({ children, d = 0, style = {} }: { children: React.ReactNode; d?: number; style?: React.CSSProperties }) {
  const { ref, v } = useInView()
  return (
    <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? 'none' : 'translateY(28px)', transition: `opacity 0.9s ${d}ms cubic-bezier(.22,1,.36,1), transform 0.9s ${d}ms cubic-bezier(.22,1,.36,1)`, ...style }}>
      {children}
    </div>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: SAGE, fontWeight: 600 }}>{children}</span>
}

export default function App() {
  const [scrollY, setScrollY] = useState(0)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrolled = scrollY > 80
  const goto = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const scrollGallery = (dir: number) => {
    if (galleryRef.current) galleryRef.current.scrollBy({ left: dir * 440, behavior: 'smooth' })
  }

  return (
    <div style={{ background: IVRY, color: G, overflowX: 'hidden' }}>

      {/* ── NAV ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'all 0.5s',
        background: scrolled ? 'rgba(247,245,240,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? `1px solid rgba(26,58,42,0.1)` : '1px solid transparent',
      }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 48px', display: 'flex', alignItems: 'center', height: 72, justifyContent: 'space-between' }}>
          <span className="fr" style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', color: G }}>
            Alder Interio
          </span>
          <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
            {['work', 'services', 'process', 'contact'].map(s => (
              <button key={s} onClick={() => goto(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: scrolled ? G : IVRY, fontFamily: 'Plus Jakarta Sans, sans-serif', letterSpacing: '0.02em', fontWeight: 400, opacity: 0.7, transition: 'opacity 0.2s, color 0.4s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
              >{s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
            <button onClick={() => goto('contact')} style={{ background: G, color: IVRY, border: 'none', padding: '10px 28px', cursor: 'pointer', fontSize: 12, letterSpacing: '0.06em', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 500, borderRadius: 100, transition: 'background 0.25s' }}
              onMouseEnter={e => (e.currentTarget.style.background = G2)}
              onMouseLeave={e => (e.currentTarget.style.background = G)}
            >Begin a Project</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '55% 45%', position: 'relative' }}>
        {/* Text half */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '140px 72px 80px 72px', background: G, position: 'relative', overflow: 'hidden' }}>
          {/* decorative circle */}
          <div style={{ position: 'absolute', top: -160, right: -160, width: 480, height: 480, borderRadius: '50%', border: `1px solid rgba(247,245,240,0.08)`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -80, left: -80, width: 280, height: 280, borderRadius: '50%', border: `1px solid rgba(247,245,240,0.06)`, pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <Tag>Kitchen Interior Design</Tag>
            <h1 className="fr" style={{ fontSize: 'clamp(56px, 6vw, 92px)', color: IVRY, lineHeight: 1.05, letterSpacing: '-0.03em', marginTop: 28, marginBottom: 32 }}>
              Spaces that<br />
              <em style={{ color: SAGE, fontStyle: 'italic' }}>breathe</em> and<br />
              endure.
            </h1>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: 'rgba(247,245,240,0.62)', fontWeight: 300, maxWidth: 380, marginBottom: 52 }}>
              We design kitchens rooted in nature, refined by craft, and built around the quiet rhythms of daily life. Nothing imposed. Everything intended.
            </p>
            <div style={{ display: 'flex', gap: 14 }}>
              <button onClick={() => goto('work')} style={{ background: IVRY, color: G, border: 'none', padding: '14px 36px', cursor: 'pointer', fontSize: 13, letterSpacing: '0.04em', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, borderRadius: 100, transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = GOLD)}
                onMouseLeave={e => (e.currentTarget.style.background = IVRY)}
              >Explore our work</button>
              <button onClick={() => goto('contact')} style={{ background: 'transparent', color: IVRY, border: `1px solid rgba(247,245,240,0.28)`, padding: '14px 36px', cursor: 'pointer', fontSize: 13, letterSpacing: '0.04em', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 400, borderRadius: 100, transition: 'border-color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = SAGE)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(247,245,240,0.28)')}
              >Get in touch</button>
            </div>

            {/* stats row */}
            <div style={{ display: 'flex', gap: 0, marginTop: 80, borderTop: '1px solid rgba(247,245,240,0.12)', paddingTop: 40 }}>
              {[['120+', 'Projects'], ['18', 'Years'], ['12', 'Countries'], ['6/yr', 'Max intake']].map(([n, l], i) => (
                <div key={l} style={{ flex: 1, paddingRight: 24, borderRight: i < 3 ? '1px solid rgba(247,245,240,0.1)' : 'none', paddingLeft: i > 0 ? 24 : 0 }}>
                  <div className="fr" style={{ fontSize: 36, color: IVRY, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 11, color: 'rgba(247,245,240,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 8 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image half */}
        <div style={{ position: 'relative', overflow: 'hidden', background: IVRY2 }}>
          <img src={I.hero} alt="White Scandinavian kitchen interior" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translateY(${scrollY * 0.18}px)`, transition: 'none' }} />
          {/* overlapping pill tag */}
          <div style={{ position: 'absolute', bottom: 48, left: -28, background: IVRY, padding: '16px 28px 16px 36px', borderRadius: '0 100px 100px 0', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 8px 40px rgba(26,58,42,0.12)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: SAGE }} />
            <span className="fr" style={{ fontSize: 15, color: G, fontWeight: 600, fontStyle: 'italic' }}>Est. 2006 · London</span>
          </div>
        </div>
      </section>

      {/* ── INTRO BAND ── */}
      <div style={{ background: GOLD, padding: '22px 72px', display: 'flex', gap: 60, alignItems: 'center', overflowX: 'auto' }}>
        {['Bespoke Joinery', 'Stone & Marble', 'Lighting Design', 'Appliance Integration', 'Full Project Management', 'Material Curation'].map((t, i) => (
          <span key={t} style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', opacity: 0.9, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 60 }}>
            {t}{i < 5 && <span style={{ opacity: 0.4, fontSize: 8 }}>◆</span>}
          </span>
        ))}
      </div>

      {/* ── ABOUT / MANIFESTO ── */}
      <section style={{ padding: '140px 72px', maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 100px', alignItems: 'center' }}>
        <Rise>
          {/* Circle-cropped image */}
          <div style={{ position: 'relative' }}>
            <div style={{ width: '100%', paddingBottom: '100%', borderRadius: '50%', overflow: 'hidden', background: IVRY2, position: 'relative' }}>
              <img src={I.island} alt="Modern Japandi kitchen island" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {/* floating accent */}
            <div style={{ position: 'absolute', bottom: 24, right: -32, background: G, color: IVRY, padding: '20px 28px', borderRadius: 16, boxShadow: '0 12px 48px rgba(26,58,42,0.18)' }}>
              <div className="fr" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em' }}>18</div>
              <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.6, marginTop: 4 }}>Years practice</div>
            </div>
          </div>
        </Rise>

        <Rise d={140}>
          <Tag>Our Philosophy</Tag>
          <h2 className="fr" style={{ fontSize: 'clamp(38px, 3.5vw, 58px)', lineHeight: 1.1, letterSpacing: '-0.025em', color: G, margin: '24px 0 28px' }}>
            Kitchens born<br />
            from <em>stillness</em>,<br />
            made to last.
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.9, color: '#3d5a47', fontWeight: 300, marginBottom: 18 }}>
            We are a studio of eight. We work slowly, carefully, and on no more than six projects at once. This is not a business model — it is a commitment to the quality of attention that every home deserves.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.9, color: '#3d5a47', fontWeight: 300, marginBottom: 48 }}>
            Our reference points are Japanese craft, Nordic restraint, and the enduring intelligence of materials that age beautifully. We choose wood that will silver, stone that will mark, metal that will patina.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['London', 'Oslo', 'Kyoto', 'Copenhagen'].map(c => (
              <span key={c} style={{ padding: '8px 20px', border: `1px solid rgba(26,58,42,0.2)`, borderRadius: 100, fontSize: 12, color: G, letterSpacing: '0.06em' }}>{c}</span>
            ))}
          </div>
        </Rise>
      </section>

      {/* ── PORTFOLIO HORIZONTAL SCROLL ── */}
      <section id="work" style={{ padding: '0 0 120px' }}>
        <div style={{ padding: '0 72px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <Rise>
            <Tag>Selected Projects</Tag>
            <h2 className="fr" style={{ fontSize: 'clamp(38px, 3.5vw, 58px)', letterSpacing: '-0.025em', color: G, marginTop: 16, lineHeight: 1.05 }}>
              Our portfolio
            </h2>
          </Rise>
          <div style={{ display: 'flex', gap: 10 }}>
            {[-1, 1].map(dir => (
              <button key={dir} onClick={() => scrollGallery(dir)} style={{ width: 52, height: 52, borderRadius: '50%', background: dir === 1 ? G : 'transparent', border: `1px solid ${G}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', color: dir === 1 ? IVRY : G, fontSize: 18 }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = dir === 1 ? G2 : IVRY2 }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = dir === 1 ? G : 'transparent' }}
              >
                {dir === -1 ? '←' : '→'}
              </button>
            ))}
          </div>
        </div>

        <div ref={galleryRef} style={{ display: 'flex', gap: 20, paddingLeft: 72, paddingRight: 72, overflowX: 'auto', scrollSnapType: 'x mandatory' }}>
          {projects.map((p, i) => (
            <Rise key={p.id} d={i * 60} style={{ flexShrink: 0, width: 420, scrollSnapAlign: 'start' }}>
              <div
                style={{ cursor: 'pointer', position: 'relative' }}
                onMouseEnter={() => setActiveProject(p.id)}
                onMouseLeave={() => setActiveProject(null)}
              >
                <div style={{ height: 560, overflow: 'hidden', background: IVRY2, borderRadius: 20, position: 'relative' }}>
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: activeProject === p.id ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.7s cubic-bezier(.22,1,.36,1)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(26,58,42,0.7) 0%, transparent 50%)`, opacity: activeProject === p.id ? 1 : 0, transition: 'opacity 0.4s', borderRadius: 20 }} />
                  <div style={{ position: 'absolute', bottom: 28, left: 28, right: 28, opacity: activeProject === p.id ? 1 : 0, transform: activeProject === p.id ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.4s' }}>
                    <p style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: SAGE, marginBottom: 8 }}>{p.cat}</p>
                    <p className="fr" style={{ fontSize: 22, color: IVRY, fontWeight: 600 }}>{p.name}</p>
                  </div>
                </div>
                <div style={{ padding: '20px 4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 className="fr" style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em', color: G, marginBottom: 4 }}>{p.name}</h3>
                      <p style={{ fontSize: 12, color: '#5a7a65', letterSpacing: '0.04em' }}>{p.loc}</p>
                    </div>
                    <span style={{ fontSize: 12, color: '#8aaa95', letterSpacing: '0.06em' }}>{p.yr}</span>
                  </div>
                </div>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      {/* ── FULL BLEED IMAGE ── */}
      <section style={{ position: 'relative', overflow: 'hidden', height: '75vh', background: IVRY2 }}>
        <img src={I.wide} alt="Modern Scandinavian kitchen" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translateY(${(scrollY - 1800) * 0.1}px)` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,58,42,0.38)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '0 72px' }}>
          <Rise>
            <p style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: SAGE, marginBottom: 20 }}>Our Credo</p>
            <h2 className="fr" style={{ fontSize: 'clamp(36px, 5vw, 72px)', color: IVRY, lineHeight: 1.08, letterSpacing: '-0.025em', maxWidth: 820 }}>
              "A kitchen should ask nothing of you except your presence."
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(247,245,240,0.55)', marginTop: 20 }}>— Alder Interio Studio</p>
          </Rise>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: '140px 72px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '60px 100px', alignItems: 'start' }}>
          <Rise style={{ position: 'sticky', top: 110 }}>
            <Tag>What We Do</Tag>
            <h2 className="fr" style={{ fontSize: 'clamp(38px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.025em', color: G, margin: '24px 0 32px' }}>
              A complete<br />design <em>service</em>.
            </h2>
            <div style={{ borderRadius: 20, overflow: 'hidden', background: IVRY2 }}>
              <img src={I.sink} alt="Kitchen sink with sunflowers" style={{ width: '100%', height: 360, objectFit: 'cover' }} />
            </div>
            <div style={{ background: G, color: IVRY, padding: '28px 32px', borderRadius: 16, marginTop: -40, position: 'relative', zIndex: 1, marginLeft: 32, marginRight: -16 }}>
              <p className="fr" style={{ fontSize: 17, fontStyle: 'italic', lineHeight: 1.5, fontWeight: 300 }}>"Every surface, every fitting, every fixture — designed in relationship to everything else."</p>
            </div>
          </Rise>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { t: 'Spatial Planning',    d: 'We begin with how you move — through light, through routine, through the seasons. Space is planned around life, not the reverse.' },
              { t: 'Material Curation',   d: 'Each material is chosen for how it will look in twenty years. We work with stone, hardwood, metal, ceramic, and glass with equal rigour.' },
              { t: 'Bespoke Joinery',     d: 'All cabinetry is made to order in our partner workshops. No stock sizing. Every millimetre is deliberate.' },
              { t: 'Lighting Architecture', d: 'Layered light from task through accent — shaped to reinforce atmosphere and function at any hour of the day.' },
              { t: 'Full Execution',      d: 'We coordinate every contractor, every delivery, every installation. Principal-led throughout, with zero handoff to a junior team.' },
            ].map(({ t, d }, i) => (
              <Rise key={t} d={i * 70}>
                <div style={{ padding: '40px 0', borderBottom: `1px solid rgba(26,58,42,0.1)`, display: 'flex', gap: 28, alignItems: 'flex-start' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: IVRY2, border: `1px solid rgba(26,58,42,0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <span className="fr" style={{ fontSize: 14, fontWeight: 600, color: GOLD }}>{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="fr" style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.01em', color: G, marginBottom: 10 }}>{t}</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.85, color: '#4a6c57', fontWeight: 300 }}>{d}</p>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" style={{ background: G, padding: '120px 72px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <Rise>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80 }}>
              <div>
                <Tag>How We Work</Tag>
                <h2 className="fr" style={{ fontSize: 'clamp(38px, 3.5vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.025em', color: IVRY, marginTop: 20 }}>
                  The Alder process
                </h2>
              </div>
              <p style={{ fontSize: 14, color: 'rgba(247,245,240,0.45)', maxWidth: 300, textAlign: 'right', lineHeight: 1.7, fontWeight: 300 }}>
                Five stages, no shortcuts, one point of contact from first call to final walkthrough.
              </p>
            </div>
          </Rise>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 2, background: 'rgba(247,245,240,0.06)', borderRadius: 24, overflow: 'hidden' }}>
            {[
              { n: '01', t: 'Discover',  d: 'In-depth listening. We learn how you live before we design anything.' },
              { n: '02', t: 'Conceive',  d: 'A singular material and spatial concept — mood boards, palette, proportion.' },
              { n: '03', t: 'Develop',   d: 'Technical drawings, 3D models, complete specifications. All resolved before build.' },
              { n: '04', t: 'Build',     d: 'Handpicked craftspeople, constant site presence, zero surprises.' },
              { n: '05', t: 'Handover',  d: 'Final walkthrough, full documentation, care guides, ongoing support.' },
            ].map(({ n, t, d }, i) => (
              <Rise key={n} d={i * 80}>
                <div style={{ background: 'rgba(247,245,240,0.04)', padding: '44px 32px', height: '100%' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(247,245,240,0.08)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(247,245,240,0.04)' }}
                  style2={{ transition: 'background 0.25s' }}
                >
                  <div className="fr" style={{ fontSize: 48, fontWeight: 600, color: SAGE, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 28, opacity: 0.6 }}>{n}</div>
                  <div style={{ width: 24, height: 2, background: GOLD, marginBottom: 20 }} />
                  <h3 className="fr" style={{ fontSize: 22, color: IVRY, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 14 }}>{t}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.8, color: 'rgba(247,245,240,0.5)', fontWeight: 300 }}>{d}</p>
                </div>
              </Rise>
            ))}
          </div>

          {/* three images */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 16, marginTop: 40 }}>
            {[I.wood, I.stove, I.dining].map((src, i) => (
              <div key={i} style={{ borderRadius: 16, overflow: 'hidden', background: '#111', height: i === 0 ? 320 : 240 }}>
                <img src={src} alt="Kitchen interior" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75, transition: 'opacity 0.3s, transform 0.6s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.opacity = '1'; (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0.75'; (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '140px 72px', background: IVRY2 }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 120px', alignItems: 'center' }}>
          <Rise>
            <Tag>From Our Clients</Tag>
            <h2 className="fr" style={{ fontSize: 'clamp(38px, 3.5vw, 54px)', lineHeight: 1.1, letterSpacing: '-0.025em', color: G, marginTop: 24, marginBottom: 56 }}>
              Words from<br />those we've<br />designed <em>for</em>.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { q: 'Working with Alder Interio changed how I understand my own home. The kitchen they built is the most considered room I have ever inhabited.', a: 'Ingrid Larssen', r: 'Oslo' },
                { q: "They have a rare gift: they listen more than they speak, and the result is a kitchen that feels entirely like you — but better than you imagined.", a: 'Thomas Bauer', r: 'Vienna' },
              ].map(({ q, a, r }, i) => (
                <Rise key={a} d={i * 120}>
                  <div style={{ background: IVRY, padding: '32px 36px', borderRadius: 20, borderLeft: `3px solid ${SAGE}` }}>
                    <p style={{ fontSize: 15, lineHeight: 1.8, color: '#3d5a47', fontWeight: 300, fontStyle: 'italic', marginBottom: 20 }}>"{q}"</p>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: G, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="fr" style={{ fontSize: 14, color: IVRY, fontWeight: 600 }}>{a[0]}</span>
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: G }}>{a}</p>
                        <p style={{ fontSize: 11, color: SAGE, letterSpacing: '0.06em' }}>{r}</p>
                      </div>
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
          </Rise>

          <Rise d={160}>
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: 24, overflow: 'hidden', background: IVRY }}>
                <img src={I.fridge} alt="Modern kitchen interior" style={{ width: '100%', height: 580, objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', bottom: -28, left: -28, background: GOLD, padding: '24px 32px', borderRadius: 16 }}>
                <p className="fr" style={{ fontSize: 28, fontWeight: 600, color: '#fff', lineHeight: 1 }}>94%</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.72)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 6 }}>Client return rate</p>
              </div>
            </div>
          </Rise>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: '140px 72px', background: IVRY, maxWidth: 1320, margin: '0 auto' }}>
        <Rise>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <Tag>Begin Your Project</Tag>
            <h2 className="fr" style={{ fontSize: 'clamp(44px, 4.5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: G, marginTop: 24, marginBottom: 20 }}>
              Let's design<br />something <em>lasting</em>.
            </h2>
            <p style={{ fontSize: 15, color: '#4a6c57', fontWeight: 300, maxWidth: 460, margin: '0 auto' }}>
              We take on six new projects each year. If you are planning a kitchen, we'd love to hear from you.
            </p>
          </div>
        </Rise>

        <Rise d={100}>
          <div style={{ background: G, borderRadius: 28, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {/* form */}
            <div style={{ padding: '64px 60px' }}>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {[['Your name', 'text', 'Sofia Andersen'], ['Email address', 'email', 'sofia@example.com'], ['City / Country', 'text', 'Copenhagen, Denmark']].map(([l, t, p]) => (
                  <div key={l as string}>
                    <label style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.4)', display: 'block', marginBottom: 10 }}>{l}</label>
                    <input type={t as string} placeholder={p as string} style={{ width: '100%', background: 'rgba(247,245,240,0.07)', border: '1px solid rgba(247,245,240,0.12)', borderRadius: 12, padding: '14px 18px', color: IVRY, fontSize: 14, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none', transition: 'border-color 0.2s' }}
                      onFocus={e => (e.currentTarget.style.borderColor = SAGE)}
                      onBlur={e => (e.currentTarget.style.borderColor = 'rgba(247,245,240,0.12)')}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.4)', display: 'block', marginBottom: 10 }}>About your project</label>
                  <textarea rows={4} placeholder="We're thinking about a complete kitchen transformation..." style={{ width: '100%', background: 'rgba(247,245,240,0.07)', border: '1px solid rgba(247,245,240,0.12)', borderRadius: 12, padding: '14px 18px', color: IVRY, fontSize: 14, fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none', resize: 'none', transition: 'border-color 0.2s' }}
                    onFocus={e => (e.currentTarget.style.borderColor = SAGE)}
                    onBlur={e => (e.currentTarget.style.borderColor = 'rgba(247,245,240,0.12)')}
                  />
                </div>
                <button type="submit" style={{ background: IVRY, color: G, border: 'none', padding: '16px', cursor: 'pointer', fontSize: 13, letterSpacing: '0.06em', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, borderRadius: 12, transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = GOLD)}
                  onMouseLeave={e => (e.currentTarget.style.background = IVRY)}
                >Send enquiry →</button>
              </form>
            </div>

            {/* image + contact info */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img src={I.dining} alt="Kitchen dining area" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
              <div style={{ position: 'absolute', inset: 0, padding: 60, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                  {[['Studio', 'London, United Kingdom'], ['Email', 'hello@alderinterio.com'], ['Phone', '+44 20 7946 0123'], ['Availability', 'Q3 2025 onwards']].map(([k, v]) => (
                    <div key={k as string}>
                      <p style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: SAGE, marginBottom: 6 }}>{k}</p>
                      <p style={{ fontSize: 14, color: IVRY, fontWeight: 300 }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Rise>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: G, padding: '60px 72px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: 60, marginBottom: 60, paddingBottom: 48, borderBottom: '1px solid rgba(247,245,240,0.08)' }}>
            <div>
              <span className="fr" style={{ fontSize: 28, fontWeight: 600, color: IVRY, letterSpacing: '-0.02em' }}>Alder Interio</span>
              <p style={{ fontSize: 14, color: 'rgba(247,245,240,0.4)', marginTop: 16, fontWeight: 300, maxWidth: 340, lineHeight: 1.7 }}>
                Bespoke kitchen interior design. Founded in London, 2006. Working globally by appointment.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 140px)', gap: '12px 48px' }}>
              {[{ h: 'Studio', ls: ['Our Work', 'Services', 'Process', 'About'] }, { h: 'Connect', ls: ['Instagram', 'Pinterest', 'Houzz', 'LinkedIn'] }, { h: 'Legal', ls: ['Privacy', 'Terms', 'Cookies'] }].map(({ h, ls }) => (
                <div key={h}>
                  <p style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: SAGE, marginBottom: 16 }}>{h}</p>
                  {ls.map(l => (
                    <p key={l} style={{ fontSize: 13, color: 'rgba(247,245,240,0.4)', cursor: 'pointer', marginBottom: 10, transition: 'color 0.2s', fontWeight: 300 }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(247,245,240,0.9)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(247,245,240,0.4)')}
                    >{l}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(247,245,240,0.22)', letterSpacing: '0.04em' }}>© 2026 Alder Interio Studio Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
