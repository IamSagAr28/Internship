import React, { useState } from 'react';
import { FileText, Search, Table, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topics } from '../data/topics';

export default function CheatSheets() {
  const [activeSubTab, setActiveSubTab] = useState('terms'); // terms, comparisons
  const [searchVal, setSearchVal] = useState('');

  // Collect all terms
  const allTerms = [];
  topics.forEach(topic => {
    if (topic.sections.cheatSheet) {
      topic.sections.cheatSheet.forEach(item => {
        allTerms.push({
          ...item,
          topicTitle: topic.title,
          topicId: topic.id
        });
      });
    }
  });

  // Filter terms by search
  const filteredTerms = allTerms.filter(t => 
    t.term.toLowerCase().includes(searchVal.toLowerCase()) || 
    t.meaning.toLowerCase().includes(searchVal.toLowerCase()) ||
    t.topicTitle.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto px-4 md:px-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit leading-tight">Cheat Sheets & Comparisons</h1>
          <p className="text-xs text-slate-500 font-outfit mt-0.5">Quick-look definitions and comparison matrices across all concepts.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-950/80 border border-slate-900 p-0.5 rounded-xl gap-0.5">
          <button
            onClick={() => setActiveSubTab('terms')}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
              activeSubTab === 'terms' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            Glossary Terms
          </button>
          <button
            onClick={() => setActiveSubTab('comparisons')}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
              activeSubTab === 'comparisons' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            Matrices
          </button>
        </div>
      </div>

      {activeSubTab === 'terms' ? (
        <div className="space-y-6">
          {/* Search bar */}
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500" />
            </div>
            <input
              type="text"
              placeholder="Search glossary terms or definitions..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-850 rounded-xl text-slate-300 placeholder-slate-600 text-xs focus:outline-none focus:border-brand-blue/60 transition-all font-outfit"
            />
          </div>

          {/* Terms Table */}
          <div className="glass-panel border border-slate-800 rounded-3xl overflow-hidden bg-slate-950/40">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-950">
                    <th className="p-4 font-outfit font-semibold text-brand-cyan w-1/4">Term</th>
                    <th className="p-4 font-outfit font-semibold text-slate-300 w-1/2">One-Line Meaning</th>
                    <th className="p-4 font-outfit font-semibold text-slate-500 w-1/4">Source Module</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTerms.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-900/60 hover:bg-slate-900/20 last:border-b-0">
                      <td className="p-4 font-mono font-bold text-slate-200">{item.term}</td>
                      <td className="p-4 font-outfit text-slate-400 leading-normal">{item.meaning}</td>
                      <td className="p-4 font-outfit text-slate-500">
                        <Link to={`/topic/${item.topicId}`} className="hover:text-brand-blue transition-colors">
                          {item.topicTitle.split(' & ')[0]}
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {filteredTerms.length === 0 && (
                    <tr>
                      <td colSpan="3" className="p-8 text-center text-xs text-slate-500 font-outfit">
                        No matching glossary term found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {topics.map((topic) => {
            const table = topic.sections.comparisons;
            if (!table) return null;
            return (
              <div key={topic.id} className="space-y-3.5 animate-fade-in">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center text-brand-cyan">
                    <Table className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-sm font-bold text-white font-outfit">{topic.title} Comparisons</h3>
                </div>

                <div className="glass-panel border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/40">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-900 bg-slate-950">
                          {table.headers.map((h, i) => (
                            <th key={i} className="p-3 font-outfit font-semibold text-slate-350">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, idx) => (
                          <tr key={idx} className="border-b border-slate-900/60 hover:bg-slate-900/20 last:border-b-0">
                            {row.map((val, cellIdx) => (
                              <td key={cellIdx} className="p-3 font-outfit text-slate-400 leading-normal">{val}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
