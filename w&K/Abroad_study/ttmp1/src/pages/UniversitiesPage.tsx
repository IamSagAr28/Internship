import { useState, useMemo } from 'react';
import { UNIVERSITIES, COURSES, DESTINATIONS } from '../data/constants';

interface UniversitiesPageProps {
  onNavigate: (page: string) => void;
}

export default function UniversitiesPage({ onNavigate }: UniversitiesPageProps) {
  const [activeTab, setActiveTab] = useState<'universities' | 'courses'>('universities');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');
  const [sortBy, setSortBy] = useState('ranking');
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const countries = [
    { id: 'all', label: 'All Countries' },
    ...DESTINATIONS.map(d => ({ id: d.id, label: `${d.flag} ${d.name}` })),
  ];

  const levels = ['all', 'Undergraduate', 'Masters', 'Postgraduate', 'PhD'];
  const subjects = ['all', 'Computer Science', 'Business', 'Engineering', 'Law', 'Medicine', 'Data Science', 'Finance', 'Public Policy'];

  const filteredUnis = useMemo(() => {
    return UNIVERSITIES
      .filter(u => {
        const matchesSearch = !searchQuery || u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.city.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCountry = filterCountry === 'all' || u.country === filterCountry;
        return matchesSearch && matchesCountry;
      })
      .sort((a, b) => {
        if (sortBy === 'ranking') return a.ranking - b.ranking;
        if (sortBy === 'tuition_asc') return parseInt(a.tuition) - parseInt(b.tuition);
        if (sortBy === 'tuition_desc') return parseInt(b.tuition) - parseInt(a.tuition);
        return 0;
      });
  }, [searchQuery, filterCountry, sortBy]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter(c => {
      const matchesSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.university.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCountry = filterCountry === 'all' || c.country === filterCountry;
      const matchesLevel = filterLevel === 'all' || c.level === filterLevel;
      const matchesSubject = filterSubject === 'all' || c.subject === filterSubject;
      return matchesSearch && matchesCountry && matchesLevel && matchesSubject;
    });
  }, [searchQuery, filterCountry, filterLevel, filterSubject]);

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(c => c !== id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, id]);
    }
  };

  const compareUnis = UNIVERSITIES.filter(u => compareList.includes(u.id));

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      {/* Header */}
      <div className="bg-[#0B1B3E] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Explore 750+ Institutions</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Universities & <span className="italic text-[#F59E0B]">Courses</span>
          </h1>
          <div className="flex bg-white/10 rounded-xl p-1 max-w-xs mb-6">
            {(['universities', 'courses'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold capitalize transition-colors ${activeTab === tab ? 'bg-[#E84B1A] text-white' : 'text-white/70 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search + Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 flex-1 min-w-48 max-w-sm shadow-sm">
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab}…`}
                className="flex-1 text-sm outline-none text-gray-700 placeholder:text-gray-400"
              />
            </div>

            <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} className="bg-white rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer shadow-sm">
              {countries.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>

            {activeTab === 'courses' && (
              <>
                <select value={filterLevel} onChange={e => setFilterLevel(e.target.value)} className="bg-white rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer shadow-sm">
                  {levels.map(l => <option key={l} value={l}>{l === 'all' ? 'All Levels' : l}</option>)}
                </select>
                <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)} className="bg-white rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer shadow-sm">
                  {subjects.map(s => <option key={s} value={s}>{s === 'all' ? 'All Subjects' : s}</option>)}
                </select>
              </>
            )}

            {activeTab === 'universities' && (
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-white rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer shadow-sm">
                <option value="ranking">Sort: Ranking</option>
                <option value="tuition_asc">Tuition: Low to High</option>
                <option value="tuition_desc">Tuition: High to Low</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Compare bar */}
      {compareList.length > 0 && (
        <div className="bg-[#F59E0B] sticky top-16 z-30 px-6 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-bold text-[#0B1B3E] text-sm">{compareList.length} universities selected for comparison</span>
              {compareUnis.map(u => (
                <span key={u.id} className="bg-[#0B1B3E] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                  {u.name.split(' ')[0]}…
                  <button onClick={() => toggleCompare(u.id)} className="hover:text-red-300">×</button>
                </span>
              ))}
            </div>
            {compareList.length >= 2 && (
              <button onClick={() => setShowCompare(true)} className="bg-[#0B1B3E] text-white font-semibold px-5 py-2 rounded-full text-sm">
                Compare Now →
              </button>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-500 text-sm">
            <span className="font-bold text-[#0B1B3E]">{activeTab === 'universities' ? filteredUnis.length : filteredCourses.length}</span> {activeTab} found
          </div>
          {activeTab === 'universities' && compareList.length === 0 && (
            <div className="text-gray-400 text-xs">Select up to 3 universities to compare</div>
          )}
        </div>

        {/* Universities grid */}
        {activeTab === 'universities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUnis.map(uni => {
              const dest = DESTINATIONS.find(d => d.id === uni.country);
              const isComparing = compareList.includes(uni.id);
              return (
                <div key={uni.id} className={`card-lift bg-white rounded-2xl overflow-hidden border-2 transition-all ${isComparing ? 'border-[#F59E0B]' : 'border-transparent'}`}>
                  <div className="relative h-40 bg-gray-100 overflow-hidden">
                    <img src={uni.image} alt={uni.name} className="w-full h-full object-cover" />
                    <div className="ribbon bg-[#F59E0B] text-[#0B1B3E]">#{uni.ranking} QS</div>
                    <button
                      onClick={() => toggleCompare(uni.id)}
                      className={`absolute bottom-2 right-2 text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${isComparing ? 'bg-[#F59E0B] text-[#0B1B3E]' : 'bg-white/80 text-gray-700 hover:bg-[#F59E0B]'}`}
                    >
                      {isComparing ? '✓ Comparing' : '+ Compare'}
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start gap-2 mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-[#0B1B3E] text-sm leading-tight">{uni.name}</h3>
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400">
                          <span>{dest?.flag}</span>
                          <span>{uni.city}</span>
                          <span>·</span>
                          <span>{uni.type}</span>
                        </div>
                      </div>
                      <span className="text-3xl">{uni.logo}</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {uni.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-orange-50 text-[#E84B1A] text-xs rounded-full font-medium">{tag}</span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-400">Tuition</div>
                        <div className="font-semibold text-[#0B1B3E]">{uni.tuition}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-400">Acceptance</div>
                        <div className="font-semibold text-[#0B1B3E]">{uni.acceptance}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-400">Courses</div>
                        <div className="font-semibold text-[#0B1B3E]">{uni.courses}+</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-400">Intake</div>
                        <div className="font-semibold text-[#0B1B3E]">{uni.intake.join(', ')}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigate('counselling')}
                      className="w-full bg-[#0B1B3E] hover:bg-[#E84B1A] text-white font-semibold py-2.5 rounded-xl text-xs transition-colors"
                    >
                      Apply Now →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Courses list */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            {filteredCourses.map(course => {
              const dest = DESTINATIONS.find(d => d.id === course.country);
              return (
                <div key={course.id} className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0B1B3E]/10 text-[#0B1B3E]">{course.level}</span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 text-[#E84B1A]">{course.subject}</span>
                      </div>
                      <h3 className="font-bold text-[#0B1B3E] text-base mb-0.5">{course.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>{dest?.flag} {course.university}</span>
                        <span>·</span>
                        <span>{course.duration}</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-2 line-clamp-1">{course.description}</p>
                    </div>
                    <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-1.5 flex-shrink-0">
                      <div className="text-right">
                        <div className="font-bold text-[#E84B1A] text-lg">{course.tuition}</div>
                        <div className="text-gray-400 text-xs">per year</div>
                      </div>
                      <div className="text-xs text-gray-500">
                        <div>🗓️ {course.intake}</div>
                        <div>⏰ Deadline: {course.deadline}</div>
                      </div>
                      <button onClick={() => onNavigate('counselling')} className="bg-[#E84B1A] hover:bg-[#d43e10] text-white font-semibold px-5 py-2 rounded-full text-xs whitespace-nowrap transition-colors">
                        Apply →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredCourses.length === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <div className="font-bold text-[#0B1B3E] text-xl mb-2">No courses found</div>
                <div className="text-gray-400">Try adjusting your search or filters</div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Comparison Modal */}
      {showCompare && compareUnis.length >= 2 && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 modal-backdrop" onClick={() => setShowCompare(false)}>
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[85vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-[#0B1B3E] text-xl">University Comparison</h2>
              <button onClick={() => setShowCompare(false)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 text-lg transition-colors">×</button>
            </div>
            <div className="overflow-x-auto p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-3 pr-4 text-gray-400 font-medium w-40">Criteria</th>
                    {compareUnis.map(u => (
                      <th key={u.id} className="text-center py-3 px-4">
                        <div className="font-bold text-[#0B1B3E] text-base">{u.name.split(' ').slice(0, 2).join(' ')}</div>
                        <div className="text-gray-400 font-normal text-xs">{u.city}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'QS Ranking', key: 'ranking', format: (v: any) => `#${v}` },
                    { label: 'Tuition/Year', key: 'tuition', format: (v: any) => v },
                    { label: 'Type', key: 'type', format: (v: any) => v },
                    { label: 'Acceptance Rate', key: 'acceptance', format: (v: any) => v },
                    { label: 'Total Courses', key: 'courses', format: (v: any) => `${v}+` },
                    { label: 'Intakes', key: 'intake', format: (v: any) => (v as string[]).join(', ') },
                    { label: 'Est. Students', key: 'students', format: (v: any) => v },
                  ].map(row => (
                    <tr key={row.label} className="border-t border-gray-50">
                      <td className="py-3 pr-4 text-gray-500 font-medium">{row.label}</td>
                      {compareUnis.map(u => (
                        <td key={u.id} className="py-3 px-4 text-center font-semibold text-[#0B1B3E]">
                          {row.format((u as any)[row.key])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex gap-3 mt-6">
                {compareUnis.map(u => (
                  <button key={u.id} onClick={() => { setShowCompare(false); onNavigate('counselling'); }} className="flex-1 bg-[#E84B1A] text-white font-semibold py-3 rounded-xl text-sm">
                    Apply to {u.name.split(' ')[0]}...
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
