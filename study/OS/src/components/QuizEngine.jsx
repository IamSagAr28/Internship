import React, { useState } from 'react';
import { Award, Check, X, RefreshCw, HelpCircle } from 'lucide-react';

export default function QuizEngine({ mcqs = [], onQuizFinished }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  if (!mcqs.length) return <div className="text-slate-400 font-outfit text-center p-6">No quiz questions available for this topic.</div>;

  const currentMcq = mcqs[currentIdx];

  const handleOptionClick = (optIdx) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
    setIsAnswered(true);
    if (optIdx === currentMcq.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsAnswered(false);
    if (currentIdx + 1 < mcqs.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizComplete(true);
      if (onQuizFinished) {
        onQuizFinished(score + (selectedOpt === currentMcq.answer ? 1 : 0), mcqs.length);
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    const percentage = Math.round((score / mcqs.length) * 100);
    return (
      <div className="max-w-md mx-auto glass-panel border border-slate-800 rounded-3xl p-8 bg-slate-950/60 shadow-glass text-center space-y-6 animate-fade-in">
        <div className="w-16 h-16 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-full flex items-center justify-center mx-auto shadow-glow">
          <Award className="w-8 h-8 text-brand-cyan" />
        </div>
        
        <div>
          <h3 className="text-xl font-bold font-outfit text-white">Quiz Finished!</h3>
          <p className="text-xs text-slate-500 font-mono mt-1">Placement Assessment Complete</p>
        </div>

        <div className="py-4">
          <div className="text-4xl font-bold font-mono text-brand-cyan">{percentage}%</div>
          <p className="text-xs text-slate-400 font-outfit mt-1">Score: {score} / {mcqs.length} correct answers</p>
        </div>

        <div className="text-xs text-slate-400 font-outfit leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-900">
          {percentage >= 80 ? '🔥 Strong Hire! You are fully prepared to answer this topic in SDE interviews.' :
           percentage >= 50 ? '⚡ Lean Hire. Review the concepts and common interview traps to seal your readiness.' :
           '⚠️ Keep Learning. Check the analogies and re-read the internal working sections.'}
        </div>

        <button
          onClick={handleRestart}
          className="w-full py-3 px-4 glass-panel border border-slate-800 rounded-xl text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-2 hover:bg-slate-900/40 transition-all duration-300"
        >
          <RefreshCw className="w-4 h-4" />
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4 animate-fade-in">
      {/* Quiz Tracker Header */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span className="flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
          Quiz Mode
        </span>
        <span>Question {currentIdx + 1} of {mcqs.length}</span>
      </div>

      {/* Question Card */}
      <div className="glass-panel border border-slate-800 rounded-2xl p-6 bg-slate-950/50">
        <h4 className="text-base font-bold font-outfit text-slate-200 leading-relaxed">
          {currentMcq.q}
        </h4>
      </div>

      {/* Options Stack */}
      <div className="space-y-2.5">
        {currentMcq.options.map((opt, oIdx) => {
          let optionStyles = 'border-slate-800/80 bg-slate-950/40 hover:bg-slate-900/30 text-slate-300';
          
          if (isAnswered) {
            if (oIdx === currentMcq.answer) {
              optionStyles = 'border-green-500/30 bg-green-950/20 text-green-300';
            } else if (selectedOpt === oIdx) {
              optionStyles = 'border-red-500/30 bg-red-950/20 text-red-300';
            } else {
              optionStyles = 'border-slate-900 bg-slate-950/10 text-slate-500 opacity-60';
            }
          }

          return (
            <button
              key={oIdx}
              onClick={() => handleOptionClick(oIdx)}
              disabled={isAnswered}
              className={`w-full text-left px-5 py-4 border rounded-xl text-xs md:text-sm font-outfit transition-all flex items-center justify-between ${optionStyles}`}
            >
              <span>{opt}</span>
              {isAnswered && oIdx === currentMcq.answer && <Check className="w-4 h-4 text-green-400 flex-shrink-0" />}
              {isAnswered && selectedOpt === oIdx && oIdx !== currentMcq.answer && <X className="w-4 h-4 text-red-400 flex-shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Answer Explanation Box */}
      {isAnswered && (
        <div className="glass-panel border border-slate-900 rounded-xl p-5 bg-slate-950/80 space-y-2 animate-fade-in">
          <div className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan font-bold">Explanation</div>
          <p className="text-xs text-slate-400 leading-relaxed font-outfit">
            {currentMcq.explanation}
          </p>
        </div>
      )}

      {/* Navigation Footer */}
      {isAnswered && (
        <button
          onClick={handleNext}
          className="w-full py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-mono text-white rounded-xl hover:shadow-glow transition-all duration-300"
        >
          {currentIdx + 1 < mcqs.length ? 'Continue' : 'Finish Assessment'}
        </button>
      )}
    </div>
  );
}
