import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Brain, Bot, TrendingUp, Eye, MessageSquare, Sparkles, LineChart, Network, Workflow, Database } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';

const services = [
  {
    title: 'Deep Learning',
    description: 'We are a globally renowned deep learning company as we have successfully implemented end-to-end strategies in insurance, finance, banking, pharma, media, travel, telecom, and other verticals. We have in-depth knowledge and experience in AI, and we will assist you in delivering your AI project using our skilled resources. We employ open-source tools and help you build data science and AI platforms that are agnostic and easy to maintain as well as support. Use our deep learning expertise to build cognitive business technology frameworks that behave like humans.',
    icon: Network
  },
  {
    title: 'Predictive Analytics',
    description: 'Advanced Analytics is a tool that helps you to extract more data and forecast trends, behaviors, events, and more to perform better. We assist businesses in evaluating data by utilizing machine learning and statistical algorithms. Based on historical data, we create AI solutions that predict possible future outcomes.',
    icon: TrendingUp
  },
  {
    title: 'Machine Learning',
    description: 'For a wide range of tasks, machine learning outperforms traditional software designs. It powers advanced search engines, real-time data science, digital security, and artificial intelligence software. LI-MAT Soft Solutions leads the market in advanced machine learning and cognitive computing expertise. We can use AI to help you improve services and outperform the competition. Our AI developers create custom machine learning software to develop actionable decision models and automate business processes.',
    icon: Brain
  },
  {
    title: 'Chatbots',
    description: 'Chatbots are a specific application of natural language processing. This technology is widely used in sales, data acquisition, and automated customer service. LI-MAT Soft Solutions developers build effective multi-purpose chatbots for retail, telecommunications, and other industries. We use advanced machine learning and AI algorithms to automate user interactions, reduce costs, and increase sales.',
    icon: Bot
  },
  {
    title: 'Data Science and Analytics',
    description: 'Data Science is a structured and unstructured model for extracting insight from various data types and adding business value. Data analytics analyzes data sets to conclude the information with specific systems & software.',
    icon: Database
  },
  {
    title: 'Natural Language Processing (NLP)',
    description: 'LI-MAT Soft Solutions has extensive experience developing NLP software and connecting language to machine perceptions. Our AI engineers developed a system that analyzes customer reviews on Twitter and determines whether they are favorable, neutral, or unfavorable.',
    icon: MessageSquare
  },
  {
    title: 'Marketing Automation Solutions',
    description: 'By integrating machine learning programs with marketing automation and CRM applications, we break down market segmentation, execute precision marketing, optimize demand forecasting, quantify leads and enhance content recommendations for market segments and specific customers.',
    icon: Sparkles
  },
  {
    title: 'Optimization',
    description: 'Using predictive modeling, we enhance business performance, risk mitigation, and performance monitoring to boost revenue and help clients obtain business intelligence.',
    icon: LineChart
  },
  {
    title: 'Neural Network and AI',
    description: 'Artificial neural networks or deep learning systems are great at crunching big data sets with many variables. These systems discover behavioral patterns that humans and conventional software designs cannot identify. LI-MAT Soft Solutions specialists integrate neural networks and artificial intelligence libraries into software solutions. We utilize complex ready-to-use deep-learning packages and customize them to match the objectives of your development project. Our AI engineers produce deep learning systems that can process big data sets with many variables. We create patterns popular apps cannot classify using a neural network-based approach.',
    icon: Workflow
  }
];

