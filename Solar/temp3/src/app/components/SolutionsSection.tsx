import { motion } from 'motion/react';
import { Home, Building2, Factory, Tractor, Shield, Zap, ArrowRight, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const solutions = [
    {
        title: 'Residential Solar',
        desc: 'Turn your roof into a power plant. Reduce electricity bills by up to 90% and increase property value.',
        icon: Home,
        image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800&q=80',
        features: ['PM-Surya Ghar Subsidy', 'Net Metering', 'Remote Monitoring'],
        color: 'yellow'
    },
    {
        title: 'Commercial Solar',
        desc: 'Empower your business with sustainable energy. High ROI and significant corporate tax benefits.',
        icon: Building2,
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
        features: ['Accelerated Depreciation', 'Bulk Energy Savings', 'ESG Compliance'],
        color: 'orange'
    },
    {
        title: 'Industrial Solutions',
        desc: 'Heavy-duty solar installations for factories and warehouses. Scale your energy needs efficiently.',
        icon: Factory,
        image: 'https://images.unsplash.com/photo-1558444479-c8402f067215?w=800&q=80',
        features: ['MW Scale Projects', 'Zero Export Systems', 'Low Maintenance'],
        color: 'amber'
    },
    {
        title: 'Agricultural Solar',
        desc: 'Solar-powered water pumps and farm energy solutions. Ensure crop success with reliable power.',
        icon: Tractor,
        image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80',
        features: ['Solar Water Pumps', 'Day-time Irrigation', 'Off-grid Support'],
        color: 'gold'
    }
];

export const SolutionsSection = () => {
    return (
        <section className="py-40 bg-white relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-solar-yellow/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-solar-orange/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-32">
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
                            className="inline-flex items-center gap-2 px-6 py-2 bg-gray-950 text-white rounded-full mb-10 font-black uppercase tracking-[0.2em] text-[10px]"
                        >
                            <Shield className="w-3 h-3 text-solar-yellow" />
                            <span>Full-Stack Solar EPC</span>
                        </motion.div>
                        <h2 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[0.85] tracking-tighter italic-accents">
                            Tailored <span>Solar</span><br />
                            Solutions
                        </h2>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-md text-right"
                    >
                        <p className="text-xl text-gray-500 font-medium leading-relaxed">
                            From residential rooftops to massive industrial arrays, we provide end-to-end solar energy systems designed for maximum yield.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {solutions.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative h-[600px] rounded-[3.5rem] overflow-hidden bg-gray-50 border border-gray-100/50 hover:shadow-2xl transition-all duration-700"
                        >
                            {/* Image Layer */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
                            </div>

                            {/* Content Layer */}
                            <div className="absolute inset-0 z-10 p-12 flex flex-col justify-end">
                                <div className={`w-20 h-20 rounded-3xl bg-solar-${item.color}/20 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                    <item.icon className={`w-10 h-10 text-solar-${item.color}`} />
                                </div>

                                <h3 className="text-4xl font-extrabold text-white mb-6 tracking-tight">{item.title}</h3>
                                <p className="text-lg text-gray-300 mb-8 font-medium max-w-sm line-clamp-3">
                                    {item.desc}
                                </p>

                                <div className="flex flex-wrap gap-3 mb-12">
                                    {item.features.map((feature, idx) => (
                                        <div key={idx} className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-4 text-white font-black uppercase tracking-widest text-xs group/link"
                                >
                                    <span className="pb-1 border-b-2 border-solar-yellow group-hover/link:border-solar-orange transition-colors">Start Consultation</span>
                                    <ArrowRight className="w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                                </Link>
                            </div>

                            {/* Top Accent */}
                            <div className={`absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                                <div className="flex items-center gap-3 px-6 py-2 bg-white/90 backdrop-blur-3xl rounded-full">
                                    <span className="text-[10px] font-black text-gray-950 uppercase tracking-widest">Eco Verified</span>
                                    <Shield className="w-4 h-4 text-solar-orange" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-16 rounded-[4rem] bg-gray-950 relative overflow-hidden text-center group"
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05]" />
                    <div className="relative z-10">
                        <h3 className="text-3xl lg:text-5xl font-extrabold text-white mb-8 tracking-tighter italic-accents">
                            Custom Engineering for <span>Unique</span> Needs
                        </h3>
                        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
                            Every project is unique. Our engineers design bespoke systems optimized for your specific geographical location and energy demands.
                        </p>
                        <div className="flex flex-wrap gap-12 justify-center items-center">
                            <div className="text-center">
                                <div className="text-4xl font-extrabold text-white mb-2 tracking-tighter">500+</div>
                                <div className="text-[10px] font-bold text-solar-yellow uppercase tracking-[0.3em]">Commercial Audits</div>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div className="text-center">
                                <div className="text-4xl font-extrabold text-white mb-2 tracking-tighter">24/7</div>
                                <div className="text-[10px] font-bold text-solar-orange uppercase tracking-[0.3em]">Remote Support</div>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div className="text-center">
                                <div className="text-4xl font-extrabold text-white mb-2 tracking-tighter">99.8%</div>
                                <div className="text-[10px] font-bold text-solar-amber uppercase tracking-[0.3em]">System Uptime</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
