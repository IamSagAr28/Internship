import { useState } from 'react';
import { COUNSELLORS, OFFICES } from '../data/constants';

interface CounsellingPageProps {
  onNavigate: (page: string) => void;
}

export default function CounsellingPage({ onNavigate }: CounsellingPageProps) {
  const [step, setStep] = useState(1);
  const [selectedCounsellor, setSelectedCounsellor] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '', destination: '', level: '', course: '', ielts: '', gpa: '', workExp: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const counsellor = COUNSELLORS.find(c => c.id === selectedCounsellor);

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1B3E] to-[#1A3A6E] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-label text-[#F59E0B] mb-2">Expert Guidance</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">
            Free <span className="italic text-[#F59E0B]">Counselling</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">Get personalised advice from our certified education counsellors — completely free, no obligation.</p>
          <div className="flex flex-wrap gap-4 mt-5">
            {['45,000+ Students Helped', '18+ Years Experience', 'Certified Counsellors', '12 Countries Covered'].map(item => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                <span className="text-[#F59E0B]">✓</span>{item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Meet our counsellors */}
            <div className="mb-10">
              <h2 className="font-serif text-3xl text-[#0B1B3E] mb-6">Meet Our Counsellors</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {COUNSELLORS.map(c => (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCounsellor(c.id)}
                    className={`bg-white rounded-2xl p-5 border-2 cursor-pointer transition-all card-lift ${selectedCounsellor === c.id ? 'border-[#E84B1A]' : 'border-transparent hover:border-gray-200'}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <img src={c.image} alt={c.name} className="w-14 h-14 rounded-full object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-bold text-[#0B1B3E]">{c.name}</div>
                        <div className="text-gray-400 text-xs">{c.role}</div>
                        <div className="flex items-center gap-0.5 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className={`text-xs ${i < Math.floor(c.rating) ? 'text-[#F59E0B]' : 'text-gray-200'}`}>★</span>
                          ))}
                          <span className="text-xs text-gray-400 ml-1">{c.rating}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3">{c.bio}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {c.specialization.map(s => (
                        <span key={s} className="px-2.5 py-0.5 bg-[#0B1B3E]/8 text-[#0B1B3E] text-xs rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 border-t border-gray-50 pt-3">
                      <span>🎓 {c.students} students</span>
                      <span>⏱️ {c.experience} exp.</span>
                      <span>🌐 {c.languages.length} languages</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slot selection */}
            {selectedCounsellor && counsellor && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-8">
                <h3 className="font-bold text-[#0B1B3E] text-xl mb-4">
                  Select a Slot with {counsellor.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {counsellor.slots.map(slot => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${selectedSlot === slot ? 'bg-[#E84B1A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-[#E84B1A]/10 hover:text-[#E84B1A]'}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Enquiry form */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-[#0B1B3E] text-xl mb-5">
                {submitted ? 'Thank You!' : 'Book Your Free Session'}
              </h3>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✅</div>
                  <h4 className="font-bold text-[#0B1B3E] text-xl mb-2">Counselling Request Received!</h4>
                  <p className="text-gray-500 text-sm max-w-sm mx-auto mb-4">
                    {counsellor ? counsellor.name : 'One of our counsellors'} will call you within 2 business hours to confirm your appointment.
                  </p>
                  <div className="bg-[#FAFAF5] rounded-xl p-4 text-left max-w-sm mx-auto text-sm text-gray-600 space-y-1">
                    <div>📞 We'll call: <span className="font-medium">{form.phone}</span></div>
                    <div>✉️ Email: <span className="font-medium">{form.email}</span></div>
                    {selectedSlot && <div>🕙 Preferred slot: <span className="font-medium">{selectedSlot}</span></div>}
                  </div>
                  <button onClick={() => { setSubmitted(false); setStep(1); setSelectedCounsellor(null); setSelectedSlot(null); }} className="mt-4 text-[#E84B1A] font-semibold text-sm hover:underline">
                    Book another session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Full Name *</label>
                      <input type="text" required value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] transition-colors" placeholder="Priya Sharma" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Email Address *</label>
                      <input type="email" required value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] transition-colors" placeholder="priya@email.com" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Phone Number *</label>
                      <input type="tel" required value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] transition-colors" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">City</label>
                      <select value={form.city} onChange={e => setForm(p => ({...p, city: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-600">
                        <option value="">Select City</option>
                        {['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Other'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Preferred Destination</label>
                      <select value={form.destination} onChange={e => setForm(p => ({...p, destination: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-600">
                        <option value="">Select Destination</option>
                        {['Australia', 'UK', 'USA', 'Canada', 'Ireland', 'New Zealand', 'Germany', 'Not Sure Yet'].map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Study Level</label>
                      <select value={form.level} onChange={e => setForm(p => ({...p, level: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] text-gray-600">
                        <option value="">Select Level</option>
                        {['Undergraduate', 'Masters', 'PhD', 'Diploma', 'Not Sure'].map(l => <option key={l}>{l}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">IELTS/English Score</label>
                      <input type="text" value={form.ielts} onChange={e => setForm(p => ({...p, ielts: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" placeholder="e.g. 7.0 or Not taken yet" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 mb-1.5 block">GPA / Percentage</label>
                      <input type="text" value={form.gpa} onChange={e => setForm(p => ({...p, gpa: e.target.value}))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A]" placeholder="e.g. 8.5 CGPA or 75%" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Message / Additional Info</label>
                    <textarea value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))} rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#E84B1A] resize-none" placeholder="Tell us your goals, concerns, or any specific questions you have..." />
                  </div>
                  <button type="submit" className="w-full bg-[#E84B1A] hover:bg-[#d43e10] text-white font-bold py-3.5 rounded-xl text-sm transition-colors">
                    Book Free Counselling Session →
                  </button>
                  <p className="text-xs text-center text-gray-400">We respect your privacy. No spam — just expert guidance.</p>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-[#0B1B3E] rounded-2xl p-5 text-white">
              <h3 className="font-bold text-lg mb-4">Why Free Counselling?</h3>
              <div className="space-y-3">
                {[
                  ['🎯', 'Personalised plan based on your profile'],
                  ['🏆', 'Scholarship identification & guidance'],
                  ['📄', 'SOP & application strategy session'],
                  ['✈️', 'Visa requirements explained clearly'],
                  ['💰', 'Education loan & funding options'],
                  ['🌍', 'Career prospects post-graduation'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-start gap-2.5 text-sm text-white/80">
                    <span>{icon}</span>{text}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-bold text-[#0B1B3E] text-lg mb-4">Our Offices</h3>
              <div className="space-y-3">
                {OFFICES.slice(0, 4).map(office => (
                  <div key={office.city} className="p-3 bg-[#FAFAF5] rounded-xl">
                    <div className="font-semibold text-[#0B1B3E] text-sm mb-0.5">📍 {office.city}</div>
                    <div className="text-xs text-gray-400">{office.phone}</div>
                    <div className="text-xs text-gray-400">{office.hours}</div>
                  </div>
                ))}
              </div>
              <button className="mt-3 w-full text-[#E84B1A] text-xs font-semibold">View all offices →</button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <div className="text-2xl mb-2">⭐</div>
              <div className="font-bold text-[#0B1B3E] mb-1">4.9/5 Average Rating</div>
              <div className="text-gray-500 text-xs">Based on 12,000+ student reviews on Google and Facebook.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
