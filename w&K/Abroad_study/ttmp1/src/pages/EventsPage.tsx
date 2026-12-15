import { useState } from 'react';
import { EVENTS } from '../data/constants';

interface EventsPageProps {
  onNavigate: (page: string) => void;
}

export default function EventsPage({ onNavigate }: EventsPageProps) {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [filterMode, setFilterMode] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [registered, setRegistered] = useState<number[]>([]);
  const [registrationForm, setRegistrationForm] = useState({ name: '', email: '', phone: '', city: '' });
  const [showForm, setShowForm] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filtered = EVENTS.filter(e => {
    const matchMode = filterMode === 'all' || e.mode.toLowerCase().includes(filterMode);
    const matchType = filterType === 'all' || e.type === filterType;
    return matchMode && matchType;
  });

  const handleRegister = (e: React.FormEvent, eventId: number) => {
    e.preventDefault();
    setRegistered([...registered, eventId]);
    setFormSubmitted(true);
    setTimeout(() => {
      setShowForm(null);
      setFormSubmitted(false);
    }, 2000);
  };

  const types = ['all', 'University Fair', 'Webinar', 'Info Session', 'Masterclass', 'Workshop', 'Bootcamp'];

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      <div className="bg-[#0B1B3E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Connect & Learn</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            Events & <span className="italic text-[#F59E0B]">Fairs</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">Meet university representatives, attend expert webinars, and get personalised guidance at our events across India.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          <div className="flex rounded-xl overflow-hidden border border-gray-200 text-sm">
            {[['all', 'All Modes'], ['in-person', 'In-Person'], ['online', 'Online'], ['hybrid', 'Hybrid']].map(([val, label]) => (
              <button key={val} onClick={() => setFilterMode(val)} className={`px-4 py-2 font-medium transition-colors ${filterMode === val ? 'bg-[#0B1B3E] text-white' : 'text-gray-600 hover:bg-gray-50'}`}>{label}</button>
            ))}
          </div>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 outline-none cursor-pointer">
            {types.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Events list */}
        <div className="flex-1 min-w-0 space-y-5">
          {filtered.map(event => {
            const isRegistered = registered.includes(event.id);
            const pctFull = (event.registered / event.seats) * 100;
            const isSelected = selectedEvent === event.id;

            return (
              <div
                key={event.id}
                className={`bg-white rounded-2xl overflow-hidden border-2 transition-all cursor-pointer card-lift ${isSelected ? 'border-[#E84B1A]' : 'border-transparent'}`}
                onClick={() => setSelectedEvent(isSelected ? null : event.id)}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-56 h-40 md:h-auto flex-shrink-0 overflow-hidden relative">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/20" />
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className="bg-[#0B1B3E] text-white text-xs font-semibold px-2.5 py-1 rounded-full">{event.type}</span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${event.mode === 'Online' ? 'bg-green-500 text-white' : event.mode === 'Hybrid' ? 'bg-purple-500 text-white' : 'bg-blue-500 text-white'}`}>
                        {event.mode}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 p-5">
                    <h3 className="font-bold text-[#0B1B3E] text-base leading-tight mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                      <span>📅 {event.date}</span>
                      <span>🕙 {event.time}</span>
                      <span>📍 {event.location}</span>
                    </div>

                    {isSelected && (
                      <div className="mb-3">
                        <p className="text-gray-600 text-sm leading-relaxed mb-2">{event.description}</p>
                        {event.universities.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {event.universities.map(u => (
                              <span key={u} className="text-xs bg-[#0B1B3E]/10 text-[#0B1B3E] px-2 py-0.5 rounded-full">{u}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {event.tags.map(tag => <span key={tag} className="text-xs bg-orange-50 text-[#E84B1A] px-2 py-0.5 rounded-full font-medium">{tag}</span>)}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>{event.registered} registered</span>
                          <span>{event.seats - event.registered} seats left</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${pctFull}%` }} />
                        </div>
                      </div>
                      <button
                        onClick={e => { e.stopPropagation(); setShowForm(event.id); }}
                        className={`px-5 py-2 rounded-full text-xs font-bold transition-colors flex-shrink-0 ${isRegistered ? 'bg-green-100 text-green-700' : 'bg-[#E84B1A] text-white hover:bg-[#d43e10]'}`}
                      >
                        {isRegistered ? '✓ Registered' : 'Register Free →'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📅</div>
              <div className="font-bold text-[#0B1B3E] text-xl mb-2">No events found</div>
              <div className="text-gray-400">Try different filters</div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-72 flex-shrink-0 hidden lg:block space-y-5">
          <div className="bg-[#0B1B3E] rounded-2xl p-5 text-white">
            <h3 className="font-bold text-lg mb-4">Upcoming Highlights</h3>
            <div className="space-y-3">
              {EVENTS.slice(0, 3).map(e => (
                <div key={e.id} className="flex gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setSelectedEvent(e.id)}>
                  <div className="w-10 h-10 bg-[#E84B1A] rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 text-center leading-tight">
                    {e.date.split(' ').slice(1, 2).join('')}<br/>{e.date.split(' ')[0].slice(0, 3)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm line-clamp-2">{e.title}</div>
                    <div className="text-white/50 text-xs mt-0.5">{e.mode}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#E84B1A] rounded-2xl p-5 text-white text-center">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="font-bold text-lg mb-1">Can't find an event?</h3>
            <p className="text-white/80 text-xs mb-3">Book a 1-on-1 counselling session with our experts.</p>
            <button onClick={() => onNavigate('counselling')} className="bg-white text-[#E84B1A] font-bold px-5 py-2 rounded-full text-sm">
              Book Session
            </button>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      {showForm !== null && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 modal-backdrop" onClick={() => setShowForm(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            {formSubmitted ? (
              <div className="text-center py-6">
                <div className="text-5xl mb-3">🎉</div>
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-1">You're Registered!</h3>
                <p className="text-gray-500 text-sm">Check your email for the confirmation and joining details.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-[#0B1B3E] text-lg">Register for Event</h3>
                  <button onClick={() => setShowForm(null)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 text-lg">×</button>
                </div>
                <div className="text-sm font-medium text-gray-500 mb-4">{EVENTS.find(e => e.id === showForm)?.title}</div>
                <form onSubmit={(e) => handleRegister(e, showForm!)} className="space-y-3">
                  <input type="text" placeholder="Full Name *" required value={registrationForm.name} onChange={e => setRegistrationForm(p => ({...p, name: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                  <input type="email" placeholder="Email Address *" required value={registrationForm.email} onChange={e => setRegistrationForm(p => ({...p, email: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                  <input type="tel" placeholder="Phone Number *" required value={registrationForm.phone} onChange={e => setRegistrationForm(p => ({...p, phone: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" />
                  <select value={registrationForm.city} onChange={e => setRegistrationForm(p => ({...p, city: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-600">
                    <option value="">Select City</option>
                    {['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Other'].map(c => <option key={c}>{c}</option>)}
                  </select>
                  <button type="submit" className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold py-3 rounded-xl text-sm transition-colors">
                    Confirm Registration →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
