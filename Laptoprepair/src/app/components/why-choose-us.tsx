import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect, useRef } from 'react';
import { CheckCircle, Award, Clock, Users, Zap, Shield } from 'lucide-react';

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const animation = animate(count, value, { duration: 2 });
          return animation.stop;
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [count, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: CheckCircle,
    value: 15000,
    suffix: '+',
    label: 'Repairs Completed',
  },
  {
    icon: Users,
    value: 12000,
    suffix: '+',
    label: 'Happy Customers',
  },
  {
    icon: Award,
    value: 10,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    icon: Shield,
    value: 50,
    suffix: '+',
    label: 'Brands Supported',
  },
];

const features = [
  {
    icon: Clock,
    title: 'Same-Day Service',
    description: 'Most repairs completed within 24 hours with express options available',
  },
  {
    icon: Award,
    title: 'Certified Technicians',
    description: 'Factory-trained experts with years of hands-on experience',
  },
  {
    icon: Zap,
    title: 'Premium Parts',
    description: 'Only genuine and high-quality replacement components used',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Subtle Background Blobs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-[600px] h-[600px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute bottom-20 left-10 w-[600px] h-[600px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
              Why Trust <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Our Expertise</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Industry-leading repair standards combined with over a decade of technical excellence.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -12, boxShadow: '0 25px 50px rgba(0,0,0,0.05)' }}
              className="bg-white rounded-[2.5rem] p-10 text-center border border-slate-100 transition-all group shadow-sm relative overflow-hidden"
            >
              <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-xl group-hover:shadow-blue-500/30 transition-shadow">
                <stat.icon size={44} className="text-white" />
              </div>

              <div className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent uppercase tracking-tighter">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="text-slate-500 font-black uppercase tracking-widest text-xs group-hover:text-slate-900 transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,1)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}
              className="bg-white/60 backdrop-blur-md rounded-[2rem] p-10 border border-slate-200 hover:border-blue-200 transition-all group flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
                <feature.icon className="text-blue-600 group-hover:text-white transition-colors" size={36} />
              </div>

              <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-widest group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>

              <p className="text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors text-lg font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
