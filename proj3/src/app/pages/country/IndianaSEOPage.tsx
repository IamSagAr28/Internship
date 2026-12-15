import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft, ChevronDown, Search, TrendingUp, BarChart3, FileText,
  Link2, MapPin, Settings, Globe2, Zap, Star, CheckCircle2,
  ShoppingCart, HeartPulse, GraduationCap, Landmark, Building2, Hotel,
  Truck, Cpu, Rocket, Target, Palette, Users, ShieldCheck,
  BarChartBig, Sparkles, Globe, Brain, Layers, Database,
  PhoneCall, ArrowRight, Code2, Eye, Award, Facebook, Twitter, Linkedin, Instagram, Youtube
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { useState, useEffect } from 'react';

// ── SEO Services ──────────────────────────────────────────────────────────────
const seoServices = [
  {
    title: 'Keyword Research And Strategy',
    description: 'Keyword research and strategy help businesses target the right audience by identifying high-performing search terms that improve rankings and organic traffic.',
    icon: Search,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    details: [
      'Industry-specific keyword analysis',
      'Competitor keyword research',
      'High-volume keyword targeting',
      'Long-tail keyword optimization',
      'Search intent analysis',
      'SEO content planning',
      'Local keyword research',
      'Conversion-focused keyword strategy',
    ],
  },
  {
    title: 'Technical SEO Optimization',
    description: 'Technical SEO optimization improves website structure and performance to help search engines crawl, index, and rank websites effectively.',
    icon: Settings,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    details: [
      'Website speed optimization',
      'Mobile responsiveness improvements',
      'Core Web Vitals optimization',
      'XML sitemap setup',
      'Structured data implementation',
      'HTTPS security optimization',
      'Crawlability improvements',
      'Website indexing optimization',
    ],
  },
  {
    title: 'On-Page SEO',
    description: 'On-page SEO focuses on optimizing website content and structure to improve search visibility and user experience.',
    icon: FileText,
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=800&auto=format&fit=crop',
    details: [
      'Meta title optimization',
      'Meta description optimization',
      'Header tag optimization',
      'Internal linking strategy',
      'Image SEO optimization',
      'Keyword placement optimization',
      'Content structure enhancement',
      'User experience improvements',
    ],
  },
  {
    title: 'Off-Page SEO',
    description: 'Off-page SEO helps improve website authority and credibility through external optimization and link-building strategies.',
    icon: Link2,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    details: [
      'High-authority backlink building',
      'Guest posting campaigns',
      'Business citation creation',
      'Brand mention strategies',
      'Influencer outreach',
      'Social sharing optimization',
      'Authority domain linking',
      'Competitor backlink analysis',
    ],
  },
  {
    title: 'Local SEO Optimization',
    description: 'Local SEO optimization helps businesses improve visibility in local search results and attract nearby customers.',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop',
    details: [
      'Google Business Profile optimization',
      'Local citation building',
      'Location-based keyword targeting',
      'Review management optimization',
      'Google Maps SEO',
      'Local content optimization',
      'NAP consistency management',
      'Local directory submissions',
    ],
  },
  {
    title: 'SEO Content Marketing',
    description: 'SEO content marketing helps businesses attract and engage audiences through optimized, valuable, and search-friendly content.',
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop',
    details: [
      'SEO blog writing',
      'Landing page content creation',
      'Website copywriting',
      'Article optimization',
      'Content refresh strategies',
      'Infographic optimization',
      'Brand messaging alignment',
      'Authority content development',
    ],
  },
];

const whyChooseFeatures = [
  {
    icon: ShieldCheck,
    title: 'Transparent Reporting',
    description: 'Detailed campaign tracking, regular analytics reports, and transparent performance insights for Indiana businesses.',
  },
  {
    icon: Zap,
    title: 'Affordable Pricing',
    description: 'Cost-effective SEO services in Indiana designed to deliver maximum ROI for startups, SMEs, and enterprises.',
  },
  {
    icon: Target,
    title: 'Customised Strategy',
    description: 'We create customized SEO strategies tailored to your specific industry, business objectives, and Indiana target audience.',
  },
  {
    icon: Users,
    title: 'Expert SEO Team',
    description: 'Experienced SEO professionals and content strategists focusing on sustainable search growth for Indiana brands.',
  },
];

