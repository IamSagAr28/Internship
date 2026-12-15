import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, Zap, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();

  const onSubmit = (data: ContactForm) => {
    console.log('Contact form:', data);
    toast.success('Message sent successfully!', {
      description: 'We will get back to you within 24 hours.',
    });
    reset();
  };

  return (
    <div className="pt-0 min-h-screen bg-white">
      <section className="relative min-h-[75vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Solar Flares */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&q=80"
            alt="Contact background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950/20 via-gray-950/40 to-gray-950" />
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
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">Direct Access to Experts</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
              Let's <span>Connect</span>
            </h1>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-solar-orange" />
                <span className="text-xl text-gray-400 font-medium">24/7 Expert Support</span>
              </div>
              <div className="w-px h-6 bg-white/10 hidden md:block" />
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-solar-yellow" />
                <span className="text-xl text-gray-400 font-medium">Instant Consultation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Contact Information Cards - Expanded Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: MapPin, title: 'Headquarters', content: 'C/O Kriish Solar Energy Pvt. Ltd.\nPlot No. 468, Sam Tower,\nShastri Nagar, Dhobatand,\nDhanbad, Jharkhand - 826001', bg: 'bg-solar-yellow' },
                { icon: Phone, title: 'Direct Line', content: '+91 82402 72815', bg: 'bg-solar-orange' },
                { icon: Mail, title: 'Email Support', content: 'info@kriishsolar.com\nsales@kriishsolar.com', bg: 'bg-cyan-500' },
                { icon: Clock, title: 'Working Hours', content: 'Mon – Sat: 10 AM – 7 PM\nSunday: Closed', bg: 'bg-purple-500' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
                >
                  <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-black/5 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-950 mb-4 tracking-tighter">{item.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed whitespace-pre-line">{item.content}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] shadow-sm border border-gray-100 p-10 group h-full"
            >
              <h3 className="text-3xl font-extrabold text-gray-950 mb-8 tracking-tighter">Strategic <span>Location</span></h3>
              <div className="aspect-[21/9] bg-gray-100 rounded-[2.5rem] relative overflow-hidden flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&q=80"
                  className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2000ms]"
                  alt="Location Map"
                />
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-gray-950 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce shadow-2xl">
                    <MapPin className="w-10 h-10 text-solar-yellow" />
                  </div>
                  <p className="text-xl font-black text-gray-950">Sam Tower, Dhanbad</p>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-[0.3em] mt-2">Visit our Experience Center</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gray-950 rounded-[3rem] p-12 relative overflow-hidden group border border-white/5 h-full flex flex-col justify-center"
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-solar-yellow/10 rounded-full blur-[90px] -translate-y-1/2 translate-x-1/2 group-hover:bg-solar-yellow/20 transition-colors" />
              <div className="relative z-10">
                <h3 className="text-3xl font-extrabold text-white mb-6 tracking-tighter leading-tight">Immediate <span>Assistance?</span></h3>
                <p className="text-gray-400 mb-10 text-lg font-medium leading-relaxed">Connecting you directly to our lead engineering consultants for rapid ROI modeling and system design.</p>
                <a
                  href="tel:+918240272815"
                  className="inline-flex items-center justify-center gap-4 w-full py-6 bg-white text-gray-950 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-solar-yellow transition-all shadow-2xl transform active:scale-95"
                >
                  <Phone className="w-5 h-5" />
                  Connect with Expert
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section - Redesigned */}
        <div className="mt-32 relative">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-gray-950 mb-6 tracking-tighter">Common <span>Inquiries</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: 'How long does installation take?',
                a: 'Typical residential installation takes 1-2 days, depending on system size.',
              },
              {
                q: 'What is the warranty period?',
                a: 'Solar panels come with 25-year warranty, inverters with 5-year warranty.',
              },
              {
                q: 'Do you provide maintenance?',
                a: 'Yes, we offer annual maintenance contracts and 24/7 support.',
              },
              {
                q: 'How much can I save?',
                a: 'Average savings range from 70-90% on electricity bills.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:border-solar-yellow/30 transition-all duration-500 group"
              >
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-solar-orange group-hover:border-solar-orange transition-all duration-500">
                    <Clock className="w-6 h-6 text-gray-400 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-extrabold text-gray-950 mb-3 tracking-tighter">{faq.q}</h4>
                    <p className="text-gray-500 font-medium leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
