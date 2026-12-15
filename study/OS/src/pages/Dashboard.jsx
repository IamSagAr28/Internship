import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Clock, BookOpen, Brain, 
  Play, Award, ArrowRight, CheckCircle2,
  Bookmark, ShieldAlert, AwardIcon
} from 'lucide-react';
import { topics } from '../data/topics';
import InteractiveRoadmap from '../components/InteractiveRoadmap';

export default function Dashboard({ 
  completedTopics = [], 
  quizScores = {}, 
  mockGrades = {} 
}) {
  // Compute SDE Readiness metrics
  const totalTopics = topics.length;
  const readCount = completedTopics.length;
  
  const completedQuizzes = Object.keys(quizScores).length;
  const passedQuizzes = Object.values(quizScores).filter(score => score >= 2).length; // assume quiz is passed if score is >= 2

  const mockCount = Object.keys(mockGrades).length;
  const mockStrongHires = Object.values(mockGrades).filter(grade => grade === 'Strong Hire').length;
  const mockLeanHires = Object.values(mockGrades).filter(grade => grade === 'Lean Hire').length;

  // SDE Readiness Meter Weighted calculation:
  // - Reading topics = 30% of total
  // - Passing Quizzes = 35% of total
  // - Passing Mock Interviews (Strong Hire = 100% value, Lean Hire = 50% value) = 35% of total
  const readWeight = (readCount / totalTopics) * 30;
  const quizWeight = (passedQuizzes / totalTopics) * 35;
  const mockWeight = (((mockStrongHires + (mockLeanHires * 0.5)) / totalTopics) * 35);
  const readinessMeter = Math.round(readWeight + quizWeight + mockWeight);

  // Time remaining calculator (20 mins per topic)
  const timeRemainingMins = (totalTopics - readCount) * 20;
  const hoursRemaining = Math.floor(timeRemainingMins / 60);
  const minsRemaining = timeRemainingMins % 60;

  // Determine first incomplete topic for Continue Learning
  const firstIncomplete = topics.find(t => !completedTopics.includes(t.id)) || topics[0];

  return (
    <div className="space-y-10 py-6 max-w-6xl mx-auto px-4 md:px-0">
      {/* Hero Welcome Banner */}
      <header className="glass-panel p-8 rounded-3xl border border-slate-800/80 bg-gradient-to-r from-slate-950 via-slate-900/40 to-slate-950 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 left-0 w-48 h-48 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-4 text-center md:text-left flex-1">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono tracking-widest text-brand-cyan uppercase">
            <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" />
            SDE Interview Bootcamp
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-outfit leading-tight">
            Master <span className="gradient-text font-extrabold">Operating Systems</span>
          </h1>
          <p className="text-slate-400 text-xs md:text-sm max-w-lg font-outfit leading-relaxed">
            Skip the generic academic textbooks. Learn OS concepts the way top tech companies (Google, Amazon, Microsoft) test them—visually, intuitively, and production-first.
          </p>

          <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
            <Link
              to={`/topic/${firstIncomplete.id}`}
              className="px-5 py-2.5 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-mono font-medium rounded-xl text-white hover:shadow-glow flex items-center gap-2 transition-all duration-300"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Continue Learning: {firstIncomplete.title}
            </Link>
            <Link
              to="/quick-revision"
              className="px-5 py-2.5 glass-panel border border-slate-800 hover:border-slate-700 text-xs font-mono rounded-xl text-slate-300 hover:text-white transition-all duration-300"
            >
              Revision Sheets
            </Link>
          </div>
        </div>

        {/* Big Circular Readiness Meter widget */}
        <div className="flex-shrink-0 w-44 h-44 rounded-full border border-slate-850/80 bg-slate-950/80 flex flex-col items-center justify-center relative p-1 shadow-glass relative">
          {/* Inner ring */}
          <div className="absolute inset-2 rounded-full border border-slate-900 bg-slate-950 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Readiness</span>
            <span className="text-3xl font-extrabold font-mono text-brand-cyan leading-tight">{readinessMeter}%</span>
            <span className="text-[9px] font-mono text-green-400 mt-0.5">{readCount}/{totalTopics} Ready</span>
          </div>

          {/* SVG Progress Circle wrapper */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="88"
              cy="88"
              r="80"
              className="stroke-slate-900 fill-none"
              strokeWidth="4"
            />
            <circle
              cx="88"
              cy="88"
              r="80"
              className="stroke-brand-cyan fill-none transition-all duration-500"
              strokeWidth="4"
              strokeDasharray={2 * Math.PI * 80}
              strokeDashoffset={2 * Math.PI * 80 * (1 - readinessMeter / 100)}
            />
          </svg>
        </div>
      </header>

      {/* Statistics row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Modules completed */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-850 bg-slate-950/30 flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue/5 rounded-full blur-xl pointer-events-none"></div>
          <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Syllabus Read</p>
            <h3 className="text-xl font-bold font-mono text-white mt-0.5">{readCount} / {totalTopics}</h3>
          </div>
        </div>

        {/* Quizzes complete */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-850 bg-slate-950/30 flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none"></div>
          <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Quizzes Passed</p>
            <h3 className="text-xl font-bold font-mono text-white mt-0.5">{passedQuizzes} / {totalTopics}</h3>
          </div>
        </div>

        {/* Mock sessions */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-850 bg-slate-950/30 flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-purple/5 rounded-full blur-xl pointer-events-none"></div>
          <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Mock Hires</p>
            <h3 className="text-xl font-bold font-mono text-white mt-0.5">{mockStrongHires} Hires</h3>
          </div>
        </div>

        {/* Time Remaining */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-850 bg-slate-950/30 flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/5 rounded-full blur-xl pointer-events-none"></div>
          <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Est. Study Left</p>
            <h3 className="text-xl font-bold font-mono text-white mt-0.5">
              {hoursRemaining > 0 ? `${hoursRemaining}h ` : ''}{minsRemaining}m
            </h3>
          </div>
        </div>
      </section>

      {/* Main Content Area: Interactive Roadmap */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-900 pb-4 gap-3">
          <div>
            <h2 className="text-xl font-bold font-outfit text-white">Operating Systems Interview Roadmap</h2>
            <p className="text-xs text-slate-500 font-outfit mt-0.5">A curated step-by-step path starting from core abstractions to low-level Linux internals.</p>
          </div>
          
          <div className="flex gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-outfit">
              <span className="w-2.5 h-2.5 rounded-full border border-brand-cyan/40 bg-brand-cyan/20 animate-pulse"></span>
              Done
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-outfit">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-700 bg-slate-900/50"></span>
              Pending
            </div>
          </div>
        </div>

        {/* Timeline Path Rendering */}
        <InteractiveRoadmap topics={topics} completedList={completedTopics} />
      </section>
    </div>
  );
}
