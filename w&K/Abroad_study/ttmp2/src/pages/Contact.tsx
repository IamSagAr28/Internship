import { useState } from 'react';
import { offices } from '../data';

interface Props {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Contact({ navigate }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-[#0b1437] py-14 px-6 text-center">
        <p className="text-[#e8a735] font-semibold text-sm uppercase tracking-wider mb-2">We're Here to Help</p>
        <h1 className="font-display text-5xl text-white font-bold mb-4">Contact <span className="italic text-[#e8a735]">Us</span></h1>
        <p className="text-white/60 max-w-xl mx-auto">Reach out for study abroad guidance, partnership enquiries, or any questions. Our team responds within 24 hours.</p>
      </section>

      {/* Quick contact */}
      <div className="bg-[#e8a735]">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-3 divide-x divide-[#0b1437]/20">
          {[
            { icon: '📞', label: 'Toll Free', value: '1800-102-9898' },
            { icon: '✉️', label: 'Email', value: 'info@kiaspireaabroad.com' },
            { icon: '💬', label: 'WhatsApp', value: '+91 98765 43210' },
          ].map(c => (
            <div key={c.label} className="text-center px-4">
              <div className="text-2xl mb-1">{c.icon}</div>
              <div className="text-[#0b1437]/60 text-xs mb-0.5">{c.label}</div>
              <div className="font-bold text-[#0b1437] text-sm">{c.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 gold-underline">Send Us a Message</h2>
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="font-display text-2xl text-[#0b1437] font-bold mb-2">Message Sent!</h3>
              <p className="text-[#0b1437]/60">Thank you, {form.name}. We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-5 px-6 py-3 border border-[#0b1437] text-[#0b1437] font-semibold rounded-xl hover:bg-[#0b1437] hover:text-white transition-colors text-sm">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Full Name *</label>
                  <input required type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="Arjun Sharma" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Email Address *</label>
                  <input required type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="arjun@email.com" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Phone Number</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:border-[#e8a735] focus:outline-none" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1437] mb-2">Subject *</label>
                  <select required value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-600 focus:border-[#e8a735] focus:outline-none">
                    <option value="">Select a topic</option>
                    <option>Study Abroad Counselling</option>
                    <option>University Application</option>
                    <option>Scholarship Enquiry</option>
                    <option>Visa Assistance</option>
                    <option>IELTS Coaching</option>
                    <option>Education Loan</option>
                    <option>General Enquiry</option>
                    <option>Partnership</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0b1437] mb-2">Message *</label>
                <textarea required rows={5} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm resize-none focus:border-[#e8a735] focus:outline-none" placeholder="Tell us how we can help you..." />
              </div>
              <button type="submit" className="w-full py-4 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl hover:bg-[#f5c55a] transition-colors">
                Send Message →
              </button>
              <p className="text-center text-xs text-[#0b1437]/40">We typically respond within 2-4 business hours</p>
            </form>
          )}
        </div>

        {/* Offices */}
        <div>
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 gold-underline">Our Offices</h2>
          <div className="space-y-4">
            {offices.map(o => (
              <div key={o.city} className="bg-[#f5f0e8] rounded-2xl p-5 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0b1437] flex items-center justify-center text-[#e8a735] font-bold flex-shrink-0 mt-0.5">
                  📍
                </div>
                <div>
                  <h3 className="font-display text-[#0b1437] font-bold text-lg mb-1">{o.city}</h3>
                  <p className="text-[#0b1437]/60 text-sm mb-2">{o.address}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-[#0b1437]/70">
                    <span>📞 {o.phone}</span>
                    <span>✉️ {o.email}</span>
                    <span>🕐 {o.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-[#0b1437] rounded-2xl text-center">
            <p className="text-white/60 text-sm mb-3">Prefer a face-to-face consultation?</p>
            <button onClick={() => navigate('counselling')} className="px-6 py-2.5 bg-[#e8a735] text-[#0b1437] font-bold rounded-xl text-sm hover:bg-[#f5c55a] transition-colors">
              Book In-Person Session →
            </button>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section className="py-12 bg-[#f5f0e8]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-3xl text-[#0b1437] font-bold mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: 'Is KiAspireAbroad\'s counselling really free?', a: 'Yes, our initial counselling sessions are 100% free. We earn through university partnerships, not by charging students.' },
              { q: 'How long does the application process take?', a: 'Typically 4-6 months from profile assessment to visa approval. Starting early (6-8 months before intake) gives you the best options.' },
              { q: 'Do you guarantee admissions?', a: 'We do not guarantee admissions — no ethical consultant can. We do guarantee our best guidance to maximize your chances.' },
              { q: 'Can you help with education loans?', a: 'Yes! We partner with major banks and NBFCs to help you secure the best education loan with minimal documentation.' },
              { q: 'How many countries do you cover?', a: 'We specialize in 7 key destinations: Australia, UK, USA, Canada, Ireland, New Zealand, and Germany. We also assist with Europe and Asia-Pacific.' },
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-xl overflow-hidden group">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-[#0b1437]">
                  {faq.q}
                  <span className="text-[#e8a735] text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-5 text-[#0b1437]/60 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
