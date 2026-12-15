interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1B3E] text-white">
      {/* Newsletter strip */}
      <div className="bg-[#E84B1A]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-lg">Get Study Abroad Updates in Your Inbox</div>
            <div className="text-white/80 text-sm mt-0.5">Scholarships, deadlines, events, and expert tips — delivered weekly.</div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 px-4 py-2.5 rounded-lg text-[#0B1B3E] text-sm font-medium placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-white/30"
            />
            <button className="bg-[#0B1B3E] hover:bg-[#1A3A6E] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <button onClick={() => nav('home')} className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#E84B1A] flex items-center justify-center">
                <span className="text-white font-bold text-xl font-serif">K</span>
              </div>
              <div>
                <div className="font-bold text-xl">ki<span className="text-[#F59E0B]">aspire</span>abroad</div>
                <div className="text-white/40 text-[9px] uppercase tracking-widest">Study Abroad Experts</div>
              </div>
            </button>
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-xs">
              India's trusted study abroad consultancy since 2006. We've helped 45,000+ students build international careers across 12 countries.
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((s, i) => {
                const icons = ['f', 'X', '📷', 'in', '▶'];
                return (
                  <a key={s} href="#" aria-label={s} className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E84B1A] flex items-center justify-center text-xs font-bold transition-colors">
                    {icons[i]}
                  </a>
                );
              })}
            </div>
            <div className="mt-5 space-y-2 text-sm text-white/60">
              <div>📞 1800-890-0123 (Toll Free)</div>
              <div>✉️ info@kiaspireaabroad.com</div>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-4">Destinations</div>
            <ul className="space-y-2.5">
              {[['destination-australia', '🇦🇺 Australia'], ['destination-uk', '🇬🇧 United Kingdom'], ['destination-usa', '🇺🇸 United States'], ['destination-canada', '🇨🇦 Canada'], ['destination-ireland', '🇮🇪 Ireland'], ['destination-newzealand', '🇳🇿 New Zealand'], ['destination-germany', '🇩🇪 Germany']].map(([page, label]) => (
                <li key={page}>
                  <button onClick={() => nav(page)} className="text-white/60 hover:text-white text-sm transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-4">Services</div>
            <ul className="space-y-2.5">
              {[['counselling', 'Free Counselling'], ['universities', 'University Search'], ['scholarships', 'Scholarships'], ['ielts', 'IELTS Preparation'], ['services', 'Education Loans'], ['services', 'Accommodation'], ['tools', 'Study Tools'], ['events', 'Events & Fairs']].map(([page, label], i) => (
                <li key={i}>
                  <button onClick={() => nav(page)} className="text-white/60 hover:text-white text-sm transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-4">Company</div>
            <ul className="space-y-2.5">
              {[['home', 'About Us'], ['counselling', 'Our Counsellors'], ['blog', 'Blog & Resources'], ['events', 'Events'], ['portal', 'Student Portal'], ['admin', 'Partner Portal'], ['home', 'Office Locations'], ['home', 'Careers']].map(([page, label], i) => (
                <li key={i}>
                  <button onClick={() => nav(page)} className="text-white/60 hover:text-white text-sm transition-colors">{label}</button>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-3">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {['AIRC', 'ICEF', 'AAERI', 'QS'].map(cert => (
                  <span key={cert} className="px-2 py-1 bg-white/10 text-white/70 text-xs rounded font-medium">{cert}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <div>© 2024 kiaspireaabroad. All rights reserved.</div>
          <div className="flex gap-4">
            <button className="hover:text-white/70 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/70 transition-colors">Terms of Service</button>
            <button className="hover:text-white/70 transition-colors">Cookie Preferences</button>
            <button className="hover:text-white/70 transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
