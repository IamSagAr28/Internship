import React, { useState } from 'react';
import { Layers, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topics } from '../data/topics';

export default function QuickRevision() {
  const [revisionLevel, setRevisionLevel] = useState('5min'); // 5min, 15min, 30min

  const revisionOptions = [
    { id: '5min', label: '5-Minute Revision', desc: 'Core terms & elevator summaries for last-second review.' },
    { id: '15min', label: '15-Minute Revision', desc: 'Fleshes out advantages, disadvantages, and design trade-offs.' },
    { id: '30min', label: '30-Minute Revision', desc: 'Detailed explanations of internals, structures, and processes.' }
  ];

  return (
    <div className="space-y-8 py-6 max-w-4xl mx-auto px-4 md:px-0">
      {/* Header */}
      <div className="border-b border-slate-900 pb-4 space-y-1">
        <h1 className="text-2xl font-bold text-white font-outfit leading-tight">Quick Revision Sheets</h1>
        <p className="text-xs text-slate-500 font-outfit">Select a time budget. Read summarized explanations for all topics sequentially.</p>
      </div>

      {/* Revision Options Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {revisionOptions.map((opt) => {
          const isActive = revisionLevel === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => setRevisionLevel(opt.id)}
              className={`glass-panel p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-32 ${
                isActive 
                  ? 'border-brand-blue bg-slate-900/40 shadow-glow' 
                  : 'border-slate-800 bg-slate-950/20 hover:border-slate-750'
              }`}
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue/5 rounded-full blur-xl pointer-events-none"></div>
              
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Clock className={`w-3.5 h-3.5 ${isActive ? 'text-brand-cyan' : 'text-slate-500'}`} />
                  <h4 className={`text-xs font-bold font-mono uppercase ${isActive ? 'text-brand-cyan' : 'text-slate-400'}`}>
                    {opt.label}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-400 font-outfit leading-relaxed">
                  {opt.desc}
                </p>
              </div>

              {isActive && (
                <div className="w-2 h-2 rounded-full bg-brand-cyan absolute bottom-4 right-4 shadow-glow animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Revision List */}
      <div className="space-y-6">
        {topics.map((topic, index) => {
          let content = topic.summary5Min;
          if (revisionLevel === '15min') content = topic.summary15Min;
          if (revisionLevel === '30min') content = topic.summary30Min;

          return (
            <div 
              key={topic.id} 
              className="glass-panel p-6 rounded-2xl border border-slate-800/80 bg-slate-950/30 space-y-3 relative overflow-hidden group animate-fade-in"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center justify-between">
                <h3 className="text-sm md:text-base font-bold font-outfit text-white group-hover:text-brand-cyan transition-colors">
                  {index + 1}. {topic.title}
                </h3>
                <Link
                  to={`/topic/${topic.id}`}
                  className="flex items-center gap-1 text-[10px] font-mono text-brand-blue group-hover:text-brand-cyan transition-colors"
                >
                  Full Module
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-xs md:text-sm text-slate-350 font-outfit leading-relaxed whitespace-pre-line">
                {content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
