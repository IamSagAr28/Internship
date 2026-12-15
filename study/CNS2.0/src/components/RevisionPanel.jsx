import React, { useState } from 'react';
import { 
  Flame, Award, CheckCircle, ChevronDown, ChevronUp, Copy, 
  Check, Layers, HelpCircle, Shuffle
} from 'lucide-react';
import { flashcards, comparisons, faqs, rapidNotes } from '../data/revisionData';

export default function RevisionPanel() {
  const [activeTab, setActiveTab] = useState('flashcards');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [flippedCards, setFlippedCards] = useState({});
  const [copied, setCopied] = useState(false);

  const toggleFaq = (idx) => {
    setExpandedFaq(expandedFaq === idx ? null : idx);
  };

  const handleFlip = (idx) => {
    setFlippedCards(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(rapidNotes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'flashcards':
        return renderFlashcards();
      case 'faqs':
        return renderFaqs();
      case 'comparisons':
        return renderComparisons();
      case 'cheatsheet':
        return renderCheatsheet();
      default:
        return null;
    }
  };

  // 1. Flashcards renderer
  const renderFlashcards = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Click on any card to flip and test your knowledge.
          </p>
          <button 
            onClick={() => setFlippedCards({})}
            className="btn-secondary"
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem', borderRadius: '8px' }}
          >
            <Shuffle size={12} /> Reset Cards
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1.25rem',
        }}>
          {flashcards.map((card, idx) => {
            const isFlipped = flippedCards[idx];
            return (
              <div 
                key={idx}
                onClick={() => handleFlip(idx)}
                style={{
                  height: '140px',
                  perspective: '1000px',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transition: 'transform 0.5s',
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'none',
                }}>
                  {/* Front Side */}
                  <div className="glass-panel" style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    border: '1px solid var(--border-color)',
                  }}>
                    <HelpCircle size={18} style={{ color: 'var(--color-cyan)', marginBottom: '0.5rem' }} />
                    <h5 style={{ fontSize: '0.85rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', lineHeight: '1.4' }}>
                      {card.q}
                    </h5>
                  </div>

                  {/* Back Side */}
                  <div className="glass-panel" style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    backgroundColor: 'rgba(139, 92, 246, 0.05)',
                    border: '1px solid var(--color-purple)',
                    transform: 'rotateY(180deg)',
                  }}>
                    <CheckCircle size={18} style={{ color: 'var(--color-purple)', marginBottom: '0.5rem' }} />
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: '1.4', fontWeight: 600 }}>
                      {card.a}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 2. SDE FAQs renderer
  const renderFaqs = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {faqs.map((faq, idx) => {
          const isOpen = expandedFaq === idx;
          return (
            <div 
              key={idx}
              className="glass-panel"
              style={{
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                overflow: 'hidden',
                transition: 'border-color var(--transition-fast)',
              }}
            >
              <button
                onClick={() => toggleFaq(idx)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.5rem',
                  background: isOpen ? 'rgba(255,255,255,0.02)' : 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--color-cyan)' }}>Q{idx + 1}:</span>
                  <span>{faq.q}</span>
                </span>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              
              {isOpen && (
                <div style={{
                  padding: '1.25rem 1.5rem',
                  borderTop: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  lineHeight: '1.6',
                  backgroundColor: 'rgba(0,0,0,0.1)',
                  whiteSpace: 'pre-line',
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // 3. Comparisons renderer
  const renderComparisons = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        {comparisons.map((table, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{
              fontSize: '1.05rem',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Layers size={16} style={{ color: 'var(--color-purple)' }} />
              {table.title}
            </h4>

            <div className="glass-panel" style={{
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'none',
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.82rem',
                textAlign: 'left',
              }}>
                <thead>
                  <tr style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.02)',
                    borderBottom: '1px solid var(--border-color)',
                  }}>
                    {table.headers.map((h, i) => (
                      <th key={i} style={{ padding: '0.85rem 1.25rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rIdx) => (
                    <tr 
                      key={rIdx} 
                      style={{ borderBottom: rIdx < table.rows.length - 1 ? '1px solid rgba(0, 0, 0, 0.03)' : 'none' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.015)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{
                          padding: '0.85rem 1.25rem',
                          color: cIdx === 0 ? 'var(--color-cyan)' : 'var(--text-secondary)',
                          fontWeight: cIdx === 0 ? 600 : 400,
                        }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // 4. Cheatsheet renderer
  const renderCheatsheet = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Quick summary notes compiled for fast review before an SDE interview.
          </p>
          <button 
            onClick={handleCopyNotes}
            className="btn-primary"
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.75rem',
              borderRadius: '8px',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied!' : 'Copy Cheat Sheet'}
          </button>
        </div>

        <div className="glass-panel" style={{
          padding: '2rem',
          borderRadius: '20px',
          backgroundColor: '#f8fafc',
          border: '1px solid var(--border-color)',
        }}>
          <pre style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6',
          }}>
            {rapidNotes}
          </pre>
        </div>
      </div>
    );
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Info */}
      <div className="glass-panel" style={{
        padding: '1.5rem',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
      }}>
        <Award size={20} style={{ color: 'var(--color-purple)' }} />
        <div>
          <h2 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            Rapid Revision Panel
          </h2>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Test your knowledge with flashcards, read FAQs, and check comparison tables for key terms.
          </p>
        </div>
      </div>

      {/* Tabs list */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-color)',
        gap: '1rem',
        paddingBottom: '0.25rem',
      }}>
        {[
          { id: 'flashcards', label: 'Flash Cards' },
          { id: 'faqs', label: 'Top SDE FAQs' },
          { id: 'comparisons', label: 'Comparison Tables' },
          { id: 'cheatsheet', label: 'Rapid Cheatsheet' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '0.5rem 1rem',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: activeTab === tab.id ? 700 : 500,
              color: activeTab === tab.id ? 'var(--color-cyan)' : 'var(--text-muted)',
              borderBottom: activeTab === tab.id ? '2px solid var(--color-cyan)' : '2px solid transparent',
              fontFamily: 'var(--font-heading)',
              transition: 'all var(--transition-fast)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Render content */}
      <div style={{ marginTop: '0.5rem' }}>
        {renderTabContent()}
      </div>

    </div>
  );
}
