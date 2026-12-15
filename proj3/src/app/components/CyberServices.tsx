import { motion } from 'motion/react';
import { Code, Smartphone, Monitor, Settings, Search, TrendingUp, Share2, Target, Globe, Zap, Cpu, Palette, Shield, Lock, Eye, Server, UserCheck, FileWarning } from 'lucide-react';
import { Link } from 'react-router-dom';

const developmentServices = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Responsive, scalable web applications built with modern frameworks.',
    gradient: 'from-cyan-500 to-blue-600',
    link: '/development/web'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile apps with seamless UX.',
    gradient: 'from-blue-500 to-indigo-600',
    link: '/development/mobile'
  },
  {
    icon: Code,
    title: 'Custom Software',
    description: 'Tailored software solutions for your unique challenges.',
    gradient: 'from-indigo-500 to-purple-600',
    link: '/development'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that drive engagement.',
    gradient: 'from-purple-500 to-pink-600',
    link: '/development'
  },
  {
    icon: Cpu,
    title: 'API & Backend',
    description: 'Robust backend systems for scalable applications.',
    gradient: 'from-pink-500 to-red-600',
    link: '/development'
  },
  {
    icon: Zap,
    title: 'Cloud Solutions',
    description: 'Cloud infrastructure for maximum performance.',
    gradient: 'from-orange-500 to-yellow-600',
    link: '/development'
  }
];

const marketingServices = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Drive organic traffic with proven SEO strategies.',
    gradient: 'from-green-500 to-emerald-600',
    link: '/digital-marketing/seo'
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Build brand awareness across all major platforms.',
    gradient: 'from-emerald-500 to-teal-600',
    link: '/digital-marketing/smo'
  },
  {
    icon: Target,
    title: 'Google & Meta Ads',
    description: 'Data-driven campaigns that maximize ROI.',
    gradient: 'from-teal-500 to-cyan-600',
    link: '/digital-marketing'
  },
  {
    icon: TrendingUp,
    title: 'Content Marketing',
    description: 'Strategic content that converts your audience.',
    gradient: 'from-sky-500 to-blue-600',
    link: '/digital-marketing'
  },
  {
    icon: Globe,
    title: 'Brand Strategy',
    description: 'Comprehensive positioning for long-term growth.',
    gradient: 'from-violet-500 to-purple-600',
    link: '/digital-marketing'
  },
  {
    icon: Monitor,
    title: 'Analytics & Reporting',
    description: 'In-depth insights to optimize performance.',
    gradient: 'from-fuchsia-500 to-pink-600',
    link: '/digital-marketing'
  }
];

const cyberSecurityServices = [
  {
    icon: Shield,
    title: 'Network Security',
    description: 'Protect your network integrity and usability.',
    gradient: 'from-red-500 to-rose-600',
    link: '/cyber-security'
  },
  {
    icon: Lock,
    title: 'Application Security',
    description: 'Secure your software from threats and vulnerabilities.',
    gradient: 'from-rose-500 to-pink-600',
    link: '/cyber-security'
  },
  {
    icon: Eye,
    title: 'Threat Intelligence',
    description: 'Proactive monitoring and threat detection.',
    gradient: 'from-pink-500 to-purple-600',
    link: '/cyber-security'
  },
  {
    icon: Server,
    title: 'Cloud Security',
    description: 'Robust protection for your cloud infrastructure.',
    gradient: 'from-purple-500 to-indigo-600',
    link: '/cyber-security'
  },
  {
    icon: UserCheck,
    title: 'Identity & Access',
    description: 'Secure user authentication and authorization.',
    gradient: 'from-indigo-500 to-blue-600',
    link: '/cyber-security'
  },
  {
    icon: FileWarning,
    title: 'Risk Assessment',
    description: 'Comprehensive security audits and compliance.',
    gradient: 'from-blue-500 to-cyan-600',
    link: '/cyber-security'
  }
];

