import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Share2, Target, TrendingUp, Video, Palette, MapPin, ChevronDown, Users, Award, BarChart, ArrowLeft, Sparkles, ArrowRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';

export function DigitalMarketingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  const mainServices = [
    {
      title: 'Search Engine Optimization',
      description: 'SEO services that enhance your website\'s visibility on search engines like Google.',
      features: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Local SEO'],
      link: '/digital-marketing/seo',
      image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?fit=crop&w=1200&q=80',
      icon: Search,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Social Media Optimization',
      description: 'Build a strong presence on social platforms and engage your audience.',
      features: ['Social Media Strategy', 'Content Creation', 'Paid Advertising', 'Performance Analytics'],
      link: '/digital-marketing/smo',
      image: 'https://images.unsplash.com/photo-1622549037543-49cf1ca0babc?fit=crop&w=1200&q=80',
      icon: Share2,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Search Engine Marketing',
      description: 'Pay-per-click campaigns that deliver immediate results and maximize ROI.',
      features: ['Google Ads', 'Keyword Research', 'Landing Page Optimization', 'Performance Analytics'],
      link: '#sem',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=1200&q=80',
      icon: Target,
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Lead Generation',
      description: 'Attract potential customers and build a robust pipeline of prospective clients.',
      features: ['SEO-Optimized Landing Pages', 'PPC Advertising', 'Social Media Lead Generation', 'Email Marketing'],
      link: '#lead-gen',
      image: 'https://images.unsplash.com/photo-1758599543129-5269a8f29e68?fit=crop&w=1200&q=80',
      icon: TrendingUp,
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'GMB Optimization',
      description: 'Optimize your Google My Business listing to stand out in local searches.',
      features: ['Complete Profile Optimization', 'Local SEO Strategies', 'Review Management', 'Performance Tracking'],
      link: '#gmb',
      image: 'https://images.unsplash.com/photo-1754299375507-72f63a9a065e?fit=crop&w=1200&q=80',
      icon: MapPin,
      gradient: 'from-red-500 to-orange-500'
    },
    {
      title: 'Video Editing',
      description: 'Professionally edited videos that communicate your message effectively.',
      features: ['Professional Editing', 'Custom Effects & Animations', 'Optimized for Platforms', 'Fast Turnaround Time'],
      link: '#video',
      image: 'https://images.unsplash.com/photo-1551302175-952301267d19?auto=format&fit=crop&q=80',
      icon: Video,
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Graphic Designing',
      description: 'Creative solutions that enhance your brand\'s visual identity.',
      features: ['Creative & Engaging Designs', 'Complete Branding Solutions', 'Social Media Graphics'],
      link: '#graphics',
      image: 'https://images.unsplash.com/photo-1621111848501-8d3634f82336?auto=format&fit=crop&q=80',
      icon: Palette,
      gradient: 'from-yellow-500 to-amber-500'
    }
  ];

  const whyChoose = [
    {
      title: 'Expert Team',
      description: 'With experience and industry knowledge, we create effective marketing solutions.'
    },
    {
      title: 'Experienced Professionals',
      description: 'Team of skilled professionals with expertise in all areas of digital marketing.'
    },
    {
      title: 'Customized Strategies',
      description: 'Tailored marketing strategies based on your business goals and audience.'
    },
    {
      title: 'Latest Tools and Technologies',
      description: 'Using advanced tools to ensure efficient and effective marketing efforts.'
    },
    {
      title: 'Comprehensive Services',
      description: 'Services include Local SEO, Technical SEO, Web Design & Development, and GMB Optimization.'
    },
    {
      title: 'Transparent Reporting',
      description: 'Regular reports with key metrics reinforcing our credibility.'
    },
    {
      title: 'Affordable Pricing',
      description: 'Competitively priced services making digital marketing accessible to all businesses.'
    },
    {
      title: 'Proven Track Record',
      description: 'Successfully helped businesses boost online visibility and achieve growth.'
    },
    {
      title: 'Commitment to Customer Satisfaction',
      description: 'Personalized support, timely responses, and effective marketing solutions.'
    },
    {
      title: 'Partnership Approach',
      description: 'A dedicated partner committed to delivering results and driving real growth.'
    }
  ];

  const industries = [
    {
      title: 'Real Estate',
      description: 'Generate high-quality leads and maximize property visibility with targeted campaigns.',
      details: ['SEO & Local Listings', 'Lead Generation through PPC']
    },
    {
      title: 'Healthcare',
      description: 'Patient-centric marketing strategies that enhance visibility and trust.',
      details: ['Patient-Centric Marketing', 'Reputation Management']
    },
    {
      title: 'E-commerce',
      description: 'Drive sales and increase customer loyalty with data-driven strategies.',
      details: ['Conversion Optimization', 'Paid Ads & Social Commerce']
    },
    {
      title: 'Education',
      description: 'Attract the right students through performance-driven SEO and campaigns.',
      details: ['Student Acquisition', 'Brand Building']
    },
    {
      title: 'Hospitality',
      description: 'Enhance online presence through compelling content and customer reviews.',
      details: ['Online Reputation & Reviews', 'Social Media & Influencer Marketing']
    },
    {
      title: 'Startups',
      description: 'Growth-focused digital solutions to scale quickly and establish market presence.',
      details: ['Growth-Focused Strategies', 'Cost-Effective Digital Campaigns']
    },
    {
      title: 'Finance & Banking',
      description: 'Trust-building content and high-converting campaigns for financial institutions.',
      details: ['Trust-Building Content', 'Lead Generation & Email Marketing']
    },
    {
      title: 'Travel & Tourism',
      description: 'Attract travelers and increase bookings with customized marketing strategies.',
      details: ['Destination Marketing', 'SEO & Social Media Engagement']
    },
    {
      title: 'IT & Software',
      description: 'Boost lead generation and brand authority with cutting-edge strategies.',
      details: ['B2B Lead Generation', 'Authority Building']
    }
  ];

  const tabs = [
    {
      title: '1. Expand Your Market Reach',
      content: 'With SEO, PPC, and content marketing, we help businesses connect with the right audience beyond geographical boundaries.',
      detail: 'This means your business is no longer restricted to your local region — you can tap into national and international markets.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    },
    {
      title: '2. Boost Online Visibility',
      content: 'We ensure your brand is visible across search engines and social media platforms, increasing awareness and engagement.',
      detail: 'A strong online presence builds trust with potential customers and reflects professionalism.',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop'
    },
    {
      title: '3. Drive More Leads & Sales',
      content: 'Beyond just traffic, we focus on conversions—turning website visitors into loyal customers.',
      detail: 'Creating compelling landing pages and targeted campaigns that guide visitors through the customer journey.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
    },
    {
      title: '4. Cost-Effective Marketing',
      content: 'Digital strategies offer better results at lower costs compared to traditional advertising.',
      detail: 'Real-time analytics and performance tracking ensure every dollar delivers measurable impact.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop'
    },
    {
      title: '5. Outperform Your Competition',
      content: 'Stay ahead with advanced marketing strategies including competitor analysis and keyword research.',
      detail: 'Staying updated with the latest trends gives your brand a consistent edge.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop'
    },
    {
      title: '6. Boost Customer Engagement',
      content: 'Create meaningful interactions through social media, email, and personalized content marketing.',
      detail: 'Regular engagement fosters community and loyalty, transforming buyers into brand advocates.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop'
    },
    {
      title: '7. Data-Driven Strategies',
      content: 'Track campaign performance and continuously optimize strategies using real-time analytics.',
      detail: 'Data-backed decisions reduce guesswork and enhance campaign effectiveness.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Industry & Market Research',
      description: 'We analyze your industry, target audience, and competitors to identify key opportunities for digital growth.'
    },
    {
      step: '02',
      title: 'Competitive Analysis & Insights',
      description: 'Deep competitor analysis helps understand market trends, customer behavior, and successful strategies.'
    },
    {
      step: '03',
      title: 'Choosing the Right Services',
      description: 'Based on analysis, we recommend suitable services: SEO, SMO, SMM, SEM for your business.'
    },
    {
      step: '04',
      title: 'Custom Strategy Development',
      description: 'Goal-oriented strategy including content planning, ad targeting, keyword research, and benchmarks.'
    },
    {
      step: '05',
      title: 'Execution & Implementation',
      description: 'Expert team executes the strategy across various digital platforms with precision.'
    },
    {
      step: '06',
      title: 'Performance Tracking & Optimization',
      description: 'Continuously monitor campaign performance and optimize based on insights for better results.'
    },
    {
      step: '07',
      title: 'Reporting & Growth Recommendations',
      description: 'Detailed performance reports showcasing impact and suggestions for long-term success.'
    }
  ];

  const testimonials = [
    {
      name: 'Jaibeer Singh',
      position: 'Director of KIPM College Of Management',
      feedback: 'Li-Mat Soft Solutions transformed our online presence. Their SEO and SEM strategies have significantly increased our website traffic and lead generation.'
    },
    {
      name: 'Kuldeep Kaushik',
      position: 'Director of Seven Safar Tour & Travels',
      feedback: 'The team is knowledgeable and professional. Their social media campaigns helped us connect with our audience meaningfully.'
    },
    {
      name: 'Gaurav',
      position: 'CEO of IDA Fashion',
      feedback: 'Working with Li-Mat has been a game-changer. Their SEO efforts positioned us as a thought leader in our industry.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Back Navigation */}
      <div className="pt-32 md:pt-40 pb-4">
        <div className="container mx-auto px-6">
          {/* Company Logo and Name */}
          <div className="flex items-center gap-4 mb-6">
            <img 
              src={logo}
              alt="Li-Mat Soft Solutions Logo" 
              className="w-20 h-20 object-contain"
            />
            <div>
              <h2 className="text-xl font-bold text-[#2B3A67]">LI-MAT SOFT SOLUTIONS</h2>
              <p className="text-xs text-gray-600">Technologies Expertise Here</p>
            </div>
          </div>

          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-50" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Best Digital Marketing Agency
                </span>
                <br />in Bangalore
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                In this competitive digital era, businesses are constantly striving to stand out in a competitive marketplace. At Li-Mat Soft Solutions, we understand the unique challenges and opportunities that local businesses face. As the best Digital Marketing Agency in Bangalore, our mission is to help you achieve your business goals through innovative and effective digital marketing strategies. With a team of experts in SEO, SEM, SMM, and content marketing, we provide comprehensive solutions tailored to your specific needs.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold">10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold">300+ Domestic Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-pink-600" />
                  <span className="font-semibold">50+ International Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-green-600" />
                  <span className="font-semibold">100+ Local Clients</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <span>Get Digital Marketing Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://www.limatsoftsolutions.co.in/assets/assets/images/digitaldigital1.png"
                alt="Digital Marketing"
                className="w-full rounded-2xl shadow-2xl"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Best Digital Marketing Services in Bangalore</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Among the best digital marketing agency in Bangalore, Li-Mat Soft Solutions delivers result-driven strategies using data insights and advanced tools to boost your online presence and ROI. Our Comprehensive Best Digital Marketing Services: Here, we are discussing our best digital marketing services that will transform your business and propel it to new heights.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={service.link} className="block h-full">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                        <p className="text-sm text-gray-600 mb-4 flex-grow">{service.description}</p>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {service.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose Li-Mat for Digital Marketing?</h2>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto">
              Our experienced team is dedicated to understanding your unique business needs and crafting tailored strategies that deliver results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyChoose.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <h3 className="text-base font-bold mb-2">{item.title}</h3>
                <p className="text-xs text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Customized solutions for various industries, helping businesses maximize their online growth and engagement.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndustry(openIndustry === index ? null : index)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">{industry.title}</h3>
                      <p className="text-sm text-gray-600">{industry.description}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ml-4 ${
                        openIndustry === index ? 'transform rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                {openIndustry === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 border-t border-gray-100"
                  >
                    <ul className="space-y-2 pt-4">
                      {industry.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Your Business Needs Digital Marketing - Tabs */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Why Your Business Needs Digital Marketing Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Partnering with a best digital marketing agency ensures your brand's success.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left px-6 py-4 rounded-lg transition-all duration-300 ${
                    activeTab === index
                      ? 'bg-yellow-400 text-black font-bold shadow-lg'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div className="lg:col-span-3">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <h3 className="text-xl font-bold mb-4">{tabs[activeTab].title.substring(3)}</h3>
                    <p className="text-gray-600 mb-4 text-base">{tabs[activeTab].content}</p>
                    <p className="text-gray-700">👉 {tabs[activeTab].detail}</p>
                  </div>
                  <div className="flex items-center">
                    <img
                      src={tabs[activeTab].image}
                      alt={tabs[activeTab].title}
                      className="w-full rounded-xl shadow-lg"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Digital Marketing Service Process</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              A structured and data-driven approach to help businesses grow online.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {processSteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-2 bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We take pride in the success of our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-6">
                  <img
                    src="https://www.limatsoftsolutions.co.in/assets/assets/images/google-review-icon.png"
                    alt="Google Review"
                    className="w-16 h-16"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                <h4 className="text-lg font-bold text-center mb-2">{testimonial.name}</h4>
                <p className="text-center text-xs text-gray-600 mb-4">{testimonial.position}</p>
                <p className="text-sm text-gray-700 text-center italic">"{testimonial.feedback}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'What is digital marketing and why is it important?',
                a: 'Digital marketing encompasses all online efforts to promote your business. It helps you reach a larger audience, engage with customers, and drive sales through various online channels.'
              },
              {
                q: 'How does SEO benefit my business?',
                a: 'SEO improves your website\'s visibility on search engines, driving organic traffic to your site. This leads to increased brand awareness, higher website traffic, and more conversions.'
              },
              {
                q: 'What is the difference between SEO and SEM?',
                a: 'SEO focuses on organic search results, optimizing your website to rank higher naturally. SEM involves paid advertising on search engines, such as PPC campaigns, to quickly drive traffic.'
              },
              {
                q: 'How can social media marketing help my business?',
                a: 'Social media marketing helps you engage with your audience, build brand loyalty, and drive traffic to your website. It also provides valuable insights into customer preferences.'
              },
              {
                q: 'Why is content marketing important?',
                a: 'Content marketing builds trust and authority by providing valuable information to your audience. It helps attract and retain customers by addressing their needs and interests.'
              },
              {
                q: 'How do you measure the success of digital marketing campaigns?',
                a: 'We use key metrics like traffic, leads, conversion rates, ROI, and engagement. We provide transparent performance reports and continuous optimization for measurable results.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <details className="group">
                  <summary className="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-gray-50 transition-colors duration-200">
                    <h3 className="text-base font-bold">{faq.q}</h3>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform duration-300" />
                  </summary>
                  <div className="px-6 pb-5 border-t border-gray-100">
                    <p className="text-sm text-gray-600 pt-4">{faq.a}</p>
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />

      {/* Compliances */}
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
}