const industries = [
  {
    title: 'Real Estate',
    description: 'Improve local search visibility and attract quality property buyers with localized SEO strategies.',
    icon: Building2,
    details: 'Our SEO company in Indiana helps real estate businesses optimize listings, build local citations, and capture high-intent property search traffic.',
  },
  {
    title: 'Healthcare',
    description: 'Build online authority, trust, and patient inquiries through search-optimized medical content.',
    icon: HeartPulse,
    details: 'We help clinics, doctors, and healthcare providers in Indiana improve local visibility on Google Maps and drive relevant patient queries.',
  },
  {
    title: 'Education',
    description: 'Attract students and enhance program visibility using strategic educational SEO.',
    icon: GraduationCap,
    details: 'Our SEO strategies help Indiana schools, academies, and e-learning platforms rank for competitive academic keywords.',
  },
  {
    title: 'Finance',
    description: 'Establish trust and generate financial leads with high-authority technical and content SEO.',
    icon: Landmark,
    details: 'We build secure, content-optimized search campaigns for banks, financial advisors, and insurance firms across Indiana.',
  },
  {
    title: 'Startups',
    description: 'Acquire early traffic and establish domain authority with quick-win organic SEO strategies.',
    icon: Rocket,
    details: 'From technical audit setups to agile keyword positioning, we help Indiana startups establish organic foundations quickly.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Initial Website Audit',
    description: 'We analyze your Indiana business objectives, current search rankings, and perform a deep technical website audit to identify growth barriers.',
  },
  {
    step: '02',
    title: 'Competitor Analysis & Keyword Research',
    description: 'We research your local and national competitors, identify high-intent target keywords, and formulate an organic ranking strategy.',
  },
  {
    step: '03',
    title: 'On-Page & Technical SEO Setup',
    description: 'We optimize meta structures, head tags, schema markup, loading speed, and resolve technical crawler errors on your website.',
  },
  {
    step: '04',
    title: 'Content Marketing & Authority Link-Building',
    description: 'We write optimized landing page and blog content while acquiring authority backlinks to boost your search presence and domain score.',
  },
  {
    step: '05',
    title: 'Performance Monitoring & Maintenance',
    description: 'We trace organic rankings, core vitals, and user interactions to make ongoing adjustments, ensuring stable long-term results.',
  },
];

const testimonials = [
  {
    name: 'David Wilson',
    role: 'CEO, Midwest Real Estate',
    feedback: 'Li-Mat Soft Solutions is the best SEO company in Indiana. Our website leads increased by 150% in just four months of launching our local search campaign. Their technical expertise is unmatched.',
    stars: 5,
  },
  {
    name: 'Amanda Martinez',
    role: 'Operations Director, Indy Health Clinic',
    feedback: 'We highly recommend their SEO services. They optimized our Google My Business profile and helped us rank number one for local healthcare keywords in Indianapolis. Exceptional results!',
    stars: 5,
  },
  {
    name: 'Robert Chen',
    role: 'Founder, FinTech Midwest',
    feedback: 'An outstanding SEO agency in Indiana. They resolved deep-seated technical SEO errors on our platform, resulting in improved page index speed and a major lift in high-intent keyword rankings.',
    stars: 5,
  },
];

const faqs = [
  {
    q: 'What makes Li-Mat Soft Solutions a trusted SEO company in Indiana?',
    a: 'Li-Mat Soft Solutions is a trusted SEO company in Indiana providing advanced white-hat SEO strategies, technical auditing, and keyword optimizations that build long-term organic authority and leads for businesses.',
  },
  {
    q: 'How long does it take to see results from SEO in Indiana?',
    a: 'Generally, visible improvements in search rankings and organic traffic start showing between 3 to 6 months of active SEO optimization, depending on keyword competition and site history.',
  },
  {
    q: 'What is the difference between On-Page and Off-Page SEO?',
    a: 'On-Page SEO involves optimizing elements on your own site (content, meta tags, speed), while Off-Page SEO focuses on building website authority externally (backlinks, citations, social reach).',
  },
  {
    q: 'Do you provide local SEO optimization for Indiana businesses?',
    a: 'Yes, we optimize local directories, Google Maps placement, NAP consistency, and run local citation campaigns to attract clients in your specific region.',
  },
];

const techStack = ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Google Search Console', 'Google Analytics 4', 'Schema Markup'];

