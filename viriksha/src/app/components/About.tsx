import { Sprout, HeartPulse, Recycle, Eye } from 'lucide-react';

const values = [
  {
    icon: Sprout,
    title: 'Heritage Preservation',
    description: 'Bringing back traditional crop varieties like Rajamudi rice, Navara rice, and ancient grains that our ancestors cultivated for generations.',
    gradient: 'from-emerald-500 to-green-600',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    icon: HeartPulse,
    title: 'Health & Nutrition',
    description: 'Every product is packed with natural nutrients, free from chemicals, offering superior health benefits for you and your family.',
    gradient: 'from-rose-500 to-pink-600',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600'
  },
  {
    icon: Recycle,
    title: 'Sustainable Farming',
    description: 'Supporting eco-friendly farming practices that preserve soil health, conserve water, and protect biodiversity for future generations.',
    gradient: 'from-green-500 to-teal-600',
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'Know exactly where your food comes from. Direct relationships with farmers ensure complete traceability and trust.',
    gradient: 'from-blue-500 to-cyan-600',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-emerald-50/30 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
            Our Story
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 tracking-tight font-bold">
            About <span className="gradient-text">Viriksha</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Viriksha - meaning "tree" in Sanskrit - represents life, growth, and nourishment. We bring you 100% certified
            organic foods directly from farmers, preserving traditional farming methods while ensuring the highest quality
            and purity. A story in every grain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group flex gap-6 p-8 bg-white rounded-3xl border border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.15}s backwards` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="flex-shrink-0 relative">
                  <div className={`w-16 h-16 ${value.iconBg} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg relative`}>
                    <Icon className={`w-8 h-8 ${value.iconColor}`} />
                    {/* Pulse Ring */}
                    <div className={`absolute inset-0 ${value.iconBg} rounded-2xl animate-ping opacity-20`} />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-emerald-700 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600 shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-semibold mb-6">
              Our Mission
            </div>
            <h3 className="text-4xl md:text-5xl mb-8 font-bold text-white">
              Nourishing Lives, Naturally
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto text-white/95">
              To make authentic, 100% organic foods accessible to every household in India. We work directly with
              certified organic farmers, preserving traditional farming wisdom while ensuring fair prices and sustainable
              livelihoods. Your health and trust are our top priorities.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
              {[
                { value: '100%', label: 'Organic Certified' },
                { value: '500+', label: 'Farmers' },
                { value: '50K+', label: 'Happy Customers' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

