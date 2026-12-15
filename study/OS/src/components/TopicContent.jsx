import React, { useState } from 'react';
import { 
  BookOpen, HelpCircle, Code, ListCollapse, MessageCircle, 
  Lightbulb, ShieldAlert, Table, GitCommit, FileSpreadsheet, Check
} from 'lucide-react';

export default function TopicContent({ topic, revisionLevel = 'complete' }) {
  const [activeSection, setActiveSection] = useState('intro');
  const [hrAnswerTab, setHrAnswerTab] = useState('medium');

  const { sections } = topic;

  // Sidebar list representing the 19 sections
  const sectionItems = [
    { id: 'intro', name: '1. Introduction', icon: BookOpen },
    { id: 'need', name: '2. Why We Need It', icon: Lightbulb },
    { id: 'working', name: '3. Internal Working', icon: GitCommit },
    { id: 'diagrams', name: '4. Visual Diagrams', icon: FileSpreadsheet },
    { id: 'analogy', name: '5. Real Life Analogy', icon: Lightbulb },
    { id: 'explanation', name: '6. Detailed Explanation', icon: ListCollapse },
    { id: 'flow', name: '7. Internal Flow', icon: GitCommit },
    { id: 'advantages', name: '8. Advantages', icon: Check },
    { id: 'disadvantages', name: '9. Disadvantages', icon: ShieldAlert },
    { id: 'osUsage', name: '10. Real OS Usage', icon: Table },
    { id: 'misconceptions', name: '11. Misconceptions', icon: ShieldAlert },
    { id: 'traps', name: '12. Interview Traps', icon: ShieldAlert },
    { id: 'comparisons', name: '13. Comparison Tables', icon: Table },
    { id: 'code', name: '14. Code Examples', icon: Code },
    { id: 'questions', name: '15. FAQ Questions', icon: HelpCircle },
    { id: 'hrAnswers', name: '16. HR Style Response', icon: MessageCircle },
    { id: 'cheatSheet', name: '17. Cheat Sheet', icon: Table },
    { id: 'goldAnswer', name: '18. Gold Answers', icon: AwardIcon },
    { id: 'followUps', name: '19. Interview Flows', icon: GitCommit },
  ];

  function AwardIcon(props) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
        <circle cx="12" cy="8" r="6" />
      </svg>
    );
  }

  // Handle revision level display
  if (revisionLevel !== 'complete') {
    let summaryText = topic.summary5Min;
    if (revisionLevel === '15min') summaryText = topic.summary15Min;
    if (revisionLevel === '30min') summaryText = topic.summary30Min;

    return (
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-slate-950/40 animate-fade-in">
        <h2 className="text-xl font-bold font-outfit text-brand-cyan mb-4">
          {topic.title} — {revisionLevel} Revision Summary
        </h2>
        <div className="text-slate-300 leading-relaxed font-outfit whitespace-pre-line text-sm md:text-base">
          {summaryText}
        </div>
      </div>
    );
  }

  const currentSec = sections[activeSection];

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-stretch">
      {/* Left Selector Sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 glass-panel border border-slate-800/80 rounded-2xl p-4 bg-slate-950/30 lg:max-h-[75vh] overflow-y-auto">
        <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase px-2 mb-3">Topic Structure</p>
        <div className="space-y-1">
          {sectionItems.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-outfit transition-all flex items-center gap-2.5 ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-blue/15 to-brand-purple/10 text-brand-cyan border-l-2 border-brand-cyan font-medium'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border-l-2 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate">{sec.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Canvas Content Box */}
      <div className="flex-1 glass-panel border border-slate-800/80 rounded-2xl p-6 md:p-8 bg-slate-950/40 relative overflow-hidden min-h-[50vh] flex flex-col justify-between">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-900 pb-4">
            <h2 className="text-xl font-bold font-outfit text-white">
              {sectionItems.find((s) => s.id === activeSection)?.name.split('. ')[1] || 'Content'}
            </h2>
          </div>

          {/* Render content depending on activeSection schema */}
          {activeSection === 'advantages' && Array.isArray(currentSec) ? (
            <ul className="space-y-3.5">
              {currentSec.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-950/40 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-sm text-slate-300 font-outfit leading-relaxed" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></span>
                </li>
              ))}
            </ul>
          ) : activeSection === 'disadvantages' && Array.isArray(currentSec) ? (
            <ul className="space-y-3.5">
              {currentSec.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-950/40 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-red-400 font-bold">!</span>
                  </div>
                  <span className="text-sm text-slate-300 font-outfit leading-relaxed" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></span>
                </li>
              ))}
            </ul>
          ) : activeSection === 'diagrams' ? (
            <div className="space-y-4">
              <pre className="p-5 bg-slate-950 border border-slate-900 rounded-2xl text-[11px] md:text-xs text-cyan-400 font-mono overflow-x-auto leading-relaxed shadow-inner">
                {currentSec.content}
              </pre>
              <p className="text-xs text-slate-400 font-outfit leading-relaxed italic">
                Figure: Architectural internal schematic mappings.
              </p>
            </div>
          ) : activeSection === 'comparisons' ? (
            <div className="overflow-x-auto border border-slate-900 rounded-2xl bg-slate-950/40 shadow-inner">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-950">
                    {currentSec.headers.map((h, i) => (
                      <th key={i} className="p-4 font-outfit font-semibold text-slate-300">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentSec.rows.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-900/60 hover:bg-slate-900/20 last:border-b-0">
                      {row.map((val, cellIdx) => (
                        <td key={cellIdx} className="p-4 font-outfit text-slate-400">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : activeSection === 'code' ? (
            <div className="space-y-4">
              <div className="border border-slate-900 rounded-2xl overflow-hidden bg-slate-950 shadow-inner">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-900/40 border-b border-slate-900">
                  <span className="text-xs font-mono text-slate-500 uppercase">{currentSec.language} Compiler Simulator</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-glow"></span>
                </div>
                <pre className="p-4 text-[11px] md:text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed">
                  <code>{currentSec.code}</code>
                </pre>
              </div>

              {currentSec.annotations && (
                <div className="p-5 rounded-2xl border border-brand-blue/15 bg-brand-blue/5">
                  <h4 className="text-xs font-semibold text-brand-cyan font-mono uppercase mb-2">Line-by-Line Execution Analysis</h4>
                  <ul className="space-y-2">
                    {currentSec.annotations.map((note, idx) => (
                      <li key={idx} className="text-xs text-slate-300 font-outfit flex items-start gap-2">
                        <span className="text-brand-cyan font-mono">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : activeSection === 'questions' ? (
            <div className="space-y-6">
              {currentSec.map((q, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-900 bg-slate-950/30 space-y-2 hover:border-slate-800 transition-colors">
                  <h4 className="text-sm font-bold text-white font-outfit flex gap-2">
                    <span className="text-brand-cyan">Q{idx + 1}:</span>
                    <span>{q.q}</span>
                  </h4>
                  <p className="text-xs text-slate-400 font-outfit leading-relaxed pl-8 border-l border-slate-900">
                    {q.a}
                  </p>
                </div>
              ))}
            </div>
          ) : activeSection === 'hrAnswers' ? (
            <div className="space-y-4">
              {/* Answer Tabs */}
              <div className="flex border-b border-slate-900 gap-2">
                {['short', 'medium', 'detailed'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setHrAnswerTab(tab)}
                    className={`px-4 py-2 text-xs font-mono uppercase border-b-2 transition-all ${
                      hrAnswerTab === tab 
                        ? 'border-brand-cyan text-brand-cyan font-semibold' 
                        : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {tab === 'short' ? '10-Sec Elevator' : tab === 'medium' ? '45-Sec Standard' : '2-Min SDE Gold'}
                  </button>
                ))}
              </div>
              
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950/60 font-outfit text-sm text-slate-300 leading-relaxed">
                {currentSec[hrAnswerTab]}
              </div>
            </div>
          ) : activeSection === 'cheatSheet' ? (
            <div className="overflow-x-auto border border-slate-900 rounded-2xl bg-slate-950/40">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-950">
                    <th className="p-4 font-outfit font-semibold text-brand-cyan w-1/3">Term</th>
                    <th className="p-4 font-outfit font-semibold text-slate-300">One-Line Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  {currentSec.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-900/60 hover:bg-slate-900/20 last:border-b-0">
                      <td className="p-4 font-mono font-bold text-slate-200">{item.term}</td>
                      <td className="p-4 font-outfit text-slate-400">{item.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : activeSection === 'goldAnswer' ? (
            <div className="p-5 rounded-2xl border border-brand-purple/20 bg-brand-purple/5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center">
                  <span className="text-[10px] text-brand-purple font-bold">★</span>
                </div>
                <h4 className="text-sm font-bold text-white font-outfit">SDE Gold Answer: {currentSec.q}</h4>
              </div>
              <p className="text-xs md:text-sm text-slate-300 font-outfit leading-relaxed pl-8 whitespace-pre-line">
                {currentSec.a}
              </p>
            </div>
          ) : activeSection === 'followUps' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 font-mono uppercase mb-3">Whiteboard Interview Dialogue Tree</p>
              <div className="relative pl-6 border-l-2 border-slate-800 space-y-6">
                {currentSec.flow.map((dialogue, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-950 border border-brand-blue flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Stage {idx + 1}</span>
                    <h5 className="text-xs font-bold text-slate-200 font-outfit">Interviewer: {dialogue.q}</h5>
                    <p className="text-xs text-slate-400 font-outfit">Prompt: {dialogue.next}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-sm text-slate-300 font-outfit leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: currentSec?.content ? currentSec.content.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') : currentSec }}>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
