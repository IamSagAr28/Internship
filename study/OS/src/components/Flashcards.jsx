import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Sparkles } from 'lucide-react';

export default function Flashcards({ cards = [] }) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!cards.length) return <div className="text-slate-400 font-outfit text-center p-6">No flashcards available for this topic.</div>;

  const currentCard = cards[index];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  return (
    <div className="max-w-md mx-auto space-y-6 py-4">
      {/* Tracker */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span>Active Session</span>
        <span>{index + 1} of {cards.length} cards</span>
      </div>

      {/* Card Wrapper */}
      <div 
        className="w-full h-64 flip-card cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`w-full h-full relative flip-card-inner duration-500 ${isFlipped ? 'flip-card-flipped' : ''}`}>
          {/* Front Side */}
          <div className="absolute inset-0 w-full h-full glass-panel border border-slate-800 rounded-3xl p-6 flex flex-col justify-between bg-slate-950/60 shadow-glass flip-card-front">
            <div className="flex justify-between items-center text-[10px] text-brand-blue uppercase tracking-widest font-mono font-bold">
              <span>Question Card</span>
              <RotateCw className="w-3.5 h-3.5 animate-pulse text-brand-cyan" />
            </div>
            
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-base md:text-lg font-outfit font-bold text-white px-2 leading-relaxed">
                {currentCard.q}
              </p>
            </div>

            <div className="text-[10px] text-slate-500 text-center font-outfit">
              Click Card to reveal answer
            </div>
          </div>

          {/* Back Side */}
          <div className="absolute inset-0 w-full h-full glass-panel border border-brand-cyan/20 rounded-3xl p-6 flex flex-col justify-between bg-slate-900 shadow-glass flip-card-back">
            <div className="flex justify-between items-center text-[10px] text-brand-cyan uppercase tracking-widest font-mono font-bold">
              <span>SDE Concept Answer</span>
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
            </div>

            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-sm md:text-base font-outfit text-slate-200 px-2 leading-relaxed">
                {currentCard.a}
              </p>
            </div>

            <div className="text-[10px] text-brand-cyan/60 text-center font-outfit">
              Click Card to return to question
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="flex-1 py-3 px-4 glass-panel border border-slate-800 rounded-xl text-xs font-mono text-slate-400 hover:text-white hover:border-slate-700 flex items-center justify-center gap-2 hover:bg-slate-900/40 transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          onClick={handleNext}
          className="flex-1 py-3 px-4 bg-gradient-to-r from-brand-blue to-brand-purple rounded-xl text-xs font-mono text-white flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-glow transition-all duration-300"
        >
          Next Card
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
