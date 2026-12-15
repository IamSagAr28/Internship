import { motion } from 'motion/react';
import { Sparkles, MessageCircle } from 'lucide-react';

export function FloatingCTA() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id) || document.getElementById('free-consultant');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'contact';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 right-8 z-40 flex flex-col gap-4"
    >
      {/* WhatsApp CTA */}
      <motion.a
        href="https://wa.me/918799488096"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </motion.a>

      {/* Consultation CTA */}
      <motion.button
        onClick={() => scrollToSection('contact')}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full shadow-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all flex items-center justify-center gap-2 w-14 h-14 md:w-auto md:h-auto md:px-6"
        title="Get free consultation"
      >
        <Sparkles className="w-5 h-5" />
        <span className="hidden md:inline font-semibold text-sm whitespace-nowrap">Get Free Consultation</span>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </motion.button>

      {/* Pulsing dot indicator */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-2 right-2 w-3 h-3 bg-red-500 rounded-full"
      ></motion.div>
    </motion.div>
  );
}
