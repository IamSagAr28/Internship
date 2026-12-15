import { useState, useEffect } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const destinations = [
    { id: 'destination-australia', label: '🇦🇺 Australia' },
    { id: 'destination-uk', label: '🇬🇧 United Kingdom' },
    { id: 'destination-usa', label: '🇺🇸 United States' },
    { id: 'destination-canada', label: '🇨🇦 Canada' },
    { id: 'destination-ireland', label: '🇮🇪 Ireland' },
    { id: 'destination-newzealand', label: '🇳🇿 New Zealand' },
    { id: 'destination-germany', label: '🇩🇪 Germany' },
  ];

  const services = [
    { id: 'ielts', label: '📝 IELTS Preparation' },
    { id: 'services', label: '🏦 Student Services' },
    { id: 'tools', label: '🔧 Study Tools' },
    { id: 'scholarships', label: '🏆 Scholarships' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'bg-[#0B1B3E] shadow-xl' : 'bg-transparent'
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#E84B1A] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span>📞 1800-890-0123 (Toll Free)</span>
            <span>✉️ info@kiaspireaabroad.com</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => nav('portal')} className="hover:underline">Student Portal</button>
            <span>|</span>
            <button onClick={() => nav('admin')} className="hover:underline">Agent Login</button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => nav('home')}
          className="flex items-center gap-2 flex-shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-[#E84B1A] flex items-center justify-center">
            <span className="text-white font-bold text-lg font-serif">K</span>
          </div>
          <div className="leading-none">
            <div className="text-white font-bold text-lg leading-none tracking-tight">
              ki<span className="text-[#F59E0B]">aspire</span>abroad
            </div>
            <div className="text-white/50 text-[9px] uppercase tracking-widest">Study Abroad Experts</div>
          </div>
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Destinations dropdown */}
          <div
            className="relative nav-item"
            onMouseEnter={() => setActiveDropdown('destinations')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="text-white/90 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1">
              Destinations
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className={`nav-dropdown absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 ${activeDropdown === 'destinations' ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'} transition-all duration-200`}>
              {destinations.map(d => (
                <button key={d.id} onClick={() => nav(d.id)} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#E84B1A] transition-colors font-medium">
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => nav('universities')} className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${currentPage === 'universities' ? 'bg-white/15 text-white' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
            Universities
          </button>
          <button onClick={() => nav('scholarships')} className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${currentPage === 'scholarships' ? 'bg-white/15 text-white' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
            Scholarships
          </button>

          {/* Services dropdown */}
          <div
            className="relative nav-item"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="text-white/90 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1">
              Resources
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className={`nav-dropdown absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 ${activeDropdown === 'services' ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'} transition-all duration-200`}>
              {services.map(s => (
                <button key={s.id} onClick={() => nav(s.id)} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#E84B1A] transition-colors font-medium">
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => nav('blog')} className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${currentPage === 'blog' ? 'bg-white/15 text-white' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
            Blog
          </button>
          <button onClick={() => nav('events')} className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${currentPage === 'events' ? 'bg-white/15 text-white' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
            Events
          </button>
        </div>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button onClick={() => nav('portal')} className="text-white/90 hover:text-white text-sm font-medium px-3 py-2 transition-colors">
            Login
          </button>
          <button
            onClick={() => nav('counselling')}
            className="bg-[#E84B1A] hover:bg-[#d43e10] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-orange-500/30 hover:scale-105"
          >
            Free Counselling
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0B1B3E] border-t border-white/10 px-4 pb-6 pt-2">
          <div className="space-y-1">
            <div className="text-white/50 text-xs uppercase tracking-wider px-3 py-2 mt-2">Destinations</div>
            {destinations.map(d => (
              <button key={d.id} onClick={() => nav(d.id)} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">
                {d.label}
              </button>
            ))}
            <div className="border-t border-white/10 my-2" />
            <button onClick={() => nav('universities')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">🏛️ Universities</button>
            <button onClick={() => nav('scholarships')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">🏆 Scholarships</button>
            <button onClick={() => nav('ielts')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">📝 IELTS Prep</button>
            <button onClick={() => nav('services')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">🏦 Student Services</button>
            <button onClick={() => nav('blog')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">📰 Blog</button>
            <button onClick={() => nav('events')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">📅 Events</button>
            <button onClick={() => nav('tools')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">🔧 Study Tools</button>
            <div className="border-t border-white/10 my-3" />
            <button onClick={() => nav('portal')} className="w-full text-left text-white/80 hover:text-white px-3 py-2.5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">👤 Student Portal</button>
            <button onClick={() => nav('counselling')} className="w-full mt-2 bg-[#E84B1A] text-white font-semibold py-3 rounded-xl text-sm transition-colors hover:bg-[#d43e10]">
              Book Free Counselling Session
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
