import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  FileText, 
  HelpCircle, 
  MessageSquare, 
  Terminal, 
  Layers, 
  BookOpen,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ progress }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Cheat Sheets', path: '/cheat-sheets', icon: FileText },
    { name: 'Quick Revision', path: '/quick-revision', icon: Layers },
    { name: 'Mock Arena', path: '/mock-arena', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 fixed inset-y-0 left-0 glass-panel border-r border-slate-800/80 z-20 flex flex-col justify-between hidden md:flex">
      <div>
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center shadow-glow">
            <Terminal className="w-4 h-4 text-brand-cyan" />
          </div>
          <div>
            <h1 className="font-outfit font-bold text-lg leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Antigravity <span className="text-brand-cyan">OS</span>
            </h1>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">SDE Interview Prep</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          <p className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3">Core Platform</p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 font-outfit ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-blue/15 to-brand-purple/10 border-l-2 border-brand-cyan text-brand-cyan shadow-indigo/5 font-medium'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40 border-l-2 border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-brand-cyan' : 'text-slate-400 group-hover:text-white'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Progress Meter / Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="glass-panel p-4 rounded-xl border border-slate-800/50 bg-slate-900/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none"></div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-outfit font-medium text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
              SDE Readiness
            </span>
            <span className="text-xs font-mono font-bold text-brand-cyan">{progress || 0}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-blue to-brand-cyan h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress || 0}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-mono leading-normal">
            Read topics, pass quizzes, and score Hire in Mock Arena.
          </p>
        </div>
      </div>
    </aside>
  );
}
