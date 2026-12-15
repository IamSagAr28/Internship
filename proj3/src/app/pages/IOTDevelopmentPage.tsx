import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Cpu, Radio, Wifi, Home, Thermometer, Lock, Activity, Zap, Cloud, TrendingUp } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';

const services = [
  {
    title: 'IoT Hardware Design',
    description: 'As an IoT development company, LI-MAT Soft Solutions\' capabilities and experience include an end-to-end innovative IoT hardware development process from an idea to a prototype, manufacturing design, firmware development, order fulfillment, and quality control. We offer end-to-end IoT hardware development services to our clients. Our IoT experts can tackle all challenges regarding integration into the existing technology stack for coherent performance and your custom IoT Product.',
    icon: Cpu
  },
  {
    title: 'IoT Firmware Integration',
    description: 'Our firmware development service includes fully customized board support, application-specific operations programming, and the development of protocol components to interact with the device hardware. We also perform optimization of firmware memory architecture to fit into the memory constraints of the chipset. We have expertise in Custom firmware, Android Firmware, and Linux Firmware.',
    icon: Radio
  },
  {
    title: 'Mobile Apps for IoT devices',
    description: 'Our IoT app developers provide various services, from product conceptualization to ongoing IoT development services. Being a renowned IoT development company, we build custom IoT apps specific to our clients. As a reliable IoT app development company, we consider security an integral part of IoT hardware design and development.',
    icon: Wifi
  },
  {
    title: 'IoT Dashboards',
    description: 'LI-MAT Soft Solutions assists clients in configuring IoT devices, analyzing sensor data with BI tools, managing IoT systems remotely and on-site, and displaying the results with responsive dashboards. These dashboards allow them to monitor minute details in real time and use the data efficiently.',
    icon: Activity
  },
  {
    title: 'Edge Computing',
    description: 'We implement edge computing on IoT devices instead of usual cloud computing to ensure quicker data offloading time, lower latency rates and provide the ability to manage more access points. We help businesses save data storage by processing data in real time rather than collecting all data in the cloud and then measuring intelligence using Edge Computing.',
    icon: Cloud
  },
  {
    title: 'Custom IoT Product Development',
    description: 'We create custom IoT software that communicates with smart IoT devices and ensures that the software seamlessly supports the hardware functionality.',
    icon: Zap
  }
];

const stages = [
  {
    title: 'Integration Stage',
    description: 'Integrating the software and device with the entire work environment is crucial to start verifying assumptions with natural prototype functions.'
  },
  {
    title: 'Testing Stage',
    description: 'Testing device functions, connection, and software with the required environment helps determine whether all business assumptions are met.'
  },
  {
    title: 'Production Stage',
    description: 'Adapting the prototype to industrial production. Based on the required cost for the production process and device dimensions, we design a device specialized for production.'
  }
];

const techStack = ['Arduino', 'Raspberry Pi', 'ESP32', 'MQTT', 'LoRaWAN', 'AWS IoT', 'Azure IoT', 'Node-RED'];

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
      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
      
      <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-5 flex items-center gap-4 text-left hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-900 flex-1">{service.title}</span>
          <ChevronDown className={`w-5 h-5 text-green-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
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

export function IOTDevelopmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop"
            alt="IoT Development"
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
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-green-500/40 to-emerald-500/40 rounded-full filter blur-3xl"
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
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-teal-500/40 to-cyan-500/40 rounded-full filter blur-3xl"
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
            <span className="text-gray-400">IoT Development</span>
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
                IoT <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400 bg-clip-text text-transparent">Development</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed"
              >
                Connecting the physical and digital worlds with innovative IoT solutions that drive efficiency and intelligence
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
                    className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-green-500/30 rounded-full text-green-300 text-sm font-medium hover:bg-white/20 hover:border-green-400/50 transition-all duration-300"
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
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
                    alt="IoT Devices"
                    className="rounded-2xl shadow-2xl shadow-green-500/30 border border-green-500/20"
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
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Radio className="w-8 h-8 text-white" />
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
                  className="absolute -bottom-6 -left-6 bg-gradient-to-br from-teal-500 to-cyan-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Cpu className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>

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
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                  alt="IoT Solutions"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-transparent rounded-2xl"></div>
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
                IoT <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Development</span>
              </h2>
              
              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  With digital transformation and digitizing businesses comes the possibility of superior utilization of the data we acquire. The IoT, a central segment of Industry 4.0, is a crucial tool to capture insights from a vast network of touchpoints and aggregate them in a shared system.
                </p>
                <p>
                  With ample expertise in IoT development and a mature approach to IoT project management, <span className="font-semibold text-green-600">LI-MAT Soft Solutions</span> will deliver a full-fledged IoT solution while keeping your development costs on point. We use a modular IoT architecture that provides for quick vertical and horizontal scale-up.
                </p>
              </div>
            </motion.div>
          </div>

          {/* What is IoT Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              What is <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">IoT Development?</span>
            </h3>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The Internet of Things allows you and your company to integrate devices in different processes into a standard computer network. Be it an intelligent office or innovative home solution, tracking system, or healthcare device for supply chain management, IoT technology can improve workflows, get data about device performances, and much more.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                It would be best to dive deep into IoT development to take advantage of such systems. It is a procedure for matching hardware development with software development.
              </p>
            </div>

            <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">IoT Product Delivery Stages</h4>
            <div className="grid md:grid-cols-3 gap-6">
              {stages.map((stage, index) => (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
                  <div className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-white font-bold text-xl">{index + 1}</span>
                    </div>
                    <h5 className="text-xl font-bold text-gray-900 mb-3">{stage.title}</h5>
                    <p className="text-gray-600 leading-relaxed">{stage.description}</p>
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
                  src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop"
                  alt="Smart Devices"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Smart Devices</p>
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
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop"
                  alt="Connected Systems"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Connected Systems</p>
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
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
                  alt="IoT Innovation"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">IoT Innovation</p>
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
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(34 197 94) 1px, transparent 0)',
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
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Radio className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our IoT Development <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Complete IoT solutions from device to cloud and beyond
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
