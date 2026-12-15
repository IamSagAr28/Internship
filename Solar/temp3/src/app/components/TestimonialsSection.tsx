import { motion } from 'motion/react';
import { Quote, Star, Sparkles, User, Building } from 'lucide-react';

const testimonials = [
    {
        name: "Rajesh Khanna",
        role: "Factory Owner",
        content: "Switching to Kriish Solar Energy PVT. LTD was the best decision for our manufacturing unit. Our electricity costs dropped by 75% within the first month. The installation was seamless and professional.",
        rating: 5,
        company: "Khanna Textiles",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
    },
    {
        name: "Dr. Ananya Singh",
        role: "Homeowner",
        content: "I was skeptical about solar at first, but the team explained the PM-Surya Ghar scheme beautifully. Now I contribute back to the grid and my electricity bill is literally zero!",
        rating: 5,
        company: "Residential Project",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
    },
    {
        name: "Vikram Rathore",
        role: "Operations Head",
        content: "The custom EPC solution provided for our warehouse was top-notch. Their remote monitoring system is very helpful for our maintenance team to track efficiency in real-time.",
        rating: 5,
        company: "Rathore Logistics",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
    },
    {
        name: "Sunita Reddy",
        role: "Agri-Entrepreneur",
        content: "The solar water pump installation has changed the way we do farming. Reliability during summer months is critical, and Kriish Solar Energy PVT. LTD delivered exactly what they promised.",
        rating: 5,
        company: "Green Field Farms",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
    }
];

export const TestimonialsSection = () => {
    return (
        <section className="py-40 bg-gray-50 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-solar-yellow/5 rounded-full blur-[100px]" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-solar-orange/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-6 py-2 bg-gray-950 text-white rounded-full mb-10 font-black uppercase tracking-[0.2em] text-[10px]"
                    >
                        <Sparkles className="w-3 h-3 text-solar-yellow" />
                        <span>Success Stories</span>
                    </motion.div>
                    <h2 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[0.85] tracking-tighter italic-accents">
                        What Our <span>Partners</span><br />
                        Say About Us
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((testi, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-700 group relative overflow-hidden"
                        >
                            {/* Quote Icon Overlay */}
                            <div className="absolute top-10 right-10 text-gray-50 group-hover:text-solar-yellow/20 transition-colors duration-500">
                                <Quote className="w-32 h-32 fill-current rotate-12" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex gap-1 mb-8">
                                    {[...Array(testi.rating)].map((_, idx) => (
                                        <Star key={idx} className="w-5 h-5 text-solar-yellow fill-solar-yellow" />
                                    ))}
                                </div>

                                <p className="text-2xl font-medium text-gray-700 mb-12 leading-relaxed tracking-tight group-hover:text-gray-900 transition-colors duration-500">
                                    "{testi.content}"
                                </p>

                                <div className="flex items-center gap-6 mt-auto">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-gray-50 group-hover:border-solar-yellow transition-all duration-500">
                                        <img
                                            src={testi.image}
                                            alt={testi.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="font-extrabold text-gray-950 text-xl tracking-tighter">{testi.name}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center">
                                                <Building className="w-3 h-3 text-gray-400" />
                                            </div>
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">
                                                {testi.role} • {testi.company}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center"
                >
                    <div className="inline-flex items-center gap-8 px-12 py-8 bg-white border border-gray-200 rounded-[3rem] shadow-xl">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                    <User className="w-6 h-6 text-gray-400" />
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="text-2xl font-black text-gray-950 tracking-tighter">5,000+ Happy Clients</div>
                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Across Residential & Industrial sectors</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
