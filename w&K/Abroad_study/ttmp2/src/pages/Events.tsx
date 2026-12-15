import { useState } from 'react';
import { events } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Events({ navigate }: Props) {
  const [activeType, setActiveType] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [registered, setRegistered] = useState<Record<number, boolean>>({});
  const [regForm, setRegForm] = useState({ name: '', email: '', phone: '' });
  const [showSuccess, setShowSuccess] = useState(false);

  const types = ['All', 'Fair', 'Webinar', 'Seminar', 'Workshop', 'Info Session'];
  const filtered = events.filter(e => activeType === 'All' || e.type === activeType);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEvent) {
      setRegistered(prev => ({ ...prev, [selectedEvent.id]: true }));
      setShowSuccess(true);
      setTimeout(() => { setShowSuccess(false); setSelectedEvent(null); }, 2000);
    }
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-ba5b892947c4?w=1600&h=400&fit=crop')`, backgroundSize: 'cover' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">Meet, Learn, Connect</p>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">Upcoming <span className="italic text-[#e8a735]">Events</span></h1>
          <p className="text-white/60 max-w-xl mx-auto">University fairs, expert webinars, information sessions, and IELTS workshops — all in one place.</p>
        </div>
      </section>

      {/* Filter */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeType === t ? 'bg-[#0b1437] text-white' : 'bg-gray-100 text-[#0b1437]/70 hover:bg-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Featured event */}
        {filtered.length > 0 && (
          <div className="mb-10">
            <div className="bg-[#0b1437] rounded-3xl overflow-hidden grid md:grid-cols-2 relative">
              <div className="absolute top-4 left-4 z-10 bg-[#e8a735] text-[#0b1437] text-xs font-bold px-3 py-1.5 rounded-full">⭐ Featured Event</div>
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img src={filtered[0].image} alt={filtered[0].title} className="w-full h-full object-cover opacity-70" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex gap-2 mb-4">
                  <span className="bg-white/10 text-white text-xs font-bold px-3 py-1 rounded-full">{filtered[0].type}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${filtered[0].mode === 'Online' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                    {filtered[0].mode}
                  </span>
                </div>
                <h2 className="font-display text-white text-3xl font-bold mb-3">{filtered[0].title}</h2>
                <div className="text-white/60 text-sm mb-2">📅 {filtered[0].date} · 🕐 {filtered[0].time}</div>
                <div className="text-white/60 text-sm mb-4">📍 {filtered[0].location}</div>
                <p className="text-white/50 text-sm mb-5 line-clamp-2">{filtered[0].description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs text-white/40">{filtered[0].registered}/{filtered[0].seats} registered</div>
                  <div className="h-1.5 flex-1 mx-4 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#e8a735] rounded-full" style={{ width: `${(filtered[0].registered / filtered[0].seats) * 100}%` }} />
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEvent(filtered[0])}
                  className={`px-6 py-3 font-bold rounded-xl transition-colors text-sm ${
                    registered[filtered[0].id]
                      ? 'bg-green-500 text-white cursor-default'
                      : 'bg-[#e8a735] text-[#0b1437] hover:bg-[#f5c55a]'
                  }`}
                >
                  {registered[filtered[0].id] ? '✅ Registered!' : 'Register Free →'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Event grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.slice(1).map(ev => (
            <div key={ev.id} className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden card-hover">
              <div className="relative h-44 overflow-hidden">
                <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-[#0b1437] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {ev.type}
                </div>
                <div className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${ev.mode === 'Online' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  {ev.mode}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[#0b1437] font-bold text-lg mb-2 line-clamp-2">{ev.title}</h3>
                <div className="space-y-1 text-xs text-[#0b1437]/50 mb-3">
                  <div>📅 {ev.date} · 🕐 {ev.time}</div>
                  <div>📍 {ev.location}</div>
                </div>
                <p className="text-[#0b1437]/60 text-sm line-clamp-2 mb-4">{ev.description}</p>
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-[#0b1437]/40 mb-1">
                    <span>Seats filled</span>
                    <span>{ev.registered}/{ev.seats}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#e8a735] rounded-full" style={{ width: `${(ev.registered / ev.seats) * 100}%` }} />
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEvent(ev)}
                  className={`w-full py-2.5 font-bold text-sm rounded-xl transition-colors ${
                    registered[ev.id]
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : 'bg-[#0b1437] text-white hover:bg-[#e8a735] hover:text-[#0b1437]'
                  }`}
                >
                  {registered[ev.id] ? '✅ Registered!' : 'Register Free'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">📅</div>
            <h3 className="font-display text-xl text-[#0b1437] font-bold">No events of this type</h3>
            <p className="text-[#0b1437]/40 text-sm mt-1">Check back soon or select a different category</p>
          </div>
        )}
      </div>

      {/* Registration Modal */}
      {selectedEvent && !showSuccess && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-[#0b1437] p-6 rounded-t-2xl">
              <button onClick={() => setSelectedEvent(null)} className="text-white/50 text-sm mb-3 hover:text-white">← Cancel</button>
              <h2 className="font-display text-xl text-white font-bold">{selectedEvent.title}</h2>
              <p className="text-[#e8a735] text-sm mt-1">📅 {selectedEvent.date} · {selectedEvent.mode}</p>
            </div>
            <form onSubmit={handleRegister} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Full Name *</label>
                <input required type="text" value={regForm.name} onChange={e => setRegForm(p => ({ ...p, name: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Arjun Sharma" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Email Address *</label>
                <input required type="email" value={regForm.email} onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="arjun@email.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Phone Number *</label>
                <input required type="tel" value={regForm.phone} onChange={e => setRegForm(p => ({ ...p, phone: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="+91 98765 43210" />
              </div>
              <button type="submit" className="w-full py-3.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
                Confirm Registration →
              </button>
              <p className="text-center text-xs text-[#0b1437]/40">By registering, you agree to receive event updates via email and SMS.</p>
            </form>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal-overlay">
          <div className="bg-white rounded-2xl p-8 text-center max-w-sm w-full">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-2">You're Registered!</h2>
            <p className="text-[#0b1437]/60 text-sm">A confirmation has been sent to your email. We look forward to seeing you!</p>
          </div>
        </div>
      )}
    </div>
  );
}
