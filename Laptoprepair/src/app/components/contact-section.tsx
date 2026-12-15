import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden text-left">
      {/* Subtle Background Accents */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-[600px] h-[600px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
              Get In <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
            </h2>
          </motion.div>
          <p className="text-slate-600 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-medium">
            Ready to restore your device? Our expert team is standing by to provide the solutions you need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {/* Contact Form Container */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200 border border-slate-200 relative overflow-hidden group">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full" />

              <h3 className="text-3xl font-black mb-8 text-slate-900 uppercase tracking-widest bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">Book Your Repair</h3>

              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: '#3b82f6' }}
                      type="text"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none transition-all text-slate-900 placeholder-slate-400 font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: '#3b82f6' }}
                      type="email"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none transition-all text-slate-900 placeholder-slate-400 font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: '#3b82f6' }}
                      type="tel"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none transition-all text-slate-900 placeholder-slate-400 font-medium"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-500 uppercase tracking-widest ml-1">Device Brand</label>
                    <div className="relative">
                      <motion.select
                        whileFocus={{ scale: 1.02, borderColor: '#3b82f6' }}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none transition-all text-slate-900 font-medium appearance-none"
                      >
                        <option>Select Brand</option>
                        <option>Apple (MacBook)</option>
                        <option>Dell</option>
                        <option>HP</option>
                        <option>Lenovo</option>
                        <option>Asus / MSI</option>
                        <option>Other</option>
                      </motion.select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">⌄</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-500 uppercase tracking-widest ml-1">Issue Details</label>
                  <motion.textarea
                    whileFocus={{ scale: 1.02, borderColor: '#3b82f6' }}
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none transition-all resize-none text-slate-900 placeholder-slate-400 font-medium"
                    placeholder="Briefly describe what's wrong with your device..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-5 rounded-2xl font-black text-xl shadow-2xl relative overflow-hidden group/btn uppercase tracking-widest"
                >
                  <span className="relative z-10">Send Request</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: MapPin,
                  title: 'Location',
                  content: '123 Tech Avenue, Silicon District, CA',
                  color: 'from-blue-500 to-indigo-500',
                },
                {
                  icon: Phone,
                  title: 'Support',
                  content: '+1 (555) 987-6543',
                  color: 'from-indigo-500 to-purple-500',
                },
                {
                  icon: Mail,
                  title: 'Email',
                  content: 'contact@balajicomputers.com',
                  color: 'from-purple-500 to-pink-500',
                },
                {
                  icon: Clock,
                  title: 'Hours',
                  content: 'Mon-Sat: 9AM - 8PM',
                  color: 'from-pink-500 to-rose-500',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,1)', boxShadow: '0 15px 30px rgba(0,0,0,0.05)' }}
                  className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-slate-200 group transition-all shadow-sm"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon className="text-white" size={28} />
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-widest">{item.title}</h4>
                  <p className="text-slate-500 font-medium group-hover:text-slate-900 transition-colors uppercase tracking-tight text-xs font-bold leading-tight line-clamp-2">{item.content}</p>
                </motion.div>
              ))}
            </div>

            {/* Map Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex-grow rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 min-h-[300px]"
            >
              <img
                src="https://images.unsplash.com/photo-1727413434026-0f8314c037d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXBhaXIlMjB3b3Jrc2hvcCUyMHRvb2xzfGVufDF8fHx8MTc2ODU0NjIyM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our Workshop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col items-center justify-end p-10">
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Visit Our Workshop</h4>
                  <p className="text-slate-200 font-bold tracking-tight">Silicon District, Innovation Park, Bldg 4</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest flex items-center gap-3 shadow-2xl transition-all"
                >
                  Get Directions <MapPin size={20} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
