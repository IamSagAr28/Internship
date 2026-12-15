import React, { useState, useEffect, useRef } from 'react';
import { X, Search, ChevronRight } from 'lucide-react';
import { modules } from '../data/modules';

export default function SearchOverlay({ onClose, onSelectResult }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    // Prevent scrolling behind modal
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Perform search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const matches = [];

    modules.forEach((mod) => {
      // Check title match
      if (mod.title.toLowerCase().includes(q)) {
        matches.push({
          type: 'module',
          moduleId: mod.id,
          title: mod.title,
          subtitle: `Module - ${mod.timeToRead} read`,
          sectionId: 'intro'
        });
      }

      // Check section contents match
      Object.entries(mod.sections).forEach(([secId, sec]) => {
        if (secId === 'visual' || secId === 'flowDiagram') return; // Skip media sections

        let textToSearch = '';
        if (typeof sec.content === 'string') {
          textToSearch = sec.content;
        } else if (Array.isArray(sec.content)) {
          textToSearch = sec.content.join(' ');
        }

        if (sec.title.toLowerCase().includes(q) || textToSearch.toLowerCase().includes(q)) {
          matches.push({
            type: 'section',
            moduleId: mod.id,
            title: `${mod.title} > ${sec.title}`,
            subtitle: textToSearch.substring(0, 100) + '...',
            sectionId: secId
          });
        }
      });

      // Check FAQs match
      if (mod.sections.interviewQuestions && Array.isArray(mod.sections.interviewQuestions)) {
        mod.sections.interviewQuestions.forEach((item, index) => {
          if (item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)) {
            matches.push({
              type: 'faq',
              moduleId: mod.id,
              title: `${mod.title} > Interview FAQ`,
              subtitle: `Q: ${item.q.substring(0, 80)}`,
              sectionId: 'interviewQuestions'
            });
          }
        });
      }
    });

    setResults(matches.slice(0, 10)); // Cap results at 10
  }, [query]);

  // Handle overlay click to close
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div 
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(5, 8, 17, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '10vh',
      }}
    >
      <div 
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '650px',
          maxHeight: '75vh',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Search Input Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <Search size={20} className="text-secondary" />
          <input 
            ref={inputRef}
            type="text"
            placeholder="Search keywords, protocols, systems..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-body)',
              fontSize: '1.1rem',
            }}
          />
          <button 
            onClick={onClose}
            className="btn-secondary"
            style={{
              padding: '0.35rem',
              borderRadius: '8px',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Search Results */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem',
        }}>
          {results.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {results.map((res, idx) => (
                <div 
                  key={idx}
                  onClick={() => {
                    onSelectResult(res.moduleId, res.sectionId);
                    onClose();
                  }}
                  className="glass-panel"
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid var(--border-color)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-cyan)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                >
                  <div>
                    <h4 style={{
                      fontSize: '0.9rem',
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--text-primary)',
                      marginBottom: '0.2rem'
                    }}>{res.title}</h4>
                    <p style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-secondary)'
                    }}>{res.subtitle}</p>
                  </div>
                  <ChevronRight size={16} style={{ color: 'var(--color-cyan)' }} />
                </div>
              ))}
            </div>
          ) : query.trim() ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem 1rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
            }}>
              No results found for "{query}"
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '3rem 1rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.9rem',
            }}>
              Type something to search the guide...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
