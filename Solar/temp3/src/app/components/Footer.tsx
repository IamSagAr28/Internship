import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="relative bg-gray-950 text-white overflow-hidden pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    {/* Brand & Image Column */}
                    <div className="lg:col-span-4 space-y-10">
                        <Link to="/" className="flex items-center gap-4 group">
                            <img src="/logo.png" alt="Kriish Solar Energy PVT. LTD Logo" className="h-16 w-auto object-contain" />
                            <span className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-solar-yellow to-solar-orange">
                                Kriish Solar Energy PVT. LTD
                            </span>
                        </Link>

                        <div className="relative rounded-3xl overflow-hidden aspect-video border border-white/10 group">
                            <img
                                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80"
                                alt="Solar Panel Close-up"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 text-xs font-bold text-white/70 uppercase tracking-widest">
                                Our Latest Installation
                            </div>
                        </div>

                        <p className="text-gray-400 leading-relaxed font-medium">
                            Revolutionizing energy consumption through high-performance solar solutions. Quality you can trust for a lifetime.
                        </p>

                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:border-white group transition-all duration-500"
                                >
                                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-gray-950 transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
                        <div>
                            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-solar-yellow mb-10">Navigation</h4>
                            <ul className="space-y-5">
                                {[
                                    { label: 'Home', path: '/' },
                                    { label: 'Solar Solutions', path: '/products' },
                                    { label: 'About Us', path: '/about' },
                                    { label: 'Contact', path: '/contact' },
                                ].map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="text-gray-400 hover:text-white transition-all flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-[1px] bg-solar-yellow group-hover:w-4 transition-all" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-solar-orange mb-10">Products</h4>
                            <ul className="space-y-5">
                                {[
                                    'Solar Modules',
                                    'Inverters',
                                    'Battery Storage',
                                    'Mounting Systems',
                                    'Monitoring'
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            to="/products"
                                            className="text-gray-400 hover:text-white transition-all flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-[1px] bg-solar-orange group-hover:w-4 transition-all" />
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-solar-gold mb-10">Contact</h4>
                            <ul className="space-y-8">
                                <li className="flex gap-4">
                                    <MapPin className="w-6 h-6 text-solar-yellow shrink-0" />
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        C/O Kriish Solar Energy Pvt. Ltd.<br />
                                        Plot No. 468, Sam Tower, Shastri Nagar,<br />
                                        Dhobatand, Dhanbad, Jharkhand - 826001
                                    </p>
                                </li>
                                <li className="flex gap-4">
                                    <Phone className="w-6 h-6 text-solar-orange shrink-0" />
                                    <p className="text-white font-black">+91 82402 72815</p>
                                </li>
                                <li className="flex gap-4">
                                    <Mail className="w-6 h-6 text-solar-gold shrink-0" />
                                    <p className="text-gray-400 text-sm">sales@kriishsolar.com</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
                    <p>© 2026 Kriish Solar Energy PVT. LTD</p>
                    <div className="flex gap-10">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
