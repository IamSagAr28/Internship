import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Smartphone, Apple, Monitor, Cpu, Zap, Shield, Users, RefreshCw, Sparkles, Layers } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';

const services = [
  {
    title: 'Progressive Web App Development',
    description: 'Create Progressive Web Apps that combine the best technical solutions used in mobile and web applications, which are beneficial in terms of ease of development and distribution, as well as a variety of other advantages for your business.',
    icon: Zap
  },
  {
    title: 'Cross-platform App Development',
    description: 'Get high-quality mobile applications that run on multiple platforms at an affordable price while providing your users with an app that is compatible with their operating system. Use this option to reduce costs and time to market while reaching more significant users without sacrificing quality.',
    icon: Smartphone
  },
  {
    title: 'Native Mobile App Development',
    description: 'Our mobile app developers can create high-quality native apps for Android and iOS systems tailored to your business and security needs.',
    icon: Apple
  },
  {
    title: 'Wearables and Embedded Software',
    description: 'We can create companion apps for a wide range of wearable devices and integrate them with smart devices or proprietary peripherals.',
    icon: Monitor
  },
  {
    title: 'Mobile UX and UI Design',
    description: 'The designers at LI-MAT Soft Solutions create slick and intuitive interfaces that ensure conversion, engagement, and easy adoption.',
    icon: Sparkles
  },
  {
    title: 'Maintenance and Support',
    description: 'LI-MAT Soft Solutions provides L0-L3 post-launch support, compliance, security, performance management, and app evolution.',
    icon: RefreshCw
  },
  {
    title: 'Hybrid Mobile App Development',
    description: 'Because of a unique combination of native and web app technologies, cross-platform apps can function in various environments.',
    icon: Layers
  }
];

const technologies = [
  {
    category: 'iOS',
    items: ['Objective-C', 'Swift', 'X-Code']
  },
  {
    category: 'Android',
    items: ['Java', 'Kotlin', 'Android Studio']
  },
  {
    category: 'Cross-platform',
    items: ['Flutter', 'React Native', 'Ionic']
  },
  {
    category: 'Database',
    items: ['MySQL', 'MongoDB', 'SQLite']
  }
];

const benefits = [
  {
    title: 'Increase Sales',
    description: 'People have discovered that they prefer to conduct product or service searches on their smartphones rather than laptop computers. Having your business app available will undoubtedly increase your chances of making more sales.'
  },
  {
    title: 'Better Customer Engagement',
    description: 'Customers have come to expect prompt responses to their concerns and complaints. Furthermore, mobile apps allow businesses to interact quickly with customers and resolve complaints.'
  },
  {
    title: 'Standout from the Crowd',
    description: 'A mobile app for your business lets you capture potential customers\' attention and a significant market share. It can help you build strong customer loyalty and stay ahead of the competition.'
  },
  {
    title: 'Business Analytics',
    description: 'A mobile app allows businesses to collect user-specific data and feedback quickly. These data can assist you in providing better services to your customers.'
  },
  {
    title: 'Reduce Marketing Cost',
    description: 'In comparison to traditional marketing, mobile marketing is simple. Mobile apps efficiently help you send notifications to your customers about new products or services without burning a hole in your pocket.'
  }
];

const techStack = [
  'React Native',
  'Flutter',
  'Swift',
  'Kotlin',
  'Ionic',
  'Objective-C',
  'Java',
  'X-Code',
  'Android Studio',
  'Firebase',
  'MySQL',
  'MongoDB',
  'SQLite'
];

const compliances = [
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/1.png', alt: 'Compliance 1' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/2.png', alt: 'Compliance 2' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/3.png', alt: 'Compliance 3' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/4.png', alt: 'Compliance 4' }
];

