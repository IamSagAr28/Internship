import { motion } from 'framer-motion';
import { Share2, Heart, MessageCircle, Users, TrendingUp, Target, BarChart2, ChevronDown, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import logo from '../../assets/images/logo.png';

const SMOServicesPage = () => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const smoServices = [
    {
      title: 'Social Media Strategy Development',
      description: 'Comprehensive social media strategy tailored to your business goals and target audience.',
      details: 'In-depth analysis of your brand, competitors, and industry trends. Development of content calendars, posting schedules, and engagement strategies across multiple platforms.'
    },
    {
      title: 'Content Creation & Scheduling',
      description: 'Engaging, high-quality content designed to resonate with your audience and drive interactions.',
      details: 'Professional graphic design, video creation, copywriting, and content curation. Automated scheduling across all major platforms for consistent brand presence.'
    },
    {
      title: 'Paid Social Media Advertising',
      description: 'Strategic paid campaigns on Facebook, Instagram, LinkedIn, Twitter, and other platforms.',
      details: 'Targeted ad creation, audience segmentation, A/B testing, budget optimization, and campaign management to maximize ROI and reach your ideal customers.'
    },
    {
      title: 'Community Engagement & Management',
      description: 'Build and nurture relationships with your audience through active community management.',
      details: 'Respond to comments, messages, and mentions. Monitor brand sentiment, handle customer inquiries, and foster meaningful conversations to build brand loyalty.'
    },
    {
      title: 'Influencer Marketing & Collaborations',
      description: 'Connect with relevant influencers to expand your reach and build credibility.',
      details: 'Identify and partner with influencers in your niche, manage campaigns, track performance, and leverage their audience to boost brand awareness and trust.'
    },
    {
      title: 'Social Media Analytics & Reporting',
      description: 'Data-driven insights to measure performance and optimize your social media strategy.',
      details: 'Track key metrics including engagement rates, reach, impressions, follower growth, and conversions. Monthly reports with actionable insights and recommendations.'
    },
    {
      title: 'Profile Optimization',
      description: 'Optimize your social media profiles for maximum visibility and impact.',
      details: 'Professional bio writing, profile and cover image design, keyword optimization, link optimization, and consistent branding across all platforms.'
    },
    {
      title: 'Social Listening & Reputation Management',
      description: 'Monitor brand mentions, industry trends, and competitor activity across social platforms.',
      details: 'Track what people are saying about your brand, identify opportunities for engagement, manage online reputation, and respond proactively to feedback.'
    }
  ];

  const platforms = [
    { name: 'Facebook', color: 'from-blue-600 to-blue-700', users: '2.9B+' },
    { name: 'Instagram', color: 'from-pink-600 to-purple-600', users: '2B+' },
    { name: 'LinkedIn', color: 'from-blue-700 to-blue-800', users: '900M+' },
    { name: 'Twitter', color: 'from-sky-500 to-blue-500', users: '450M+' },
    { name: 'YouTube', color: 'from-red-600 to-red-700', users: '2.5B+' },
    { name: 'TikTok', color: 'from-slate-800 to-slate-900', users: '1B+' }
  ];

  const benefits = [
    {
      title: 'Increased Brand Awareness',
      description: 'Reach millions of potential customers and build strong brand recognition across social platforms.',
      icon: TrendingUp
    },
    {
      title: 'Enhanced Engagement',
      description: 'Create meaningful connections with your audience through interactive content and conversations.',
      icon: MessageCircle
    },
    {
      title: 'Community Building',
      description: 'Build a loyal community of brand advocates who actively promote and support your business.',
      icon: Users
    },
    {
      title: 'Better Targeting',
      description: 'Reach your ideal customers with precision targeting based on demographics, interests, and behaviors.',
      icon: Target
    },
    {
      title: 'Measurable Results',
      description: 'Track performance with detailed analytics and adjust strategies for continuous improvement.',
      icon: BarChart2
    },
    {
      title: 'Customer Insights',
      description: 'Gain valuable insights into customer preferences, behaviors, and feedback to improve your offerings.',
      icon: Heart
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

          <Link to="/digital-marketing" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Digital Marketing</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
                <Share2 className="w-4 h-4" />
                Best SMO Services in Bangalore
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                Social Media Optimization Services
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Build a strong social media presence and engage your audience effectively. We help businesses create meaningful connections and drive results through strategic SMO services.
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
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop&q=80"
                  alt="Social Media Marketing"
                  className="w-full h-auto"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1611926653670-1e2749ce3571?w=800&h=600&fit=crop&q=80'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 border border-purple-100">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">500K+</div>
                    <div className="text-sm text-gray-600">Engagement Reach</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is SMO Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">What is Social Media Optimization?</h2>
              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                <p>
                  In today's digital age, social media platforms are essential for engaging with your audience. Our Social Media Optimization (SMO) services help you build a strong presence on platforms like Facebook, Instagram, Twitter, and LinkedIn. We create and manage social media campaigns that resonate with your audience, foster engagement, and drive conversions.
                </p>
                <p>
                  With our expert SMO solutions, we help businesses grow, engage, and convert their audience effectively. Partner with one of the best digital marketing companies in Bangalore to elevate your brand's social media presence and achieve outstanding results!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Effects Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              SMO in Action
            </h2>
            <p className="text-gray-600 text-lg">Transforming social media presence into business growth</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Social Engagement', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop' },
              { title: 'Content Strategy', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop' },
              { title: 'Community Growth', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop' }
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
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Platforms We Master</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We help you build a strong presence across all major social media platforms
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {platforms.map((platform, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${platform.color} flex items-center justify-center`}>
                  <Share2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{platform.name}</h3>
                <p className="text-sm text-gray-500">{platform.users} users</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SMO Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our SMO Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive social media optimization services to grow your online presence and engage your audience.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {smoServices.map((service, index) => (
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
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Share2 className="w-5 h-5 text-white" />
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
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Benefits of SMO for Your Business</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our SMO services can transform your social media presence and drive business growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our SMO Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A strategic approach to building and growing your social media presence
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Brand Analysis & Goal Setting',
                  description: 'Understanding your brand, target audience, and social media objectives to create a tailored strategy.'
                },
                {
                  step: '02',
                  title: 'Competitor Research',
                  description: 'Analyzing competitor strategies to identify opportunities and best practices in your industry.'
                },
                {
                  step: '03',
                  title: 'Strategy Development',
                  description: 'Creating a comprehensive social media strategy with content themes, posting schedules, and engagement tactics.'
                },
                {
                  step: '04',
                  title: 'Profile Optimization',
                  description: 'Optimizing all social profiles with professional branding, compelling bios, and strategic keywords.'
                },
                {
                  step: '05',
                  title: 'Content Creation',
                  description: 'Developing engaging, high-quality content including graphics, videos, and copy that resonates with your audience.'
                },
                {
                  step: '06',
                  title: 'Campaign Execution',
                  description: 'Launching organic and paid campaigns across selected platforms to maximize reach and engagement.'
                },
                {
                  step: '07',
                  title: 'Community Management',
                  description: 'Active engagement with your audience through comments, messages, and community building activities.'
                },
                {
                  step: '08',
                  title: 'Analytics & Optimization',
                  description: 'Continuous monitoring of performance metrics and optimization based on data-driven insights.'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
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

export default SMOServicesPage;