export function CyberServices() {
  console.log("VERSION 2 CYBER SECURITY LOADED");
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Alternating backgrounds */}
      <div className="absolute inset-0 bg-white"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
          >
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-blue-600 text-sm font-semibold">Our Services</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            End-to-End <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Digital Solutions</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            From cutting-edge development to data-driven marketing, we transform visions into reality.
          </motion.p>
        </div>

        {/* Development Services - Showcase */}
        <div id="development" className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-left mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 flex-shrink-0">
                <Code className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-4xl font-bold text-gray-900">Software & Web Development</h3>
                <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-2"></div>
              </div>
            </div>
            <p className="text-gray-600 text-lg mb-8">
              Cutting-edge development services to build powerful, scalable applications.
            </p>
          </motion.div>

          {/* Development Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {developmentServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link key={index} to={service.link} className="no-underline">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 h-full cursor-pointer hover:translate-y-[-4px]"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h4>
                    <p className="text-gray-600">{service.description}</p>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Development Services - Detailed Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-stretch"
          >
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop"
                alt="Software Development"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  Transform your ideas into powerful digital solutions with our expert development team. We specialize in creating scalable, secure, and innovative applications tailored to your business needs.
                </p>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Web Applications</h4>
                      <p className="text-gray-600">Modern, responsive websites and SaaS platforms built with React, Node.js, and cloud technologies.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Mobile Apps</h4>
                      <p className="text-gray-600">Native and cross-platform mobile applications for iOS and Android that engage users.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">AI & IoT Solutions</h4>
                      <p className="text-gray-600">Intelligent systems powered by machine learning and connected IoT devices for smart automation.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <Link to="/development" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/50 transition-all group w-fit">
                Explore Our Services
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Digital Marketing Services - Showcase */}
        <div id="marketing" className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] rounded-3xl overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full filter blur-3xl"></div>
          </div>

          {/* Marketing Services Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative text-left mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/50 flex-shrink-0">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-4xl font-bold text-white">Digital Marketing Services</h3>
                <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mt-2"></div>
              </div>
            </div>
            <p className="text-gray-300 text-lg">
              Data-driven strategies that amplify your brand and drive exponential growth.
            </p>
          </motion.div>

          {/* Marketing Services Grid */}
          <div className="relative grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {marketingServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link key={index} to={service.link} className="no-underline">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-700 h-full cursor-pointer hover:translate-y-[-4px]"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{service.title}</h4>
                    <p className="text-gray-400">{service.description}</p>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Marketing Services - Detailed Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative grid lg:grid-cols-2 gap-12 items-stretch"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  Amplify your brand's reach and drive measurable growth with our data-driven digital marketing strategies. From SEO to social media, we help you connect with your audience and achieve your business goals.
                </p>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">SEO & Content Marketing</h4>
                      <p className="text-gray-300">Boost your visibility on search engines and attract organic traffic with optimized content.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Social Media Marketing</h4>
                      <p className="text-gray-300">Build a strong social presence and engage your audience across all major platforms.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">PPC & Lead Generation</h4>
                      <p className="text-gray-300">Drive qualified leads and maximize ROI with targeted advertising campaigns.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/digital-marketing" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all group w-fit">
                  Discover Our Solutions
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <button
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold overflow-hidden transition-all hover:shadow-xl hover:shadow-green-500/50 inline-flex items-center gap-2"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Free Consultation
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
                alt="Digital Marketing"
                className="w-full h-full object-cover rounded-3xl shadow-2xl border border-purple-500/30"
              />
            </div>
          </motion.div>
        </div>

        {/* Cyber Security Services - Showcase */}
        <div id="cyber-security" className="mb-32 mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-left mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-xl shadow-red-500/30 flex-shrink-0">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-4xl font-bold text-gray-900">Cyber Security Solutions</h3>
                <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-rose-600 rounded-full mt-2"></div>
              </div>
            </div>
            <p className="text-gray-600 text-lg mb-8">
              Advanced security measures to protect your digital assets and infrastructure.
            </p>
          </motion.div>

          {/* Cyber Security Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {cyberSecurityServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link key={index} to={service.link} className="no-underline">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 h-full cursor-pointer hover:translate-y-[-4px]"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h4>
                    <p className="text-gray-600">{service.description}</p>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Cyber Security Services - Detailed Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-stretch"
          >
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop"
                alt="Cyber Security"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  Safeguard your business with our comprehensive cyber security services. We identify vulnerabilities, implement robust protections, and monitor your systems 24/7.
                </p>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Vulnerability Assessment</h4>
                      <p className="text-gray-600">Identify and address potential security weaknesses before they can be exploited.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Incident Response</h4>
                      <p className="text-gray-600">Rapid response and remediation strategies to minimize impact of any security breach.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Compliance & Auditing</h4>
                      <p className="text-gray-600">Ensure your business meets all relevant industry security standards and regulations.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <Link to="/cyber-security" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-red-500/50 transition-all group w-fit">
                Secure Your Business
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}