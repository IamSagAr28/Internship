import { Leaf, Truck, Shield } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Certified Organic',
    description: 'Every product is certified organic, grown without synthetic pesticides, chemical fertilizers, or GMOs. Pure nutrition as nature intended.',
    gradient: 'from-emerald-500 to-green-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    icon: Truck,
    title: 'Farm to Table Fresh',
    description: 'Direct from certified organic farmers to your doorstep. No middlemen, ensuring maximum freshness and fair prices for farmers.',
    gradient: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600'
  },
  {
    icon: Shield,
    title: 'Chemical-Free Guarantee',
    description: 'Zero harmful chemicals, preservatives, or additives. Rigorous quality testing at every stage for your health and peace of mind.',
    gradient: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
];

export function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
            Why Choose Viriksha
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 tracking-tight font-bold">
            The <span className="gradient-text">Organic</span> Difference
          </h2>
          <p className="text-xl text-gray-600">
            Experience the purity and goodness of 100% certified organic products, delivered with care from our farmers to your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden hover:-translate-y-2"
                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.2}s backwards` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <Icon className={`w-8 h-8 ${feature.iconColor}`} />
                  </div>
                  {/* Decorative Dot */}
                  <div className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br ${feature.gradient} rounded-full animate-pulse`} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-emerald-700 transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

