import React from 'react';
import { BookOpen, BookMarked, CheckCircle2, Circle, Flame, Sparkles } from 'lucide-react';

export default function Roadmap({ 
  modules, 
  completedList, 
  bookmarksList, 
  onSelectModule, 
  toggleBookmark 
}) {
  const totalModules = modules.length;
  const completedCount = Object.values(completedList).filter(Boolean).length;
  const progressPercent = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

  // Rich accents to color code each module dynamically
  const accentColors = [
    'var(--color-cyan)',
    'var(--color-purple)',
    'var(--color-blue)',
    'var(--color-green)',
    'var(--color-orange)',
    '#db2777', // pink
    'var(--color-red)',
    '#0d9488'  // teal
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Progress Header Panel */}
      <div className="glass-panel" style={{
        padding: '2rem',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, #dbeafe 0%, #fae8ff 100%)',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(37, 99, 235, 0.12)',
      }}>
        {/* Glow dots */}
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'var(--color-cyan)',
          filter: 'blur(60px)',
          opacity: 0.25,
        }}></div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '0.75rem',
        }}>
          <Flame size={22} style={{ color: 'var(--color-blue)' }} />
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.75rem',
            color: '#0f172a',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            Computer Networks Interview Roadmap
          </h2>
        </div>
        <p style={{
          color: '#334155',
          fontSize: '0.95rem',
          maxWidth: '650px',
          lineHeight: '1.6',
          marginBottom: '1.5rem',
          fontWeight: 500,
        }}>
          Master the entire computer networks core syllabus in 2–3 hours. Read deep explanations, interact with packet flows, copy speakable interview-ready responses, and verify your knowledge with flashcards.
        </p>

        {/* Progress Bar Container */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.5rem',
          }}>
            <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>
              Syllabus Completion
            </span>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-blue)', fontWeight: 800 }}>
              {progressPercent}% Complete ({completedCount}/{totalModules} Modules)
            </span>
          </div>
          <div style={{
            width: '100%',
            height: '10px',
            backgroundColor: 'rgba(0, 0, 0, 0.05)',
            borderRadius: '99px',
            overflow: 'hidden',
            border: '1px solid rgba(0, 0, 0, 0.03)',
          }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(to right, var(--color-cyan), var(--color-purple))',
              borderRadius: '99px',
              transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}></div>
          </div>
        </div>
      </div>

      {/* Grid List of Modules */}
      <div>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.2rem',
          color: 'var(--text-primary)',
          marginBottom: '1.1rem',
          fontWeight: 700,
        }}>
          Curriculum Modules
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
        }}>
          {modules.map((mod, index) => {
            const isCompleted = completedList[mod.id];
            const isBookmarked = bookmarksList.includes(mod.id);
            const cardAccent = accentColors[index % accentColors.length];
            
            return (
              <div 
                key={mod.id}
                className="glass-panel"
                style={{
                  padding: '1.5rem',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  cursor: 'pointer',
                  backgroundColor: isCompleted 
                    ? 'rgba(5, 150, 105, 0.03)' 
                    : 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderLeft: isCompleted
                    ? '5px solid var(--color-green)'
                    : `5px solid ${cardAccent}`,
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                }}
                onClick={() => onSelectModule(mod.id)}
              >
                {/* Floating highlight */}
                {isCompleted && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '60px',
                    height: '60px',
                    background: 'radial-gradient(circle, rgba(5,150,105,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }}></div>
                )}

                {/* Header */}
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}>
                    <span style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Module {index + 1}
                    </span>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(mod.id);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: isBookmarked ? 'var(--color-purple)' : 'var(--text-muted)',
                        padding: '0.2rem',
                        transition: 'color var(--transition-fast)',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-purple)'}
                      onMouseLeave={(e) => {
                        if (!isBookmarked) e.currentTarget.style.color = 'var(--text-muted)';
                      }}
                    >
                      <BookMarked size={15} fill={isBookmarked ? 'var(--color-purple)' : 'none'} />
                    </button>
                  </div>

                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.05rem',
                    color: 'var(--text-primary)',
                    fontWeight: 700,
                    lineHeight: '1.4',
                    marginBottom: '0.5rem',
                  }}>
                    {mod.title.split(' — ')[1] || mod.title}
                  </h4>
                  <p style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                  }}>
                    {mod.sections.intro.content.replace(/\*\*/g, '').substring(0, 105)}...
                  </p>
                </div>

                {/* Footer metadata */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(0,0,0,0.04)',
                  paddingTop: '0.75rem',
                }}>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    <span className={`badge badge-${mod.difficulty.toLowerCase()}`}>{mod.difficulty}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>⏱ {mod.timeToRead}</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                  }}>
                    {isCompleted ? (
                      <>
                        <CheckCircle2 size={14} style={{ color: 'var(--color-green)' }} />
                        <span style={{ fontSize: '0.72rem', color: 'var(--color-green)', fontWeight: 700 }}>Completed</span>
                      </>
                    ) : (
                      <>
                        <Circle size={14} style={{ color: 'var(--text-muted)' }} />
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>Not Started</span>
                      </>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
