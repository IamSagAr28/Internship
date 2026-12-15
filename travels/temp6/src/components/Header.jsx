import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, Menu, X, Mail, MapPin } from 'lucide-react';
import { useData } from '../context/DataContext';
import './Header.css';

export default function Header() {
  const { settings } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Tour Packages', path: '/packages' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Travel Blog', path: '/blog' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact-us' },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <span>Welcome to</span>
            <strong>{settings?.companyName || 'WorldNest Holidays'}</strong>
            <span>travel agency, need helps for travel guide</span>
            <Link to="/contact-us">Let's Talk</Link>
          </div>
          <div className="top-bar-right">
            <div className="top-bar-item">
              <Mail size={16} />
              <span>{settings?.email || 'worldnestholiday@gmail.com'}</span>
            </div>
            <div className="top-bar-item">
              <Phone size={16} />
              <a href={`tel:${settings?.phonePrimary}`} style={{ color: 'inherit', textDecoration: 'none' }}>{settings?.phonePrimary || '+91 93104 13373'}</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo">
            {!logoError ? (
              <img
                src="/worldnest_logo_7_tropical_palm_globe.png"
                alt="WorldNest Holidays"
                className="logo-image"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="logo-icon">
                <MapPin size={24} />
                <span>WorldNest Holidays</span>
              </div>
            )}
          </Link>

          <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/booking" className="book-now-btn">Book Now</Link>
            <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
