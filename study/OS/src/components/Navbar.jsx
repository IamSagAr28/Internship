import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sparkles, BookOpen, AlertCircle, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { topics } from '../data/topics';

export default function Navbar({ progress, onToggleMobileMenu, mobileMenuOpen, theme, setTheme }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search logic
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const tempResults = [];

    topics.forEach((topic) => {
      // 1. Match Topic title
      if (topic.title.toLowerCase().includes(lowerQuery)) {
        tempResults.push({
          type: 'topic',
          title: topic.title,
          subtitle: `Study Module • ${topic.difficulty}`,
          link: `/topic/${topic.id}`,
        });
      }

      // 2. Match Cheat Sheet terms
      if (topic.sections.cheatSheet) {
        topic.sections.cheatSheet.forEach((item) => {
          if (item.term.toLowerCase().includes(lowerQuery) || item.meaning.toLowerCase().includes(lowerQuery)) {
            tempResults.push({
              type: 'cheat',
              title: item.term,
              subtitle: `Definition in: ${topic.title}`,
              link: `/topic/${topic.id}?tab=content#cheat`,
            });
          }
        });
      }

      // 3. Match Interview Qs
      if (topic.sections.questions) {
        topic.sections.questions.forEach((q) => {
          if (q.q.toLowerCase().includes(lowerQuery) || q.a.toLowerCase().includes(lowerQuery)) {
            tempResults.push({
              type: 'question',
              title: q.q,
              subtitle: `Interview Question in: ${topic.title}`,
              link: `/topic/${topic.id}?tab=quiz`,
            });
          }
        });
      }
    });

    setResults(tempResults.slice(0, 6));
  }, [query]);

  const handleResultClick = (link) => {
    setQuery('');
    setShowDropdown(false);
    navigate(link);
  };

  return (
    <nav className="h-16 fixed top-0 inset-x-0 md:left-64 glass-panel border-b border-slate-800/80 z-30 px-6 flex items-center justify-between">
      {/* Mobile Toggle Button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleMobileMenu}
          className="p-2 text-slate-400 hover:text-white md:hidden hover:bg-slate-900/40 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Global Search Bar */}
        <div className="relative w-72 md:w-96" ref={dropdownRef}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search topics, questions, cheat sheets..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950/80 border border-slate-800/80 rounded-xl text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue/60 transition-all font-outfit"
          />

          {/* Search Dropdown */}
          {showDropdown && results.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-slate-950 border border-slate-800 rounded-xl shadow-glass overflow-hidden z-50">
              <div className="py-2.5 max-h-80 overflow-y-auto">
                {results.map((res, index) => (
                  <div
                    key={index}
                    onClick={() => handleResultClick(res.link)}
                    className="px-4 py-2.5 hover:bg-slate-900/60 cursor-pointer transition-colors border-b border-slate-900 last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-slate-200 font-outfit truncate pr-2">{res.title}</h4>
                      <span className="text-[9px] uppercase tracking-wider text-brand-cyan font-mono scale-90">{res.type}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-outfit truncate">{res.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Top Bar Actions / Stats */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/40 transition-all duration-300 flex items-center justify-center cursor-pointer"
          title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-brand-purple" />}
        </button>

        {/* Quick Continue Learning Link (Points to first incomplete or processes) */}
        <Link 
          to="/topic/processes"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-blue/30 text-[11px] font-mono tracking-wide text-brand-cyan hover:bg-brand-blue/10 transition-all duration-300"
        >
          Resume Core Module
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {/* User Readiness Indicator */}
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse shadow-glow"></div>
          <span className="text-xs font-mono font-bold text-slate-300 hidden sm:inline">
            Stage: Placements
          </span>
        </div>
      </div>
    </nav>
  );
}
