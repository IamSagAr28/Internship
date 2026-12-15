import { useState } from 'react';

type Page = string;

interface HeaderProps {
  currentPage: Page;
  navigate: (page: Page, params?: Record<string, string>) => void;
}

const navItems = [
  { label: 'Destinations', page: 'destinations', hasDropdown: true, children: [
    { label: '🇦🇺 Australia', page: 'destination-detail', params: { id: 'australia' } },
    { label: '🇬🇧 United Kingdom', page: 'destination-detail', params: { id: 'uk' } },
    { label: '🇺🇸 United States', page: 'destination-detail', params: { id: 'usa' } },
    { label: '🇨🇦 Canada', page: 'destination-detail', params: { id: 'canada' } },
    { label: '🇮🇪 Ireland', page: 'destination-detail', params: { id: 'ireland' } },
    { label: '🇳🇿 New Zealand', page: 'destination-detail', params: { id: 'new-zealand' } },
    { label: '🇩🇪 Germany', page: 'destination-detail', params: { id: 'germany' } },
  ]},
  { label: 'Universities', page: 'universities', hasDropdown: false },
  { label: 'Courses', page: 'courses', hasDropdown: false },
  { label: 'Scholarships', page: 'scholarships', hasDropdown: false },
  { label: 'IELTS', page: 'ielts', hasDropdown: false },
  { label: 'Services', page: 'services', hasDropdown: true, children: [
    { label: '💰 Education Loans', page: 'services', params: { tab: 'loans' } },
    { label: '🏠 Accommodation', page: 'services', params: { tab: 'accommodation' } },
    { label: '🏥 Health Insurance', page: 'services', params: { tab: 'insurance' } },
    { label: '💱 Forex & Banking', page: 'services', params: { tab: 'forex' } },
  ]},
  { label: 'Resources', page: 'blog', hasDropdown: true, children: [
    { label: '📝 Blog & Articles', page: 'blog' },
    { label: '📅 Events', page: 'events' },
    { label: '🛠️ Tools', page: 'tools' },
  ]},
];

export default function Header({ currentPage, navigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0b1437] shadow-[0_2px_20px_rgba(0,0,0,0.3)]">
      {/* Top bar */}
      <div className="bg-[#e8a735] text-[#0b1437] text-xs font-medium py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span>📞 1800-102-9898 (Toll Free)</span>
            <span>✉️ info@kiaspireaabroad.com</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('portal')} className="hover:underline">Student Login</button>
            <span>|</span>
            <button onClick={() => navigate('portal')} className="hover:underline">Register Free</button>
            <span>|</span>
            <button onClick={() => navigate('admin')} className="hover:underline">Admin</button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => navigate('home')} className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-[#e8a735] flex items-center justify-center text-[#0b1437] font-black font-display text-lg leading-none">
            ki
          </div>
          <div className="leading-tight">
            <span className="text-white font-display text-xl font-bold">aspire</span>
            <span className="text-[#e8a735] font-display text-xl font-bold">abroad</span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.hasDropdown ? setActiveDropdown(item.label) : null}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => { navigate(item.page); setActiveDropdown(null); }}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded ${
                  currentPage === item.page
                    ? 'text-[#e8a735]'
                    : 'text-white/80 hover:text-[#e8a735]'
                }`}
              >
                {item.label}
                {item.hasDropdown && <span className="ml-1 text-xs opacity-60">▾</span>}
              </button>
              {item.hasDropdown && activeDropdown === item.label && item.children && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-[#0b1437] border border-white/10 rounded-lg shadow-2xl overflow-hidden z-50">
                  {item.children.map((child) => (
                    <button
                      key={child.label}
                      onClick={() => { navigate(child.page, (child as any).params); setActiveDropdown(null); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-white/80 hover:text-[#e8a735] hover:bg-white/5 transition-colors"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => navigate('counselling')}
            className="px-4 py-2 text-sm font-semibold text-[#0b1437] bg-[#e8a735] rounded-lg hover:bg-[#f5c55a] transition-colors"
          >
            Free Counselling
          </button>
          <button
            onClick={() => navigate('portal')}
            className="px-4 py-2 text-sm font-semibold text-white border border-white/30 rounded-lg hover:border-[#e8a735] hover:text-[#e8a735] transition-colors"
          >
            Sign In
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0b1437] border-t border-white/10 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() => { navigate(item.page); setMenuOpen(false); }}
                className="w-full text-left px-6 py-3 text-sm text-white/80 hover:text-[#e8a735] hover:bg-white/5 font-medium"
              >
                {item.label}
              </button>
              {item.hasDropdown && item.children && (
                <div className="pl-4 border-l-2 border-[#e8a735]/30 ml-6">
                  {item.children.map((child) => (
                    <button
                      key={child.label}
                      onClick={() => { navigate(child.page, (child as any).params); setMenuOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-white/60 hover:text-[#e8a735]"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="p-4 border-t border-white/10 flex gap-3">
            <button
              onClick={() => { navigate('counselling'); setMenuOpen(false); }}
              className="flex-1 py-2.5 text-sm font-semibold text-[#0b1437] bg-[#e8a735] rounded-lg"
            >
              Free Counselling
            </button>
            <button
              onClick={() => { navigate('portal'); setMenuOpen(false); }}
              className="flex-1 py-2.5 text-sm font-semibold text-white border border-white/30 rounded-lg"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
