import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Search, Share2, Target, TrendingUp, Video, Palette, MapPin,
  ChevronDown, Users, Award, BarChart, Star, CheckCircle2,
  ArrowRight, Globe, Zap, ShieldCheck, PhoneCall, Sparkles, Check,
  Building2, HeartPulse, ShoppingCart, GraduationCap, Hotel, Rocket, Landmark, Compass, Cpu
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../../assets/images/logo.png';
import logo2 from '../../../assets/images/logo2.png';

// ── Malaysia Page — Premium Design (Home Page Aligned) ───────────────────────
// Dark Sections: Hero, Why Choose Us, Process, CTA
// Light Sections: About, Services, Industries, Tabs, Testimonials, FAQ, Compliances
// ─────────────────────────────────────────────────────────────────────────────

const HERO_IMG =
  'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=1400&q=80';

const services = [
  {
    icon: Search,
    title: 'Search Engine Optimization',
    description:
      'Advanced SEO strategies to improve search engine rankings and organic visibility for long-term sustainable growth.',
    features: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Share2,
    title: 'Social Media Optimization',
    description:
      'Engaging social media campaigns that improve audience interaction and brand awareness across all platforms.',
    features: ['Social Media Strategy', 'Content Creation', 'Paid Advertising'],
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Target,
    title: 'Search Engine Marketing',
    description:
      'High-performing PPC campaigns that improve traffic, conversions, and ROI through targeted advertising.',
    features: ['Google Ads', 'Keyword Research', 'Landing Page Optimization'],
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    icon: TrendingUp,
    title: 'Lead Generation',
    description:
      'Performance-focused digital marketing services that help businesses generate quality leads and increase customer acquisition.',
    features: [
      'SEO-Optimized Landing Pages',
      'PPC Advertising',
      'Social Media Lead Generation',
    ],
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    icon: MapPin,
    title: 'GMB Optimization',
    description:
      'Improve local visibility with optimized Google Business profiles and local SEO campaigns across Malaysia.',
    features: ['Complete Profile Optimization', 'Local SEO Strategies', 'Review Management'],
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Video,
    title: 'Video Editing',
    description:
      'Professional video editing services designed for business branding and digital marketing campaigns.',
    features: ['Professional Editing', 'Custom Effects & Animations', 'Optimized for Platforms'],
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: Palette,
    title: 'Graphic Designing',
    description:
        "Creative branding and visual identity solutions that establish your brand's unique presence in the Malaysian market.",
    features: ['Creative & Engaging Designs', 'Complete Branding Solutions', 'Social Media Graphics'],
    gradient: 'from-violet-500 to-purple-600',
  },
];

const whyChooseFeatures = [
  {
    icon: ShieldCheck,
    title: 'Transparent Reporting',
    description:
      'Detailed campaign tracking and performance analytics so you always know exactly how your budget is working.',
    alt: 'digital marketing agency in malaysia',
  },
  {
    icon: Zap,
    title: 'Affordable Pricing',
    description:
      'Scalable digital marketing services designed for startups, SMEs, and enterprises in Malaysia.',
    alt: 'digital marketing services in malaysia',
  },
  {
    icon: Target,
    title: 'Customised Strategy',
    description:
      'Campaigns built around industry trends, audience behaviour, and specific business goals in the Malaysian market.',
    alt: 'digital marketing company in malaysia',
  },
  {
    icon: Users,
    title: 'Expert Marketing Team',
    description:
      'Innovation-driven team focused on measurable digital marketing results for every client across Malaysia.',
    alt: 'best digital marketing company in malaysia',
  },
];

