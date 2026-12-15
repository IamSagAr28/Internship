import { motion } from 'motion/react';
import Slider from 'react-slick';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NDk5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    text: 'Absolutely incredible service! My MacBook Pro was not turning on and they fixed it the same day. The technician was professional and kept me updated throughout the process.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Software Developer',
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NDk5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    text: 'I spilled water on my laptop and thought it was gone. BALAJI COMPUTERS recovered all my data and fixed the laptop perfectly. The pricing was transparent and very reasonable.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Graphic Designer',
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NDk5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    text: 'Best laptop repair experience ever! Screen replacement was done in 3 hours, looks brand new. Highly recommend their services!',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'Student',
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NDk5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    text: 'Needed my laptop for finals week and they completed the battery replacement in 2 hours. Saved my semester! Thank you BALAJI COMPUTERS!',
    rating: 5,
  },
  {
    name: 'Jessica Taylor',
    role: 'Marketing Manager',
    image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NDk5Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    text: 'Professional, fast, and affordable. They explained everything clearly and the repair came with a warranty. Will definitely return for future repairs!',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="testimonials" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY3VzdG9tZXIlMjBzZXJ2aWNlfGVufDF8fHx8MTc2ODU0NjIyNnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Technical customer service"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/95 to-gray-950" />
      </div>

      {/* Vibrant Animated Background Blobs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter">
              User <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Experiences</span>
            </h2>
          </motion.div>
          <p className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it—see what our satisfied customers have to say about our expert repair services.
          </p>
        </motion.div>

        <div className="testimonials-slider-container">
          <Slider {...settings} className="testimonials-slider">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-4 py-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white/5 backdrop-blur-2xl rounded-[2rem] p-10 border border-white/10 hover:border-purple-500/50 transition-all h-full relative group shadow-2xl"
                >
                  {/* Quote Icon Badge */}
                  <div className="absolute -top-6 left-10 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-xl border border-white/20">
                    <Quote className="text-white" size={24} />
                  </div>

                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={18} />
                    ))}
                  </div>

                  <p className="text-gray-200 mb-8 italic text-lg leading-relaxed font-medium">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-5 mt-auto border-t border-white/5 pt-6">
                    <div className="relative">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-gray-900" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{testimonial.name}</h4>
                      <p className="text-gray-400 font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { label: 'Client Satisfaction', value: '4.9/5' },
            { label: 'Repairs Completed', value: '12,000+' },
            { label: 'Success Rate', value: '99.9%' },
            { label: 'Trusted Partners', value: '50+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-xl rounded-[1.5rem] p-8 border border-white/10 text-center hover:bg-white/10 transition-all border-b-4 border-b-blue-500"
            >
              <div className="text-4xl font-black mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}