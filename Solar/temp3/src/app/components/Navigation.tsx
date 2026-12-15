import { Link, useLocation } from 'react-router-dom';
import { Zap, ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Navigation = () => {
  const { totalItems } = useCart();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-white/95 backdrop-blur-2xl border-b border-gray-200 shadow-lg py-1'
        : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28 md:h-32">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-4 hover:opacity-100 transition-all group relative"
          >
            {/* High-Intensity White Glow Background */}
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-28 h-28 bg-white/70 rounded-full blur-[35px] group-hover:bg-white/95 group-hover:blur-[45px] transition-all duration-500" />

            <div className="relative">
              <img
                src="/logo.png"
                alt="Kriish Solar Energy PVT. LTD Logo"
                className="h-24 md:h-28 w-auto object-contain transition-all duration-500 drop-shadow-[0_0_25px_rgba(255,255,255,0.9)] group-hover:scale-110 group-hover:drop-shadow-[0_0_40px_rgba(255,255,255,1)]"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative px-6 py-3 transition-colors group"
              >
                <span
                  className={`relative z-10 font-black uppercase tracking-widest text-[10px] transition-colors ${location.pathname === link.path
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600'
                    : scrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/70 hover:text-white'
                    }`}
                >
                  {link.label}
                </span>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className={`relative p-4 rounded-xl transition-all group ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'
                }`}
            >
              <ShoppingCart className={`w-6 h-6 transition-colors ${scrolled ? 'text-gray-600 group-hover:text-yellow-600' : 'text-white/70 group-hover:text-white'
                }`} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-yellow-500/50"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden p-4 rounded-xl transition-all ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'
                }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={`w-6 h-6 ${scrolled ? 'text-gray-600' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled ? 'text-gray-600' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`block py-4 px-6 rounded transition-all font-semibold ${location.pathname === link.path
                        ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
