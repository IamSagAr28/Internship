import { useState } from 'react';
import { Menu, X, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

const STATIC_TOP_ROUTES = new Set([
  '',
  'about',
  'contact',
  'packages',
  'digital-marketing-packages',
  'blog',
  'admin',
  'development',
  'digital-marketing',
  'cyber-security',
  'privacy-policy',
  'thank-you'
]);

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Detect country context dynamically for ANY country (indiana, thailand, malaysia, germany, etc.)
   */
  const getCountryContext = () => {
    const segments = location.pathname.split('/').filter(Boolean);
    if (segments.length === 0) return null;
    const first = segments[0].toLowerCase();
    if (!STATIC_TOP_ROUTES.has(first)) {
      return first;
    }
    return null;
  };

  const countrySlug = getCountryContext();

  /**
   * Return localized paths when in a country context
   */
  const getLinkPath = (service: 'home' | 'development' | 'digital-marketing' | 'packages' | 'cyber-security' | 'blog' | 'contact') => {
    if (countrySlug) {
      if (service === 'home') return `/${countrySlug}`;
      if (service === 'development') return `/${countrySlug}/web-development-company-in-${countrySlug}`;
      if (service === 'digital-marketing') return `/${countrySlug}/digital-marketing-services-in-${countrySlug}`;
      if (service === 'packages') return `/${countrySlug}/packages`;
      if (service === 'cyber-security') return `/cyber-security`;
      if (service === 'blog') return `/blog`;
      if (service === 'contact') return `/contact`;
    }
    
    if (service === 'home') return '/';
    if (service === 'development') return '/development';
    if (service === 'digital-marketing') return '/digital-marketing';
    if (service === 'packages') return '/packages';
    if (service === 'cyber-security') return '/cyber-security';
    if (service === 'blog') return '/blog';
    if (service === 'contact') return '/contact';
    return '/';
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return null;
    if (path === '/development') return 'Development Services';
    if (path === '/digital-marketing') return 'Digital Marketing';
    if (path === '/digital-marketing/seo') return 'SEO Services';
    if (path === '/digital-marketing/smo') return 'SMO Services';
    if (path === '/cyber-security') return 'Cyber Security';
    return null;
  };

  const getBreadcrumbs = () => {
    const path = location.pathname;
    const pathLower = path.toLowerCase();
    
    if (countrySlug) {
      const countryFormatted = countrySlug.charAt(0).toUpperCase() + countrySlug.slice(1).replace(/-/g, ' ');
      if (pathLower.includes('/mobile-app-development')) {
        return [
          { label: countryFormatted, path: `/${countrySlug}` },
          { label: 'Mobile App Development', path: path }
        ];
      }
      if (pathLower.includes('/best-application-development') || pathLower.includes('/application-development')) {
        return [
          { label: countryFormatted, path: `/${countrySlug}` },
          { label: 'Application Development', path: path }
        ];
      }
      if (pathLower.includes('/web-development') || pathLower.includes('/web-dev')) {
        return [
          { label: countryFormatted, path: `/${countrySlug}` },
          { label: 'Web Development', path: path }
        ];
      }
      if (pathLower.includes('/digital-marketing')) {
        return [
          { label: countryFormatted, path: `/${countrySlug}` },
          { label: 'Digital Marketing', path: path }
        ];
      }
      if (pathLower.includes('/seo')) {
        return [
          { label: countryFormatted, path: `/${countrySlug}` },
          { label: 'SEO Services', path: path }
        ];
      }
      return [];
    }

    if (path === '/digital-marketing/seo') {
      return [
        { label: 'Digital Marketing', path: '/digital-marketing' },
        { label: 'SEO Services', path: '/digital-marketing/seo' }
      ];
    }
    if (path === '/digital-marketing/smo') {
      return [
        { label: 'Digital Marketing', path: '/digital-marketing' },
        { label: 'SMO Services', path: '/digital-marketing/smo' }
      ];
    }
    const title = getPageTitle();
    return title ? [{ label: title, path }] : [];
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id) || (id === 'contact' ? document.getElementById('free-consultant') : null);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      const targetPath = countrySlug ? getLinkPath('home') : '/';
      navigate(targetPath);
      setTimeout(() => {
        const el = document.getElementById(id) || (id === 'contact' ? document.getElementById('free-consultant') : null);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    }
    setMobileMenuOpen(false);
  };

  const handleHomeClick = () => {
    if (countrySlug) {
      const isCountryHome = location.pathname.toLowerCase() === `/${countrySlug}`;
      if (isCountryHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(`/${countrySlug}`);
      }
    } else {
      if (location.pathname === '/') {
        scrollToSection('home');
      } else {
        navigate('/');
      }
    }
    setMobileMenuOpen(false);
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/70 to-white/80 backdrop-blur-xl border-b border-gray-200/50"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to={countrySlug ? `/${countrySlug}` : '/'}>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center cursor-pointer"
            >
              <img 
                src={logo} 
                alt="Li-Mat Soft Solutions" 
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button onClick={handleHomeClick} className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/50">
              Home
            </button>
            <Link to={getLinkPath('development')} className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/50">
              Development
            </Link>
            {countrySlug === 'indiana' && (
              <>
                <Link to="/indiana/best-application-development-software-in-indiana" className="px-3 py-2 text-cyan-700 font-medium hover:text-blue-600 transition-colors rounded-lg hover:bg-cyan-50/60 whitespace-nowrap">
                  App Development
                </Link>
                <Link to="/indiana/mobile-app-development-company-in-indiana" className="px-3 py-2 text-blue-700 font-medium hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/60 whitespace-nowrap">
                  Mobile Apps
                </Link>
              </>
            )}
            <Link to={getLinkPath('digital-marketing')} className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/50">
              Digital Marketing
            </Link>
            <Link to={getLinkPath('packages')} className="px-4 py-2 text-purple-700 font-semibold hover:text-purple-900 transition-colors rounded-lg bg-purple-50/60 hover:bg-purple-100/60">
              Packages
            </Link>
            <Link to={getLinkPath('cyber-security')} className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/50">
              Cyber Security
            </Link>
            <Link to={getLinkPath('blog')} className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50/50">
              Blog
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button 
              onClick={() => scrollToSection('contact')}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl overflow-hidden transition-all hover:shadow-lg hover:shadow-blue-500/30 flex items-center gap-2"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Get Free Consultation
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <div className="py-3 border-t border-gray-200/50">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
              {breadcrumbs.map((crumb, index) => (
                <div key={index} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-blue-600 font-medium">{crumb.label}</span>
                  ) : (
                    <Link to={crumb.path} className="text-gray-600 hover:text-blue-600 transition-colors">{crumb.label}</Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-white/95 backdrop-blur-xl border-b border-gray-200/50"></div>
            <div className="relative px-4 py-4 space-y-2">
              <button onClick={handleHomeClick} className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                Home
              </button>
              <Link to={getLinkPath('development')} onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                Development
              </Link>
              {countrySlug === 'indiana' && (
                <>
                  <Link to="/indiana/best-application-development-software-in-indiana" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-cyan-700 font-semibold bg-cyan-50/60 hover:bg-cyan-100/60 rounded-lg transition-colors">
                    App Development
                  </Link>
                  <Link to="/indiana/mobile-app-development-company-in-indiana" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-blue-700 font-semibold bg-blue-50/60 hover:bg-blue-100/60 rounded-lg transition-colors">
                    Mobile App Development
                  </Link>
                </>
              )}
              <Link to={getLinkPath('digital-marketing')} onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                Digital Marketing
              </Link>
              <Link to={getLinkPath('packages')} onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-purple-700 font-bold bg-purple-50 rounded-lg transition-colors">
                Packages
              </Link>
              <Link to={getLinkPath('cyber-security')} onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                Cyber Security
              </Link>
              <Link to={getLinkPath('blog')} onClick={() => setMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                Blog
              </Link>
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <Sparkles className="w-4 h-4" />
                Get Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}