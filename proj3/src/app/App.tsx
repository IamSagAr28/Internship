import { BrowserRouter, Routes, Route, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CyberServices as Services } from './components/CyberServices';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { FloatingCTA } from './components/FloatingCTA';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { MobileAppDevelopmentPage } from './pages/MobileAppDevelopmentPage';
import { MLAIDevelopmentPage } from './pages/MLAIDevelopmentPage';
import { IOTDevelopmentPage } from './pages/IOTDevelopmentPage';
import { DigitalMarketingPage } from './pages/DigitalMarketingPage';
import { CyberSecurityPage } from './pages/CyberSecurityPage';
import SEOServicesPage from './pages/SEOServicesPage';
import SMOServicesPage from './pages/SMOServicesPage';
import AboutUsPage from './pages/AboutUsPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AdminPage } from './pages/AdminPage';
import DynamicCountryPage from './pages/country/DynamicCountryPage';
import DynamicCountryWebDevPage from './pages/country/DynamicCountryWebDevPage';
import DynamicCountryDigitalMarketingPage from './pages/country/DynamicCountryDigitalMarketingPage';
import DynamicCountrySEOPage from './pages/country/DynamicCountrySEOPage';
import IndianaApplicationDevelopmentPage from './pages/country/IndianaApplicationDevelopmentPage';
import IndianaMobileAppDevelopmentPage from './pages/country/IndianaMobileAppDevelopmentPage';
import ThankYouPage from './pages/ThankYouPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DigitalMarketingPackagesPage from './pages/DigitalMarketingPackagesPage';
import PackageDetailPage from './pages/PackageDetailPage';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <CaseStudies />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingCTA />
    </div>
  );
}

/**
 * Universal dispatcher for any country sub-page URL pattern
 * e.g. /germany/web-development-company-in-germany, /germany/digital-marketing, /germany/seo, etc.
 */
function CountrySubPageDispatcher() {
  const { countrySlug, serviceSlug } = useParams<{ countrySlug?: string; serviceSlug?: string }>();
  const slug = decodeURIComponent(countrySlug || 'indiana').toLowerCase().trim();
  const rawService = decodeURIComponent(serviceSlug || '').toLowerCase().trim();
  const normalized = rawService.replace(/[\s_]+/g, '-');

  if (
    normalized.includes('mobile-app-development') ||
    normalized.includes('mobile-app')
  ) {
    return <IndianaMobileAppDevelopmentPage />;
  }

  if (
    normalized.includes('application-development') ||
    normalized.includes('app-development') ||
    normalized.includes('application-dev') ||
    normalized.includes('app-dev') ||
    normalized.includes('application-software') ||
    normalized.includes('best-application-development')
  ) {
    return <IndianaApplicationDevelopmentPage />;
  }

  if (
    normalized.includes('web-dev') ||
    normalized.includes('web-development') ||
    normalized.includes('website') ||
    normalized === 'web'
  ) {
    return <DynamicCountryWebDevPage slug={slug} />;
  }

  if (
    normalized.includes('digital-marketing') ||
    normalized.includes('marketing') ||
    normalized.includes('social-media') ||
    normalized.includes('smo') ||
    normalized === 'dm'
  ) {
    return <DynamicCountryDigitalMarketingPage slug={slug} />;
  }

  if (
    normalized.includes('seo') ||
    normalized.includes('search-engine')
  ) {
    return <DynamicCountrySEOPage slug={slug} />;
  }

  if (normalized.includes('thank-you') || normalized.includes('thankyou')) {
    return <ThankYouPage />;
  }

  if (normalized.includes('privacy-policy') || normalized.includes('privacy')) {
    return <PrivacyPolicyPage />;
  }

  if (normalized.includes('package') || normalized.includes('pricing')) {
    return <DigitalMarketingPackagesPage />;
  }

  // Fallback to main dynamic country page
  return <DynamicCountryPage slug={slug} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnNavigate />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/packages" element={<DigitalMarketingPackagesPage />} />
        <Route path="/packages/:planSlug" element={<PackageDetailPage />} />
        <Route path="/digital-marketing-packages" element={<DigitalMarketingPackagesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/development" element={<DevelopmentPage />} />
        <Route path="/development/web" element={<WebDevelopmentPage />} />
        <Route path="/development/mobile" element={<MobileAppDevelopmentPage />} />
        <Route path="/development/ml-ai" element={<MLAIDevelopmentPage />} />
        <Route path="/development/iot" element={<IOTDevelopmentPage />} />
        <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
        <Route path="/digital-marketing/seo" element={<SEOServicesPage />} />
        <Route path="/digital-marketing/smo" element={<SMOServicesPage />} />
        <Route path="/cyber-security" element={<CyberSecurityPage />} />

        {/* Global Thank You & Privacy Policy */}
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/thank-you.html" element={<ThankYouPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/privacy-policy.html" element={<PrivacyPolicyPage />} />

        {/* Country-specific packages routes */}
        <Route path="/:countrySlug/packages" element={<DigitalMarketingPackagesPage />} />
        <Route path="/:countrySlug/packages/:planSlug" element={<PackageDetailPage />} />
        <Route path="/:countrySlug/digital-marketing-packages" element={<DigitalMarketingPackagesPage />} />

        {/* Indiana Dedicated Application & Mobile App Development Pages */}
        <Route path="/indiana/mobile-app-development-company-in-indiana" element={<IndianaMobileAppDevelopmentPage />} />
        <Route path="/Indiana/mobile-app-development-company-in-indiana" element={<IndianaMobileAppDevelopmentPage />} />
        <Route path="/indiana/best-application-development-software-in-indiana" element={<IndianaApplicationDevelopmentPage />} />
        <Route path="/Indiana/best-application-development-software-in-indiana" element={<IndianaApplicationDevelopmentPage />} />

        {/* Dynamic Country Sub-Pages (Web Dev, Digital Marketing, SEO, Thank You, Privacy) for ANY country */}
        <Route path="/:countrySlug/:serviceSlug" element={<CountrySubPageDispatcher />} />

        {/* Dynamic Country Main Landing Page for any country (e.g. /indiana, /thailand, /malaysia, /germany, etc.) */}
        <Route path="/:countrySlug" element={<DynamicCountryPage />} />
        <Route path="/country/:countrySlug" element={<DynamicCountryPage />} />
      </Routes>
    </BrowserRouter>
  );
}