import React from 'react';
import { Search, BookMarked, Sun, Moon } from 'lucide-react';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  onSearchClick, 
  bookmarksCount, 
  isDarkMode, 
  setIsDarkMode 
}) {
  return (
    <nav className="glass-panel" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0.85rem 1.5rem',
      borderRadius: '0 0 20px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
    }}>
      {/* Brand logo */}
      <div 
        onClick={() => setCurrentTab('roadmap')} 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          cursor: 'pointer',
        }}
      >
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, var(--color-cyan) 0%, var(--color-purple) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: '1rem',
          color: 'white',
        }}>
          CN
        </div>
        <span style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 750,
          fontSize: '1.1rem',
          background: 'linear-gradient(to right, #ffffff, var(--text-secondary))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em',
        }}>
          CN Interview Mastery
        </span>
      </div>

      {/* Center Links */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        <button 
          onClick={() => setCurrentTab('roadmap')}
          className={`btn-secondary ${currentTab === 'roadmap' || currentTab === 'topic' ? 'active-tab' : ''}`}
          style={{
            padding: '0.5rem 0.95rem',
            fontSize: '0.85rem',
            borderRadius: '10px',
            backgroundColor: currentTab === 'roadmap' ? 'rgba(255,255,255,0.08)' : 'transparent',
            borderColor: currentTab === 'roadmap' ? 'var(--color-cyan)' : 'transparent',
          }}
        >
          Interview Roadmap
        </button>
        <button 
          onClick={() => setCurrentTab('revision')}
          className={`btn-secondary ${currentTab === 'revision' ? 'active-tab' : ''}`}
          style={{
            padding: '0.5rem 0.95rem',
            fontSize: '0.85rem',
            borderRadius: '10px',
            backgroundColor: currentTab === 'revision' ? 'rgba(255,255,255,0.08)' : 'transparent',
            borderColor: currentTab === 'revision' ? 'var(--color-cyan)' : 'transparent',
          }}
        >
          Revision Panel
        </button>
      </div>

      {/* Right controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
      }}>
        {/* Search */}
        <button 
          onClick={onSearchClick}
          className="btn-secondary"
          style={{
            padding: '0.5rem',
            borderRadius: '10px',
          }}
          title="Search Topics"
        >
          <Search size={16} />
        </button>

        {/* Bookmarks */}
        <button 
          onClick={() => setCurrentTab('bookmarks')}
          className="btn-secondary"
          style={{
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            borderColor: currentTab === 'bookmarks' ? 'var(--color-purple)' : 'var(--border-color)',
            backgroundColor: currentTab === 'bookmarks' ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
          }}
          title="Bookmarks"
        >
          <BookMarked size={16} style={{ color: bookmarksCount > 0 ? 'var(--color-purple)' : 'inherit' }} />
          {bookmarksCount > 0 && (
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              backgroundColor: 'var(--color-purple)',
              color: 'white',
              borderRadius: '99px',
              padding: '0.1rem 0.35rem',
              lineHeight: 1,
            }}>
              {bookmarksCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
