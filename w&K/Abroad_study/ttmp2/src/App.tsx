import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Universities from './pages/Universities';
import Courses from './pages/Courses';
import Scholarships from './pages/Scholarships';
import IELTS from './pages/IELTS';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Events from './pages/Events';
import Counselling from './pages/Counselling';
import Tools from './pages/Tools';
import Portal from './pages/Portal';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';

type Page = 'home' | 'destinations' | 'destination-detail' | 'universities' | 'courses' | 'scholarships' | 'ielts' | 'services' | 'blog' | 'events' | 'counselling' | 'tools' | 'portal' | 'admin' | 'about' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageParams, setPageParams] = useState<Record<string, string>>({});

  const navigate = (page: string, params?: Record<string, string>) => {
    setCurrentPage(page as Page);
    setPageParams(params || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const noFooterPages: Page[] = [];

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home navigate={navigate} />;
      case 'destinations': return <Destinations navigate={navigate} />;
      case 'destination-detail': return <DestinationDetail navigate={navigate} params={pageParams} />;
      case 'universities': return <Universities navigate={navigate} />;
      case 'courses': return <Courses navigate={navigate} />;
      case 'scholarships': return <Scholarships navigate={navigate} />;
      case 'ielts': return <IELTS navigate={navigate} />;
      case 'services': return <Services navigate={navigate} />;
      case 'blog': return <Blog navigate={navigate} />;
      case 'events': return <Events navigate={navigate} />;
      case 'counselling': return <Counselling navigate={navigate} />;
      case 'tools': return <Tools navigate={navigate} />;
      case 'portal': return <Portal navigate={navigate} />;
      case 'admin': return <Admin navigate={navigate} />;
      case 'about': return <About navigate={navigate} />;
      case 'contact': return <Contact navigate={navigate} />;
      default: return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf7]">
      <Header currentPage={currentPage} navigate={navigate} />
      <main>
        {renderPage()}
      </main>
      {!noFooterPages.includes(currentPage) && (
        <Footer navigate={navigate} />
      )}
    </div>
  );
}
