import { motion } from 'framer-motion';
import { Search, TrendingUp, BarChart3, FileText, Link2, MapPin, Settings, ChevronDown, ArrowLeft } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import logo from '../../assets/images/logo.png';

const SEOServicesPage = () => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const processRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (processRef.current) {
        // Get all step elements
        const steps = processRef.current.querySelectorAll('.seo-step');
        if (steps.length === 0) return;
        
        const firstStepRect = steps[0].getBoundingClientRect();
        const lastStepRect = steps[steps.length - 1].getBoundingClientRect();
        
        const viewportHeight = window.innerHeight;
        
        // Calculate progress from first step to last step
        const firstStepTop = firstStepRect.top;
        const lastStepBottom = lastStepRect.bottom;
        
        // Progress starts when first step is visible and ends when last step is fully visible
        const totalDistance = lastStepBottom - firstStepTop;
        const scrolledDistance = viewportHeight - firstStepTop;
        
        const progress = scrolledDistance / totalDistance;
        setScrollProgress(Math.min(1, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const seoServices = [
    {
      title: 'On-Page SEO',
      description: 'Optimize individual web pages to rank higher and earn more relevant traffic in search engines.',
      details: 'Includes title tag optimization, meta descriptions, header tags, content optimization, internal linking, and URL structure improvements.'
    },
    {
      title: 'Off-Page SEO',
      description: 'Build your website\'s reputation and authority through external optimization techniques.',
      details: 'Focus on quality backlink building, social media engagement, guest blogging, influencer outreach, and brand mentions across the web.'
    },
    {
      title: 'Technical SEO',
      description: 'Improve the technical aspects of your website to help search engines crawl and index your site effectively.',
      details: 'Website speed optimization, mobile responsiveness, XML sitemaps, robots.txt optimization, structured data markup, and HTTPS implementation.'
    },
    {
      title: 'Local SEO',
      description: 'Optimize your online presence to attract more business from relevant local searches.',
      details: 'Google My Business optimization, local citations, location-based keywords, customer reviews management, and local link building.'
    },
    {
      title: 'E-commerce SEO',
      description: 'Specialized SEO strategies for online stores to increase product visibility and sales.',
      details: 'Product page optimization, category page SEO, schema markup for products, user reviews optimization, and shopping feed management.'
    },
    {
      title: 'Content Marketing & SEO',
      description: 'Create high-quality, SEO-optimized content that attracts and engages your target audience.',
      details: 'Keyword research, content strategy development, blog posts, landing pages, and content optimization for search intent.'
    },
    {
      title: 'SEO Audit & Analysis',
      description: 'Comprehensive website analysis to identify SEO issues and opportunities for improvement.',
      details: 'Complete site audit, competitor analysis, keyword gap analysis, backlink profile review, and actionable recommendations.'
    },
    {
      title: 'Link Building',
      description: 'Strategic acquisition of high-quality backlinks to improve domain authority and rankings.',
      details: 'White-hat link building strategies, guest posting, broken link building, resource page link building, and digital PR.'
    }
  ];

  const benefits = [
    {
      title: 'Increased Organic Traffic',
      description: 'Drive more qualified visitors to your website through improved search engine rankings.',
      icon: TrendingUp
    },
    {
      title: 'Higher ROI',
      description: 'SEO provides one of the highest returns on investment compared to other marketing channels.',
      icon: BarChart3
    },
    {
      title: 'Brand Credibility',
      description: 'Higher rankings establish your brand as an authority in your industry.',
      icon: Search
    },
    {
      title: 'Long-term Results',
      description: 'Unlike paid ads, SEO efforts compound over time for sustainable growth.',
      icon: Settings
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Back Navigation */}
      <div className="pt-24 pb-4">
        <div className="container mx-auto px-6">
          {/* Company Logo and Name */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <img 
              src={logo}
              alt="Li-Mat Soft Solutions Logo" 
              className="w-16 h-16 object-contain"
            />
            <div>
              <h2 className="text-lg font-bold text-[#2B3A67]">LI-MAT SOFT SOLUTIONS</h2>
              <p className="text-xs text-gray-600">Technologies Expertise Here</p>
            </div>
          </motion.div>

          <Link to="/digital-marketing" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Digital Marketing</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
                <Search className="w-4 h-4" />
                Best SEO Services in Bangalore
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Search Engine Optimization Services
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Boost your website's visibility and drive organic traffic with our comprehensive SEO services. We help businesses rank higher on Google and attract more qualified leads.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80"
                  alt="SEO Analytics Dashboard"
                  className="w-full h-auto"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop&q=80'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">250%</div>
                    <div className="text-sm text-gray-600">Traffic Growth</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is SEO Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">What is SEO?</h2>
              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                <p>
                  Search Engine Optimization (SEO) is the backbone of any successful online presence. At Li-Mat Soft Solutions, we offer SEO services that enhance your website's visibility on search engines like Google. Our SEO experts conduct in-depth keyword research, optimize on-page elements, and build high-quality backlinks to drive organic traffic to your site.
                </p>
                <p>
                  As the best Digital Marketing Agency in Bangalore, we ensure that your business reaches its target audience effectively by improving your search engine rankings through a well-structured SEO strategy. By implementing these strategies, our team ensures that your website not only ranks higher but also attracts high-quality leads and conversions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Effects Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              SEO in Action
            </h2>
            <p className="text-gray-600 text-lg">Visualizing the power of search engine optimization</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Keyword Research', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop' },
              { title: 'On-Page Optimization', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop' },
              { title: 'Analytics & Reporting', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer"
              >
                <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-4">
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Comprehensive SEO Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From technical optimization to content strategy, we cover all aspects of SEO to help your business succeed online.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {seoServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                      <Search className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{service.title}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ml-4 ${
                      openAccordion === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openAccordion === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-5"
                  >
                    <div className="pl-14 pt-2 border-t border-gray-100">
                      <p className="text-gray-600 leading-relaxed">{service.details}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Benefits of SEO for Your Business</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our SEO services can transform your online presence and drive business growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our SEO Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured, data-driven approach to deliver measurable SEO results
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative" ref={processRef}>
              {/* Vertical Progress Line - Background (only to step 8) */}
              <div className="absolute left-7 top-0 w-1 bg-gray-300" style={{ bottom: 'auto', height: 'calc(100% - 2rem)' }}></div>
              
              {/* Vertical Progress Line - Animated */}
              <motion.div 
                className="absolute left-7 top-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-600"
                style={{
                  height: scrollProgress === 0 ? '0%' : `${scrollProgress * 100}%`,
                }}
              ></motion.div>

              <div className="space-y-8">
                {[
                  {
                    step: '01',
                    title: 'Research & Analysis',
                    description: 'Comprehensive website audit, competitor analysis, and keyword research to identify opportunities.'
                  },
                  {
                    step: '02',
                    title: 'Strategy Development',
                    description: 'Create a customized SEO strategy aligned with your business goals and target audience.'
                  },
                  {
                    step: '03',
                    title: 'On-Page Optimization',
                    description: 'Optimize content, meta tags, headers, URLs, and internal linking structure.'
                  },
                  {
                    step: '04',
                    title: 'Technical SEO',
                    description: 'Improve site speed, mobile responsiveness, crawlability, and fix technical issues.'
                  },
                  {
                    step: '05',
                    title: 'Content Creation',
                    description: 'Develop high-quality, SEO-optimized content that engages users and search engines.'
                  },
                  {
                    step: '06',
                    title: 'Link Building',
                    description: 'Acquire high-quality backlinks through ethical white-hat strategies.'
                  },
                  {
                    step: '07',
                    title: 'Monitoring & Reporting',
                    description: 'Track rankings, traffic, and conversions with detailed monthly reports.'
                  },
                  {
                    step: '08',
                    title: 'Continuous Optimization',
                    description: 'Ongoing refinement based on performance data and algorithm updates.'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-6 items-start relative group seo-step"
                  >
                    {/* Circle on timeline */}
                    <motion.div
                      whileInView={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      viewport={{ once: true }}
                      className="flex-shrink-0 relative z-10"
                    >
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg border-4 border-white group-hover:shadow-xl group-hover:shadow-blue-500/50 transition-all duration-300">
                        {item.step}
                      </div>
                    </motion.div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
      
      {/* Compliances Section */}
      <section className="py-16 md:py-24 relative overflow-hidden border-t border-gray-200">
        <div className="container mx-auto px-6 relative z-10">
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

          <div className="flex justify-center items-center gap-8 flex-wrap">
            {[1, 2, 3, 4].map((num) => (
              <motion.div 
                key={num}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: num * 0.12,
                  type: "spring",
                  stiffness: 120,
                  damping: 15
                }}
                whileHover={{ 
                  scale: 1.1,
                  y: -8,
                  transition: { duration: 0.3, type: "spring" }
                }}
                className="group relative"
              >
                <motion.div 
                  className="absolute -inset-2 bg-gray-300/20 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                ></motion.div>
                <div className="relative w-32 h-32 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center hover:shadow-2xl transition-all duration-300 border border-gray-200/50">
                  <div className="absolute inset-0 bg-gray-400 rounded-lg opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                  <img
                    src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`}
                    alt={`Compliance ${num}`}
                    className="relative max-w-full max-h-full object-contain p-4 filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:drop-shadow-lg"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default SEOServicesPage;
