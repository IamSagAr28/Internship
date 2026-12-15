import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Anonymous Client',
    role: 'Agricultural Products',
    content: 'The products are natural, quality is very impressive. Vriksa definitely stands up to the name.',
    rating: 5,
    image: '👨🏻‍💼',
    gradient: 'from-emerald-500 to-green-600'
  },
  {
    id: 2,
    name: 'Satisfied Customer',
    role: 'Fruits & Vegetables',
    content: 'Mangoes this season were sold out even before we actually got the stock. Vriksa took necessary steps in ensuring the delivery happens as promised. I would recommend everyone to try their products.',
    rating: 5,
    image: '👩🏻',
    gradient: 'from-teal-500 to-cyan-600'
  },
  {
    id: 3,
    name: 'Business Partner',
    role: 'Engineering Services',
    content: 'Vriksa provides exceptional end-to-end solutions. Their commitment to quality and timely delivery is commendable.',
    rating: 5,
    image: '👨🏾‍💼',
    gradient: 'from-green-500 to-emerald-600'
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
            Testimonials
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 tracking-tight font-bold">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600">
            Join our growing network of satisfied clients who trust Vriksa for quality products and services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-white p-8 rounded-3xl border border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.15}s backwards` }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-emerald-200 absolute top-6 right-6 opacity-50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />

              {/* Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    style={{ animation: `fadeInUp 0.4s ease-out ${i * 0.1}s backwards` }}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-8 leading-relaxed relative z-10 text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 relative z-10">
                <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 p-12 md:p-16">
          {/* Decorative Background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '250+', label: 'Acres of Organic Land', gradient: 'from-emerald-400 to-green-500' },
              { value: '3', label: 'Business Divisions', gradient: 'from-teal-400 to-cyan-500' },
              { value: '10+', label: 'Countries Served', gradient: 'from-green-400 to-emerald-500' },
              { value: '100%', label: 'Quality Assurance', gradient: 'from-lime-400 to-green-500' }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group"
                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards` }}
              >
                <div className={`text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
                <div className={`h-1 w-16 mx-auto mt-4 bg-gradient-to-r ${stat.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
