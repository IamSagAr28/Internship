import { motion } from 'motion/react';
import { Check, Zap, ArrowRight } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Basic Repair',
    price: 79,
    popular: false,
    features: [
      'Software troubleshooting',
      'Virus & malware removal',
      'OS installation',
      'Driver updates',
      'Data backup assistance',
      '24-hour turnaround',
    ],
  },
  {
    name: 'Standard Repair',
    price: 149,
    popular: true,
    features: [
      'All Basic features',
      'Hardware diagnostics',
      'Component replacement',
      'Screen repair',
      'Keyboard replacement',
      'Battery replacement',
      'Same-day service',
      '90-day warranty',
    ],
  },
  {
    name: 'Premium Repair',
    price: 249,
    popular: false,
    features: [
      'All Standard features',
      'Water damage recovery',
      'Motherboard repair',
      'Data recovery',
      'Performance upgrade',
      'Priority service',
      '4-hour turnaround',
      '180-day warranty',
    ],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden text-left">
      {/* Optimized Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-200 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-200 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
            Transparent <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Pricing</span>
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            No hidden fees, no surprises - just honest, affordable repair services for all your tech needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="relative will-change-transform"
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-2xl border border-white/20">
                    <Zap size={16} className="fill-white" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div
                className={`relative h-full bg-white rounded-3xl p-8 shadow-2xl shadow-slate-200 transition-all border-2 flex flex-col ${plan.popular ? 'border-blue-500' : 'border-slate-100 hover:border-blue-200'
                  }`}
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-widest">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-slate-400 text-2xl">$</span>
                    <span className="text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tighter">
                      {plan.price}
                    </span>
                    <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px] ml-2">/ starting</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10 flex-grow text-left">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 mt-1">
                        <div className="bg-blue-50 p-1 rounded-lg transition-colors">
                          <Check className="text-blue-600" size={16} />
                        </div>
                      </div>
                      <span className="text-slate-600 font-medium leading-relaxed group-hover:text-slate-900 transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all relative overflow-hidden group/btn uppercase tracking-widest ${plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl'
                    : 'bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200'
                    }`}
                >
                  <span className="relative z-10">Choose Plan</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-20 text-center">
          <p className="text-slate-500 mb-6 italic font-medium">
            *Actual prices may vary based on specific repairs and component costs. Free diagnostic included.
          </p>
          <motion.button
            whileHover={{ x: 5 }}
            className="text-blue-600 font-black hover:text-blue-700 inline-flex items-center gap-2 text-lg uppercase tracking-widest transition-transform"
          >
            Download Detailed Price Guide <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
