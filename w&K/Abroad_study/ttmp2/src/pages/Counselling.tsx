import { useState } from 'react';
import { counsellors, offices } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Counselling({ navigate }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '',
    destination: '', level: '', course: '', budget: '',
    experience: '', date: '', time: '', counsellor: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: string, value: string) => setForm(p => ({ ...p, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen bg-[#fafaf7] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-[#e8a735] flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
          <h1 className="font-display text-4xl text-[#0b1437] font-bold mb-3">Booking Confirmed!</h1>
          <p className="text-[#0b1437]/60 text-lg mb-6">Thank you, <strong>{form.name}</strong>. Your counselling session has been booked for <strong>{form.date} at {form.time}</strong>.</p>
          <p className="text-[#0b1437]/50 text-sm mb-8">A confirmation email has been sent to <strong>{form.email}</strong>. Our counsellor will contact you 15 minutes before the session.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name: '', email: '', phone: '', city: '', destination: '', level: '', course: '', budget: '', experience: '', date: '', time: '', counsellor: '', message: '' }); }} className="px-6 py-3 border border-[#0b1437] text-[#0b1437] font-semibold rounded-xl hover:bg-[#0b1437] hover:text-white transition-colors">
              Book Another Session
            </button>
            <button onClick={() => navigate('portal')} className="px-6 py-3 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
              Go to Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-16 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-3">100% Free · No Obligation</p>
            <h1 className="font-display text-5xl text-white font-bold mb-4">Book Your <span className="italic text-[#e8a735]">Free Counselling</span> Session</h1>
            <p className="text-white/60 text-lg mb-6">Get personalized guidance from our expert counsellors. We help you choose the right country, university, and course based on your profile and goals.</p>
            <div className="grid grid-cols-2 gap-3">
              {[['🎯', 'Personalized Advice'], ['📋', 'Profile Assessment'], ['🎓', 'University Shortlisting'], ['💰', 'Scholarship Guidance']].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-2 text-white/70 text-sm">
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
            <div className="text-5xl mb-3">📞</div>
            <h3 className="font-display text-xl text-white font-bold mb-1">Call Us Now</h3>
            <p className="text-[#e8a735] text-2xl font-bold">1800-102-9898</p>
            <p className="text-white/40 text-xs mt-1">Toll Free · Mon–Sat 9AM–6PM</p>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="text-white/50 text-sm">Or WhatsApp us at</p>
              <p className="text-[#e8a735] font-bold">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-10">
        {/* Booking form */}
        <div className="lg:col-span-2">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-[#0b1437] text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {step > s ? '✓' : s}
                </div>
                <span className={`text-sm hidden sm:inline ${step >= s ? 'text-[#0b1437] font-medium' : 'text-gray-400'}`}>
                  {s === 1 ? 'Your Profile' : s === 2 ? 'Your Goals' : 'Schedule'}
                </span>
                {s < 3 && <div className={`flex-1 h-0.5 w-8 ${step > s ? 'bg-[#e8a735]' : 'bg-gray-100'}`} />}
              </div>
            ))}
          </div>

          <form onSubmit={step < 3 ? (e) => { e.preventDefault(); setStep(step + 1); } : handleSubmit} className="space-y-5">
            {step === 1 && (
              <>
                <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-6 gold-underline">Your Profile</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Full Name *</label>
                    <input required type="text" value={form.name} onChange={e => update('name', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Arjun Sharma" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Email Address *</label>
                    <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="arjun@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">City *</label>
                    <select required value={form.city} onChange={e => update('city', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                      <option value="">Select your city</option>
                      {['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad', 'Other'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Academic Background</label>
                  <select value={form.experience} onChange={e => update('experience', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                    <option value="">Select your highest qualification</option>
                    {['Class 12 / HSC', 'Bachelor\'s Degree (Pursuing)', 'Bachelor\'s Degree (Completed)', 'Master\'s Degree', 'Working Professional (2+ years)'].map(q => <option key={q}>{q}</option>)}
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-6 gold-underline">Your Goals</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Preferred Destination</label>
                    <select value={form.destination} onChange={e => update('destination', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                      <option value="">Select destination</option>
                      {['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany', 'Not decided yet'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Degree Level</label>
                    <select value={form.level} onChange={e => update('level', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                      <option value="">Select level</option>
                      <option>Bachelors</option>
                      <option>Masters</option>
                      <option>PhD</option>
                      <option>Diploma / Certificate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Field of Study</label>
                    <input type="text" value={form.course} onChange={e => update('course', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="e.g., Computer Science, MBA" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Annual Budget</label>
                    <select value={form.budget} onChange={e => update('budget', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                      <option value="">Select budget</option>
                      <option>Under ₹15 LPA</option>
                      <option>₹15–25 LPA</option>
                      <option>₹25–40 LPA</option>
                      <option>Over ₹40 LPA</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Additional Message / Questions</label>
                  <textarea rows={4} value={form.message} onChange={e => update('message', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm resize-none focus:border-[#e8a735] focus:outline-none" placeholder="Tell us about your situation, goals, or any specific questions you have..." />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="font-display text-2xl text-[#0b1437] font-bold mb-6 gold-underline">Schedule Your Session</h2>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-3">Select Counsellor</label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {counsellors.map(c => (
                      <div
                        key={c.id}
                        onClick={() => update('counsellor', c.name)}
                        className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                          form.counsellor === c.name ? 'border-[#e8a735] bg-[#e8a735]/5' : 'border-gray-100 hover:border-[#e8a735]/50'
                        }`}
                      >
                        <img src={c.image} alt={c.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <div className="font-semibold text-[#0b1437] text-sm">{c.name}</div>
                          <div className="text-[#0b1437]/50 text-xs">{c.specialization}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Preferred Date *</label>
                    <input required type="date" value={form.date} onChange={e => update('date', e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0b1437] mb-2">Preferred Time *</label>
                    <select required value={form.time} onChange={e => update('time', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                      <option value="">Select time</option>
                      {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="bg-[#f5f0e8] rounded-xl p-4 text-sm text-[#0b1437]/70">
                  <strong>📋 Session Summary:</strong><br />
                  Name: {form.name} | Email: {form.email}<br />
                  Destination: {form.destination || 'Not specified'} | Level: {form.level || 'Not specified'}
                </div>
              </>
            )}

            <div className="flex justify-between mt-6">
              {step > 1 && (
                <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 border border-gray-200 text-[#0b1437] font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                  ← Previous
                </button>
              )}
              <button type="submit" className="ml-auto px-8 py-3 bg-[#0b1437] text-white font-bold rounded-xl hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                {step < 3 ? 'Next Step →' : 'Book My Session →'}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-[#0b1437] rounded-2xl p-5">
            <h3 className="font-display text-white text-lg font-bold mb-4">Our Expert Counsellors</h3>
            {counsellors.map(c => (
              <div key={c.id} className="flex items-center gap-3 py-3 border-b border-white/10 last:border-0">
                <img src={c.image} alt={c.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-[#e8a735]/40" />
                <div>
                  <div className="text-white font-medium text-sm">{c.name}</div>
                  <div className="text-[#e8a735] text-xs">{c.specialization}</div>
                  <div className="text-white/40 text-xs">{c.students.toLocaleString()} students placed · ⭐ {c.rating}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#f5f0e8] rounded-2xl p-5">
            <h3 className="font-semibold text-[#0b1437] mb-3">📍 Our Offices</h3>
            <div className="space-y-2">
              {offices.slice(0, 3).map(o => (
                <div key={o.city} className="text-sm">
                  <div className="font-semibold text-[#0b1437]">{o.city}</div>
                  <div className="text-[#0b1437]/50 text-xs">{o.phone}</div>
                </div>
              ))}
              <button onClick={() => navigate('contact')} className="text-[#e8a735] text-xs font-medium hover:underline">View all offices →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
