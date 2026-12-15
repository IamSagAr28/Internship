import { Menu, ShoppingCart, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: string, path?: string) => {
    if (path) {
      // Navigate to a specific page
      window.location.href = path;
    } else if (!isHomePage) {
      // If not on home page, navigate to home page with hash
      window.location.href = `/#${item}`;
    } else {
      // If on home page, smooth scroll to section
      const element = document.getElementById(item);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'Shop', path: '/shop' },
    { label: 'Categories', path: '/categories' },
    { label: 'About', path: '/about' },
    { label: 'Contact', section: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
      ? 'glass backdrop-blur-xl border-b border-white/20 shadow-lg'
      : 'bg-transparent border-b border-white/10'
      }`}>
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative bg-white rounded-xl p-2 shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300 group-hover:scale-110">
                <img
                  src="/logo.png"
                  alt="Vriksa Logo"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'gradient-text' : 'text-white drop-shadow-lg'
                }`}>
                Vriksa
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.section || '', item.path)}
                className={`px-5 py-2.5 font-medium transition-all duration-300 rounded-xl relative group ${scrolled
                  ? 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                  : 'text-white hover:bg-white/10 drop-shadow-lg'
                  }`}
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-600 to-green-600 group-hover:w-3/4 transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className={`relative p-3 rounded-xl transition-all duration-300 group ${scrolled ? 'hover:bg-emerald-50' : 'hover:bg-white/10'
              }`}>
              <ShoppingCart className={`w-5 h-5 transition-colors ${scrolled ? 'text-gray-700 group-hover:text-emerald-600' : 'text-white'
                }`} />
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-emerald-600 to-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-lg">
                0
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              className={`md:hidden p-3 rounded-xl transition-all duration-300 ${scrolled ? 'hover:bg-emerald-50' : 'hover:bg-white/10'
                }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={`w-6 h-6 ${scrolled ? 'text-gray-700' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled ? 'text-gray-700' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-white/20 space-y-2 animate-fadeInUp">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.section || '', item.path)}
                className={`block w-full text-left px-4 py-3 font-medium transition-all duration-300 rounded-xl ${scrolled
                  ? 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                  : 'text-white hover:bg-white/10'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
