import { Award, Users, Target, Zap, Shield, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '10,000+', icon: Users },
    { label: 'MW Installed', value: '50+', icon: Zap },
    { label: 'Years Experience', value: '21+', icon: Award },
    { label: 'Success Rate', value: '99%', icon: TrendingUp },
  ];

  const certifications = [
    'ISO 9001:2015 Certified',
    'MNRE Approved Vendor',
    'CII Green Business Certificate',
    'BIS Approved Products',
  ];

  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Section - Refined with Solar Flair */}
      <section className="relative min-h-[75vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Solar Flares */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80"
            alt="About background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-gray-950/40 to-gray-950" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-20">
          <div className="text-center md:text-left max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
            >
              <Zap className="w-4 h-4 text-solar-yellow" />
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">Harnessing the Sun Since 2001</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
              Pioneering the<br />
              <span>Solar</span> Future
            </h1>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-solar-orange" />
                <span className="text-xl text-gray-400 font-medium">21+ Years Excellence</span>
              </div>
              <div className="w-px h-6 bg-white/10 hidden md:block" />
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-solar-yellow" />
                <span className="text-xl text-gray-400 font-medium">10,000+ Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Redesigned to be more executive */}
      < section className="py-32 bg-gray-950 relative overflow-hidden" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-solar-yellow/30 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-solar-yellow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <stat.icon className="w-8 h-8 text-solar-orange mb-8 group-hover:scale-110 transition-transform" />
                <div className="text-5xl font-extrabold text-white mb-2 tracking-tighter">{stat.value}</div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section >

      {/* Mission & Vision - Refined Grid */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group bg-gray-50 rounded-[2.5rem] p-12 border border-gray-100 hover:border-solar-yellow/30 transition-all duration-700 shadow-sm hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-solar-yellow/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="w-20 h-20 bg-gray-950 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-solar-orange transition-all duration-500 shadow-xl group-hover:shadow-solar-orange/40 relative z-10">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-extrabold mb-8 text-gray-950 tracking-tighter relative z-10">Our <span>Mission</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed font-medium relative z-10">
                To accelerate India's transition to clean energy by providing affordable, reliable,
                and efficient solar solutions. Founded in 2001, we believe in empowering every household and business
                to harness the power of the sun and contribute to a sustainable future.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group bg-gray-50 rounded-[2.5rem] p-12 border border-gray-100 hover:border-solar-yellow/30 transition-all duration-700 shadow-sm hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-solar-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="w-20 h-20 bg-gray-950 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-solar-orange transition-all duration-500 shadow-xl group-hover:shadow-solar-orange/40 relative z-10">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-extrabold mb-8 text-gray-950 tracking-tighter relative z-10">Our <span>Vision</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed font-medium relative z-10">
                To be India's most trusted solar energy partner, recognized for innovation,
                quality, and customer satisfaction. We envision a future where every rooftop
                generates clean energy, reducing carbon emissions and electricity costs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise & Services - Refined Grid */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-extrabold text-gray-950 mb-6 tracking-tighter">Our <span>Services</span></h2>
            <p className="text-xl text-gray-500 font-medium">Comprehensive solar solutions tailored for every scale</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { title: 'On Grid', icon: Zap },
              { title: 'Off Grid', icon: Shield },
              { title: 'Hybrid Solar', icon: Target },
              { title: 'Solar Water Pumps', icon: TrendingUp },
              { title: 'Solar Heater', icon: Award },
              { title: 'Street Lights', icon: Users }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-8 rounded-[2rem] border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-500"
              >
                <div className="w-12 h-12 bg-gray-950 rounded-xl flex items-center justify-center mb-6 group-hover:bg-solar-orange transition-colors">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-gray-900 leading-tight">{service.title}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-extrabold text-gray-950 mb-6 tracking-tighter">Areas of <span>Expertise</span></h2>
              <p className="text-xl text-gray-500 font-medium">Over two decades of precision solar engineering</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Design and Engineering',
                  description: 'Custom structural and electrical solar engineering with sub-millimeter precision.',
                  color: 'solar-orange'
                },
                {
                  title: 'Project Management',
                  description: 'End-to-end execution with high-level coordination and timeline management.',
                  color: 'solar-yellow'
                },
                {
                  title: 'Supply Chain',
                  description: 'Premium Modules, Inverters, Batteries & Balance of System sourced globally.',
                  color: 'cyan-500'
                },
                {
                  title: 'Installation',
                  description: 'Expert erection and commissioning services for utility-scale systems.',
                  color: 'purple-500'
                },
                {
                  title: 'Stabilization',
                  description: 'Advanced system stabilization and optimization for maximum yield.',
                  color: 'solar-orange'
                },
                {
                  title: 'Monitoring',
                  description: 'Real-time 24/7 system monitoring and data analytics.',
                  color: 'solar-yellow'
                },
                {
                  title: 'Maintenance',
                  description: 'Full Operation & Maintenance (O&M) lifecycle support.',
                  color: 'cyan-500'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className={`w-2 h-12 rounded-full bg-gray-950 mb-8 group-hover:bg-solar-orange transition-colors`} />
                  <h3 className="text-xl font-extrabold mb-4 text-gray-950 tracking-tighter leading-tight">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-medium text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications - Premium Wall */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-extrabold text-gray-950 mb-6 tracking-tighter">Recognized <span>Excellence</span></h2>
            <p className="text-xl text-gray-500 font-medium">Certified by leading industrial and environmental authorities</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:border-solar-yellow transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-500">
                  <Award className="w-8 h-8 text-solar-orange" />
                </div>
                <div className="font-bold text-gray-950 text-center text-sm uppercase tracking-wider">{cert}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Dark Mode Break */}
      <section className="py-32 bg-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-extrabold text-white mb-6 tracking-tighter">The <span>Kriish Solar Energy PVT. LTD</span> Advantage</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Quality Products',
                description: 'Only the best solar panels and equipment from global leaders',
              },
              {
                title: 'Professional Installation',
                description: 'Certified engineers ensuring perfect installation every time',
              },
              {
                title: 'Comprehensive Warranty',
                description: '25-year panel warranty with lifetime support',
              },
              {
                title: 'Transparent Pricing',
                description: 'No hidden costs, upfront pricing with flexible payment options',
              },
              {
                title: '24/7 Customer Support',
                description: 'Always available to address your queries and concerns',
              },
              {
                title: 'Performance Monitoring',
                description: 'Real-time monitoring system to track your solar production',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:border-solar-yellow/30 transition-all duration-500 group"
              >
                <h3 className="text-xl font-extrabold mb-4 text-white tracking-tighter group-hover:text-solar-yellow transition-colors">{item.title}</h3>
                <p className="text-gray-400 font-medium leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - High Impact */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-950 rounded-[3rem] p-20 relative overflow-hidden text-center border border-white/10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-solar-yellow/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-solar-orange/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <h2 className="text-5xl lg:text-7xl font-extrabold text-white mb-8 tracking-tighter">Ready to harness the <span>Sun?</span></h2>
              <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
                Join thousands of satisfied customers who have made the switch to clean energy with India's most trusted solar partner.
              </p>
              <div className="flex flex-wrap gap-6 justify-center">
                <a
                  href="/shop"
                  className="px-12 py-5 bg-white text-gray-950 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-solar-yellow transition-all shadow-2xl shadow-white/5"
                >
                  Browse Catalog
                </a>
                <a
                  href="/contact"
                  className="px-12 py-5 bg-transparent border-2 border-white/20 text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-white/10 hover:border-white transition-all"
                >
                  Consult an Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div >
  );
};
