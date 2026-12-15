import { testimonials, counsellors, offices, stats } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function About({ navigate }: Props) {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=1600&h=600&fit=crop" alt="Team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0b1437]/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-5">About <span className="italic text-[#e8a735]">KiAspireAbroad</span></h1>
          <p className="text-white/70 text-lg max-w-2xl">Founded in 2007, we've been India's most trusted partner in international education for over 18 years — helping students turn global dreams into reality.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">Our Mission</p>
            <h2 className="font-display text-4xl text-[#0b1437] font-bold mb-5">Democratizing Access to World-Class Education</h2>
            <p className="text-[#0b1437]/60 leading-relaxed mb-4">At KiAspireAbroad, we believe that talent knows no borders. Our mission is to remove the barriers between ambitious Indian students and the world's finest universities through expert guidance, transparent processes, and genuine support.</p>
            <p className="text-[#0b1437]/60 leading-relaxed">We don't just help students get admissions — we help them build careers, expand worldviews, and create the lives they aspire to live.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center card-hover border border-gray-100">
                <div className="font-display text-3xl text-[#e8a735] font-bold mb-1">{s.value}</div>
                <div className="text-[#0b1437]/60 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our values */}
      <section className="py-16 bg-[#0b1437]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl text-white font-bold">Our <span className="italic text-[#e8a735]">Values</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🎯', title: 'Student-First', desc: 'Every decision we make is guided by what\'s best for the student, not commission or quotas.' },
              { icon: '🔍', title: 'Transparency', desc: 'No hidden fees, no misleading advice. We tell you the truth about your profile and chances.' },
              { icon: '🌐', title: 'Global Expertise', desc: 'Our team has studied and worked across 15+ countries. We know these systems from the inside.' },
              { icon: '💡', title: 'Innovation', desc: 'We constantly update our knowledge of visa changes, intake deadlines, and new opportunities.' },
            ].map(v => (
              <div key={v.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display text-white text-xl font-bold mb-2">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">Expert Counsellors</p>
            <h2 className="font-display text-4xl text-[#0b1437] font-bold">Meet Our <span className="italic">Team</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {counsellors.map(c => (
              <div key={c.id} className="text-center card-hover">
                <div className="relative mb-4 mx-auto w-32 h-32">
                  <img src={c.image} alt={c.name} className="w-full h-full rounded-2xl object-cover" />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#e8a735] rounded-full flex items-center justify-center text-[#0b1437] text-xs font-bold">
                    {c.rating}
                  </div>
                </div>
                <h3 className="font-display text-[#0b1437] font-bold text-lg">{c.name}</h3>
                <p className="text-[#e8a735] text-sm font-medium">{c.specialization}</p>
                <p className="text-[#0b1437]/50 text-xs mt-1">{c.experience} experience · {c.students.toLocaleString()} students</p>
                <div className="flex justify-center gap-1 mt-2">
                  {c.languages.map(lang => (
                    <span key={lang} className="text-xs bg-[#f5f0e8] text-[#0b1437] px-2 py-0.5 rounded-full">{lang}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl text-[#0b1437] font-bold">Student <span className="italic">Stories</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-3">
                  {Array(5).fill(0).map((_, i) => <span key={i} className="text-[#e8a735] text-sm">★</span>)}
                </div>
                <p className="text-[#0b1437]/70 text-sm italic mb-4">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-[#0b1437] text-sm">{t.name}</div>
                    <div className="text-[#0b1437]/50 text-xs">{t.course} · {t.country}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal pages info */}
      <section className="py-12 bg-[#0b1437]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-white/40 text-sm">
            {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'GDPR Compliance', 'Disclaimer', 'Sitemap'].map(link => (
              <button key={link} className="hover:text-[#e8a735] transition-colors">{link}</button>
            ))}
          </div>
          <p className="mt-6 text-white/20 text-xs">KiAspireAbroad Pvt. Ltd. · CIN: U80904MH2007PTC172634 · IATA No: 14-4-5630 · ISO 9001:2015 Certified</p>
        </div>
      </section>
    </div>
  );
}
