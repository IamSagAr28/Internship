import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Sparkles, Clock, CheckCircle, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FloatingCTA } from '../components/FloatingCTA';

export function ContactPage() {
  const [activeMap, setActiveMap] = useState<'india' | 'usa'>('india');

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Registered Office',
      details: '227, Axisbank Building, 4th Floor, 2nd Cross Rd, Neeladri Nagar, Electronic City Phase I, Bengaluru, Karnataka 560100',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: MapPin,
      title: 'USA Office',
      color: 'from-cyan-500 to-blue-600',
      links: [
        { text: '5868 E 71st St, Ste E #1443, Indianapolis, IN 46220, United States', url: null },
        { text: 'Phone: +1 317-832-6775', url: 'tel:+13178326775' }
      ]
    },
    {
      icon: MapPin,
      title: 'Canada Office',
      details: 'Mr. Senthil (+1-647-640-3015), 3525 Kariya Dr #8, Mississauga, ON L5B0C2, Canada',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Phone,
      title: 'Call or WhatsApp',
      color: 'from-blue-500 to-purple-600',
      links: [
        { text: 'India: +91 87994 88096', url: 'tel:+918799488096' },
        { text: 'USA: +1 317-832-6775', url: 'tel:+13178326775' }
      ]
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: 'info@limatsoftsolutions.com',
      color: 'from-purple-500 to-pink-600',
      link: 'mailto:info@limatsoftsolutions.com'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-l from-cyan-100 to-transparent rounded-full filter blur-3xl opacity-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Get in <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and our team will respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className={`group relative h-full bg-gradient-to-br ${info.color} p-0.5 rounded-2xl shadow-lg hover:shadow-2xl transition-all`}>
                  <div className="relative h-full bg-white rounded-2xl p-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <info.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                    {info.links ? (
                      <div className="flex flex-col gap-2">
                        {info.links.map((lnk, idx) => (
                          lnk.url ? (
                            <a 
                              key={idx}
                              href={lnk.url}
                              className={`text-gray-600 hover:bg-gradient-to-r ${info.color} hover:bg-clip-text hover:text-transparent transition-all font-semibold`}
                            >
                              {lnk.text}
                            </a>
                          ) : (
                            <p key={idx} className="text-gray-600 leading-relaxed">{lnk.text}</p>
                          )
                        ))}
                      </div>
                    ) : info.link ? (
                      <a 
                        href={info.link}
                        className={`text-gray-600 hover:bg-gradient-to-r ${info.color} hover:bg-clip-text hover:text-transparent transition-all font-semibold`}
                      >
                        {info.details}
                      </a>
                    ) : (
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">{info.details}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Find Our Location</h2>
            <p className="text-gray-600 text-lg mb-8">Visit us at our offices</p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setActiveMap('india')}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                  activeMap === 'india'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                India Head Office
              </button>
              <button
                onClick={() => setActiveMap('usa')}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                  activeMap === 'usa'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                USA Office
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
          >
            <iframe
              src={
                activeMap === 'india'
                  ? "https://maps.google.com/maps?q=227,+Axisbank+Building,+4th+Floor,+2nd+Cross+Rd,+Neeladri+Nagar,+Electronic+City+Phase+I,+Bengaluru,+Karnataka+560100&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  : "https://maps.google.com/maps?q=5868+E+71st+St,+Ste+E+%231443,+Indianapolis,+IN+46220,+United+States&t=&z=15&ie=UTF8&iwloc=&output=embed"
              }
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">24/7</h3>
              <p className="text-gray-600">Round-the-clock support available</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">48 Hours</h3>
              <p className="text-gray-600">Average response time</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">100%</h3>
              <p className="text-gray-600">Customer satisfaction</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Follow Us On Social Media</h2>
            <div className="flex justify-center gap-4">
              <a href="https://www.facebook.com/profile.php?id=100063951045722" target="_blank" rel="noopener noreferrer" className="group relative w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center hover:shadow-lg transition-all">
                <Facebook className="w-6 h-6 text-cyan-600 group-hover:text-cyan-700 transition-colors" />
              </a>
              <a href="https://twitter.com/solutions_limat" target="_blank" rel="noopener noreferrer" className="group relative w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center hover:shadow-lg transition-all">
                <Twitter className="w-6 h-6 text-blue-600 group-hover:text-blue-700 transition-colors" />
              </a>
              <a href="https://www.linkedin.com/company/limatsoft/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="group relative w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center hover:shadow-lg transition-all">
                <Linkedin className="w-6 h-6 text-purple-600 group-hover:text-purple-700 transition-colors" />
              </a>
              <a href="https://www.instagram.com/limatsoftsolutions/" target="_blank" rel="noopener noreferrer" className="group relative w-14 h-14 bg-gradient-to-br from-pink-100 to-red-100 rounded-xl flex items-center justify-center hover:shadow-lg transition-all">
                <Instagram className="w-6 h-6 text-pink-600 group-hover:text-pink-700 transition-colors" />
              </a>
              <a href="https://www.youtube.com/watch?v=Smhifg50Dpo" target="_blank" rel="noopener noreferrer" className="group relative w-14 h-14 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center hover:shadow-lg transition-all">
                <Youtube className="w-6 h-6 text-red-600 group-hover:text-red-700 transition-colors" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default ContactPage;
