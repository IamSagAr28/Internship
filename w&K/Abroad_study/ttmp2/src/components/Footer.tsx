import { useState } from 'react';

interface FooterProps {
  navigate: (page: string, params?: Record<string, string>) => void;
}

export default function Footer({ navigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-[#0b1437] text-white">
      {/* Newsletter bar */}
      <div className="bg-[#e8a735]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-[#0b1437] text-xl font-bold">Stay Updated on Study Abroad News</h3>
            <p className="text-[#0b1437]/70 text-sm mt-1">Get the latest scholarships, admission deadlines, and expert tips in your inbox.</p>
          </div>
          {subscribed ? (
            <div className="bg-[#0b1437] text-white px-6 py-3 rounded-lg text-sm font-medium">
              ✅ Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="px-4 py-2.5 rounded-lg text-[#0b1437] text-sm w-full md:w-64 outline-none"
                required
              />
              <button type="submit" className="px-5 py-2.5 bg-[#0b1437] text-white text-sm font-semibold rounded-lg hover:bg-[#152057] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {/* Brand */}
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <button onClick={() => navigate('home')} className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-[#e8a735] flex items-center justify-center text-[#0b1437] font-black font-display text-lg">ki</div>
            <div>
              <span className="text-white font-display text-xl font-bold">aspire</span>
              <span className="text-[#e8a735] font-display text-xl font-bold">abroad</span>
            </div>
          </button>
          <p className="text-white/60 text-sm leading-relaxed mb-4">India's most trusted study abroad consultancy. We've helped 1,50,000+ students achieve their international education dreams since 2007.</p>
          <div className="flex gap-3">
            {['𝕏', 'f', 'in', '▶', '📷'].map((icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs hover:bg-[#e8a735] hover:text-[#0b1437] transition-colors">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Destinations */}
        <div>
          <h4 className="font-semibold text-[#e8a735] text-sm uppercase tracking-wider mb-4">Destinations</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {[['🇦🇺 Australia', 'australia'], ['🇬🇧 United Kingdom', 'uk'], ['🇺🇸 United States', 'usa'], ['🇨🇦 Canada', 'canada'], ['🇮🇪 Ireland', 'ireland'], ['🇳🇿 New Zealand', 'new-zealand'], ['🇩🇪 Germany', 'germany']].map(([label, id]) => (
              <li key={id}><button onClick={() => navigate('destination-detail', { id })} className="hover:text-[#e8a735] transition-colors">{label}</button></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-[#e8a735] text-sm uppercase tracking-wider mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {[['Free Counselling', 'counselling'], ['Universities', 'universities'], ['Courses', 'courses'], ['Scholarships', 'scholarships'], ['IELTS Prep', 'ielts'], ['Education Loans', 'services'], ['Accommodation', 'services'], ['Visa Assistance', 'services']].map(([label, page]) => (
              <li key={label}><button onClick={() => navigate(page)} className="hover:text-[#e8a735] transition-colors">{label}</button></li>
            ))}
          </ul>
        </div>

        {/* Tools & Resources */}
        <div>
          <h4 className="font-semibold text-[#e8a735] text-sm uppercase tracking-wider mb-4">Tools & Resources</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {[['Course Finder', 'tools'], ['University Comparison', 'tools'], ['Eligibility Checker', 'tools'], ['Scholarship Finder', 'tools'], ['Cost Calculator', 'tools'], ['Deadline Tracker', 'tools'], ['Blog & Articles', 'blog'], ['Events', 'events']].map(([label, page]) => (
              <li key={label}><button onClick={() => navigate(page)} className="hover:text-[#e8a735] transition-colors">{label}</button></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold text-[#e8a735] text-sm uppercase tracking-wider mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-white/60">
            {[['About Us', 'about'], ['Contact Us', 'contact'], ['Our Offices', 'contact'], ['Careers', 'about'], ['Student Portal', 'portal'], ['Privacy Policy', 'about'], ['Terms & Conditions', 'about'], ['Cookie Preferences', 'about']].map(([label, page]) => (
              <li key={label}><button onClick={() => navigate(page)} className="hover:text-[#e8a735] transition-colors">{label}</button></li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© 2025 KiAspireAbroad Pvt. Ltd. All rights reserved. | IATA Accredited | ISO 9001:2015 Certified</p>
          <div className="flex items-center gap-4">
            <span>🔒 Secure & Trusted Platform</span>
            <span>|</span>
            <span>Registered: DGFT/FRRO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