const industries = [
  {
    title: 'Real Estate',
    description: 'Maximize property visibility and generate quality leads through SEO and PPC campaigns.',
    icon: Building2,
    alt: 'digital marketing services in malaysia',
    details: 'Our digital marketing agency in Malaysia helps real estate companies generate quality property leads and improve online brand visibility.',
  },
  {
    title: 'Healthcare',
    description: 'Patient-focused campaigns that build trust, visibility, and engagement.',
    icon: HeartPulse,
    alt: 'digital marketing',
    details: 'Healthcare providers benefit from local SEO, reputation management, and targeted content strategies.',
  },
  {
    title: 'E-commerce',
    description: 'Boost sales and conversions through SEO, social media, and paid advertising.',
    icon: ShoppingCart,
    alt: 'seo and digital marketing company',
    details: 'Our SEO and digital marketing company helps eCommerce businesses improve conversions, customer retention, and online visibility.',
  },
  {
    title: 'Education',
    description: 'Attract students with performance-driven digital marketing strategies.',
    icon: GraduationCap,
    alt: 'malaysia digital marketing company',
    details: 'We help educational institutions improve student engagement and online reach through SEO and social media campaigns.',
  },
  {
    title: 'Hospitality',
    description: 'Improve bookings and online reputation for hotels and travel businesses.',
    icon: Hotel,
    alt: 'digital marketing agency in malaysia',
    details: 'Customised digital marketing services in Malaysia for hospitality businesses looking to improve bookings and reputation.',
  },
  {
    title: 'Startups',
    description: 'Scale faster with innovative campaigns and targeted audience engagement.',
    icon: Rocket,
    alt: 'best digital marketing company in malaysia',
    details: 'We help startups establish a strong online presence through customised digital marketing campaigns and growth-focused strategies.',
  },
  {
    title: 'Finance & Banking',
    description: 'Trust-building campaigns and lead generation for financial institutions.',
    icon: Landmark,
    alt: 'digital marketing company in malaysia',
    details: 'Professional SEO and digital marketing company creating trust-building campaigns for finance businesses.',
  },
  {
    title: 'Travel & Tourism',
    description: 'Increase bookings and attract tourists through SEO and social media marketing.',
    icon: Compass,
    alt: 'digital marketing agency malaysia',
    details: 'Our digital marketing agency in Malaysia helps travel businesses increase bookings through SEO and social media marketing.',
  },
  {
    title: 'IT & Software',
    description: 'Improve online authority and generate leads for tech companies.',
    icon: Cpu,
    alt: 'digital marketing company malaysia',
    details: 'We help IT and software companies improve online authority and generate leads through advanced digital marketing services.',
  },
];

