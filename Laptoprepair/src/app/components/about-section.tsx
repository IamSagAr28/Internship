import { motion } from 'motion/react';
import { ArrowRight, Award, Users, Sparkles, Shield } from 'lucide-react';

const stats = [
    { icon: Award, value: '10+', label: 'Years Experience' },
    { icon: Users, value: '5000+', label: 'Happy Customers' },
    { icon: Sparkles, value: '99%', label: 'Success Rate' },
    { icon: Shield, value: '24/7', label: 'Support Available' },
];

export function AboutSection() {
    return (
        <section id="about" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden">
            {/* Subtle Light Background Accents - Optimized */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-100 rounded-full blur-[100px] animate-pulse animation-delay-2000" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8 will-change-transform"
                    >
                        <div className="space-y-4">
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-800 via-slate-600 to-slate-400 bg-clip-text text-transparent">
                                About Us
                            </h2>
                            <h3 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight uppercase tracking-tight">
                                Excellence In Every Connection
                            </h3>
                        </div>

                        <div className="space-y-6 text-slate-600 text-lg md:text-xl leading-relaxed font-medium">
                            <p>
                                We don't just fix laptops - we restore your digital life. Recognized as the premier laboratory for technical restoration, our master technicians transform hardware challenges into seamless operational success stories.
                            </p>
                            <p>
                                From ultra-portable hybrids to high-end workstation rigs, our expertise spans the entire spectrum of mobile computing. Every motherboard diagnosis and screen calibration is executed with surgical precision.
                            </p>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-12 py-5 rounded-full font-black text-xl flex items-center gap-4 shadow-xl transition-all group relative overflow-hidden uppercase tracking-widest"
                        >
                            <span className="relative z-10">Read Our Story</span>
                            <ArrowRight className="group-hover:translate-x-2 transition-transform relative z-10" size={24} />
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.button>
                    </motion.div>

                    {/* Image with Premium Glass Frame */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="relative will-change-transform"
                    >
                        <div className="relative overflow-hidden rounded-[3rem] shadow-2xl bg-white p-4 group border border-slate-200">
                            <img
                                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjByZXBhaXIlMjB0ZWFtfGVufDB8fHx8MTczNjk5OTk5OXww&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Our master technicians"
                                className="w-full h-auto rounded-[2rem] transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10 rounded-[3rem] pointer-events-none" />
                            <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md border border-slate-200 px-6 py-3 rounded-2xl shadow-xl">
                                <p className="text-slate-900 font-black text-sm uppercase tracking-widest">Certified Lab</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-[2.5rem] p-10 border border-slate-100 transition-all group shadow-sm will-change-transform"
                        >
                            <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-4 rounded-2xl w-fit mb-6 shadow-lg group-hover:scale-110 transition-transform">
                                <stat.icon className="text-white" size={32} />
                            </div>
                            <h4 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent mb-2 uppercase tracking-tighter">
                                {stat.value}
                            </h4>
                            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
