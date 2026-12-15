import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/90 backdrop-blur-2xl border-b border-slate-200 py-3 shadow-sm'
        : 'bg-transparent py-5'
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 text-3xl font-black italic tracking-tighter"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-2xl bg-slate-900 p-1.5">
              <img src="/logo.png" alt="Balaji Computers Logo" className="w-full h-full object-contain" />
            </div>
            <span className={isScrolled ? 'text-slate-900' : 'text-white'}>
              BALAJI <span className="text-blue-500">COMPUTERS</span>
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={`text-sm font-black uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-slate-600 hover:text-blue-600' : 'text-gray-200 hover:text-blue-400'
                  }`}
                whileHover={{ y: -2 }}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)' }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-xl ${isScrolled
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white text-black hover:bg-blue-500 hover:text-white'
                }`}
            >
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-3 rounded-xl backdrop-blur-md border transition-all ${isScrolled
              ? 'text-slate-900 bg-slate-100 border-slate-200'
              : 'text-white bg-white/10 border-white/10'
              }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`md:hidden absolute top-full left-0 right-0 backdrop-blur-3xl border-b transition-all ${isScrolled ? 'bg-white/95 border-slate-200 shadow-xl' : 'bg-black/95 border-white/10'
              }`}
          >
            <div className="flex flex-col gap-6 p-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xl font-black uppercase tracking-widest transition-colors ${isScrolled ? 'text-slate-600 hover:text-blue-600' : 'text-gray-400 hover:text-white'
                    }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest">
                Book Repair Now
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