function ServiceAccordion({ service, index }: { service: typeof services[0], index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
      
      <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-5 flex items-center gap-4 text-left hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 transition-all duration-300"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-900 flex-1">{service.title}</span>
          <ChevronDown className={`w-5 h-5 text-cyan-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-6 pb-5 pt-2"
          >
            <div className="pl-14 text-gray-600 leading-relaxed">
              {service.description}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function MobileAppDevelopmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop"
            alt="Mobile App Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/95 via-[#1a1a24]/90 to-[#0a0a0f]/95"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden opacity-30">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full filter blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full filter blur-3xl"
          ></motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Company Logo and Name */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <img 
              src={logo}
              alt="Li-Mat Soft Solutions Logo" 
              className="w-20 h-20 object-contain"
            />
            <div className="text-center">
              <h2 className="text-xl font-bold text-white">LI-MAT SOFT SOLUTIONS</h2>
              <p className="text-sm text-gray-300">Technologies Expertise Here</p>
            </div>
          </motion.div>

          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Home</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <Link to="/development" className="text-cyan-400 hover:text-cyan-300 transition-colors">Development</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <span className="text-gray-400">Mobile App Development</span>
          </nav>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight"
              >
                Mobile App <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Development</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed"
              >
                Creating innovative mobile solutions for iOS and Android that engage users and drive business growth
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                {techStack.map((tech, index) => (
                  <motion.span 
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-medium hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              <Link to="/development" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Development
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop"
                    alt="Mobile Apps"
                    className="rounded-2xl shadow-2xl shadow-cyan-500/30 border border-cyan-500/20"
                  />
                </motion.div>
                
                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Smartphone className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [0, 15, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className="absolute -bottom-6 -left-6 bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Apple className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <motion.img 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=2070&auto=format&fit=crop"
                  alt="Mobile Development"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                App <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Development</span>
              </h2>
              
              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  People have discovered that they prefer to conduct product or service searches on their smartphones rather than laptop computers. According to studies, 60% of customers use their smartphones to browse products online. This is largely due to the convenience of accessing the internet via smartphones. So, whether you're looking for a new place to eat or the nearest store, most people will use their smartphones to find it.
                </p>
                <p>
                  As a result, having your business displayed on a mobile application will undoubtedly increase your chances of being chosen by potential customers rather than your competitors. We as leading Mobile App Development Company India, aid you in creating a smartphone app for your business.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Technologies Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Technologies We <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Work With</span>
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-cyan-200 transition-all duration-300"
                >
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></span>
                    {tech.category}
                  </h4>
                  <ul className="space-y-2">
                    {tech.items.map((item) => (
                      <li key={item} className="text-gray-600 flex items-center gap-2">
                        <ChevronDown className="w-4 h-4 text-cyan-500 -rotate-90" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Key <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Benefits</span>
            </h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative h-full"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
                  <div className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 shadow-lg flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h4>
                    <p className="text-gray-600 leading-relaxed flex-grow">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Effects Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative group overflow-hidden rounded-xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop"
                  alt="iOS Development"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">iOS Development</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative group overflow-hidden rounded-xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?q=80&w=2070&auto=format&fit=crop"
                  alt="Android Development"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Android Development</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative group overflow-hidden rounded-xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop"
                  alt="Cross-Platform Apps"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Cross-Platform Apps</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(6 182 212) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Mobile App Development <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive mobile solutions from concept to deployment and beyond
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceAccordion key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Compliances Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Our Compliances
            </motion.h2>
            <motion.p 
              className="text-gray-600 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Certified and trusted by industry leaders
            </motion.p>
          </motion.div>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-0.5 bg-gray-300 rounded-3xl opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gray-100/30 rounded-3xl blur-xl animate-pulse"></div>
              
              <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-16 shadow-2xl border border-gray-200/50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
                  {compliances.map((compliance, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.12,
                        type: "spring",
                        stiffness: 120,
                        damping: 15
                      }}
                      whileHover={{ 
                        scale: 1.15,
                        y: -8,
                        transition: { duration: 0.3, type: "spring" }
                      }}
                      className="flex items-center justify-center group relative"
                    >
                      <motion.div 
                        className="absolute inset-0 bg-gray-300/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      ></motion.div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gray-400 rounded-xl opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                        <img 
                          src={compliance.src} 
                          alt={compliance.alt}
                          className="relative max-w-full h-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:drop-shadow-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
