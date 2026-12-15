import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DestinationPage from './pages/DestinationPage';
import UniversitiesPage from './pages/UniversitiesPage';
import ScholarshipsPage from './pages/ScholarshipsPage';
import IELTSPage from './pages/IELTSPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import EventsPage from './pages/EventsPage';
import CounsellingPage from './pages/CounsellingPage';
import PortalPage from './pages/PortalPage';
import AdminPage from './pages/AdminPage';
import ToolsPage from './pages/ToolsPage';

export default function App() {
  const [page, setPage] = useState('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const navigate = (p: string) => {
    setPage(p);
  };

  // Determine country for destination pages
  const destinationCountry = page.startsWith('destination-') ? page.replace('destination-', '') : '';

  // No Navbar/Footer for admin
  const isAdmin = page === 'admin';
  const isPortal = page === 'portal';

  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      {!isAdmin && <Navbar currentPage={page} onNavigate={navigate} />}

      <main>
        {page === 'home' && <Home onNavigate={navigate} />}

        {page.startsWith('destination-') && (
          <DestinationPage countryId={destinationCountry} onNavigate={navigate} />
        )}

        {page === 'universities' && <UniversitiesPage onNavigate={navigate} />}
        {page === 'scholarships' && <ScholarshipsPage onNavigate={navigate} />}
        {page === 'ielts' && <IELTSPage onNavigate={navigate} />}
        {page === 'services' && <ServicesPage onNavigate={navigate} />}
        {page === 'blog' && <BlogPage onNavigate={navigate} />}
        {page === 'events' && <EventsPage onNavigate={navigate} />}
        {page === 'counselling' && <CounsellingPage onNavigate={navigate} />}
        {page === 'portal' && <PortalPage onNavigate={navigate} />}
        {page === 'admin' && <AdminPage />}
        {page === 'tools' && <ToolsPage onNavigate={navigate} />}
      </main>

      {!isAdmin && <Footer onNavigate={navigate} />}
    </div>
  );
}
