import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Zap, TrendingUp, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo2 from '../../assets/images/logo2.png';

export function Hero() {
  const navigate = useNavigate();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(rgba(6, 255, 165, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-28 md:pb-16 w-full">
        {/* Social media icons below header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
          className="flex justify-end items-center gap-4 mb-6 z-10 relative"
        >
          <span className="text-gray-450 text-xs font-semibold tracking-wider uppercase">Connect With Us:</span>
          <div className="flex gap-3">
            {[
              { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=100063951045722', label: 'Facebook', bgClass: 'bg-[#1877F2]', textClass: 'text-white' },
              { icon: Twitter, href: 'https://twitter.com/solutions_limat', label: 'Twitter', bgClass: 'bg-[#1DA1F2]', textClass: 'text-white' },
              { icon: Linkedin, href: 'https://www.linkedin.com/company/limatsoft/?viewAsMember=true', label: 'LinkedIn', bgClass: 'bg-[#0A66C2]', textClass: 'text-white' },
              { icon: Instagram, href: 'https://www.instagram.com/limatsoftsolutions/', label: 'Instagram', bgClass: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]', textClass: 'text-white' },
              { icon: Youtube, href: 'https://www.youtube.com/watch?v=Smhifg50Dpo', label: 'YouTube', bgClass: 'bg-[#FF0000]', textClass: 'text-white' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.label}
                  className={`w-9 h-9 rounded-full ${item.bgClass} ${item.textClass} flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Company Logo and Name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8 z-10"
        >
          <img 
            src={logo2}
            alt="Li-Mat Soft Solutions" 
            className="w-12 h-12 md:w-16 md:h-16 object-contain"
          />
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Li-Mat SOFT SOLUTIONS</h2>
            <p className="text-xs text-cyan-300">Technologies Expertise Here</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-sm font-medium">Premium IT & Digital Solutions</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            >
              <span className="text-white">Transform Your</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Digital Future
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-xl"
            >
              Building next-generation software and driving exponential growth through data-driven marketing strategies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8"
            >
              <button 
                onClick={() => navigate('/development')}
                className="group relative px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2 font-medium">
                  <Zap className="w-5 h-5" />
                  Explore Development
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
              
              <button 
                onClick={() => navigate('/digital-marketing')}
                className="group px-7 py-3.5 border-2 border-cyan-500/50 text-cyan-400 rounded-xl hover:bg-cyan-500/10 transition-all backdrop-blur-sm flex items-center justify-center gap-2 font-medium"
              >
                <TrendingUp className="w-5 h-5" />
                Explore Marketing
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                onClick={() => navigate('/packages')}
                className="group relative px-7 py-3.5 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-fuchsia-500/50 flex items-center justify-center gap-2 font-semibold"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  Marketing Packages
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </motion.div>

            {/* Stats with visual metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mb-8"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="group relative px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-green-500/50 flex items-center justify-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  <Sparkles className="w-5 h-5" />
                  Get Free Consultation
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-8"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1">200+</div>
                  <div className="text-gray-400 text-sm">Projects Delivered</div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-1">150+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent mb-1">98%</div>
                  <div className="text-gray-400 text-sm">Success Rate</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Tech Visual with depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main image with glassmorphic frame */}
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/20">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm"></div>
                <img 
                  src="https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRlY2hub2xvZ3klMjBuZXR3b3JrfGVufDF8fHx8MTc2NzQyOTgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Technology Network"
                  className="relative z-10 rounded-2xl opacity-90"
                />
              </div>
              
              {/* Floating card - Code/Dev */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl shadow-cyan-500/20 backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Development Status</div>
                    <div className="text-cyan-400 font-semibold">Live & Optimized</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card - Growth */}
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-purple-500/30 shadow-xl shadow-purple-500/20 backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Growth Rate</div>
                    <div className="text-purple-400 font-semibold">+245% YoY</div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}