import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1602455891364-31034e19a826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY4NzkyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeXxlbnwxfHx8fDE3Njg3NDk2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1646764065835-917bed6cc0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2l0emVybGFuZCUyMG1vdW50YWlucyUyMHNub3d8ZW58MXx8fHwxNzY4ODA3NDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080'
];

const heroTitles = [
  { main: 'Discover Paradise', sub: 'Tropical Beach Escapes' },
  { main: 'Luxury Awaits', sub: 'Premium Resort Experiences' },
  { main: 'Alpine Adventures', sub: 'Mountain Peak Expeditions' },
  { main: 'Romantic Getaways', sub: 'City of Love & Lights' }
];

interface HeroProps {
  onBookNow: () => void;
}

export function Hero({ onBookNow }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [gradientRotation, setGradientRotation] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    const gradientInterval = setInterval(() => {
      setGradientRotation((prev) => (prev + 1) % 360);
    }, 50);

    return () => {
      clearInterval(slideInterval);
      clearInterval(gradientInterval);
    };
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: `linear-gradient(${gradientRotation}deg, #3b82f6 0%, #1d4ed8 50%, #60a5fa 100%)`
        }}
      />

      <div className="relative h-full grid lg:grid-cols-2">
        {/* Left Side - Image Slideshow */}
        <div className="relative h-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 100 }}
              className="absolute inset-0"
            >
              <img
                src={heroImages[currentSlide]}
                alt="Travel destination"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-8 flex gap-2 z-10">
            {heroImages.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 rounded-full transition-all ${
                  index === currentSlide ? 'w-12 bg-white' : 'w-8 bg-white/50'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Animated Content */}
        <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-8 lg:p-12">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 50, rotate: 5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -50, rotate: -5 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-4"
                >
                  <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm">
                    ✈️ Premium Travel Experiences
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl lg:text-7xl font-bold mb-4 text-gray-900 leading-tight"
                >
                  {heroTitles[currentSlide].main}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-2xl text-blue-600 mb-6"
                >
                  {heroTitles[currentSlide].sub}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg text-gray-600 mb-8"
                >
                  Explore the world with World Nest Holidays. Create unforgettable memories with our carefully curated domestic and international tour packages.
                </motion.p>

                {/* Feature Icons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-3 gap-4 mb-8"
                >
                  {[
                    { icon: MapPin, label: '50+ Destinations' },
                    { icon: Calendar, label: 'Flexible Dates' },
                    { icon: Users, label: 'Expert Guides' }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md"
                    >
                      <feature.icon className="w-6 h-6 text-blue-600 mb-2" />
                      <span className="text-sm text-gray-700 text-center">{feature.label}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Button with Pulse Effect */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onBookNow}
                  className="relative group px-8 py-4 bg-blue-600 text-white rounded-lg overflow-hidden"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-blue-400 rounded-lg"
                  />
                  <span className="relative flex items-center gap-2 text-lg">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>

                {/* SVG Path Animation */}
                <motion.svg
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-20 -right-20 w-64 h-64 text-blue-200 opacity-20"
                  viewBox="0 0 200 200"
                >
                  <motion.path
                    d="M 50 100 Q 100 50 150 100 T 250 100"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 1, repeat: Infinity, repeatDelay: 1 }}
                  />
                  <motion.circle
                    cx="50"
                    cy="100"
                    r="5"
                    fill="currentColor"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1, 0] }}
                    transition={{ duration: 2, delay: 1, repeat: Infinity, repeatDelay: 1 }}
                  />
                </motion.svg>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Geometric Shapes */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute top-20 right-20 w-32 h-32 border-4 border-blue-200 rounded-full opacity-20"
          />
          <motion.div
            animate={{
              rotate: -360,
              x: [0, 20, 0]
            }}
            transition={{
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              x: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute bottom-40 left-10 w-20 h-20 bg-blue-300 opacity-20 transform rotate-45"
          />
        </div>
      </div>
    </div>
  );
}
