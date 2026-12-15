import { motion } from 'motion/react';
import { useState } from 'react';
import {
  Zap, ArrowRight, Shield, Target, Award, CheckCircle2,
  FileText, MessageSquare, ClipboardCheck, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { products, getCategories } from '../../data/products';
import { SolutionsSection } from '../components/SolutionsSection';
import { PowerCalculatorComponent } from '../components/PowerCalculatorComponent';
import { useAdminData } from '../../contexts/AdminDataContext';
import { toast } from 'sonner';

export const Shop = () => {
  const { addSurveyRequest } = useAdminData();
  const [activeCategory, setActiveCategory] = useState('All');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    propertyType: 'Residential Rooftop',
    loadConfiguration: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      toast.error('Please fill in Name and Phone number');
      return;
    }

    setIsSubmitting(true);
    try {
      addSurveyRequest(formData);
      toast.success('Survey request sent successfully!');
      setFormData({
        fullName: '',
        phone: '',
        propertyType: 'Residential Rooftop',
        loadConfiguration: ''
      });
    } catch (error) {
      toast.error('Failed to send request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const dynCategories = ['All', ...getCategories()];
  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="relative py-48 overflow-hidden bg-gray-950 flex items-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1600&q=80"
            alt="Solar background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.6]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-gray-950/40 to-gray-950" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center lg:text-left grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
              >
                <div className="w-2 h-2 rounded-full bg-solar-yellow animate-pulse" />
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">End-to-End Solar Solutions</span>
              </motion.div>

              <h1 className="text-6xl lg:text-8xl font-extrabold mb-10 text-white leading-[0.9] tracking-tighter italic-accents">
                Eco <span>Product</span><br />
                Ecosystem
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl font-medium leading-relaxed mb-12">
                Discover your power needs, explore industrial-grade solar solutions, and get a professional quotation—all in one place.
              </p>

              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                <a href="#calculator" className="px-10 py-5 bg-white text-gray-950 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-solar-yellow transition-all">Start Analysis</a>
                <a href="#quotation" className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all">Request Quote</a>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Real-time Load Map', icon: Zap },
                  { label: 'Custom EPC Plans', icon: Target },
                  { label: 'Subsidy Reports', icon: Award },
                  { label: '24/7 Monitoring', icon: Shield },
                ].map((item, i) => (
                  <div key={i} className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">
                    <item.icon className="w-10 h-10 text-solar-yellow mb-6" />
                    <h3 className="text-lg font-bold text-white tracking-tight">{item.label}</h3>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. Power Calculator Section */}
      <section id="calculator" className="py-40 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-gray-950 text-white rounded-full mb-10 font-black uppercase tracking-[0.2em] text-[10px]"
            >
              <Sparkles className="w-3 h-3 text-solar-yellow" />
              <span>Step 01: Requirement Analysis</span>
            </motion.div>
            <h2 className="text-5xl lg:text-7xl font-extrabold text-gray-950 leading-[0.85] tracking-tighter italic-accents">
              The Power <span>Load</span><br />
              Calculator
            </h2>
          </div>

          <PowerCalculatorComponent />
        </div>
      </section>

      {/* 2. Solutions Section */}
      <div className="relative border-y border-gray-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-10 py-4 border border-gray-100 rounded-full z-10">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Step 02: Explore Options</span>
        </div>
        <SolutionsSection />
      </div>

      {/* 2.5 All Products Section */}
      <section id="products" className="py-40 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-gray-950 text-white rounded-full mb-10 font-black uppercase tracking-[0.2em] text-[10px]"
            >
              <Sparkles className="w-3 h-3 text-solar-yellow" />
              <span>Step 03: Browse Equipment</span>
            </motion.div>
            <h2 className="text-5xl lg:text-7xl font-extrabold text-gray-950 leading-[0.85] tracking-tighter italic-accents">
              Kriish Solar <span>Marketplace</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center mb-16 gap-4">
            {dynCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-full font-bold transition-all shadow-sm ${activeCategory === cat ? 'bg-gray-900 text-white' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-200 hover:text-gray-900'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_5px_15px_rgba(0,0,0,0.03)] hover:shadow-2xl transition-all flex flex-col">
                <div className="h-56 overflow-hidden relative">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-gray-900 shadow-sm">{product.category}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-extrabold mb-3 text-gray-900 flex-1">{product.name}</h3>
                  <div className="flex justify-between items-end mt-4">
                    <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Unit Price</div>
                      <div className="text-xl font-black text-solar-orange">₹{product.price.toLocaleString('en-IN')}</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-solar-yellow/20 flex items-center justify-center group-hover:bg-solar-orange group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4 text-solar-orange group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-12 text-center text-gray-500 py-24 font-bold">No products found for this category.</div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Quotation Section */}
      <section id="quotation" className="py-40 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-gray-950 text-white rounded-full mb-10 font-black uppercase tracking-[0.2em] text-[10px]"
            >
              <FileText className="w-3 h-3 text-solar-orange" />
              <span>Step 03: Final Proposal</span>
            </motion.div>
            <h2 className="text-5xl lg:text-7xl font-extrabold text-gray-950 leading-[0.85] tracking-tighter italic-accents">
              Request Formal <span>Quotation</span>
            </h2>
          </div>

          <div className="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-24 bg-gray-950 text-white">
                <h3 className="text-4xl font-extrabold mb-10 leading-[0.9] tracking-tighter">
                  Why request a<br />
                  <span>Site Survey?</span>
                </h3>
                <p className="text-xl text-gray-400 mb-12 font-medium">
                  While our calculator gives a precision estimate, a physical survey ensures structural compliance and shadow-free placement.
                </p>

                <div className="space-y-6">
                  {[
                    { title: 'Zero Cost Survey', icon: ClipboardCheck },
                    { title: 'BOM Disclosure', icon: FileText },
                    { title: 'Subsidy Support', icon: Award },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 transition-all hover:border-white/20">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-solar-yellow" />
                      </div>
                      <span className="text-lg font-bold tracking-tight">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-12 lg:p-24">
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-gray-50 px-8 py-5 rounded-2xl border border-gray-100 focus:bg-white focus:border-solar-yellow outline-none transition-all font-bold"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-gray-50 px-8 py-5 rounded-2xl border border-gray-100 focus:bg-white focus:border-solar-yellow outline-none transition-all font-bold"
                        placeholder="+91 XXXX XXXX"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Property Type</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full bg-gray-50 px-8 py-5 rounded-2xl border border-gray-100 focus:bg-white focus:border-solar-yellow outline-none transition-all font-bold appearance-none"
                    >
                      <option>Residential Rooftop</option>
                      <option>Commercial Building</option>
                      <option>Industrial Warehouse</option>
                      <option>Agricultural Land</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Load Configuration</label>
                    <textarea
                      rows={4}
                      value={formData.loadConfiguration}
                      onChange={(e) => setFormData({ ...formData, loadConfiguration: e.target.value })}
                      className="w-full bg-gray-50 px-8 py-5 rounded-2xl border border-gray-100 focus:bg-white focus:border-solar-yellow outline-none transition-all font-bold"
                      placeholder="Mention your primary energy goals or specific appliances..."
                    ></textarea>
                  </div>

                  <button
                    disabled={isSubmitting}
                    className="w-full py-6 bg-gray-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-solar-orange transition-all shadow-2xl active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Request to Experts'}
                  </button>

                  <div className="flex items-center justify-center gap-4 text-gray-400">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest text-center">Engineered with Precision by Kriish Solar Energy PVT. LTD</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
