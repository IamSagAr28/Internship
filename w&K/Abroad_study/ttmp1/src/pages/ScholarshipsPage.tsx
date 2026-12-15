import { useState, useMemo } from 'react';
import { SCHOLARSHIPS, DESTINATIONS } from '../data/constants';

interface ScholarshipsPageProps {
  onNavigate: (page: string) => void;
}

export default function ScholarshipsPage({ onNavigate }: ScholarshipsPageProps) {
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScholarship, setSelectedScholarship] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return SCHOLARSHIPS.filter(s => {
      const matchSearch = !searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.provider.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCountry = filterCountry === 'all' || s.country === filterCountry;
      const matchLevel = filterLevel === 'all' || s.level.toLowerCase().includes(filterLevel.toLowerCase());
      const matchStatus = filterStatus === 'all' || s.status === filterStatus;
      return matchSearch && matchCountry && matchLevel && matchStatus;
    });
  }, [searchQuery, filterCountry, filterLevel, filterStatus]);

  const selected = SCHOLARSHIPS.find(s => s.id === selectedScholarship);

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      {/* Header */}
      <div className="bg-[#0B1B3E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Fund Your Education</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Scholarships & <span className="italic text-[#F59E0B]">Funding</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl mb-8">
            We've helped 45,000+ students secure ₹120 Cr+ in scholarships. Find the perfect funding for your studies.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-lg">
            {[
              { value: '₹120 Cr+', label: 'Scholarships secured' },
              { value: '94%', label: 'Success rate' },
              { value: '200+', label: 'Scholarships listed' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-[#F59E0B]">{s.value}</div>
                <div className="text-white/60 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 flex-1 min-w-48 max-w-sm">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search scholarships..."
              className="flex-1 text-sm bg-transparent outline-none text-gray-700"
            />
          </div>

          <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer">
            <option value="all">All Countries</option>
            {DESTINATIONS.map(d => <option key={d.id} value={d.id}>{d.flag} {d.name}</option>)}
          </select>

          <select value={filterLevel} onChange={e => setFilterLevel(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer">
            <option value="all">All Levels</option>
            <option value="Masters">Masters</option>
            <option value="PhD">PhD</option>
            <option value="Undergraduate">Undergraduate</option>
          </select>

          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer">
            <option value="all">All Status</option>
            <option value="Open">Open</option>
            <option value="Closing Soon">Closing Soon</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Scholarship list */}
        <div className="flex-1 min-w-0">
          <div className="text-gray-500 text-sm mb-5">
            <span className="font-bold text-[#0B1B3E]">{filtered.length}</span> scholarships found
          </div>

          <div className="space-y-4">
            {filtered.map(sch => {
              const dest = DESTINATIONS.find(d => d.id === sch.country);
              return (
                <div
                  key={sch.id}
                  onClick={() => setSelectedScholarship(sch.id)}
                  className={`bg-white rounded-2xl p-6 border-2 cursor-pointer transition-all card-lift ${selectedScholarship === sch.id ? 'border-[#E84B1A]' : 'border-transparent hover:border-gray-200'}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={sch.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-bold text-[#0B1B3E] text-base leading-tight">{sch.name}</h3>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${sch.status === 'Closing Soon' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                          {sch.status}
                        </span>
                      </div>
                      <div className="text-gray-400 text-sm mb-2">{sch.provider}</div>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-3">{sch.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs">
                        <span className="flex items-center gap-1 text-[#E84B1A] font-bold text-base">🏆 {sch.amountINR}</span>
                        <span className="text-gray-400">📅 Deadline: {sch.deadline}</span>
                        <span className="text-gray-400">{dest?.flag} {dest?.name}</span>
                        <span className="text-gray-400">🎓 {sch.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <div className="font-bold text-[#0B1B3E] text-xl mb-2">No scholarships found</div>
                <div className="text-gray-400">Try adjusting your filters</div>
              </div>
            )}
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-80 flex-shrink-0 hidden lg:block">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 sticky top-40">
              <div className="h-32 overflow-hidden relative">
                <img src={selected.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3E]/80 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${selected.status === 'Closing Soon' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                    {selected.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#0B1B3E] text-base leading-tight mb-1">{selected.name}</h3>
                <div className="text-[#E84B1A] font-bold text-2xl mb-3">{selected.amountINR}</div>
                <p className="text-gray-500 text-xs mb-4 leading-relaxed">{selected.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Eligibility</div>
                  {selected.eligibility.map(e => (
                    <div key={e} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {e}
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 mb-5 text-xs text-gray-500">
                  <div>🗓️ <span className="font-semibold text-gray-700">Deadline:</span> {selected.deadline}</div>
                  <div>🎓 <span className="font-semibold text-gray-700">Level:</span> {selected.level}</div>
                  <div>🏛️ <span className="font-semibold text-gray-700">Provider:</span> {selected.provider}</div>
                  <div>📚 <span className="font-semibold text-gray-700">Subjects:</span> {selected.subjects.join(', ')}</div>
                </div>

                <button onClick={() => onNavigate('counselling')} className="w-full bg-[#E84B1A] text-white font-bold py-3 rounded-xl text-sm mb-2">
                  Apply with Our Help →
                </button>
                <button onClick={() => onNavigate('counselling')} className="w-full border border-[#0B1B3E] text-[#0B1B3E] font-semibold py-2.5 rounded-xl text-sm hover:bg-[#0B1B3E] hover:text-white transition-colors">
                  Free Eligibility Check
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scholarship Finder CTA */}
      <div className="bg-[#E84B1A] py-14 px-6 mt-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">
            Not Sure Which Scholarship You Qualify For?
          </h2>
          <p className="text-white/80 mb-6">Our scholarship advisors have a 94% success rate in finding and securing funding for students like you.</p>
          <button onClick={() => onNavigate('counselling')} className="bg-white text-[#E84B1A] font-bold px-8 py-4 rounded-full text-sm">
            Get Free Scholarship Assessment →
          </button>
        </div>
      </div>
    </div>
  );
}
