import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Roadmap from './components/Roadmap';
import TopicView from './components/TopicView';
import RevisionPanel from './components/RevisionPanel';
import SearchOverlay from './components/SearchOverlay';
import { modules } from './data/modules';
import { BookMarked, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('roadmap');
  const [activeModuleId, setActiveModuleId] = useState('module1');
  const [searchOpen, setSearchOpen] = useState(false);
  
  // Load bookmarks & completion lists from localStorage
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('cn-bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('cn-completed');
    return saved ? JSON.parse(saved) : {};
  });

  // Synchronize state values
  useEffect(() => {
    localStorage.setItem('cn-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('cn-completed', JSON.stringify(completed));
  }, [completed]);

  const activeModule = modules.find(m => m.id === activeModuleId) || modules[0];

  const handleSelectModule = (id) => {
    setActiveModuleId(id);
    setCurrentTab('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (moduleId, sectionId) => {
    setActiveModuleId(moduleId);
    setCurrentTab('topic');
    // Scroll a bit down to match content box if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleBookmark = (id) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleComplete = (id) => {
    setCompleted(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleNextModule = () => {
    const currentIndex = modules.findIndex(m => m.id === activeModuleId);
    if (currentIndex < modules.length - 1) {
      setActiveModuleId(modules[currentIndex + 1].id);
    } else {
      // Loop back to start
      setActiveModuleId(modules[0].id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevModule = () => {
    const currentIndex = modules.findIndex(m => m.id === activeModuleId);
    if (currentIndex > 0) {
      setActiveModuleId(modules[currentIndex - 1].id);
    } else {
      // Loop to end
      setActiveModuleId(modules[modules.length - 1].id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render Bookmarked Topics View
  const renderBookmarksView = () => {
    const bookmarkedModules = modules.filter(m => bookmarks.includes(m.id));

    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-panel" style={{
          padding: '1.5rem',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}>
          <BookMarked size={20} style={{ color: 'var(--color-purple)' }} />
          <div>
            <h2 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
              Your Bookmarked Topics
            </h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Quick access list of topics you flagged for manual revisit before SDE placements.
            </p>
          </div>
        </div>

        {bookmarkedModules.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.25rem',
          }}>
            {bookmarkedModules.map((mod) => (
              <div 
                key={mod.id}
                className="glass-panel"
                style={{
                  padding: '1.5rem',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                }}
                onClick={() => handleSelectModule(mod.id)}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-purple)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
              >
                <div>
                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.05rem',
                    color: 'var(--text-primary)',
                    fontWeight: 700,
                  }}>{mod.title}</h4>
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.25rem',
                  }}>{mod.sections.intro.content.replace(/\*\*/g, '').substring(0, 100)}...</p>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(0,0,0,0.04)',
                  paddingTop: '0.75rem',
                }}>
                  <span className={`badge badge-${mod.difficulty.toLowerCase()}`}>{mod.difficulty}</span>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-purple)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.2rem',
                    fontWeight: 600,
                  }}>
                    Revise Now <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{
            padding: '3rem 1.5rem',
            textAlign: 'center',
            borderRadius: '20px',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-heading)',
          }}>
            You have not bookmarked any topics yet. Click the bookmark icon next to any topic title to save it.
          </div>
        )}
      </div>
    );
  };

  const renderActiveTab = () => {
    switch (currentTab) {
      case 'roadmap':
        return (
          <Roadmap 
            modules={modules}
            completedList={completed}
            bookmarksList={bookmarks}
            onSelectModule={handleSelectModule}
            toggleBookmark={toggleBookmark}
          />
        );
      case 'topic':
        return (
          <TopicView 
            module={activeModule}
            isCompleted={!!completed[activeModule.id]}
            isBookmarked={bookmarks.includes(activeModule.id)}
            toggleComplete={() => toggleComplete(activeModule.id)}
            toggleBookmark={() => toggleBookmark(activeModule.id)}
            onNextModule={handleNextModule}
            onPrevModule={handlePrevModule}
          />
        );
      case 'revision':
        return <RevisionPanel />;
      case 'bookmarks':
        return renderBookmarksView();
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onSearchClick={() => setSearchOpen(true)}
        bookmarksCount={bookmarks.length}
      />
      
      <main className="main-content">
        {renderActiveTab()}
      </main>

      {/* Global Search Overlay */}
      {searchOpen && (
        <SearchOverlay 
          onClose={() => setSearchOpen(false)}
          onSelectResult={handleSelectSearchResult}
        />
      )}
    </div>
  );
}
