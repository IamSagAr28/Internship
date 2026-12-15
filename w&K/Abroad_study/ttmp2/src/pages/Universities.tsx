import { useState, useMemo } from 'react';
import { universities } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Universities({ navigate }: Props) {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [type, setType] = useState('');
  const [sortBy, setSortBy] = useState('ranking');
  const [compareList, setCompareList] = useState<number[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = useMemo(() => {
    let result = universities.filter(u => {
      const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.city.toLowerCase().includes(search.toLowerCase());
      const matchCountry = !country || u.country === country;
      const matchType = !type || u.type === type;
      return matchSearch && matchCountry && matchType;
    });
    if (sortBy === 'ranking') result = result.sort((a, b) => a.ranking - b.ranking);
    if (sortBy === 'tuition-low') result = result.sort((a, b) => a.tuition.localeCompare(b.tuition));
    if (sortBy === 'name') result = result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [search, country, type, sortBy]);

  const toggleCompare = (id: number) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(i => i !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const compareUnis = universities.filter(u => compareList.includes(u.id));

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">750+ Partner Institutions</p>
          <h1 className="font-display text-5xl text-white font-bold mb-4">University <span className="italic text-[#e8a735]">Directory</span></h1>
          <p className="text-white/60 max-w-xl">Find, compare, and shortlist universities from around the world. Filter by country, ranking, tuition, and more.</p>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-3 items-center">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search universities..."
            className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm flex-1 min-w-48 focus:border-[#e8a735] focus:outline-none"
          />
          <select value={country} onChange={e => setCountry(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
            <option value="">🌍 All Countries</option>
            {['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
            <option value="">🏛️ All Types</option>
            <option>Public</option>
            <option>Private</option>
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
            <option value="ranking">Sort: QS Ranking</option>
            <option value="name">Sort: Name</option>
            <option value="tuition-low">Sort: Tuition</option>
          </select>
          {compareList.length > 0 && (
            <button onClick={() => setShowCompare(true)} className="px-4 py-2.5 bg-[#e8a735] text-[#0b1437] font-bold text-sm rounded-xl">
              Compare ({compareList.length})
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[#0b1437]/50 text-sm">{filtered.length} universities found</p>
          {compareList.length > 0 && (
            <p className="text-sm text-[#0b1437]/50">Select up to 3 to compare</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-3 text-center py-20">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-2">No universities found</h3>
              <p className="text-[#0b1437]/50">Try adjusting your search filters</p>
            </div>
          ) : filtered.map(uni => (
            <div key={uni.id} className={`bg-white rounded-2xl overflow-hidden border-2 card-hover ${compareList.includes(uni.id) ? 'border-[#e8a735]' : 'border-gray-100'}`}>
              <div className="relative h-40 overflow-hidden">
                <img src={uni.image} alt={uni.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-2.5 py-1 rounded-full">
                  #{uni.ranking} QS
                </div>
                <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                  {uni.logo}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[#0b1437] font-bold text-lg mb-1 line-clamp-1">{uni.name}</h3>
                <p className="text-[#0b1437]/50 text-sm mb-4">📍 {uni.city}, {uni.country}</p>

                <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                  <div className="bg-[#f5f0e8] rounded-lg p-2 text-center">
                    <div className="font-bold text-[#0b1437]">{uni.tuition}</div>
                    <div className="text-[#0b1437]/50">Tuition/yr</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-lg p-2 text-center">
                    <div className="font-bold text-[#0b1437]">{uni.programs}+</div>
                    <div className="text-[#0b1437]/50">Programs</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-lg p-2 text-center">
                    <div className="font-bold text-[#0b1437]">{uni.acceptanceRate}</div>
                    <div className="text-[#0b1437]/50">Accept Rate</div>
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap mb-4">
                  {uni.intakes.map(intake => (
                    <span key={intake} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">{intake} Intake</span>
                  ))}
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{uni.type}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">Est. {uni.founded}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('counselling')}
                    className="flex-1 py-2 bg-[#0b1437] text-white text-xs font-bold rounded-lg hover:bg-[#152057] transition-colors"
                  >
                    Apply Now
                  </button>
                  <button
                    onClick={() => toggleCompare(uni.id)}
                    className={`px-3 py-2 text-xs font-bold rounded-lg border-2 transition-colors ${
                      compareList.includes(uni.id)
                        ? 'border-[#e8a735] bg-[#e8a735] text-[#0b1437]'
                        : 'border-gray-200 text-[#0b1437] hover:border-[#e8a735]'
                    }`}
                  >
                    {compareList.includes(uni.id) ? '✓' : '+'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compare Modal */}
      {showCompare && compareList.length > 0 && (
        <div className="modal-overlay" onClick={() => setShowCompare(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-display text-2xl text-[#0b1437] font-bold">University Comparison</h2>
              <button onClick={() => setShowCompare(false)} className="text-gray-400 hover:text-[#0b1437] text-2xl">×</button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left p-3">Feature</th>
                    {compareUnis.map(u => <th key={u.id} className="p-3">{u.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Country', 'country'],
                    ['QS Ranking', 'ranking'],
                    ['Tuition/Year', 'tuition'],
                    ['Programs', 'programs'],
                    ['Type', 'type'],
                    ['Acceptance Rate', 'acceptanceRate'],
                    ['Founded', 'founded'],
                  ].map(([label, key]) => (
                    <tr key={label}>
                      <td className="p-3 font-medium text-[#0b1437]/70">{label}</td>
                      {compareUnis.map(u => <td key={u.id} className="p-3 text-center font-semibold text-[#0b1437]">{(u as any)[key]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
