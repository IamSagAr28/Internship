import { PowerCalculatorComponent } from '../components/PowerCalculatorComponent';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

export const SolarCalculator = () => {
  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80"
            alt="Calculator background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950/20 via-gray-950/40 to-gray-950" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
          >
            <Zap className="w-4 h-4 text-solar-yellow" />
            <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">Precision Engineering</span>
          </motion.div>

          <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-6 italic-accents">
            Solar <span>Load</span> Data
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 -mt-24">
        <PowerCalculatorComponent />
      </div>
    </div>
  );
};
