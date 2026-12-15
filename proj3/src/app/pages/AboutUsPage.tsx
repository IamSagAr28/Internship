import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Play, 
  Users, 
  Award, 
  Target, 
  Star, 
  Sparkles, 
  ArrowRight,
  Monitor,
  Lightbulb,
  Building2,
  Cpu
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-16 md:pt-20">
        {/* Modern Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-300 text-sm font-medium">Empowering Digital Innovation</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              >
                Your Vision, Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Expertise</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
              >
                We are a globally recognized IT solution provider, dedicated to delivering transformative software 
                and training solutions that propel businesses and careers forward.
              </motion.p>
            </div>
          </div>
        </section>

        {/* About Content Section */}
        <section className="py-20 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img src="https://www.limatsoftsolutions.co.in/assets/assets/images/about/about-img1.jpg" alt="About Us" className="w-full h-auto" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                    <div className="flex items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-xl backdrop-blur-sm"
                      >
                        <Play className="w-6 h-6 fill-current" />
                      </motion.button>
                      <span className="text-white font-semibold">Watch Intro Video</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="mb-8">
                  <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">15 Years of Excellence</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                    Gateway to Advanced IT & Software Solutions
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Our expert team is eager to serve you with the forte of multiple technologies. 
                    We boast about our world-class achievements in IT Software solutions and 
                    the corporate training industry.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  {[
                    'High-Quality Curriculum',
                    'Dedicated Support Team',
                    'Placement Assistance',
                    'Internship-based training',
                    'Expert-Led Sessions',
                    'Doubt Resolution'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-gray-600 border-l-4 border-blue-600 pl-6 italic">
                  "Our passion is to use technology appropriately and enlighten young minds with it. 
                  We have helped several organizations and students achieve their goals."
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Businesses Trust Us</h2>
              <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-cyan-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Unmatched Experience</h3>
                <p className="text-gray-600 leading-relaxed">
                  With 15+ years in the industry, our veteran team ensures result-oriented delivery 
                  of projects on time, matching the highest industry standards.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">24/7 Global Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  Support excellence is at our core. We offer round-the-clock assistance to both our 
                  corporate clients and students, ensuring zero downtime for growth.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-purple-600 font-bold uppercase tracking-wider text-sm">Our Vision</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                  Crafting a Creative & Innovative Future
                </h2>
                <div className="space-y-6">
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Established in 2017, LI-MAT Soft Solutions is one of India's leading software development 
                    companies. We specialize in Artificial Intelligence, IoT, Machine Learning, and Cloud Computing.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed font-semibold text-blue-600">
                    We're not just building software; we're building minds that build the future.
                  </p>
                  <div className="flex gap-4 pt-4">
                    <div className="flex-1 p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100">
                      <Lightbulb className="w-8 h-8 text-indigo-500 mb-3" />
                      <h4 className="font-bold text-gray-900">Innovation</h4>
                    </div>
                    <div className="flex-1 p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
                      <Target className="w-8 h-8 text-purple-500 mb-3" />
                      <h4 className="font-bold text-gray-900">Precision</h4>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4 pt-12">
                  <div className="relative group overflow-hidden rounded-2xl h-64">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-blue-600/20"></div>
                  </div>
                  <div className="bg-blue-600 p-8 rounded-2xl text-white">
                    <Building2 className="w-10 h-10 mb-4" />
                    <span className="block text-2xl font-bold">2017</span>
                    <span className="text-blue-100">Launched with a Vision</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-cyan-500 p-8 rounded-2xl text-white">
                    <Users className="w-10 h-10 mb-4" />
                    <span className="block text-2xl font-bold">3500+</span>
                    <span className="text-cyan-50">Trained Minds</span>
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl h-64">
                    <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80" alt="Tech" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-cyan-500/20"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dynamic Stats Section */}
        <section className="py-20 bg-gradient-to-br from-[#0a0a0f] to-[#1a1a24] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full filter blur-3xl"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { count: '42+', label: 'Delivered Projects', icon: Monitor },
                { count: '25+', label: 'IT Consultations', icon: Target },
                { count: '3500+', label: 'Digital Students', icon: Star },
                { count: '65+', label: 'Internship Programs', icon: Cpu }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <stat.icon className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                  <span className="block text-3xl font-bold text-white mb-2">{stat.count}</span>
                  <span className="text-gray-400">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
