import React, { useState } from 'react';
import { 
  BookOpen, Target, Sparkles, Award, GitPullRequest, Eye, 
  Globe, HelpCircle, Lightbulb, Zap, Clipboard, Check, 
  ChevronLeft, ChevronRight, Bookmark
} from 'lucide-react';
import PacketVisualizer from './PacketVisualizer';

export default function TopicView({ 
  module, 
  onNextModule, 
  onPrevModule, 
  isCompleted, 
  toggleComplete, 
  isBookmarked, 
  toggleBookmark 
}) {
  const [activeSection, setActiveSection] = useState('intro');
  const [copied, setCopied] = useState(false);

  const sectionItems = [
    { id: 'intro', name: '1. Introduction', icon: BookOpen },
    { id: 'wants', name: '2. What the Interviewer Wants', icon: Target },
    { id: 'analogy', name: '3. First Understand the Problem', icon: Sparkles },
    { id: 'formalDefinition', name: '4. Formal Interview Definition', icon: Award },
    { id: 'internalWorking', name: '5. Internal Working', icon: GitPullRequest },
    { id: 'flowDiagram', name: '6. Flow Diagram', icon: Eye },
    { id: 'visual', name: '7. Visual Explanation', icon: Eye },
    { id: 'realWorldExample', name: '8. Real World Example', icon: Globe },
    { id: 'interviewQuestions', name: '9. Interview Questions', icon: HelpCircle },
    { id: 'memoryTrick', name: '10. Memory Trick', icon: Lightbulb },
    { id: 'quickRevision', name: '11. 30 Second Revision', icon: Zap },
    { id: 'interviewAnswer', name: '12. 2 Minute Interview Answer', icon: Clipboard },
  ];

  const currentSec = module.sections[activeSection];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Safe markdown formatting parsing
  const formatText = (text) => {
    if (!text) return '';
    return text.split('\n').map((line, i) => {
      // Bold text formatting
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // Link formatting
      formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: var(--color-cyan)">$1</a>');
      return (
        <p 
          key={i} 
          style={{ marginBottom: '0.85rem', lineHeight: '1.6', fontSize: '0.92rem' }}
          dangerouslySetInnerHTML={{ __html: formatted }}
        />
      );
    });
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Title bar */}
      <div className="glass-panel" style={{
        padding: '1.25rem 1.75rem',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className={`badge badge-${module.difficulty.toLowerCase()}`}>{module.difficulty}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>⏱ {module.timeToRead} read</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            {module.title}
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={toggleBookmark}
            className="btn-secondary"
            style={{
              padding: '0.6rem',
              borderRadius: '12px',
              borderColor: isBookmarked ? 'var(--color-purple)' : 'var(--border-color)',
            }}
          >
            <Bookmark size={18} fill={isBookmarked ? 'var(--color-purple)' : 'none'} style={{ color: isBookmarked ? 'var(--color-purple)' : 'inherit' }} />
          </button>
          
          <button 
            onClick={toggleComplete}
            className="btn-primary"
            style={{
              background: isCompleted ? 'rgba(16, 185, 129, 0.15)' : undefined,
              border: isCompleted ? '1px solid var(--color-green)' : 'none',
              boxShadow: isCompleted ? 'none' : undefined,
              color: isCompleted ? 'var(--color-green)' : 'white',
              padding: '0.6rem 1.25rem',
              fontSize: '0.85rem',
            }}
          >
            {isCompleted ? <Check size={16} /> : null}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Main view Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '1.5rem',
      }} className="topic-grid">
        
        {/* Left selector menu */}
        <div className="glass-panel" style={{
          padding: '1rem 0.75rem',
          borderRadius: '20px',
          alignSelf: 'start',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
        }}>
          <p style={{
            fontSize: '0.65rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--text-muted)',
            padding: '0.5rem 0.75rem 0.25rem',
          }}>
            Topic Layout
          </p>
          {sectionItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  border: 'none',
                  background: isActive ? 'rgba(6, 182, 212, 0.08)' : 'transparent',
                  color: isActive ? 'var(--color-cyan)' : 'var(--text-secondary)',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.8rem',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'background var(--transition-fast), color var(--transition-fast)',
                  borderLeft: isActive ? '3px solid var(--color-cyan)' : '3px solid transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'rgba(0,0,0,0.03)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'transparent';
                }}
              >
                <Icon size={15} style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right content view area */}
        <div className="glass-panel" style={{
          padding: '2rem 2.25rem',
          borderRadius: '20px',
          backgroundColor: 'var(--bg-secondary)',
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <h3 style={{
              fontSize: '1.25rem',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '0.75rem',
              marginBottom: '1.5rem',
            }}>
              {sectionItems.find(s => s.id === activeSection)?.name.substring(3)}
            </h3>

            {/* Custom renders */}
            {activeSection === 'flowDiagram' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {formatText(currentSec.description)}
                <pre style={{
                  padding: '1.25rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--color-blue)',
                  lineHeight: '1.4',
                  overflowX: 'auto',
                  whiteSpace: 'pre',
                }}>{currentSec.content}</pre>
                {/* Visualizer below ASCII */}
                {module.sections.visual && (
                  <PacketVisualizer type={module.sections.visual.animationType} />
                )}
              </div>
            ) : activeSection === 'visual' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {formatText(currentSec.content)}
                <PacketVisualizer type={currentSec.animationType} />
              </div>
            ) : activeSection === 'interviewAnswer' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="callout-box warning" style={{ margin: 0 }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    <strong>SDE Gold Answer:</strong> This is a polished 2-minute interview-ready response. 
                    It strikes the perfect balance between high-level intuition and deep technical explanation. Copy it and read it out loud to practice!
                  </p>
                </div>
                <div style={{
                  padding: '1.5rem',
                  backgroundColor: 'rgba(139, 92, 246, 0.04)',
                  border: '1px dashed var(--color-purple)',
                  borderRadius: '16px',
                  position: 'relative',
                }}>
                  <button 
                    onClick={() => copyToClipboard(currentSec.content)}
                    className="btn-secondary"
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      padding: '0.45rem 0.85rem',
                      fontSize: '0.75rem',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    {copied ? <Check size={12} style={{ color: 'var(--color-green)' }} /> : <Clipboard size={12} />}
                    {copied ? 'Copied!' : 'Copy Answer'}
                  </button>
                  <p style={{
                    fontSize: '0.95rem',
                    lineHeight: '1.7',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    paddingTop: '2rem',
                    whiteSpace: 'pre-line',
                  }}>
                    {currentSec.content}
                  </p>
                </div>
              </div>
            ) : activeSection === 'interviewQuestions' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {currentSec.map((item, idx) => (
                  <div 
                    key={idx}
                    className="glass-panel"
                    style={{
                      padding: '1.25rem',
                      borderRadius: '16px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'rgba(0,0,0,0.015)',
                    }}
                  >
                    <h4 style={{
                      fontSize: '0.92rem',
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--text-primary)',
                      marginBottom: '0.5rem',
                      display: 'flex',
                      gap: '0.5rem',
                    }}>
                      <span style={{ color: 'var(--color-blue)' }}>Q{idx + 1}:</span>
                      <span>{item.q}</span>
                    </h4>
                    <p style={{
                      fontSize: '0.85rem',
                      lineHeight: '1.6',
                      color: 'var(--text-secondary)',
                      paddingLeft: '1.25rem',
                      borderLeft: '2px solid rgba(0,0,0,0.08)',
                      whiteSpace: 'pre-line',
                    }}>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-body)' }}>
                {formatText(currentSec.content)}
              </div>
            )}
          </div>

          {/* Bottom Nav arrows */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.5rem',
            marginTop: '2rem',
          }}>
            <button 
              onClick={onPrevModule}
              className="btn-secondary"
              style={{
                fontSize: '0.8rem',
                padding: '0.5rem 1rem',
                borderRadius: '10px',
              }}
            >
              <ChevronLeft size={16} />
              Prev Topic
            </button>
            <button 
              onClick={onNextModule}
              className="btn-secondary"
              style={{
                fontSize: '0.8rem',
                padding: '0.5rem 1rem',
                borderRadius: '10px',
              }}
            >
              Next Topic
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
