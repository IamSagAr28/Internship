import { motion } from 'motion/react';
import { Wrench, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white pt-24 pb-12 relative overflow-hidden text-left">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1544244015-0cd4b3ff36ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZGVzaWdufGVufDF8fHx8MTc2ODU0NjIyNHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tech design"
          className="w-full h-full object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/95 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 font-bold">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-2xl bg-slate-900 p-1.5">
                <img src="/logo.png" alt="Balaji Computers Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-3xl font-black italic tracking-tighter">
                BALAJI <span className="text-blue-500">COMPUTERS</span>
              </span>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed font-medium">
              BALAJI COMPUTERS is a leader in laboratory-grade laptop restoration. Transforming device failures into technical success stories since 2014.
            </p>

            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.15, y: -5, backgroundColor: 'rgba(59, 130, 246, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all group shadow-xl"
                >
                  <Icon size={22} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Core Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-black uppercase tracking-widest mb-8 text-white border-b border-white/5 pb-4">Explore</h3>
            <ul className="grid grid-cols-1 gap-4">
              {['Services', 'Why Us', 'Process', 'Gallery', 'Pricing', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    whileHover={{ x: 10, color: '#60A5FA' }}
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-3 group"
                  >
                    <div className="w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-black uppercase tracking-widest mb-8 text-white border-b border-white/5 pb-4">Solutions</h3>
            <ul className="grid grid-cols-1 gap-4">
              {[
                'Screen Restoration',
                'Performance Upgrades',
                'Board Level Repair',
                'Liquid Recovery',
                'Security Assessment',
                'Enterprise Support',
              ].map((service) => (
                <li key={service}>
                  <motion.a
                    whileHover={{ x: 10, color: '#A855F7' }}
                    href="#services"
                    className="text-gray-400 font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-3 group"
                  >
                    <div className="w-1 h-1 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            <h3 className="text-xl font-black uppercase tracking-widest mb-8 text-white border-b border-white/5 pb-4">Get In Touch</h3>
            <ul className="space-y-6">
              {[
                { icon: MapPin, text: 'Innovation Park, Bldg 4, Silicon District, CA', color: 'from-blue-500 to-indigo-500' },
                { icon: Phone, text: '+1 (555) 987-6543', color: 'from-indigo-500 to-purple-500', href: 'tel:+15559876543' },
                { icon: Mail, text: 'contact@balajicomputers.com', color: 'from-purple-500 to-pink-500', href: 'mailto:contact@balajicomputers.com' },
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon className="text-white" size={18} />
                  </div>
                  {item.href ? (
                    <a href={item.href} className="text-gray-400 font-medium hover:text-white transition-colors pt-2">{item.text}</a>
                  ) : (
                    <span className="text-gray-400 font-medium pt-2">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-blue-600 hover:text-white transition-all underline-offset-0"
            >
              Request Free Estimate
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Legal Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-12 border-t border-white/5"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] text-center md:text-left">
              © {currentYear} Designed and Developed by LI-MAT SOFT SOLUTIONS PVT LTD
            </p>
            <div className="flex gap-10">
              {['Privacy Protocol', 'Service Terms', 'Security'].map((link) => (
                <motion.a
                  key={link}
                  whileHover={{ y: -2, color: 'white' }}
                  href="#"
                  className="text-gray-500 font-black uppercase tracking-widest text-[10px] transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
