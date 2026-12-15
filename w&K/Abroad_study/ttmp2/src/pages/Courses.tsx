import { useState, useMemo } from 'react';
import { courses } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Courses({ navigate }: Props) {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [level, setLevel] = useState('');
  const [subject, setSubject] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  const filtered = useMemo(() => courses.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.university.toLowerCase().includes(search.toLowerCase());
    const matchCountry = !country || c.country === country;
    const matchLevel = !level || c.level === level;
    const matchSubject = !subject || c.subject === subject;
    return matchSearch && matchCountry && matchLevel && matchSubject;
  }), [search, country, level, subject]);

  const subjects = [...new Set(courses.map(c => c.subject))];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">10,000+ Programs</p>
          <h1 className="font-display text-5xl text-white font-bold mb-4">Course <span className="italic text-[#e8a735]">Finder</span></h1>
          <p className="text-white/60 max-w-xl">Explore bachelor's, master's, and doctoral programs from world-class universities. Find your perfect academic pathway.</p>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-3">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search by course or university..."
            className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm flex-1 min-w-48 focus:border-[#e8a735] focus:outline-none"
          />
          <select value={country} onChange={e => setCountry(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">🌍 Destination</option>
            {['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">🎓 Degree Level</option>
            <option>Bachelors</option>
            <option>Masters</option>
            <option>PhD</option>
          </select>
          <select value={subject} onChange={e => setSubject(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">📚 Subject Area</option>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
          {(search || country || level || subject) && (
            <button onClick={() => { setSearch(''); setCountry(''); setLevel(''); setSubject(''); }} className="px-4 py-2.5 text-[#0b1437]/50 text-sm hover:text-[#0b1437] transition-colors">
              Clear filters ✕
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[#0b1437]/50 text-sm">{filtered.length} courses found</p>
        </div>

        {/* Subject chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSubject('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!subject ? 'bg-[#0b1437] text-white' : 'bg-[#f5f0e8] text-[#0b1437] hover:bg-[#0b1437]/10'}`}
          >
            All Subjects
          </button>
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setSubject(s === subject ? '' : s)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${subject === s ? 'bg-[#e8a735] text-[#0b1437]' : 'bg-[#f5f0e8] text-[#0b1437] hover:bg-[#e8a735]/20'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-2">No courses found</h3>
              <p className="text-[#0b1437]/50">Try different search terms or filters</p>
            </div>
          ) : filtered.map(course => (
            <div key={course.id} className="bg-white border-2 border-gray-100 rounded-2xl p-6 card-hover cursor-pointer hover:border-[#e8a735]/50" onClick={() => setSelectedCourse(course)}>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      course.level === 'PhD' ? 'bg-purple-50 text-purple-700' :
                      course.level === 'Masters' ? 'bg-blue-50 text-blue-700' :
                      'bg-green-50 text-green-700'
                    }`}>{course.level}</span>
                    <span className="text-xs bg-[#f5f0e8] text-[#0b1437] px-2.5 py-1 rounded-full">{course.subject}</span>
                  </div>
                  <h3 className="font-display text-[#0b1437] font-bold text-xl mb-1">{course.name}</h3>
                  <p className="text-[#0b1437]/50 text-sm mb-3">🎓 {course.university} · 📍 {course.country}</p>
                  <p className="text-[#0b1437]/60 text-sm line-clamp-2">{course.description}</p>
                </div>
                <div className="flex md:flex-col gap-4 md:gap-2 md:text-right md:min-w-[140px]">
                  <div>
                    <div className="font-display font-bold text-[#e8a735] text-lg">{course.tuition}</div>
                    <div className="text-[#0b1437]/40 text-xs">per year</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-[#0b1437]/60">⏱️ {course.duration}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-[#0b1437]/60">📅 {course.intake} Intake</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-red-500 font-medium text-xs">Deadline: {course.deadline}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-3 items-center justify-between">
                <div className="flex gap-4 text-xs text-[#0b1437]/50">
                  <span>IELTS: {course.ielts}+</span>
                  <span>GMAT/GRE: {course.gmat}</span>
                </div>
                <button onClick={e => { e.stopPropagation(); navigate('counselling'); }} className="px-4 py-2 bg-[#0b1437] text-white text-xs font-bold rounded-lg hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                  Apply Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="bg-[#0b1437] p-6 rounded-t-2xl">
              <button onClick={() => setSelectedCourse(null)} className="text-white/50 text-sm mb-3 hover:text-white">← Back to results</button>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full mr-2 ${
                selectedCourse.level === 'PhD' ? 'bg-purple-500/30 text-purple-200' :
                selectedCourse.level === 'Masters' ? 'bg-blue-500/30 text-blue-200' :
                'bg-green-500/30 text-green-200'
              }`}>{selectedCourse.level}</span>
              <h2 className="font-display text-white text-2xl font-bold mt-3">{selectedCourse.name}</h2>
              <p className="text-[#e8a735] mt-1">{selectedCourse.university} · {selectedCourse.country}</p>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-3 gap-3">
                {[
                  ['💰', 'Tuition', selectedCourse.tuition + '/yr'],
                  ['⏱️', 'Duration', selectedCourse.duration],
                  ['📅', 'Intake', selectedCourse.intake],
                ].map(([icon, label, value]) => (
                  <div key={label as string} className="bg-[#f5f0e8] rounded-xl p-3 text-center">
                    <div className="text-xl mb-1">{icon}</div>
                    <div className="font-bold text-[#0b1437] text-sm">{value}</div>
                    <div className="text-[#0b1437]/50 text-xs">{label}</div>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="font-semibold text-[#0b1437] mb-2">About the Program</h4>
                <p className="text-[#0b1437]/70 text-sm leading-relaxed">{selectedCourse.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-[#0b1437]/50 text-xs mb-1">IELTS Requirement</div>
                  <div className="font-bold text-[#0b1437]">{selectedCourse.ielts}+ overall</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-[#0b1437]/50 text-xs mb-1">GMAT/GRE</div>
                  <div className="font-bold text-[#0b1437]">{selectedCourse.gmat}</div>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <div className="text-red-500 text-xs mb-1">Application Deadline</div>
                  <div className="font-bold text-red-700">{selectedCourse.deadline}</div>
                </div>
                <div className="bg-[#f5f0e8] rounded-xl p-4">
                  <div className="text-[#0b1437]/50 text-xs mb-1">Subject Area</div>
                  <div className="font-bold text-[#0b1437]">{selectedCourse.subject}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => { navigate('counselling'); setSelectedCourse(null); }} className="flex-1 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
                  Apply with Guidance
                </button>
                <button onClick={() => setSelectedCourse(null)} className="flex-1 py-3 border-2 border-[#0b1437] text-[#0b1437] font-bold rounded-xl hover:bg-[#0b1437] hover:text-white transition-colors">
                  Save to Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
