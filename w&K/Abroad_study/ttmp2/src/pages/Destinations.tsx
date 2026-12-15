import { destinations } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Destinations({ navigate }: Props) {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524820197278-540916411e20?w=1600&h=400&fit=crop')`, backgroundSize: 'cover' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">7 Countries, Infinite Possibilities</p>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Study <span className="italic text-[#e8a735]">Abroad</span> Destinations
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From the ancient halls of Oxford to the tech campuses of Silicon Valley — discover where your education journey will take you.
          </p>
        </div>
      </section>

      {/* Destinations grid */}
      <section className="py-16 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {destinations.map((dest, i) => (
            <div
              key={dest.id}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 bg-white rounded-3xl overflow-hidden shadow-sm card-hover`}
            >
              <div className="lg:w-2/5 relative overflow-hidden" style={{ minHeight: '320px' }}>
                <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1437]/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-5xl">{dest.flag}</span>
                </div>
                <div className="absolute top-4 right-4 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-3 py-1.5 rounded-full">
                  {dest.universities} Universities
                </div>
              </div>
              <div className="lg:w-3/5 p-8 flex flex-col justify-center">
                <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-2">{dest.name}</h2>
                <p className="text-[#e8a735] font-medium text-sm mb-4">{dest.tagline}</p>
                <p className="text-[#0b1437]/60 text-sm leading-relaxed mb-6 line-clamp-3">{dest.overview}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
                    <div className="font-display text-[#0b1437] font-bold">{dest.avgTuition}</div>
                    <div className="text-xs text-[#0b1437]/50 mt-0.5">Avg. Tuition</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
                    <div className="font-display text-[#0b1437] font-bold">{dest.livingCost}</div>
                    <div className="text-xs text-[#0b1437]/50 mt-0.5">Living Cost</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
                    <div className="font-display text-[#0b1437] font-bold">{dest.students}</div>
                    <div className="text-xs text-[#0b1437]/50 mt-0.5">Int'l Students</div>
                  </div>
                  <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
                    <div className="font-display text-[#0b1437] font-bold">{dest.currency}</div>
                    <div className="text-xs text-[#0b1437]/50 mt-0.5">Currency</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {dest.highlights.map(h => (
                    <span key={h} className="text-xs bg-[#0b1437]/5 text-[#0b1437] px-3 py-1.5 rounded-full">✓ {h}</span>
                  ))}
                </div>

                <button
                  onClick={() => navigate('destination-detail', { id: dest.id })}
                  className="self-start px-6 py-3 bg-[#0b1437] text-white text-sm font-bold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors"
                >
                  Explore {dest.name} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#e8a735]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-[#0b1437] font-bold mb-4">Not Sure Which Country is Right for You?</h2>
          <p className="text-[#0b1437]/70 mb-6">Our expert counsellors will help you choose the perfect destination based on your goals, budget, and career aspirations.</p>
          <button onClick={() => navigate('counselling')} className="px-8 py-4 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#152057] transition-colors">
            Get Free Counselling →
          </button>
        </div>
      </section>
    </div>
  );
}
