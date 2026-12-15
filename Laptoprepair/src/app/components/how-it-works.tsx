import { motion } from 'motion/react';
import { Search, Package, Wrench, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Diagnose Issue',
    description: "Bring your laptop in or request a pickup. We'll provide a free diagnostic assessment with detailed insights.",
  },
  {
    icon: Package,
    title: 'Get Quote',
    description: 'Receive a detailed quote with transparent pricing. No hidden fees, guaranteed satisfaction.',
  },
  {
    icon: Wrench,
    title: 'Expert Repair',
    description: 'Our certified technicians repair your device using genuine parts and professional-grade tools.',
  },
  {
    icon: CheckCircle,
    title: 'Quality Check',
    description: 'Thorough testing and quality assurance before delivery with comprehensive warranty included.',
  },
];

export function HowItWorks() {
  return (
    <section id="process" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden text-left">
      {/* Optimized Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-200 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-200 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
            Our <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Workflow</span>
          </h2>
          <p className="text-slate-600 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
            A seamless, professional process designed to get your device back in perfect condition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative will-change-transform"
              >
                {/* Connector Line - simplified */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-slate-200 z-0" />
                )}

                <div className="relative bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200/50 group border border-slate-100 hover:border-blue-200 transition-all flex flex-col items-center">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center font-black text-xl text-white shadow-xl z-20">
                    {index + 1}
                  </div>

                  <div className="w-24 h-24 mb-8 rounded-3xl bg-slate-50 flex items-center justify-center relative z-10 group-hover:bg-blue-600 transition-colors border border-blue-50">
                    <step.icon size={44} className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-2xl font-black mb-4 text-center text-slate-900 group-hover:text-blue-600 transition-all uppercase tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-center leading-relaxed group-hover:text-slate-900 transition-colors text-lg font-medium">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-24">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-14 py-6 rounded-full text-xl font-black shadow-2xl transition-all relative overflow-hidden group uppercase tracking-widest"
          >
            <span className="relative z-10">Start Your Repair Journey</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
