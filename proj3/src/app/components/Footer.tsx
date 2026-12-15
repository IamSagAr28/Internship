import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube, ChevronRight, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CountryPageData } from '../types/countryPage';
import { CountryPageService } from '../services/countryPageService';

export function Footer() {
  const location = useLocation();
  const [countries, setCountries] = useState<CountryPageData[]>([]);

  useEffect(() => {
    const loadCountries = () => {
      CountryPageService.getAllPages()
        .then(pages => {
          if (pages && pages.length > 0) {
            setCountries(pages);
          }
        })
        .catch(err => console.warn('Error loading countries for footer:', err));
    };

    loadCountries();

    const handleUpdate = () => {
      loadCountries();
    };

    window.addEventListener('country_pages_updated', handleUpdate);
    return () => {
      window.removeEventListener('country_pages_updated', handleUpdate);
    };
  }, []);

  const isCountryPage = countries.some(c => 
    location.pathname.toLowerCase().includes(c.slug.toLowerCase())
  ) || ['thailand', 'indiana', 'malaysia'].some(country => 
    location.pathname.toLowerCase().includes(country)
  );

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-gray-300 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 text-white px-4 py-2.5 rounded-xl shadow-lg">
                  <span className="font-bold text-lg">Li-Mat</span>
                </div>
              </div>
              <div>
                <span className="text-white font-semibold">Soft Solutions</span>
                <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></div>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted IT partner for software development and digital marketing excellence. 
              Building digital solutions that drive real business growth.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=100063951045722" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:border-cyan-500/50 transition-all">
                <Facebook className="w-5 h-5 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a href="https://twitter.com/solutions_limat" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:border-blue-500/50 transition-all">
                <Twitter className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
              </a>
              <a href="https://www.linkedin.com/company/limatsoft/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:border-blue-500/50 transition-all">
                <Linkedin className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
              </a>
              <a href="https://www.instagram.com/limatsoftsolutions/" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:border-pink-500/50 transition-all">
                <Instagram className="w-5 h-5 group-hover:text-pink-400 transition-colors" />
              </a>
              <a href="https://www.youtube.com/watch?v=Smhifg50Dpo" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/10 hover:border-red-500/50 transition-all">
                <Youtube className="w-5 h-5 group-hover:text-red-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Development Services */}
          <div>
            <h4 className="text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></div>
              Development Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/development/web" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/development/mobile" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/indiana/best-application-development-software-in-indiana" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Application Development (Indiana)
                </Link>
              </li>
              <li>
                <Link to="/development" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Custom Software
                </Link>
              </li>
              <li>
                <Link to="/development/ml-ai" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  AI & ML Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketing Services */}
          <div>
            <h4 className="text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
              Marketing Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/digital-marketing/seo" className="group flex items-center gap-2 hover:text-purple-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  SEO Optimization
                </Link>
              </li>
              <li>
                <Link to="/digital-marketing/smo" className="group flex items-center gap-2 hover:text-purple-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link to="/digital-marketing" className="group flex items-center gap-2 hover:text-purple-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/packages" className="group flex items-center gap-2 text-fuchsia-400 font-semibold hover:text-fuchsia-300 transition-colors">
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform text-yellow-300" />
                  Digital Marketing Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations (Dynamically populated from Country CMS) */}
          <div>
            <h4 className="text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></div>
              Locations
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/indiana" className="group flex items-center gap-1.5 text-white hover:text-cyan-400 transition-colors font-medium">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Indiana, USA
                </Link>
              </li>
              <li className="pl-5">
                <Link to="/indiana/mobile-app-development-company-in-indiana" className="group flex items-center gap-1.5 text-gray-300 hover:text-cyan-400 transition-colors text-xs">
                  <ChevronRight className="w-3 h-3 text-cyan-400" />
                  Mobile App Dev Indiana
                </Link>
              </li>
              <li className="pl-5">
                <Link to="/indiana/best-application-development-software-in-indiana" className="group flex items-center gap-1.5 text-gray-300 hover:text-cyan-400 transition-colors text-xs">
                  <ChevronRight className="w-3 h-3 text-cyan-400" />
                  App Development Indiana
                </Link>
              </li>
              <li className="pl-5">
                <Link to="/indiana/web-development-company-in-indiana" className="group flex items-center gap-1.5 text-gray-300 hover:text-cyan-400 transition-colors text-xs">
                  <ChevronRight className="w-3 h-3 text-cyan-400" />
                  Web Development Indiana
                </Link>
              </li>
              <li>
                <Link to="/thailand" className="group flex items-center gap-1.5 text-white hover:text-cyan-400 transition-colors font-medium">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Thailand
                </Link>
              </li>
              <li>
                <Link to="/malaysia" className="group flex items-center gap-1.5 text-white hover:text-cyan-400 transition-colors font-medium">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Malaysia
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></div>
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('case-studies')} className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Case Studies
                </button>
              </li>
              <li>
                <Link to="/about" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  About
                </Link>
              </li>
              <li>
                <Link to="/blog" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Blog
                </Link>
              </li>
              {!isCountryPage && (
                <li>
                  <Link to="/contact" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    Contact
                  </Link>
                </li>
              )}
              <li>
                <Link to="/privacy-policy" className="group flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center">
              Copyright © 2026 All Rights Reserved By Li-Mat SOFT SOLUTIONS
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link to="/privacy-policy" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}