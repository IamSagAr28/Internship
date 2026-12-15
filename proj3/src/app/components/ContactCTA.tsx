import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Sparkles, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'development',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formPayload = new FormData();
      formPayload.append('name', formData.name);
      formPayload.append('email', formData.email);
      formPayload.append('phone', formData.phone);
      formPayload.append('service', formData.service || 'Digital Marketing');
      formPayload.append('project_details', formData.message || '');

      const endpoints = [
        '/Admin/free_consultant.php',
        '/free_consultant.php',
        'https://limatsoftsolutions.com/Admin/free_consultant.php'
      ];

      let data = null;
      let lastError = null;

      for (const url of endpoints) {
        try {
          const response = await fetch(url, {
            method: 'POST',
            body: formPayload
          });

          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const resJson = await response.json();
            if (resJson && (resJson.rc === '1' || resJson.success === true)) {
              data = resJson;
              break;
            }
          }
        } catch (e) {
          lastError = e;
        }
      }

      const currentPath = window.location.pathname.toLowerCase();
      let thankYouUrl = '/thank-you.html';
      if (currentPath.includes('/indiana')) {
        thankYouUrl = '/indiana/thank-you.html';
      } else if (currentPath.includes('/thailand')) {
        thankYouUrl = '/thailand/thank-you.html';
      } else if (currentPath.includes('/malaysia')) {
        thankYouUrl = '/malaysia/thank-you.html';
      }

      if (data) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', service: 'development', message: '' });
        window.location.href = thankYouUrl;
      } else {
        // Try direct fetch to primary endpoint as last resort
        const primaryRes = await fetch('/Admin/free_consultant.php', { method: 'POST', body: formPayload });
        const primaryJson = await primaryRes.json().catch(() => null);
        if (primaryJson && (primaryJson.rc === '1' || primaryJson.success === true)) {
          setSubmitted(true);
          setFormData({ name: '', email: '', phone: '', service: 'development', message: '' });
          window.location.href = thankYouUrl;
        } else {
          setError(primaryJson?.message || 'Error submitting form. Please try again or call us at +91 8799488096 or +1 317-832-6775');
        }
      }
    } catch (err) {
      setError('Error submitting form. Please try again or call us at +91 8799488096 or +1 317-832-6775');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(rgba(6, 255, 165, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm font-semibold">Get Started Today</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Let's Build & Grow Your{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Business Together
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto"
          >
            Ready to transform your digital presence? Get a free consultation with our experts.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Contact Cards */}
            <div className="space-y-4 mb-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center gap-4 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Email Us</div>
                    <div className="text-white font-semibold">info@limatsoftsolutions.com</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-start gap-4 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50 shrink-0">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                   <div>
                    <div className="text-sm text-gray-400 mb-1">Call Us</div>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+918799488096" className="text-white font-semibold hover:text-cyan-400 transition-colors">India: +91 87994 88096</a>
                      <a href="tel:+13178326775" className="text-white font-semibold hover:text-cyan-400 transition-colors">USA: +1 317-832-6775</a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-start gap-4 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50 shrink-0">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Visit Us</div>
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="text-cyan-400 text-xs font-semibold uppercase tracking-wider">India Head Office</div>
                        <div className="text-white font-semibold text-sm leading-relaxed">
                          227, Axisbank Building, 4th Floor, 2nd Cross Rd, Neeladri Nagar, Electronic City Phase I, Bengaluru, Karnataka 560100
                        </div>
                      </div>
                      <div>
                        <div className="text-cyan-400 text-xs font-semibold uppercase tracking-wider">USA Office</div>
                        <div className="text-white font-semibold text-sm leading-relaxed">
                          5868 E 71st St, Ste E #1443, Indianapolis, IN 46220, United States
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats with Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-4"
            >
              <div className="bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-cyan-500/20 text-center">
                <Clock className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                <div className="text-2xl font-bold text-white mb-1">24/7</div>
                <div className="text-gray-400 text-xs">Support</div>
              </div>
              <div className="bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-blue-500/20 text-center">
                <Send className="w-8 h-8 mx-auto mb-3 text-blue-400" />
                <div className="text-2xl font-bold text-white mb-1">48hrs</div>
                <div className="text-gray-400 text-xs">Response</div>
              </div>
              <div className="bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-6 rounded-2xl border border-purple-500/20 text-center">
                <CheckCircle className="w-8 h-8 mx-auto mb-3 text-purple-400" />
                <div className="text-2xl font-bold text-white mb-1">100%</div>
                <div className="text-gray-400 text-xs">Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form with Glassmorphic Design */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">Request a Free Consultation</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                  <p className="text-gray-300 mb-4 font-semibold uppercase">THANKS FOR SUBMITTING OUR TEAM WILL APPROACH YOU SOON</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm transition-all"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm transition-all"
                      placeholder="+91 87994 88096 or +1 317-832-6775"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm text-gray-300 mb-2">
                      Service Interested In *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm transition-all"
                    >
                      <option value="development" className="bg-[#1a1a24] text-white">Software/Web Development</option>
                      <option value="mobile" className="bg-[#1a1a24] text-white">Mobile App Development</option>
                      <option value="marketing" className="bg-[#1a1a24] text-white">Digital Marketing</option>
                      <option value="both" className="bg-[#1a1a24] text-white">Development + Marketing</option>
                      <option value="other" className="bg-[#1a1a24] text-white">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm resize-none transition-all"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm"
                    >
                      {error}
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-cyan-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center gap-2 font-semibold">
                      {loading ? 'Submitting...' : 'Send Message'}
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    We value your privacy. Read our <a href="/privacy-policy" className="text-cyan-400 underline font-medium hover:text-cyan-300">Privacy Policy</a>.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}