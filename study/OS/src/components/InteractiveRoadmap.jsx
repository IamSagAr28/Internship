import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight, Play, Award, HelpCircle } from 'lucide-react';

export default function InteractiveRoadmap({ topics, completedList = [] }) {
  return (
    <div className="relative py-8 px-4 max-w-4xl mx-auto">
      {/* SVG Connecting Timeline Line */}
      <div className="absolute left-1/2 top-16 bottom-16 w-0.5 bg-slate-800 -translate-x-1/2 pointer-events-none hidden md:block"></div>

      <div className="space-y-12 relative">
        {topics.map((topic, index) => {
          const isCompleted = completedList.includes(topic.id);
          const isEven = index % 2 === 0;

          // Determine current visual state
          const nodeColor = isCompleted
            ? 'border-brand-cyan bg-brand-cyan/10 shadow-glow text-brand-cyan'
            : 'border-slate-700 bg-slate-900/50 text-slate-400';

          return (
            <div 
              key={topic.id} 
              className={`flex flex-col md:flex-row items-center justify-between relative ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Card */}
              <div className="w-full md:w-[45%] z-10">
                <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800/80 bg-slate-950/40 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-blue/10 transition-all duration-300"></div>
                  
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border ${
                      topic.difficulty === 'Beginner' ? 'border-green-500/20 text-green-400 bg-green-950/20' :
                      topic.difficulty === 'Medium' ? 'border-orange-500/20 text-orange-400 bg-orange-950/20' :
                      'border-red-500/20 text-red-400 bg-red-950/20'
                    }`}>
                      {topic.difficulty}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{topic.timeToRead} read</span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold font-outfit text-white group-hover:text-brand-cyan transition-colors mb-2">
                    {index + 1}. {topic.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4 font-outfit">
                    {topic.summary5Min}
                  </p>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-3.5 border-t border-slate-900">
                    <div className="flex items-center gap-1.5">
                      {isCompleted ? (
                        <span className="text-xs font-mono text-brand-cyan flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan" />
                          Ready
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                          <Circle className="w-3.5 h-3.5 text-slate-600" />
                          Incomplete
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/topic/${topic.id}`}
                      className="flex items-center gap-1 text-xs font-mono text-brand-blue group-hover:text-brand-cyan transition-colors"
                    >
                      Enter Module
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Central Roadmap Node (Floating badge on desktop) */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-sm font-bold transition-all duration-300 ${nodeColor}`}>
                  {index + 1}
                </div>
              </div>

              {/* Spacer on other side */}
              <div className="w-full md:w-[45%] hidden md:block"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
