import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Sparkles, Play, Target, Shield, Battery, Sun, Users, Award, TrendingUp, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { products, getCategories, getFeaturedProducts } from '../../data/products';
import { Product } from '../../types/product';
import { SolutionsSection } from '../components/SolutionsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

export const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const dynCategories = ['All', ...getCategories()];

  const filteredFeatured = activeCategory === 'All'
    ? getFeaturedProducts().slice(0, 6)
    : products.filter(p => p.category === activeCategory).slice(0, 6);

  const documentSections = [
    {
      title: 'Company Profile',
      subtitle: 'Kriish Solar Energy Pvt. Ltd.',
      paragraphs: [
        'Kriish Solar Energy Pvt. Ltd. stands as a premier provider of sustainable energy solutions, dedicated to transforming the renewable energy landscape in Jharkhand and beyond. We specialize in the design, installation, and maintenance of high-efficiency solar power systems for residential, commercial, and industrial applications.',
        'Headquartered in Dhanbad, we deliver turnkey solutions that cover site assessment, engineering design, procurement, and seamless execution. We offer customized On-Grid, Off-Grid, and Hybrid systems to match unique energy needs while ensuring long-term performance and savings.',
        'Our vision is to become the most trusted name in renewable energy across India by pioneering solar technologies that redefine efficiency. Our mission is to provide high-quality, sustainable, and affordable solar solutions that empower communities to achieve energy independence.',
        'We are driven by innovation, technical excellence, integrity, and customer centricity, applying transparent practices, reliable engineering, and responsive support in every project.'
      ]
    },
    {
      title: 'Documentation For Websites',
      subtitle: 'Company Prospectus Overview',
      paragraphs: [
        'Kriish Solar Energy Pvt. Ltd. is a forward-thinking renewable energy firm focused on delivering comprehensive solar solutions to a diverse clientele. We design, supply, and install high-efficiency solar systems tailored for residential, commercial, and industrial needs.',
        'Based at Sam Tower, Bank More, Dhanbad, we provide localized, fast-response service with measurable ROI through reduced utility bills and government incentives. Our model spans procurement of Tier-1 components, precision engineering, and rigorous quality control.',
        'Our mission is to accelerate the adoption of solar energy through innovative, cost-effective solutions that foster sustainability and self-reliance. Our vision is a future where every roof is a source of clean power and green energy drives industrial and domestic progress.',
        'We emphasize environmental responsibility by prioritizing high-yield installations that maximize displacement of fossil-fuel-based electricity.'
      ]
    },
    {
      title: 'Kriish Solar Energy Prospectus',
      subtitle: 'Executive Summary & Services',
      paragraphs: [
        'KRIISH SOLAR ENERGY PVT. LTD. is dedicated to accelerating the transition toward sustainable power. We design and install high-efficiency solar photovoltaic systems that help clients reduce carbon footprint and achieve long-term energy independence.',
        'Our team of certified engineers and consultants manages the full project lifecycle, from feasibility studies to long-term maintenance, ensuring every project meets international standards of quality and safety.',
        'Core offerings include residential rooftop solutions, large-scale commercial and industrial installations, operations and maintenance services, and consultancy with financial modeling for new solar investments.',
        'We focus on Tier-1 components and scalable financial objectives through EPC contracts, long-term O&M agreements, and consultancy services while seeking strategic partnerships for expansion and R&D in storage technologies.',
        'Contact: Kriish Solar Energy Pvt. Ltd., Sam Tower, Shastri Nagar Dhowatand, Bank More, Dhanbad, Jharkhand - 826001. Email: kriishsolarsolutions@gmail.com. Website: www.kriishsolar.com. Contact No.: +91 8240272815.'
      ]
    }
  ];

  return (
    <div className="pt-0 bg-white">
      <section className="min-h-screen relative flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Solar Flares */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1600&q=80"
            alt="Solar background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-gray-950/40 to-gray-950" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-32 lg:pt-48">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-solar-yellow/5 border border-solar-yellow/20 rounded-full mb-10 backdrop-blur-3xl shadow-2xl shadow-solar-yellow/5"
              >
                <div className="w-2 h-2 rounded-full bg-solar-yellow animate-pulse" />
                <span className="text-[11px] font-bold text-solar-amber uppercase tracking-[0.3em]">Next-Gen Solar Energy</span>
              </motion.div>

              <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-8 italic-accents">
                Eco <span className="text-transparent bg-clip-text bg-gradient-to-br from-solar-yellow via-solar-orange to-solar-gold drop-shadow-2xl">Solar</span><br />
                Powerhouse
              </h1>

              <p className="text-xl text-gray-400 mb-12 max-w-lg leading-relaxed font-medium">
                Pioneering sustainable energy with high-performance solar modules and turn-key power solutions. Over <span className="text-white font-bold italic">21 years</span> of excellence.
              </p>

              <div className="flex flex-wrap gap-6 items-center">
                <Link
                  to="/products"
                  className="group relative px-10 py-5 bg-white text-gray-950 rounded-2xl font-black uppercase tracking-widest text-sm overflow-hidden transition-all duration-500 hover:text-solar-orange active:scale-95 shadow-2xl shadow-white/5"
                >
                  <div className="absolute inset-0 bg-solar-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10 flex items-center gap-3">
                    View Solutions <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <button className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-16 h-16 rounded-full border border-gray-800 flex items-center justify-center group-hover:border-solar-orange group-hover:bg-solar-orange/10 transition-all duration-500">
                    <Play className="w-6 h-6 text-solar-orange fill-solar-orange/20" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-xs">Our Journey</span>
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-gray-900/50">
                <div>
                  <div className="text-2xl font-bold text-white mb-1 tracking-tighter">21+</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1 tracking-tighter">5k+</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Happy Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1 tracking-tighter">100%</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Solar Dedication</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visuals - Solar Orb & Floating Cards */}
            <div className="relative hidden lg:flex items-center justify-center h-[700px]">
              {/* Decorative Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-[400px] h-[400px] border border-solar-yellow/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute w-[600px] h-[600px] border border-solar-orange/5 rounded-full animate-[spin_30s_linear_infinite]" />
              </div>

              {/* Main Image Orb */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative w-[450px] h-[450px] rounded-full overflow-hidden border-8 border-gray-900/50 shadow-[0_0_100px_rgba(250,204,21,0.15)] group"
              >
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1080&q=80"
                  alt="Solar Energy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-solar-orange/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
                </div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-0 bg-gray-900/40 backdrop-blur-3xl border border-white/10 p-5 rounded-3xl shadow-2xl shadow-black/50 w-56"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-solar-yellow/10 flex items-center justify-center border border-solar-yellow/20">
                    <Zap className="w-6 h-6 text-solar-yellow" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-gray-500 uppercase tracking-widest">Output</div>
                    <div className="text-lg font-black text-white">99.9% Eff.</div>
                  </div>
                </div>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: ["0%", "99.9%"] }}
                    transition={{ duration: 2, delay: 1 }}
                    className="h-full bg-solar-yellow"
                  />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -left-10 bg-gray-900/40 backdrop-blur-3xl border border-white/10 p-5 rounded-3xl shadow-2xl shadow-black/50 w-56"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-solar-orange/10 flex items-center justify-center border border-solar-orange/20">
                    <Shield className="w-6 h-6 text-solar-orange" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-gray-500 uppercase tracking-widest">Tested</div>
                    <div className="text-lg font-black text-white">25Y Warranty</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-2 h-2 rounded-full bg-solar-orange" />
                  ))}
                </div>
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.05, 1], rotate: [0, -2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-40 right-10 bg-solar-orange px-6 py-4 rounded-3xl shadow-[0_20px_40px_rgba(245,158,11,0.3)] z-30"
              >
                <div className="text-3xl font-black text-gray-950 tracking-tighter mb-0">90% SAVING</div>
                <div className="text-[10px] font-black text-gray-950/70 uppercase tracking-widest">Monthly Electricity</div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        >
          <div className="w-[2px] h-10 bg-gradient-to-b from-solar-yellow to-transparent" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white">Explore</span>
        </motion.div>
      </section>

      {/* About MD Section - Executive Redesign */}
      <section className="py-40 bg-white relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 relative"
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-10 border border-gray-100 rounded-[3rem] -z-10" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-solar-yellow/5 blur-3xl rounded-full" />

              <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] group">
                <img
                  src="/images/Krishna%20Sir.jpeg"
                  alt="Krishna Sir"
                  className="w-full h-[650px] object-contain bg-gray-900 group-hover:scale-105 transition-transform duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />

                {/* Float Badge */}
                <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-3xl">
                  <div className="text-2xl font-bold text-white mb-1">Krishna Sir</div>
                  <div className="text-[11px] font-bold text-solar-yellow uppercase tracking-[0.3em]">Managing Director</div>
                </div>
              </div>

              {/* Years Experience Badge */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-gray-950 p-8 rounded-[2rem] shadow-2xl z-20"
              >
                <div className="text-4xl font-extrabold text-white tracking-tighter mb-1">21+</div>
                <div className="text-[10px] font-bold text-solar-orange uppercase tracking-widest leading-none">Years of<br />Excellence</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-gray-50 border border-gray-100 rounded-full mb-10"
              >
                <div className="w-2 h-2 rounded-full bg-solar-orange" />
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em]">The Visionary Leader</span>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-extrabold mb-10 text-gray-900 leading-[0.9] tracking-tighter italic-accents">
                Our Foundation<br />
                & <span>Vision</span>
              </h2>

              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                Founded in 2001 by <span className="text-gray-950 font-bold italic">Krishna Sir</span>, Kriish Solar Energy PVT. LTD has emerged as a titan in the renewable sector. Our journey is paved with two decades of relentless R&D and a commitment to pure solar innovation.
              </p>

              <div className="space-y-8 mb-16">
                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 rounded-2xl bg-solar-yellow/10 flex items-center justify-center shrink-0 group-hover:bg-solar-yellow transition-colors duration-500">
                    <Sun className="w-7 h-7 text-solar-yellow group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-gray-900 mb-2">100% Solar DNA</h4>
                    <p className="text-gray-500 font-medium">Exclusively dedicated to solar applications, ensuring specialized expertise in every installation.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 rounded-2xl bg-solar-orange/10 flex items-center justify-center shrink-0 group-hover:bg-solar-orange transition-colors duration-500">
                    <TrendingUp className="w-7 h-7 text-solar-orange group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-gray-900 mb-2">Innovation Driven</h4>
                    <p className="text-gray-500 font-medium">Decades of research transformed into user-friendly, high-efficiency energy systems.</p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="group flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-gray-950 flex items-center justify-center text-white group-hover:bg-solar-orange transition-all duration-500 transform group-hover:scale-110">
                  <ArrowRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                </div>
                <div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Read More</div>
                  <div className="text-xl font-black text-gray-900 tracking-tight">Executive Biography</div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Documents */}
      <section className="py-32 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-[10px] font-black text-solar-orange uppercase tracking-[0.4em] mb-4">Company Documents</div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tighter italic-accents">
              Official <span>Profiles</span> & Prospectus
            </h2>
            <p className="text-lg text-gray-500 mt-4 max-w-3xl mx-auto">
              Curated excerpts from our official company profile, website documentation, and prospectus.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {documentSections.map((doc) => (
              <div key={doc.title} className="bg-white border border-gray-100 rounded-[2rem] p-10 shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">{doc.subtitle}</div>

                <div className="space-y-5 text-gray-600 leading-relaxed font-medium">
                  {doc.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tighter italic-accents">
              Featured <span>Products</span>
            </h2>
            <p className="text-xl text-gray-500 mt-4">Discover our top tier solar solutions and packages.</p>
          </div>

          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {dynCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeCategory === cat ? 'bg-solar-orange text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeatured.length > 0 ? filteredFeatured.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all">
                <div className="h-64 overflow-hidden relative">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">{product.category}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 line-clamp-2 text-gray-900">{product.name}</h3>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Price</div>
                      <div className="text-2xl font-black text-solar-orange">₹{product.price.toLocaleString('en-IN')}</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-solar-orange group-hover:text-white transition-colors border border-gray-100 group-hover:border-transparent">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="col-span-12 text-center text-gray-500 py-12">No products available in this category.</div>
            )}
          </div>
        </div>
      </section>

      <SolutionsSection />

      {/* Benefits Section - Modern Cards Redesign */}
      <section className="py-40 bg-gray-950 relative overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-solar-yellow/5 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-solar-orange/5 rounded-full blur-[120px] translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-24 items-end mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10"
              >
                <Sparkles className="w-4 h-4 text-solar-yellow" />
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">The Kriish Solar Energy PVT. LTD Advantage</span>
              </motion.div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-[0.9] tracking-tighter italic-accents">
                Engineering a<br />
                <span>Greener</span> Future
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xl text-gray-400 leading-relaxed font-medium max-w-xl"
            >
              We don't just sell solar panels; we engineer custom energy ecosystems designed to maximize efficiency and longevity.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Elite Reliability',
                desc: 'Every component undergoes rigorous 48-point testing to ensure performance in extreme conditions.',
                icon: Shield,
                color: 'yellow'
              },
              {
                title: 'Strategic R&D',
                desc: 'Powered by 21+ years of field data, our systems are optimized for the Indian climate.',
                icon: Target,
                color: 'orange'
              },
              {
                title: 'Smart Optimization',
                desc: 'Intelligent monitoring and custom engineering for 25% better output than standard systems.',
                icon: Zap,
                color: 'amber'
              },
              {
                title: 'Global Standards',
                desc: 'Committed to international safety and sustainability benchmarks in every module.',
                icon: Award,
                color: 'gold'
              }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-12 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-700 overflow-hidden"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-[2rem] bg-solar-${benefit.color}/10 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-solar-${benefit.color} transition-all duration-500`}>
                    <benefit.icon className={`w-10 h-10 text-solar-${benefit.color} group-hover:text-white transition-colors`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">{benefit.title}</h3>
                  <p className="text-lg text-gray-500 leading-relaxed font-medium transition-colors group-hover:text-gray-300">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio/Gallery - Brutalist Irregular Grid */}
      <section className="py-40 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-900 text-white rounded-full mb-6 font-black uppercase tracking-[0.2em] text-[10px]"
              >
                <span>Proof of Excellence</span>
              </motion.div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-950 leading-[0.85] tracking-tighter italic-accents">
                Real World<br />
                <span>Impact</span>
              </h2>
            </motion.div>
            <div className="flex flex-col items-end gap-4">
              <div className="text-4xl font-extrabold text-solar-orange tracking-tighter">5000+</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] text-right">Successful Installations<br />Across India</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[1000px] lg:h-[800px]">
            {[
              { img: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727?w=800', span: 'col-span-12 md:col-span-8 row-span-2' },
              { img: 'https://images.unsplash.com/photo-1634412115855-46264464c6b0?w=800', span: 'col-span-12 md:col-span-4 row-span-1' },
              { img: 'https://images.unsplash.com/photo-1680355065203-43ad84bb6e69?w=800', span: 'col-span-12 md:col-span-4 row-span-1' },
              { img: 'https://images.unsplash.com/photo-1655720845034-b8f615109b5b?w=800', span: 'col-span-12 md:col-span-6 row-span-1' },
              { img: 'https://images.unsplash.com/photo-1628792692983-b7e040e594dd?w=800', span: 'col-span-12 md:col-span-6 row-span-1' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className={`group relative overflow-hidden rounded-[3rem] ${item.span} cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-700`}
              >
                <img
                  src={item.img}
                  alt={`Installation ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-10 left-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-solar-yellow flex items-center justify-center">
                      <Zap className="w-6 h-6 text-gray-950" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-solar-yellow uppercase tracking-widest mb-1">Project 0{i + 1}</div>
                      <div className="text-xl font-bold text-white tracking-tight">Industrial PV Array</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners - Understated Logo Wall */}
      <section className="py-24 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-xs">
              <div className="text-[10px] font-black text-solar-orange uppercase tracking-[.4em] mb-4">Trusted By</div>
              <h2 className="text-3xl font-black text-gray-900 leading-tight">Elite Institutions & Government</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-16 items-center">
              {[
                "Airport Authority of Noida",
                "Dep. Of Eco. Env. & Remote Sen",
                "ACP Sheet Grah",
                "DC Office Anatnag"
              ].map((client, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.5 }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <span className="text-sm font-black text-gray-400 uppercase tracking-widest transition-colors block leading-relaxed">{client}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <TestimonialsSection />
      <section className="relative py-40 flex items-center justify-center overflow-hidden bg-gray-950">
        {/* Background Image with Fixed Parallax Effect */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80"
            alt="Solar Sunset"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-gray-950" />
        </div>

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-solar-yellow/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-solar-orange/10 rounded-full blur-[120px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[4rem] p-12 lg:p-24 overflow-hidden shadow-2xl"
          >
            {/* Inner Decorative Pattern */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none" />

            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-6 py-2 bg-solar-yellow/10 border border-solar-yellow/20 rounded-full mb-10"
              >
                <Sparkles className="w-4 h-4 text-solar-orange" />
                <span className="text-[11px] font-bold text-solar-amber uppercase tracking-[0.3em]">Join the Revolution</span>
              </motion.div>

              <h2 className="text-5xl lg:text-7xl font-extrabold mb-10 text-white leading-[0.9] tracking-tighter italic-accents">
                Ready to <span>Empower</span><br />
                Your Future?
              </h2>

              <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed font-medium">
                Switch to clean, sustainable energy today. Join thousands of homeowners and businesses cutting costs with <span className="text-white">Kriish Solar Energy PVT. LTD</span>.
              </p>

              <div className="flex flex-wrap gap-8 justify-center items-center">
                <Link
                  to="/products"
                  className="group relative px-12 py-6 bg-white text-gray-950 rounded-[2rem] font-black uppercase tracking-widest text-sm overflow-hidden transition-all duration-500 hover:text-solar-orange hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95"
                >
                  <div className="absolute inset-0 bg-solar-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10">Get Free Quotation</span>
                </Link>

                <Link
                  to="/calculator"
                  className="group px-12 py-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] font-black text-white uppercase tracking-widest text-sm hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
                >
                  <span>Power Calculator</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust badges inside CTA */}
              <div className="mt-20 flex flex-wrap justify-center gap-12 pt-12 border-t border-white/5">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Shield className="w-6 h-6 text-solar-yellow" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-base">SECURE</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Investment</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Award className="w-6 h-6 text-solar-orange" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-base">CERTIFIED</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Solutions</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
