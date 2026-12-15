import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ChevronDown, Search, Target, Share2, FileText, MapPin,
  Link2, BarChart3, Settings, Globe2, TrendingUp, Award, Users,
  ShieldCheck, Zap, Layers, BarChartBig, Star, CheckCircle2,
  Building2, HeartPulse, ShoppingCart, GraduationCap, Landmark, Hotel,
  Truck, Cpu, Rocket, Facebook, Twitter, Linkedin, Instagram, Youtube,
  PhoneCall, Globe, Brain, Blocks, MonitorSmartphone, Sparkles, Palette, Database
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { useState, useEffect } from 'react';

// ── Services (same structure as WebDevelopmentPage but for Digital Marketing) ─
const services = [
  {
    title: 'Search Engine Optimization (SEO)',
    description: 'Optimize search rankings, drive organic traffic, and stand out in Indiana search queries with data-driven on-page, off-page, and technical SEO strategies.',
    icon: Search
  },
  {
    title: 'Pay-Per-Click Advertising (PPC)',
    description: 'Run laser-focused lead generation campaigns on Google Ads and Bing Ads, maximizing your ROI and drawing immediate high-intent traffic to your Indiana business.',
    icon: Target
  },
  {
    title: 'Social Media Marketing (SMM)',
    description: 'Connect with local audiences on platforms like Facebook, Instagram, and LinkedIn. Build community, drive brand awareness, and create engaging social campaigns.',
    icon: Share2
  },
  {
    title: 'Content Strategy & Marketing',
    description: 'Publish high-quality blogs, case studies, and landing page content optimized for search intent, building trust and authority for your brand in Indiana.',
    icon: FileText
  },
  {
    title: 'Google Business Profile (GBP) SEO',
    description: 'Optimize your Google Maps listing to dominate local searches, gain positive reviews, and direct local customer traffic to your Indiana offices.',
    icon: MapPin
  },
  {
    title: 'Link Building & PR Outreach',
    description: 'Build high-authority backlink profiles to secure long-term organic authority and improve domain visibility on search engine result pages.',
    icon: Link2
  },
  {
    title: 'Conversion Rate Optimization (CRO)',
    description: 'Analyze user behaviors, run A/B split testing, and redesign landing page elements to turn your current website visitors into paying customers.',
    icon: BarChart3
  },
  {
    title: 'Email Marketing & Automation',
    description: 'Engage prospects and nurture leads with personalized, automated email campaigns that keep your Indiana brand top-of-mind.',
    icon: Globe2
  },
  {
    title: 'Lead Generation Campaigns',
    description: 'Attract and capture high-intent inquiries through custom landing pages, copy-tested forms, and optimized conversion pathways.',
    icon: TrendingUp
  },
  {
    title: 'Web Analytics & ROI Reporting',
    description: 'Gain clear, transparent visibility into campaign performances with automated dashboards tracking conversions, CTR, and acquisitions.',
    icon: Settings
  }
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyChooseFeatures = [
  { icon: Target, title: 'Result-Driven Campaigns', description: 'Our focus is strictly on delivering conversions, leads, and customer acquisition. We create digital marketing services designed for real business growth in Indiana.' },
  { icon: Palette, title: 'Tailored Marketing Strategies', description: 'We design custom campaign plans tailored to your specific audience segments, industry trends, and business budgets.' },
  { icon: Search, title: 'SEO-Friendly Foundations', description: 'We ensure your website and landing pages are built with speed, mobile friendliness, and standard schema markup for SEO search rankings.' },
  { icon: BarChartBig, title: 'Comprehensive Analytics', description: 'Every dollar spent is tracked. We provide automated dashboards and weekly updates to measure CTR, CPA, and ROI clearly.' },
  { icon: Zap, title: 'Fast & Reliable Delivery', description: 'We set up and launch PPC campaigns, GMB listings, and social calendars quickly to drive traffic to your Indiana store.' },
  { icon: ShieldCheck, title: 'Transparent Support', description: 'We believe in direct partnership, maintaining weekly syncs and clear project communication with no hidden service fees.' },
  { icon: Layers, title: 'Cost-Effective Solutions', description: 'We structure scalable marketing packages that optimize advertising spends for startups, SMEs, and enterprise brands.' },
  { icon: Users, title: 'Audience-First Design', description: 'Our landing pages, graphics, and video copies are designed to fit the search intent and visual interests of Indiana buyers.' }
];

// ── Technologies / Platforms ──────────────────────────────────────────────────
const technologies = [
  { name: 'Google Analytics (GA4)', icon: BarChartBig, color: 'from-orange-500 to-amber-500', features: ['Advanced user behavior analysis', 'Custom conversion and event tracking', 'Multi-channel attribution reporting'] },
  { name: 'Google Ads', icon: Target, color: 'from-blue-500 to-indigo-600', features: ['Search, Display, and Video campaigns', 'Targeted local Indiana PPC keywords', 'High-ROI bidding optimizations'] },
  { name: 'SEMrush / Ahrefs', icon: Search, color: 'from-purple-500 to-pink-600', features: ['Deep competitor search research', 'Keyword ranking and opportunity audits', 'Backlink profile health tracking'] },
  { name: 'Meta Ads Manager', icon: Share2, color: 'from-blue-600 to-cyan-500', features: ['Audience-lookalike targeting', 'Engaging visual ad placements', 'Lead-gen forms for social channels'] },
  { name: 'HubSpot / CRM', icon: Database, color: 'from-orange-600 to-red-500', features: ['Automated pipeline management', 'Nurture campaign workflow setup', 'Closed-loop ROI reporting'] },
  { name: 'Mailchimp / Email', icon: Globe2, color: 'from-yellow-500 to-amber-600', features: ['Targeted subscriber segmentation', 'Custom email visual newsletters', 'Automated trigger drip campaigns'] },
  { name: 'WordPress / Yoast', icon: Settings, color: 'from-blue-700 to-teal-600', features: ['On-page optimization framework', 'Schema markup implementation', 'Content search structure setup'] },
  { name: 'LinkedIn Campaign', icon: Linkedin, color: 'from-cyan-700 to-blue-800', features: ['B2B industry segment targeting', 'Decision-maker direct message ads', 'Corporate brand awareness campaigns'] },
];

// ── Industries ────────────────────────────────────────────────────────────────
const industries = [
  { title: 'E-commerce', icon: ShoppingCart, description: 'Drive online sales and increase store conversions in Indiana.', details: ['Product page search optimization', 'ROAS-optimized shopping campaigns', 'Cart-abandonment email remarketing'] },
  { title: 'Healthcare', icon: HeartPulse, description: 'Attract patients and build trust locally in Indiana.', details: ['HIPAA-compliant doctor SEO strategies', 'Local Google Maps patient search', 'Patient trust content marketing'] },
  { title: 'Education', icon: GraduationCap, description: 'Grow student enrollment and learning signups.', details: ['Admissions search campaign design', 'Student portal search positioning', 'Social media enrollment campaigns'] },
  { title: 'Finance', icon: Landmark, description: 'Acquire high-value accounts and financial leads.', details: ['Lead capture landing page compliance', 'High-intent search query bids', 'Credibility content marketing'] },
  { title: 'Real Estate', icon: Building2, description: 'Generate quality property buyer and seller leads.', details: ['Location property search SEO', 'Social media visual home tours', 'Seller lead capture campaign models'] },
  { title: 'Hospitality', icon: Hotel, description: 'Increase direct reservations and tourist footfalls.', details: ['Google Travel and Maps optimization', 'Seasonal hotel search bidding', 'Local review building campaigns'] },
  { title: 'Logistics', icon: Truck, description: 'Attract corporate freight and delivery contracts.', details: ['B2B logistics query keyword bids', 'Freight lead capture form setup', 'Corporate brand authority assets'] },
  { title: 'Technology', icon: Cpu, description: 'Acquire SaaS signups and enterprise software leads.', details: ['SaaS product search query positioning', 'Free-trial signup funnel tracking', 'B2B software retargeting cycles'] },
  { title: 'Startups', icon: Rocket, description: 'Gain rapid search exposure and initial users.', details: ['Brand visibility campaign setups', 'MVP search landing page optimization', 'Cost-effective growth hacking SEO'] },
];

// ── Process Steps ─────────────────────────────────────────────────────────────
const processSteps = [
  { step: '01', title: 'Discovery & Audit', description: 'Analyzing your Indiana industry, competitor strategies, and conducting technical SEO and advertising account audits.' },
  { step: '02', title: 'Campaign Setup', description: 'Setting up Google Ads, Facebook pixels, tracking codes, and designing optimized high-conversion landing pages.' },
  { step: '03', title: 'Launch & Content', description: 'Publishing localized SEO copies, launching search and social campaigns, and initiating content calendars.' },
  { step: '04', title: 'Monitoring & Optimize', description: 'Reviewing metrics, tweaking bids, removing low-performing search terms, and split-testing ad copies weekly.' },
  { step: '05', title: 'Scale & Grow', description: 'Scaling budgets on high-ROI channels, expanding keywords, and launching retargeting loops to maximize Indiana market capture.' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'John Smith', feedback: 'We hired Li-Mat Soft Solutions for our digital marketing campaign in Indiana. Our social engagement and organic leads have skyrocketed.', stars: 5 },
  { name: 'Mary Davis', feedback: 'Their local SEO and GMB optimization services helped our Indianapolis branch gain massive online visibility. Outstanding team!', stars: 5 },
  { name: 'Charles White', feedback: 'Highly professional digital agency. Their PPC campaigns delivered immediate results with a lower acquisition cost.', stars: 5 },
  { name: 'Emily Taylor', feedback: 'I am very happy with their digital marketing services in Indiana. The team was supportive, responsive, and delivered the project on time.', stars: 5 },
  { name: 'Michael Brown', feedback: 'They provided high-quality local SEO in Indiana with great attention to detail. Our leads have grown significantly.', stars: 5 },
  { name: 'Jessica Wilson', feedback: 'Excellent service and communication. This digital marketing company in Indiana helped us build a strong online presence. Very satisfied.', stars: 5 },
];

const techStack = ['Google Ads', 'Meta Ads', 'GA4', 'SEMrush', 'Ahrefs', 'HubSpot', 'Mailchimp', 'Yoast SEO'];

const compliances = [
  { src: '/images/compliance_1.png', alt: 'Compliance Certificate 1' },
  { src: '/images/compliance_2.png', alt: 'Compliance Certificate 2' },
  { src: '/images/compliance_3.png', alt: 'Compliance Certificate 3' },
  { src: '/images/compliance_4.png', alt: 'Compliance Certificate 4' }
];

// ─── ServiceAccordion ────────────────────────────────────────────────────────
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
        <AnimatePresence>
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
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── StarRating ──────────────────────────────────────────────────────────────
function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function IndianaDigitalMarketingPage() {
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Best Digital Marketing Services in Indiana | 2026";
    
    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Grow your business with expert digital marketing services in Indiana. Our digital marketing agency in Indiana delivers best results.');

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'digital marketing Indiana, digital marketing agency Indiana, digital marketing company Indiana, digital marketing services Indiana, best digital marketing company Indiana');

    // Update or create canonical link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', 'https://www.limatsoftsolutions.com/indiana/digital-marketing-services-in-indiana');
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <title>Best Digital Marketing Services in Indiana | 2026</title>
      <meta name="description" content="Grow your business with expert digital marketing services in Indiana. Our digital marketing agency in Indiana delivers best results." />
      <meta name="keywords" content="digital marketing, digital marketing agency in Indiana, digital marketing company in Indiana, digital marketing services in Indiana, best digital marketing company in Indiana" />
      <link rel="canonical" href="https://www.limatsoftsolutions.com/indiana/digital-marketing-services-in-indiana" />

      <Header />
      
      {/* ═══════════════════════════════════════════════════════════════
          HERO BANNER (same design as WebDevelopmentPage)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop"
            alt="Digital Marketing Indiana"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/95 via-[#1a1a24]/90 to-[#0a0a0f]/95"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden opacity-30">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full filter blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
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
            <span className="text-gray-400">Digital Marketing</span>
          </nav>

          {/* Social media icons below breadcrumb */}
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
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight"
              >
                Digital <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Marketing</span>
                <br />
                <span className="text-xl md:text-2xl">Services in Indiana</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-base md:text-lg mb-5 leading-relaxed"
              >
                Result-driven growth strategies tailored to elevate your brand. Li-Mat Soft Solutions is Indiana's premier digital marketing agency delivering high-performance SEO, SMM, and PPC solutions.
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

              <Link to="/Indiana" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 group">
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
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=800&auto=format&fit=crop"
                    alt="Digital marketers analyzing campaign dashboard in Indiana"
                    className="rounded-2xl shadow-2xl shadow-cyan-500/30 border border-cyan-500/20"
                  />
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Search className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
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
          CONTENT SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative">
                <motion.img 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
                  alt="Digital Marketing Campaign Review in Indiana"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Digital <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Marketing in Indiana</span>
              </h2>
              
              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  Digital marketing is the key to building a strong online brand presence and engaging target audiences. As a leading digital marketing agency in Indiana, we specialize in high-performance strategies that acquire customers and scale businesses.
                </p>
                <p>
                  Our digital marketing in Indiana encompasses search engine optimization (SEO), pay-per-click ads (PPC), social media optimization, and automated email campaigns. We use cutting-edge analytical tools like Google Analytics 4, SEMrush, and HubSpot to monitor campaigns and maximize ROI.
                </p>
                <p>
                  <span className="font-semibold text-cyan-600">Li-Mat Soft Solutions</span> has been designing engaging and conversion-centric campaigns for leading brands in Indiana for over 10 years, delivering measurable business growth.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-4 order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                How does it <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">impact businesses in Indiana?</span>
              </h2>
              
              <div className="text-gray-600 space-y-3 text-base leading-relaxed">
                <p>
                  A robust digital marketing plan expands a business's local visibility and national outreach. By targeting specific demographics, keywords, and interests, digital campaigns ensure you connect with prospective buyers when they are searching for your service.
                </p>
                <p>
                  At <span className="font-semibold text-cyan-600">Li-Mat Soft Solutions</span>, we professionally structure, manage, and scale marketing accounts. We leverage targeted PPC search listings, local Maps optimization, and B2B LinkedIn strategies to generate quality leads.
                </p>
                <p>
                  As a trusted digital marketing company in Indiana, we help organizations optimize their advertising spend and drive organic traffic, helping brands stay ahead of competitor market trends.
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-1 lg:order-2">
              <div className="relative">
                <motion.img 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                  alt="Indiana Digital Marketing Agency Team"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-2xl"></div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-2xl border border-gray-100"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">10+</div>
                  <div className="text-sm text-gray-600">Years in Indiana</div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Visual Effects — 3 image cards */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 mt-20">
            <div className="grid md:grid-cols-3 gap-4">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative group overflow-hidden rounded-xl">
                <img src="/images/seo-card.png" alt="SEO Optimization Services in Indiana" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">SEO Optimization</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" alt="Paid Search & PPC" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Paid Search & PPC</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=600&auto=format&fit=crop" alt="Social Media Marketing" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Social Media SMM</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FEATURED SEO OPTIMIZATION SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-sm font-semibold mb-5">
                <Search className="w-4 h-4" />
                <span>Indiana SEO Optimization Experts</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Dominate Search Engine Rankings with <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Targeted SEO Optimization</span>
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
                Our tailored SEO Optimization strategies position your Indiana business at the top of Google and Bing search results. We combine technical SEO audits, keyword research, on-page optimization, content strategy, and high-authority link building to drive consistent organic growth.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-white text-sm">On-Page & Technical SEO</h4>
                    <p className="text-xs text-gray-400 mt-1">Core Web Vitals, Schema markup, and speed optimizations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-white text-sm">Local Google Business SEO</h4>
                    <p className="text-xs text-gray-400 mt-1">Rank #1 on Google Maps & local Indiana searches.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-75 transition-opacity duration-500"></div>
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop" 
                    alt="Real SEO Optimization Analytics Dashboard Strategy in Indiana" 
                    className="w-full h-auto object-cover rounded-3xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES ACCORDION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(6 182 212) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", duration: 0.6 }} className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Digital Marketing <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive search engine and social media campaigns customized to grow your Indiana market share.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceAccordion key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY CHOOSE US
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Why Choose Our <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Digital Marketing Company</span> in Indiana
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">We combine analytics, conversion optimization, and local search insights to deliver exceptional marketing results for businesses across Indiana.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseFeatures.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm hover:translate-y-[-4px] hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TECHNOLOGIES / TOOLS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Marketing Platforms & <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Tech Stack Tools</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">We deploy advanced analytics, bidding dashboards, and automation databases to run high-ROI campaigns.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {technologies.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 hover:border-gray-300 h-full flex flex-col items-start hover:translate-y-[-4px] duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center shadow-lg mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{tech.name}</h4>
                  <ul className="space-y-2.5 w-full">
                    {tech.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-gradient-to-br ${tech.color}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          INDUSTRIES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Digital Marketing Campaigns for <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Every Industry</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">We partner with organizations across Indiana to attract local patients, close real estate clients, and scale online stores.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              const isOpened = openIndustry === i;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className={`rounded-2xl border overflow-hidden bg-white shadow-sm transition-all duration-300 ${isOpened ? 'border-cyan-500 shadow-cyan-500/10 shadow-lg' : 'border-gray-200 hover:border-cyan-300 hover:shadow-md'}`}
                >
                  <button onClick={() => setOpenIndustry(isOpened ? null : i)} className="group w-full text-left p-6 hover:bg-cyan-50/30 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${isOpened ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30' : 'bg-cyan-50 text-cyan-600 group-hover:scale-105'}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-base mb-1">{industry.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{industry.description}</p>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-cyan-500 flex-shrink-0 mt-1 transition-transform duration-300 ${isOpened ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpened && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <div className="px-6 pb-5 border-t border-gray-100 pt-4">
                          <ul className="space-y-2">
                            {industry.details.map((d, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-gray-600 leading-relaxed">
                                <CheckCircle2 className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Structured Marketing <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Process Roadmap</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">We execute a metrics-backed process to audit, deploy, refine, and scale digital campaigns.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 hidden md:block" />
              <div className="space-y-6">
                {processSteps.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/30 z-10">{item.step}</div>
                    <div className="flex-1 bg-gradient-to-br from-gray-900/80 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 hover:bg-white/5 hover:border-cyan-500/30 transition-all">
                      <h3 className="font-bold text-white text-lg md:text-xl mb-1.5">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Client <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Testimonials</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">Indiana organizations trust Li-Mat Soft Solutions to run high-performance local campaigns that drive calls and sales leads.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl border border-gray-200 hover:border-cyan-300 transition-all duration-300 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">{t.name.charAt(0)}</div>
                  <img src="https://www.limatsoftsolutions.com/assets/assets/images/google-review-icon.png" alt="Google Review" className="h-7 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
                <StarRating count={t.stars} />
                <p className="text-gray-600 text-xs leading-relaxed italic flex-1">"{t.feedback}"</p>
                <div className="border-t border-gray-100 pt-2">
                  <p className="font-bold text-gray-900 text-sm">— {t.name}</p>
                  <p className="text-xs text-gray-400">Indiana, USA 🇺🇸</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          COMPLIANCES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Compliances</h2>
            <p className="text-gray-600 text-lg">Certified and trusted by industry leaders</p>
          </motion.div>

          <div className="relative">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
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
                      transition={{ delay: index * 0.12, type: "spring", stiffness: 120, damping: 15 }}
                      whileHover={{ scale: 1.15, y: -8, transition: { duration: 0.3, type: "spring" } }}
                      className="flex items-center justify-center group relative"
                    >
                      <motion.div className="absolute inset-0 bg-gray-300/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}></motion.div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gray-400 rounded-xl opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                        <img 
                          src={compliance.src} 
                          alt={compliance.alt} 
                          className="relative max-w-full h-24 md:h-32 object-contain transition-all duration-500 drop-shadow-md group-hover:drop-shadow-xl" 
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