const impacts = [
  {
    title: 'Personalization & Prediction',
    description: 'When you visit Amazon, search for an iPhone, review the product features and continue your daily routine. You later go to Facebook and discover ads about the same iPhone. Such recommendations are made to you by AI and machine learning which assist advertisers in personalizing their marketing strategy.'
  },
  {
    title: 'Better Security For Your Business',
    description: 'Cybersecurity is one of the most common concerns for businesses of all sizes. Consider how hackers and cybercriminals have harmed multinational corporations and made international headlines. Now, with the advancement in machine learning, we can tackle cybersecurity issues.'
  },
  {
    title: 'Improve Recruitment Processes & HR',
    description: 'AI and machine learning will almost certainly dominate the recruitment processes sector. AI has significantly improved since the advancement of this technology. It helps in reducing the need for repetitive tasks, lessens manual work, and speeds up operations.'
  },
  {
    title: 'Faster Mobile Interaction',
    description: 'AI-enabled hardware and ML-powered processors will likely be found in mobile phone microchips. These high-performance processes will provide consumers benefits such as faster translation and more efficient speech recognition. These features will assist businesses in becoming more accessible and globally competitive.'
  },
  {
    title: 'Customer Relationship Management',
    description: 'AI and machine learning are also altering how businesses interact with their customers. But, when machine learning is applied to its best potential, these platforms will transform into autocorrecting, self-learning systems that support companies in managing customer relationships.'
  }
];

const techStack = ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'OpenCV', 'NLP', 'Python', 'Azure ML'];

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
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
      
      <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-5 flex items-center gap-4 text-left hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-900 flex-1">{service.title}</span>
          <ChevronDown className={`w-5 h-5 text-purple-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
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

export function MLAIDevelopmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2232&auto=format&fit=crop"
            alt="AI ML Development"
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
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full filter blur-3xl"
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
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full filter blur-3xl"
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
            <span className="text-gray-400">ML-AI Development</span>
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
                ML & AI <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">Development</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed"
              >
                Transforming businesses with intelligent AI and machine learning solutions that automate, predict, and innovate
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
                    className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium hover:bg-white/20 hover:border-purple-400/50 transition-all duration-300"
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
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop"
                    alt="AI Technology"
                    className="rounded-2xl shadow-2xl shadow-purple-500/30 border border-purple-500/20"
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
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Brain className="w-8 h-8 text-white" />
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
                  className="absolute -bottom-6 -left-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Bot className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>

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
                  src="https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=2032&auto=format&fit=crop"
                  alt="Machine Learning"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-2xl"></div>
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
                What is <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Machine Learning & AI?</span>
              </h2>
              
              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  Machine learning technology uses Artificial intelligence to learn from data continuously and then produce algorithms to be followed.
                </p>
                <p>
                  Machine learning is a subset of AI. It is the art of designing algorithms and applying them to learn from past datasets and simulate human nature. If some pattern or behavior exists in the past, the machine can understand it, predict and tell if it can happen again. Businesses are migrating to AI and ML-enabled systems due to their promise of advancement in several industries. The changes are inevitable in multiple sectors due to AI and ML's capability to transform the current work scenario.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Impacts Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Some Impacts of <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Machine Learning & AI</span> on Businesses
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {impacts.map((impact, index) => (
                <motion.div
                  key={impact.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-all duration-500"></div>
                  <div className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Brain className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{impact.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{impact.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Image Section */}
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
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2032&auto=format&fit=crop"
                  alt="AI Neural Networks"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Neural Networks</p>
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
                  src="https://images.unsplash.com/photo-1655720828018-edd2daec9349?q=80&w=2032&auto=format&fit=crop"
                  alt="Data Analytics"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Data Analytics</p>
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
                  src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop"
                  alt="AI Automation"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">AI Automation</p>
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
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(168 85 247) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Services Grid with Images */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
                  alt="AI Development"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/50 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">AI-Powered Innovation</h3>
                  <p className="text-gray-200">Transforming businesses with intelligent automation and predictive capabilities</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2032&auto=format&fit=crop"
                  alt="Machine Learning"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/90 via-pink-900/50 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Machine Learning Excellence</h3>
                  <p className="text-gray-200">Building intelligent systems that learn and adapt from data</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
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
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Brain className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our ML & AI <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Cutting-edge artificial intelligence solutions tailored to your business needs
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
