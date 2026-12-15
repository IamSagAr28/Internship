import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Bookmark, CheckCircle2, Circle, 
  Layers, Brain, MessageSquare, BookOpen, Clock 
} from 'lucide-react';
import { topicsMap } from '../data/topics';
import TopicContent from '../components/TopicContent';
import Flashcards from '../components/Flashcards';
import QuizEngine from '../components/QuizEngine';
import MockInterview from '../components/MockInterview';

export default function TopicDetail({
  completedTopics = [],
  setCompletedTopics,
  quizScores = {},
  setQuizScores,
  mockGrades = {},
  setMockGrades,
  bookmarkedTopics = [],
  setBookmarkedTopics
}) {
  const { id } = useParams();
  const topic = topicsMap[id];

  const [activeTab, setActiveTab] = useState('notes'); // notes, flashcards, quiz, mock
  const [revisionLevel, setRevisionLevel] = useState('complete'); // complete, 5min, 15min, 30min

  useEffect(() => {
    // Reset view options when topic changes
    setActiveTab('notes');
    setRevisionLevel('complete');
    window.scrollTo(0, 0);
  }, [id]);

  if (!topic) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-bold font-outfit text-red-400">Topic Not Found</h2>
        <Link to="/" className="text-brand-blue hover:text-brand-cyan font-mono text-xs">Return to Dashboard</Link>
      </div>
    );
  }

  const isCompleted = completedTopics.includes(topic.id);
  const isBookmarked = bookmarkedTopics.includes(topic.id);

  const handleToggleComplete = () => {
    if (isCompleted) {
      setCompletedTopics(completedTopics.filter(tId => tId !== topic.id));
    } else {
      setCompletedTopics([...completedTopics, topic.id]);
    }
  };

  const handleToggleBookmark = () => {
    if (isBookmarked) {
      setBookmarkedTopics(bookmarkedTopics.filter(tId => tId !== topic.id));
    } else {
      setBookmarkedTopics([...bookmarkedTopics, topic.id]);
    }
  };

  const handleQuizFinished = (score, total) => {
    setQuizScores({
      ...quizScores,
      [topic.id]: score
    });
  };

  const handleMockFinished = (grade) => {
    setMockGrades({
      ...mockGrades,
      [topic.id]: grade
    });
  };

  return (
    <div className="space-y-6 py-6 max-w-5xl mx-auto px-4 md:px-0">
      {/* Header Back nav & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div className="space-y-1">
          <Link 
            to="/" 
            className="flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-slate-350 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white font-outfit leading-tight">{topic.title}</h1>
            <button 
              onClick={handleToggleBookmark}
              className={`p-1.5 rounded-lg border transition-all ${
                isBookmarked 
                  ? 'border-brand-purple/40 text-brand-purple bg-brand-purple/10' 
                  : 'border-slate-800 text-slate-500 hover:text-slate-400'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Completion Checkbox */}
        <button
          onClick={handleToggleComplete}
          className={`px-4 py-2 rounded-xl text-xs font-mono border flex items-center gap-2 transition-all ${
            isCompleted 
              ? 'border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan shadow-glow' 
              : 'border-slate-800 text-slate-400 hover:text-slate-350 hover:bg-slate-900/40'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
              Completed
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-slate-650" />
              Mark Completed
            </>
          )}
        </button>
      </div>

      {/* Control Console: Revision modes & Study Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Study Tabs */}
        <div className="flex bg-slate-950/80 border border-slate-900 p-1 rounded-2xl gap-1">
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              activeTab === 'notes' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Study Notes
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              activeTab === 'flashcards' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            Flashcards
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              activeTab === 'quiz' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-4 h-4" />
            Practice Quiz
          </button>
          <button
            onClick={() => setActiveTab('mock')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              activeTab === 'mock' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Mock Interview
          </button>
        </div>

        {/* Revision Mode Selector (Only visible in Notes tab) */}
        {activeTab === 'notes' && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Revision Mode:
            </span>
            <div className="flex bg-slate-950/40 border border-slate-900 p-0.5 rounded-lg">
              {['5min', '15min', '30min', 'complete'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setRevisionLevel(lvl)}
                  className={`px-2.5 py-1 text-[10px] font-mono uppercase rounded transition-all ${
                    revisionLevel === lvl 
                      ? 'bg-brand-blue/20 text-brand-cyan border border-brand-blue/30 font-bold' 
                      : 'text-slate-500 hover:text-slate-350'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Tab Render Space */}
      <main className="pt-2">
        {activeTab === 'notes' && (
          <TopicContent topic={topic} revisionLevel={revisionLevel} />
        )}

        {activeTab === 'flashcards' && (
          <div className="py-6">
            <Flashcards cards={topic.flashcards} />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="py-6">
            <QuizEngine mcqs={topic.mcqs} onQuizFinished={handleQuizFinished} />
          </div>
        )}

        {activeTab === 'mock' && (
          <div className="py-6">
            <MockInterview topic={topic} onMockComplete={handleMockFinished} />
          </div>
        )}
      </main>
    </div>
  );
}
