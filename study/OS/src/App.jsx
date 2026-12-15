import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import TopicDetail from './pages/TopicDetail';
import MockArena from './pages/MockArena';
import CheatSheets from './pages/CheatSheets';
import QuickRevision from './pages/QuickRevision';
import useLocalStorage from './hooks/useLocalStorage';
import { topics } from './data/topics';
import { Menu, X, Terminal } from 'lucide-react';

export default function App() {
  const [completedTopics, setCompletedTopics] = useLocalStorage('completed_topics', []);
  const [quizScores, setQuizScores] = useLocalStorage('quiz_scores', {});
  const [mockGrades, setMockGrades] = useLocalStorage('mock_grades', {});
  const [bookmarkedTopics, setBookmarkedTopics] = useLocalStorage('bookmarked_topics', []);
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // SDE Readiness Calculation:
  // - Reading modules = 30% of total
  // - Quizzes Passed (score >= 2) = 35% of total
  // - Mock Interviews (Strong Hire = 100%, Lean Hire = 50%) = 35% of total
  const totalTopics = topics.length;
  const readWeight = (completedTopics.length / totalTopics) * 30;
  const passedQuizzes = Object.values(quizScores).filter(score => score >= 2).length;
  const quizWeight = (passedQuizzes / totalTopics) * 35;
  const mockStrongHires = Object.values(mockGrades).filter(grade => grade === 'Strong Hire').length;
  const mockLeanHires = Object.values(mockGrades).filter(grade => grade === 'Lean Hire').length;
  const mockWeight = (((mockStrongHires + (mockLeanHires * 0.5)) / totalTopics) * 35);
  
  const readinessPercent = Math.min(100, Math.round(readWeight + quizWeight + mockWeight));

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <Router>
      <div className="min-h-screen bg-transparent text-slate-100 flex transition-colors duration-300">
        {/* Desktop Sidebar */}
        <Sidebar progress={readinessPercent} />

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden animate-fade-in">
            <div className="w-64 h-full bg-slate-950 border-r border-slate-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-brand-cyan" />
                    <span className="font-outfit font-bold text-white">Antigravity OS</span>
                  </div>
                  <button onClick={handleToggleMobileMenu} className="p-1 text-slate-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-4">
                  <a href="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-900/40">Dashboard</a>
                  <a href="/cheat-sheets" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-900/40">Cheat Sheets</a>
                  <a href="/quick-revision" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-900/40">Quick Revision</a>
                  <a href="/mock-arena" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-slate-900/40">Mock Arena</a>
                </nav>
              </div>

              <div className="border-t border-slate-900 pt-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase">Readiness Score</div>
                <div className="text-xl font-bold font-mono text-brand-cyan">{readinessPercent}%</div>
              </div>
            </div>
          </div>
        )}

        {/* Viewport content */}
        <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
          <Navbar 
            progress={readinessPercent} 
            onToggleMobileMenu={handleToggleMobileMenu} 
            mobileMenuOpen={mobileMenuOpen} 
            theme={theme}
            setTheme={setTheme}
          />
          
          <main className="flex-1 p-6 md:p-10 pt-20">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard 
                    completedTopics={completedTopics} 
                    quizScores={quizScores} 
                    mockGrades={mockGrades} 
                  />
                } 
              />
              <Route 
                path="/topic/:id" 
                element={
                  <TopicDetail 
                    completedTopics={completedTopics} 
                    setCompletedTopics={setCompletedTopics} 
                    quizScores={quizScores} 
                    setQuizScores={setQuizScores} 
                    mockGrades={mockGrades} 
                    setMockGrades={setMockGrades} 
                    bookmarkedTopics={bookmarkedTopics} 
                    setBookmarkedTopics={setBookmarkedTopics} 
                  />
                } 
              />
              <Route 
                path="/mock-arena" 
                element={
                  <MockArena 
                    mockGrades={mockGrades} 
                    setMockGrades={setMockGrades} 
                  />
                } 
              />
              <Route 
                path="/cheat-sheets" 
                element={<CheatSheets />} 
              />
              <Route 
                path="/quick-revision" 
                element={<QuickRevision />} 
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
