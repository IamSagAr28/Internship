import React, { useState } from 'react';
import { Terminal, ArrowLeft, MessageSquare, Play, Sparkles } from 'lucide-react';
import { topics } from '../data/topics';
import MockInterview from '../components/MockInterview';

export default function MockArena({ mockGrades = {}, setMockGrades }) {
  const [selectedTopic, setSelectedTopic] = useState(null);

  const handleMockComplete = (grade) => {
    if (selectedTopic) {
      setMockGrades({
        ...mockGrades,
        [selectedTopic.id]: grade
      });
    }
  };

  const handleQuit = () => {
    setSelectedTopic(null);
  };

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto px-4 md:px-0">
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit leading-tight">Mock Interview Arena</h1>
          <p className="text-xs text-slate-500 font-outfit mt-0.5">Test your concepts in a simulated whiteboard screen interview.</p>
        </div>
        {selectedTopic && (
          <button
            onClick={handleQuit}
            className="flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-slate-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Exit Boardroom
          </button>
        )}
      </div>

      {selectedTopic ? (
        <div className="py-2">
          <MockInterview topic={selectedTopic} onMockComplete={handleMockComplete} />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 to-slate-900/20 flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-cyan" />
                Whiteboard Simulator
              </span>
              <h3 className="text-lg font-bold text-white font-outfit">Ready to meet the SDE Coach?</h3>
              <p className="text-xs text-slate-400 font-outfit leading-relaxed max-w-lg">
                Select one of the 11 topics below. The simulator evaluates your typed response against keywords representing correct architectural answers, offering specific feedback.
              </p>
            </div>
            
            <div className="w-full md:w-auto grid grid-cols-3 gap-3 border-t md:border-t-0 md:border-l border-slate-900 pt-4 md:pt-0 md:pl-6">
              <div className="text-center">
                <div className="text-xl font-bold font-mono text-green-400">
                  {Object.values(mockGrades).filter(g => g === 'Strong Hire').length}
                </div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Hires</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold font-mono text-orange-400">
                  {Object.values(mockGrades).filter(g => g === 'Lean Hire').length}
                </div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Leans</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold font-mono text-slate-400">
                  {Object.keys(mockGrades).length}
                </div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Attempts</div>
              </div>
            </div>
          </div>

          {/* Grid Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((topic) => {
              const currentGrade = mockGrades[topic.id];
              return (
                <div 
                  key={topic.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-950/40 relative overflow-hidden flex flex-col justify-between h-44 group"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-cyan/10 transition-all duration-300"></div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{topic.difficulty}</span>
                      {currentGrade && (
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 border rounded ${
                          currentGrade === 'Strong Hire' ? 'border-green-500/20 text-green-400 bg-green-950/20' :
                          currentGrade === 'Lean Hire' ? 'border-orange-500/20 text-orange-400 bg-orange-950/20' :
                          'border-red-500/20 text-red-400 bg-red-950/20'
                        }`}>
                          {currentGrade}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white font-outfit group-hover:text-brand-cyan transition-colors">{topic.title}</h4>
                    <p className="text-[11px] text-slate-400 font-outfit mt-1 line-clamp-2 leading-relaxed">{topic.summary5Min}</p>
                  </div>

                  <button
                    onClick={() => setSelectedTopic(topic)}
                    className="w-full mt-4 py-2 border border-brand-blue/30 text-[10px] font-mono uppercase text-brand-cyan rounded-lg hover:bg-brand-blue/10 flex items-center justify-center gap-1 transition-all duration-300"
                  >
                    <Play className="w-2.5 h-2.5 fill-brand-cyan" />
                    Enter Boardroom
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
