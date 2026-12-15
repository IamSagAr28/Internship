import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOMeta from './components/SEOMeta';
import { DataProvider } from './context/DataContext';
import './App.css';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Destinations from './pages/Destinations';
import Blog from './pages/Blog';
import SEODashboard from './pages/SEODashboard';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// Scroll Reveal Animation Hook
function useScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
      revealElements.forEach(el => observer.observe(el));
    }, 100);

    const fallbackTimer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.scroll-reveal:not(.revealed), .scroll-reveal-left:not(.revealed), .scroll-reveal-right:not(.revealed)');
      revealElements.forEach(el => el.classList.add('revealed'));
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallbackTimer);
      const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, [location]);
}

function ScrollRevealWrapper({ children }) {
  useScrollReveal();
  return <>{children}</>;
}

function MainLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAdminRoute && <Header />}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Navigate to="/about-us" replace />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/domestic-packages" element={<Packages categoryOverride="Domestic" />} />
          <Route path="/international-packages" element={<Packages categoryOverride="International" />} />
          <Route path="/honeymoon-packages" element={<Packages categoryOverride="Honeymoon" />} />
          <Route path="/family-packages" element={<Packages categoryOverride="Family" />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/seo-dashboard" element={<SEODashboard />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}

      {/* Floating WhatsApp Button */}
      {!isAdminRoute && (
        <a
          href="https://wa.me/919310413373"
          className="floating-whatsapp animate-float"
          target="_blank"
          rel="noreferrer"
          title="Chat with us"
        >
          <MessageCircle size={28} />
        </a>
      )}
    </div>
  );
}

function App() {
  return (
    <DataProvider>
      <Router>
        <ScrollToTop />
        <SEOMeta />
        <ScrollRevealWrapper>
          <MainLayout />
        </ScrollRevealWrapper>
      </Router>
    </DataProvider>
  );
}

export default App;