const tabs = [
  {
    title: '1. Expand Your Market Reach',
    content: 'A trusted digital marketing agency in Malaysia helps businesses expand reach with targeted digital marketing strategies. Our digital marketing company in Malaysia provides scalable digital marketing services to attract local and global customers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop',
  },
  {
    title: '2. Boost Online Visibility',
    content: 'Our SEO and digital marketing company improves rankings, traffic, and brand visibility through advanced digital marketing campaigns. We help businesses dominate search engines and social media platforms.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=350&fit=crop',
  },
  {
    title: '3. Drive More Leads & Sales',
    content: 'Our digital marketing services in Malaysia help businesses generate leads, improve conversions, and increase sales through SEO, PPC, and social media marketing. We create result-driven campaigns for measurable growth.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
  {
    title: '4. Cost-Effective Marketing',
    content: 'Digital marketing is a cost-effective way to improve online growth and ROI. Our digital marketing agency in Malaysia provides affordable services for startups, SMEs, and enterprises focused on long-term business success.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=350&fit=crop',
  },
  {
    title: '5. Outperform Your Competition',
    content: 'A professional digital marketing agency in Malaysia helps businesses stay ahead with innovative digital marketing strategies, SEO, and branding campaigns focused on performance-driven competitive growth.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=350&fit=crop',
  },
  {
    title: '6. Boost Customer Engagement',
    content: 'Our media marketing agency in Malaysia creates engaging digital marketing campaigns that improve customer interaction, audience trust, and brand awareness through SEO, content marketing, and social media strategies.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=350&fit=crop',
  },
  {
    title: '7. Data-Driven Strategies',
    content: 'As an experienced SEO and digital marketing company, we use analytics and performance tracking to create result-oriented digital marketing campaigns optimised for better traffic, leads, engagement, and conversions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
];

const processSteps = [
  { step: '01', title: 'Industry & Market Research', description: 'We study market trends, competitors, and customer behaviour to design effective strategies.' },
  { step: '02', title: 'Competitive Analysis & Insights', description: 'We conduct in-depth analysis to uncover growth opportunities and winning approaches.' },
  { step: '03', title: 'Choosing the Right Services', description: 'We suggest the most suitable solutions such as social platforms, paid promotions, and brand building.' },
  { step: '04', title: 'Custom Strategy Development', description: 'We create tailored action plans based on business goals and audience behaviour.' },
  { step: '05', title: 'Execution & Implementation', description: 'We carry out the planned activities across multiple online channels with accuracy and expertise.' },
  { step: '06', title: 'Performance Tracking & Optimisation', description: 'We continuously refine campaigns to boost traffic, engagement, and overall returns.' },
  { step: '07', title: 'Reporting & Growth Recommendations', description: 'We provide detailed reports and insights to support long-term business growth.' },
];

const testimonials = [
  { name: 'Amir Hakim', feedback: 'Li-Mat Soft Solutions is the best digital marketing company in Malaysia for business growth. Their digital marketing services improved our online visibility and customer engagement.', stars: 5 },
  { name: 'Nur Aisyah', feedback: 'We searched for a reliable digital marketing agency in Malaysia and Li-Mat Soft Solutions exceeded expectations with measurable results.', stars: 5 },
  { name: 'Daniel Wong', feedback: 'Professional SEO and digital marketing company with excellent support and outstanding campaign performance.', stars: 5 },
  { name: 'Siti Khadijah', feedback: 'One of the most trusted Malaysia digital marketing company teams we have worked with. Their digital marketing strategies improved our leads significantly.', stars: 5 },
  { name: 'Jason Lim', feedback: 'Li-Mat Soft Solutions is a highly recommended digital marketing company in Malaysia. Their SEO and branding campaigns delivered strong business growth.', stars: 5 },
  { name: 'Farhan Rizal', feedback: 'Excellent experience with this best digital marketing company in Malaysia. Their team improved our rankings, traffic, and online engagement.', stars: 5 },
];

const faqs = [
  { q: 'What makes Li-Mat Soft Solutions a leading digital marketing agency in Malaysia?', a: 'Li-Mat Soft Solutions is a trusted digital marketing agency in Malaysia offering result-oriented digital marketing services for businesses looking to improve traffic, leads, and online visibility. As a professional SEO and digital marketing company, we create customised campaigns tailored for long-term business growth.' },
  { q: 'What digital marketing services do you provide in Malaysia?', a: 'Our digital marketing services in Malaysia include SEO, social media marketing, PPC advertising, branding, content marketing, and web development designed to improve ROI and customer engagement.' },
  { q: 'Why is digital marketing important for businesses in Malaysia?', a: 'Digital marketing helps businesses improve brand visibility, attract targeted customers, generate quality leads, and increase online sales. A trusted digital marketing company in Malaysia helps businesses remain competitive in growing markets.' },
  { q: 'How can a digital marketing strategy improve business growth?', a: 'A customised digital marketing strategy helps businesses improve rankings, increase traffic, and generate quality conversions through targeted online campaigns.' },
  { q: 'Why should I choose a digital marketing company in Malaysia?', a: 'Choosing a local digital marketing agency in Malaysia provides businesses with region-specific strategies, local SEO expertise, and targeted digital marketing campaigns.' },
  { q: 'Do you provide SEO services as part of your digital marketing services?', a: 'Yes, our SEO and digital marketing company provides advanced SEO solutions designed to improve rankings, traffic, and online visibility.' },
  { q: 'Can your Malaysia digital marketing company help small businesses?', a: 'Absolutely. Our Malaysia digital marketing company provides affordable digital marketing services for startups, SMEs, and growing brands.' },
  { q: 'How long does digital marketing take to show results?', a: 'Digital marketing results depend on industry competition and strategy. Most businesses start seeing measurable improvements within a few months.' },
  { q: 'What industries do you serve in Malaysia?', a: 'Our digital marketing company in Malaysia works with industries including healthcare, education, travel, hospitality, finance, IT, startups, real estate, and eCommerce.' },
  { q: 'How do I get started with your digital marketing services?', a: 'You can contact Li-Mat Soft Solutions to discuss your business goals. Our digital marketing agency in Malaysia will create customised digital marketing strategies and recommend the best services for your business growth.' },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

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

export default function MalaysiaDigitalMarketingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  return (
    <>
      {/* ── SEO Meta ─────────────────────────────────────────────────── */}
      <title>Best Digital Marketing Services in Malaysia | 2026</title>
      <meta name="description" content="Grow your business with expert digital marketing services in Malaysia. Our digital marketing agency in Malaysia delivers best services in Malaysia." />
      <meta name="keywords" content="digital marketing, digital marketing agency in malaysia, digital marketing company in malaysia, digital marketing services in malaysia, best digital marketing company in malaysia, digital marketing agency malaysia, digital marketing company malaysia, malaysia digital marketing company, digital agency malaysia" />
      <link rel="canonical" href="https://www.limatsoftsolutions.co.in/malaysia/digital-marketing-services-in-malaysia" />

      <div className="min-h-screen bg-white font-sans">
        <Header />

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1: HERO — Full Dark Cyber Theme  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          {/* Animated mesh gradient background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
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
                style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
              />
            ))}
          </div>

          {/* Background image */}
          <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url(${HERO_IMG})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/95 via-[#1a1a24]/80 to-[#0a0a0f]/70" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Content */}
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full px-5 py-2 mb-7 backdrop-blur-sm"
                >
                  <span className="text-2xl">🇲🇾</span>
                  <span className="text-cyan-300 text-sm font-semibold tracking-widest uppercase">Malaysia</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-6"
                >
                  <span className="text-white">Best </span>
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Digital Marketing</span>
                  <br />
                  <span className="text-white">Services in Malaysia</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
                >
                  Li-Mat Soft Solutions is the best digital marketing agency in Malaysia delivering
                  result-oriented solutions for businesses of all sizes — combining SEO, branding,
                  paid advertising, and social media under one platform.
                </motion.p>

                {/* CTA buttons */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4 mb-12">
                  <a href="#contact" className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-1 overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2.5">
                      <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Get Free Consultation
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </a>
                  <a href="#services" className="group inline-flex items-center gap-2.5 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1">
                    Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </motion.div>

                {/* Stats row */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: Award, value: '10+', label: 'Years Experience', color: 'from-cyan-400 to-blue-500' },
                    { icon: Users, value: '300+', label: 'Domestic Clients', color: 'from-blue-400 to-indigo-500' },
                    { icon: Globe, value: '50+', label: 'International Clients', color: 'from-indigo-400 to-purple-500' },
                    { icon: BarChart, value: '100+', label: 'Local Clients', color: 'from-purple-400 to-pink-500' },
                  ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`}></div>
                      <div className="relative flex flex-col items-center gap-1.5 bg-white/5 backdrop-blur-md rounded-2xl px-4 py-4 border border-white/10 hover:border-cyan-500/30 transition-all">
                        <stat.icon className="w-5 h-5 text-cyan-400" />
                        <span className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>{stat.value}</span>
                        <span className="text-xs text-gray-400 text-center">{stat.label}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right: Glassmorphic image + floating cards */}
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="hidden lg:block relative">
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm"></div>
                    <img src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=750&q=90" alt="Kuala Lumpur skyline — digital marketing in Malaysia" className="relative z-10 w-full h-80 object-cover rounded-2xl opacity-90" />
                  </div>
                  <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute -top-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl shadow-cyan-500/20 backdrop-blur-md z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50"><Globe className="w-6 h-6 text-white" /></div>
                      <div><div className="text-xs text-gray-400">Malaysia HQ</div><div className="text-cyan-400 font-semibold">Kuala Lumpur</div></div>
                    </div>
                  </motion.div>
                  <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-purple-500/30 shadow-xl shadow-purple-500/20 backdrop-blur-md z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50"><TrendingUp className="w-6 h-6 text-white" /></div>
                      <div><div className="text-xs text-gray-400">Traffic Growth</div><div className="text-purple-400 font-semibold">+320% YoY</div></div>
                    </div>
                  </motion.div>
                  <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"></div>
                  <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"></div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-8">
                  {[
                    { emoji: '📈', label: 'Traffic Growth', value: '+320%' },
                    { emoji: '🎯', label: 'Lead Generation', value: '+180%' },
                    { emoji: '💰', label: 'ROI Improvement', value: '+95%' },
                  ].map((kpi, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl py-4 px-2 hover:border-cyan-500/30 transition-all">
                      <span className="text-xl">{kpi.emoji}</span>
                      <span className="text-cyan-400 font-bold text-lg">{kpi.value}</span>
                      <span className="text-gray-400 text-[10px] text-center leading-tight">{kpi.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2: INTRO / ABOUT  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 text-sm font-semibold">About Us in Malaysia</span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  Your Trusted{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Digital Marketing Partner</span>
                  {' '}in Malaysia
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>Li-Mat Soft Solutions is the best digital marketing agency in Malaysia providing result-oriented digital marketing solutions for businesses of all sizes. Our digital marketing company in Malaysia focuses on helping businesses improve traffic, leads, conversions, and customer engagement with advanced digital marketing strategies.</p>
                  <p>As a professional Malaysia digital marketing company and experienced SEO and digital marketing company, we create customised campaigns designed for long-term growth and measurable ROI.</p>
                  <p>Businesses looking for digital marketing services in Malaysia choose Li-Mat Soft Solutions because we combine SEO, branding, paid advertising, and social media expertise under one platform. Our best digital marketing company in Malaysia team works with startups, enterprises, local businesses, and international brands.</p>
                </div>

                {/* Stats badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { label: '10+ Years Experience', color: 'from-cyan-500 to-blue-600' },
                    { label: '300+ Domestic Clients', color: 'from-blue-500 to-indigo-600' },
                    { label: '50+ International Clients', color: 'from-indigo-500 to-purple-600' },
                    { label: '100+ Local Clients', color: 'from-purple-500 to-pink-600' },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity`}></div>
                      <div className={`relative bg-gradient-to-r ${item.color} text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform text-sm font-semibold`}>
                        <Check className="w-4 h-4" />
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                  <img src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=700&q=80" alt="Kuala Lumpur digital marketing" className="w-full h-[480px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-blue-900/20 to-transparent" />
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 shadow-xl border border-blue-100">
                    <div className="flex -space-x-2">
                      {['🇲🇾', '🌐', '📈', '🚀'].map((em, i) => (
                        <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-lg border-2 border-white">{em}</div>
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Trusted in Malaysia</p>
                      <p className="text-xs text-gray-500">450+ businesses served across Malaysia</p>
                    </div>
                  </motion.div>
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 3: SERVICES  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section id="services" className="relative py-20 md:py-32 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">What We Offer</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Our Best <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Digital Marketing Services</span> in Malaysia
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Li-Mat Soft Solutions delivers innovative digital marketing services in Malaysia tailored to different industries and business goals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px] flex flex-col"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${svc.gradient} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{svc.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 flex-1 leading-relaxed">{svc.description}</p>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 4: WHY CHOOSE US  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl"></div>
          </div>
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: `repeating-linear-gradient(45deg, #3b82f6 0, #3b82f6 1px, transparent 0, transparent 50%)`, backgroundSize: '20px 20px' }} />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Award className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">Why Choose Us</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Why Businesses Choose Our{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Digital Marketing Agency</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">We combine transparency, expertise, and innovation to deliver measurable digital marketing results for Malaysian businesses.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {whyChooseFeatures.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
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

            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Industries We Specialise In</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: 'E-commerce', icon: ShoppingCart }, { label: 'Education', icon: GraduationCap },
                  { label: 'Healthcare', icon: HeartPulse }, { label: 'Real Estate', icon: Building2 },
                  { label: 'Startups', icon: Rocket },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                      className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 transition-all cursor-default group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <span className="text-xs text-gray-300 text-center font-medium">{item.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 5: INDUSTRIES WE SERVE  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                <Globe className="w-4 h-4 text-purple-600" />
                <span className="text-purple-600 text-sm font-semibold">Industries</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Industries We Serve Across{' '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Malaysia</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">As a trusted digital marketing company in Malaysia, Li-Mat Soft Solutions provides result-oriented digital marketing services for industries including healthcare, education, finance, hospitality, startups, travel, real estate, and eCommerce.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {industries.map((industry, i) => {
                const Icon = industry.icon;
                const isOpened = openIndustry === i;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className={`rounded-2xl border overflow-hidden bg-white shadow-sm transition-all duration-300 ${
                      isOpened 
                        ? 'border-blue-500 shadow-blue-500/10 shadow-lg' 
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                  >
                    <button onClick={() => setOpenIndustry(isOpened ? null : i)} className="group w-full text-left p-6 hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                            isOpened
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                              : 'bg-blue-50 text-blue-600 group-hover:scale-105'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 text-base mb-1">{industry.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{industry.description}</p>
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-blue-500 flex-shrink-0 mt-1 transition-transform duration-300 ${isOpened ? 'rotate-180' : ''}`} />
                      </div>
                    </button>
                  <AnimatePresence>
                    {openIndustry === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <div className="px-6 pb-5 border-t border-gray-100 pt-4">
                          <p className="text-sm text-gray-600 leading-relaxed">{industry.details}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ); })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 6: BUSINESS BENEFITS TABS  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 text-sm font-semibold">Business Benefits</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Why Your Business Needs{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Digital Marketing</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">A professional digital marketing agency in Malaysia helps businesses improve online visibility, customer engagement, lead generation, and conversions.</p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                {tabs.map((tab, i) => (
                  <button key={i} onClick={() => setActiveTab(i)}
                    className={`w-full text-left px-5 py-3.5 rounded-xl transition-all duration-300 text-sm font-medium border ${
                      activeTab === i
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >{tab.title}</button>
                ))}
              </div>
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 h-full"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img src={tabs[activeTab].image} alt={tabs[activeTab].title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-end p-6">
                        <h3 className="text-white text-xl font-bold">{tabs[activeTab].title.replace(/^\d+\.\s/, '')}</h3>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-gray-600 leading-relaxed text-base">{tabs[activeTab].content}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 7: PROCESS TIMELINE  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">Our Process</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Our Digital Marketing{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Service Process</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">A structured and data-driven approach to help Malaysian businesses grow online.</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 hidden md:block" />
                <div className="space-y-6">
                  {processSteps.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 items-start">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/30 z-10">{item.step}</div>
                      <div className="flex-1 bg-gradient-to-br from-gray-900/80 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 hover:bg-white/5 hover:border-cyan-500/30 transition-all">
                        <h3 className="font-bold text-white text-base mb-1.5">{item.title}</h3>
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
            SECTION 8: TESTIMONIALS  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">Client Stories</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Client <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">Hear from Malaysian businesses we've helped grow with our digital marketing services.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">{t.name.charAt(0)}</div>
                    <img src="https://www.limatsoftsolutions.co.in/assets/assets/images/google-review-icon.png" alt="Google Review" className="h-8 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                  <StarRating count={t.stars} />
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1">"{t.feedback}"</p>
                  <div className="border-t border-blue-100 pt-3">
                    <p className="font-bold text-gray-900 text-sm">— {t.name}</p>
                    <p className="text-xs text-gray-400">Verified Client · Malaysia 🇲🇾</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 9: FAQ  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-white">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">FAQs</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
              </h2>
              <p className="text-gray-600 text-lg">Everything you need to know about our digital marketing services in Malaysia.</p>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-colors bg-white shadow-sm"
                >
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                    <h3 className="font-semibold text-gray-900 text-sm leading-relaxed">{faq.q}</h3>
                    <ChevronDown className={`w-5 h-5 text-blue-500 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <div className="px-6 pb-5 border-t border-gray-100 pt-4">
                          <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 10: CTA BANNER  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]" />
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-8 right-8 text-8xl opacity-10">🇲🇾</div>
          <div className="absolute bottom-8 left-8 w-32 h-32 rounded-full border-4 border-cyan-500/15" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex items-center justify-center gap-4 mb-8">
                <img src={logo2} alt="Li-Mat Soft Solutions" className="w-16 h-16 object-contain" />
                <div className="text-left">
                  <p className="text-white font-bold text-xl">LI-MAT SOFT SOLUTIONS</p>
                  <p className="text-cyan-300 text-xs">Technologies Expertise Here</p>
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to Grow Your Business in{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Malaysia?</span>
              </h2>
              <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">Get in touch with our expert digital marketing team and let us build a customised strategy to grow your business across Malaysia.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="tel:+918799488096" className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-0.5 overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2"><PhoneCall className="w-5 h-5" /> Call Us Now</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </a>
                <Link to="/contact" className="group inline-flex items-center gap-2 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all backdrop-blur-sm">
                  Get Free Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 11: COMPLIANCES  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-16 border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Compliances</h2>
            <p className="text-gray-500 mb-10">Certified and trusted by industry leaders</p>
            <div className="flex justify-center items-center gap-8 flex-wrap">
              {[1, 2, 3, 4].map((num) => (
                <motion.div key={num} initial={{ opacity: 0, y: 20, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: num * 0.1 }} whileHover={{ scale: 1.1, y: -6 }}
                  className="w-28 h-28 bg-white rounded-2xl shadow-md border border-gray-200 flex items-center justify-center hover:shadow-lg hover:border-blue-300 transition-all"
                >
                  <img src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`} alt={`Compliance ${num}`} className="max-w-full max-h-full object-contain p-4 grayscale hover:grayscale-0 transition-all duration-500" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTA />
        <Footer />
        <FloatingCTA />
      </div>
    </>
  );
}
