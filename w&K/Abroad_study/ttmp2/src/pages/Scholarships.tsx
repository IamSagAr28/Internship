import { useState, useMemo } from 'react';
import { scholarships } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Scholarships({ navigate }: Props) {
  const [country, setCountry] = useState('');
  const [type, setType] = useState('');
  const [level, setLevel] = useState('');
  const [selected, setSelected] = useState<typeof scholarships[0] | null>(null);

  const filtered = useMemo(() => scholarships.filter(s => {
    const matchCountry = !country || s.country === country;
    const matchType = !type || s.type === type;
    const matchLevel = !level || s.level.includes(level);
    return matchCountry && matchType && matchLevel;
  }), [country, type, level]);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-20 bg-[#0b1437] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&h=400&fit=crop')`, backgroundSize: 'cover' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">₹500Cr+ Secured</p>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Scholarship <span className="italic text-[#e8a735]">Finder</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">Discover hundreds of scholarships, grants, and fellowships to fund your international education dream.</p>
          <div className="mt-8 inline-flex gap-8">
            {[['500+', 'Scholarships Listed'], ['₹500Cr+', 'Total Value'], ['72%', 'Application Success']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl font-bold text-[#e8a735]">{val}</div>
                <div className="text-white/50 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-3">
          <select value={country} onChange={e => setCountry(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">🌍 All Countries</option>
            {['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">📋 All Types</option>
            <option>Government</option>
            <option>Merit</option>
            <option>University</option>
            <option>Need-based</option>
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)} className="px-3 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none">
            <option value="">🎓 All Levels</option>
            <option>Bachelors</option>
            <option>Masters</option>
            <option>PhD</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-6">
          <p className="text-[#0b1437]/50 text-sm">{filtered.length} scholarships found</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(s => (
            <div key={s.id} className="bg-white border-2 border-gray-100 rounded-2xl p-5 card-hover cursor-pointer hover:border-[#e8a735]/50" onClick={() => setSelected(s)}>
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  s.type === 'Government' ? 'bg-blue-50 text-blue-700' :
                  s.type === 'Merit' ? 'bg-green-50 text-green-700' :
                  'bg-purple-50 text-purple-700'
                }`}>{s.type}</span>
                {s.renewable && <span className="text-xs bg-[#e8a735]/10 text-[#c8891f] px-2 py-1 rounded-full font-medium">Renewable</span>}
              </div>

              <h3 className="font-display text-[#0b1437] font-bold text-lg mb-2 line-clamp-2">{s.name}</h3>
              <p className="text-[#0b1437]/50 text-xs mb-4">By {s.provider} · {s.country}</p>

              <div className="bg-gradient-to-r from-[#0b1437] to-[#152057] rounded-xl p-4 mb-4">
                <div className="text-[#e8a735] font-display font-bold text-2xl">{s.amount}</div>
                <div className="text-white/60 text-xs mt-1">Covers: {s.covers}</div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#0b1437]/50">Eligibility</span>
                  <span className="text-[#0b1437] font-medium text-right max-w-[60%] line-clamp-1">{s.eligibility}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0b1437]/50">Level</span>
                  <span className="text-[#0b1437] font-medium">{s.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-500">⏰ Deadline</span>
                  <span className="text-red-600 font-bold">{s.deadline}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-[#0b1437] p-6 rounded-t-2xl">
              <button onClick={() => setSelected(null)} className="text-white/50 text-sm mb-3 hover:text-white">← Close</button>
              <h2 className="font-display text-white text-2xl font-bold">{selected.name}</h2>
              <p className="text-[#e8a735] mt-1">{selected.provider} · {selected.country}</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-[#f5f0e8] rounded-xl p-4">
                <div className="font-display text-3xl font-bold text-[#0b1437]">{selected.amount}</div>
                <div className="text-[#0b1437]/60 text-sm">Covers: {selected.covers}</div>
              </div>
              {[
                ['Type', selected.type],
                ['Level', selected.level],
                ['Eligibility', selected.eligibility],
                ['Deadline', selected.deadline],
                ['Renewable', selected.renewable ? 'Yes' : 'No'],
              ].map(([label, value]) => (
                <div key={label as string} className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-[#0b1437]/50 text-sm">{label}</span>
                  <span className="font-medium text-[#0b1437] text-sm text-right">{value as string}</span>
                </div>
              ))}
              <div className="flex gap-3">
                <button onClick={() => { navigate('counselling'); setSelected(null); }} className="flex-1 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors text-sm">
                  Apply with Guidance
                </button>
                <button onClick={() => setSelected(null)} className="flex-1 py-3 border-2 border-[#0b1437] text-[#0b1437] font-semibold rounded-xl text-sm hover:bg-[#0b1437] hover:text-white transition-colors">
                  Save Scholarship
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