export default function IndianaSEOPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'BEST SEO COMPANY IN INDIANA| 2026';

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Best SEO Company in Indiana, Li-Mat offering advanced SEO services, and result-driven solutions for businesses across Indiana.'
    );

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content',
      'seo company in indiana, seo agency indiana, seo agency in indiana, best seo services in Indiana, search engine optimisation indiana, seo services in Indiana'
    );

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', 'https://www.limatsoftsolutions.com/indiana/seo-company-in-indiana');
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <title>BEST SEO COMPANY IN INDIANA| 2026</title>
      <meta name="description" content="Best SEO Company in Indiana, Li-Mat offering advanced SEO services, and result-driven solutions for businesses across Indiana." />
      <meta name="keywords" content="seo company in indiana, seo agency indiana, seo agency in indiana, best seo services in Indiana, search engine optimisation indiana, seo services in Indiana" />
      <link rel="canonical" href="https://www.limatsoftsolutions.com/indiana/seo-company-in-indiana" />

      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO BANNER ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2074&auto=format&fit=crop"
            alt="SEO Services Indiana"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/95 via-[#1a1a24]/90 to-[#0a0a0f]/95"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden opacity-30">
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full filter blur-3xl"
          ></motion.div>
          <motion.div
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full filter blur-3xl"
          ></motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-4">
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Home</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <Link to="/Indiana" className="text-cyan-400 hover:text-cyan-300 transition-colors">Indiana</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <span className="text-gray-400">SEO Services</span>
          </nav>

          {/* Social Connect Row */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-end items-center gap-4 mb-4"
          >
            <span className="text-gray-400 text-xs font-semibold tracking-wider uppercase">Connect With Us:</span>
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
                    className={`w-8 h-8 rounded-full ${item.bgClass} ${item.textClass} flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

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
                className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight"
              >
                SEO Company in{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Indiana
                </span>
                <br />
                <span className="text-xl md:text-2xl font-medium text-gray-300">Professional SEO Services For Business Growth</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-base md:text-lg mb-5 leading-relaxed"
              >
                Li-Mat Soft Solutions is a trusted SEO company in Indiana delivering result-driven organic traffic strategies. As a leading SEO agency in Indiana, we help businesses improve search rankings, increase quality leads, and build authority.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-2.5 mb-5"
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

              <Link
                to="/Indiana"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 group transition-colors"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Indiana Home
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
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10"
                >
                  <img
                    src="https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=80&w=2070&auto=format&fit=crop"
                    alt="SEO Analysts discussing statistics in Indiana"
                    className="rounded-2xl shadow-2xl shadow-cyan-500/30 border border-cyan-500/20"
                  />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Search className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl shadow-2xl"
                >
                  <TrendingUp className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CONTENT SECTION ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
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
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop"
                  alt="Indiana SEO Strategy Planning Session"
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
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Grow Your Business with{' '}
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  SEO in Indiana
                </span>
              </h2>

              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  Search Engine Optimization is critical for positioning your brand in front of Indiana buyers. As a premier SEO agency in Indiana, we deliver tailored campaigns targeting local search intent, technical bugs, and authority building.
                </p>
                <p>
                  From Google Business Profile configuration to advanced schema injection and link acquisition, we employ proven, scalable tactics that translate to search visibility, click-through increases, and stable organic growth.
                </p>
                <p>
                  <span className="font-semibold text-cyan-600">Li-Mat Soft Solutions</span> is dedicated to driving results, helping your brand expand market share throughout Indiana and beyond.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES SECTION ★ ALTERNATING LAYOUT ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(6 182 212) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Indiana SEO <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Strategic and technical solutions built to get your Indiana business noticed.
            </p>
          </motion.div>

          <div className="space-y-24">
            {seoServices.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                >
                  {/* Content Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 border border-cyan-200/60 rounded-full text-cyan-700 font-semibold text-sm">
                      <Icon className="w-4 h-4 text-cyan-600" />
                      <span>{`Service 0${index + 1}`}</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                      {service.title}
                    </h3>

                    <p className="text-gray-600 text-lg leading-relaxed">
                      {service.description}
                    </p>

                    <div className="border-t border-gray-100 pt-6">
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-gray-600 text-sm font-medium">
                            <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Image Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    {/* Shadow effects and decorative frames */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 rounded-2xl blur-lg opacity-70 transition duration-1000 -z-10"></div>
                    
                    <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white p-2">
                      <motion.img
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.4 }}
                        src={service.image}
                        alt={`${service.title} - Indiana SEO`}
                        className="w-full h-72 md:h-96 object-cover rounded-xl"
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY CHOOSE US ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose Our{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Indiana SEO Company
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We leverage data, technical audits, and modern link strategies to keep you ranking.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {whyChooseFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 hover:border-cyan-500/40 transition-all">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-4 text-cyan-400 border border-cyan-500/30">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS STEPS ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              Our Proven <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">SEO Process</span>
            </h2>
          </motion.div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={index} className="flex gap-4 bg-gray-50 border border-gray-150 rounded-2xl p-6">
                <span className="text-3xl font-extrabold text-cyan-500">{step.step}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TESTIMONIALS ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              Client <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{item.feedback}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <span className="text-sm text-gray-500">{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FAQ SECTION ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              Frequently Asked <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-semibold text-gray-900">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-gray-600 leading-relaxed border-t border-gray-200/50 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <ScrollToTopOnNavigate />
      <FloatingCTA />
    </div>
  );
}

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
