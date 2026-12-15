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

// ── Thailand-themed palette ───────────────────────────────────────────────────
// Thai Flag: Red #A51931 | White | Blue #2D2A4A
// Gold/Saffron: #D4A017  | Temple Green: #2E7D32
// ────────────────────────────────────────────────────────────────────────────

const HERO_IMG = 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?fit=crop&w=1600&q=90'; // Bangkok Wat Arun at sunset

const services = [
  {
    icon: Search,
    title: 'Search Engine Optimization',
    description: 'SEO services that enhance your website\'s visibility on search engines like Google.',
    features: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO'],
    gradient: 'from-[#2D2A4A] to-[#4a4580]',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?fit=crop&w=600&q=80',
  },
  {
    icon: Share2,
    title: 'Social Media Optimization',
    description: 'Build a strong presence on social platforms and engage your audience.',
    features: ['Social Media Strategy', 'Content Creation', 'Paid Advertising'],
    gradient: 'from-purple-600 to-pink-500',
    image: 'https://images.unsplash.com/photo-1622549037543-49cf1ca0babc?fit=crop&w=600&q=80',
  },
  {
    icon: Target,
    title: 'Search Engine Marketing',
    description: 'Pay-per-click campaigns that deliver immediate results and maximize ROI.',
    features: ['Google Ads', 'Keyword Research', 'Landing Page Optimization'],
    gradient: 'from-[#A51931] to-orange-500',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=600&q=80',
  },
  {
    icon: TrendingUp,
    title: 'Lead Generation',
    description: 'Attract potential customers and build a robust pipeline of prospective clients.',
    features: ['SEO-Optimized Landing Pages', 'PPC Advertising', 'Social Media Lead Generation'],
    gradient: 'from-[#2E7D32] to-emerald-400',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=600&q=80',
  },
  {
    icon: MapPin,
    title: 'GMB Optimization',
    description: 'Optimize your Google My Business listing to stand out in local searches.',
    features: ['Complete Profile Optimization', 'Local SEO Strategies', 'Review Management'],
    gradient: 'from-[#D4A017] to-yellow-400',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?fit=crop&w=600&q=80',
  },
  {
    icon: Video,
    title: 'Video Editing',
    description: 'Professionally edited videos that communicate your message effectively.',
    features: ['Professional Editing', 'Custom Effects & Animations', 'Optimized for Platforms'],
    gradient: 'from-pink-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1536240478700-b869ad10a2eb?fit=crop&w=600&q=80',
  },
  {
    icon: Palette,
    title: 'Graphic Designing',
    description: "Creative solutions that enhance your brand's visual identity.",
    features: ['Creative & Engaging Designs', 'Complete Branding Solutions', 'Social Media Graphics'],
    gradient: 'from-violet-600 to-indigo-500',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?fit=crop&w=600&q=80',
  },
];

const whyChooseFeatures = [
  {
    icon: ShieldCheck,
    title: 'Transparent Reporting',
    description: 'Detailed campaign reports, analytics insights, and real-time performance tracking to help businesses measure ROI and marketing effectiveness.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=500&q=80',
    alt: 'digital marketing in Thailand',
  },
  {
    icon: Zap,
    title: 'Affordable Pricing',
    description: 'Cost-effective digital marketing in Thailand solutions designed to deliver maximum value for startups, SMEs, and enterprise businesses.',
    img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?fit=crop&w=500&q=80',
    alt: 'digital marketing services in Thailand',
  },
  {
    icon: Target,
    title: 'Customised Strategy',
    description: 'Every business is unique — we create customized digital marketing strategy plans tailored to industry trends and business objectives.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?fit=crop&w=500&q=80',
    alt: 'digital marketing strategy in Thailand',
  },
  {
    icon: Users,
    title: 'Expert Marketing Team',
    description: 'Experienced professionals specializing in SEO, PPC, content marketing, and social media to help businesses achieve long-term success online.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=500&q=80',
    alt: 'digital marketing agency in Thailand',
  },
];

const industries = [
  {
    title: 'Real Estate',
    description: 'Generate high-quality leads and maximize property visibility through result-driven digital marketing services and SEO.',
    icon: Building2,
    alt: 'digital marketing services',
    details: 'As a trusted digital marketing agency in Thailand, we help real estate businesses generate high-quality leads and maximize property visibility through SEO, PPC, and customized digital marketing strategy solutions.',
  },
  {
    title: 'Healthcare',
    description: 'Patient-centric campaigns and local SEO to improve visibility and patient engagement.',
    icon: HeartPulse,
    alt: 'digital marketing in Thailand',
    details: 'Our digital marketing in Thailand solutions for healthcare businesses focus on patient-centric campaigns, local SEO, and trust-building content marketing strategies.',
  },
  {
    title: 'E-commerce',
    description: 'Boost sales and conversions through data-driven digital marketing services.',
    icon: ShoppingCart,
    alt: 'digital marketing company in Thailand',
    details: 'Our digital marketing company in Thailand helps eCommerce brands increase sales, improve customer retention, and drive conversions using data-driven digital marketing services.',
  },
  {
    title: 'Education',
    description: 'Attract students through SEO, social media campaigns, and performance-driven strategies.',
    icon: GraduationCap,
    alt: 'digital agency in Thailand',
    details: 'As a leading digital agency in Thailand, we help educational institutions attract the right students through SEO, social media campaigns, and performance-driven digital marketing Thailand strategies.',
  },
  {
    title: 'Hospitality',
    description: 'Strengthen online presence and increase bookings through content and reputation management.',
    icon: Hotel,
    alt: 'digital marketing agency in Thailand',
    details: 'We provide customized digital marketing services for hotels and hospitality businesses to strengthen online presence and increase bookings through content marketing and reputation management.',
  },
  {
    title: 'Startups',
    description: 'Growth-focused digital marketing strategies to scale faster in competitive markets.',
    icon: Rocket,
    alt: 'digital marketing strategy',
    details: 'Our growth-focused digital marketing strategy solutions help startups establish a strong online presence, attract customers, and scale faster with innovative digital marketing Thailand campaigns.',
  },
  {
    title: 'Finance & Banking',
    description: 'Trust-building campaigns and high-converting digital marketing services.',
    icon: Landmark,
    alt: 'digital marketing company in Thailand',
    details: 'As a professional digital marketing company in Thailand, we create trust-building campaigns, SEO strategies, and high-converting digital marketing services for finance and banking institutions.',
  },
  {
    title: 'Travel & Tourism',
    description: 'Attract travelers and increase bookings through targeted campaigns and SEO.',
    icon: Compass,
    alt: 'digital marketing agency in Thailand',
    details: 'Our digital marketing agency in Thailand helps travel and tourism businesses attract more travelers and increase bookings with customized digital marketing strategy campaigns and SEO.',
  },
  {
    title: 'IT & Software',
    description: 'Boost lead generation and brand authority through advanced digital marketing solutions.',
    icon: Cpu,
    alt: 'digital marketing in Thailand',
    details: 'We help IT and software companies boost lead generation, improve brand authority, and grow online visibility through advanced digital marketing solutions in Thailand.',
  },
];

const tabs = [
  {
    title: '1. Expand Your Market Reach',
    content: 'A trusted digital marketing agency in Thailand helps businesses expand reach with targeted digital marketing strategies. Our digital marketing company in Thailand provides scalable services to attract local and global customers across all of Thailand.',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?fit=crop&w=600&q=80',
  },
  {
    title: '2. Boost Online Visibility',
    content: 'Our digital marketing in Thailand solutions improve rankings, traffic, and brand visibility through advanced campaigns. We help businesses dominate search engines and social media platforms across the Thai market.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?fit=crop&w=600&q=80',
  },
  {
    title: '3. Drive More Leads & Sales',
    content: 'Our digital marketing services help businesses generate leads, improve conversions, and increase sales through SEO, PPC, and social media marketing. We create result-driven campaigns for measurable growth.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=600&q=80',
  },
  {
    title: '4. Cost-Effective Marketing',
    content: 'Digital marketing is a cost-effective way to improve online growth and ROI. Our digital marketing agency in Thailand provides affordable services for startups, SMEs, and enterprises focused on long-term business success.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?fit=crop&w=600&q=80',
  },
  {
    title: '5. Outperform Your Competition',
    content: 'A professional digital marketing agency in Thailand helps businesses stay ahead with innovative strategies, SEO, and branding campaigns focused on performance-driven competitive growth in the Thailand market.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?fit=crop&w=600&q=80',
  },
  {
    title: '6. Boost Customer Engagement',
    content: 'Our digital agency in Thailand creates engaging digital marketing campaigns that improve customer interaction, audience trust, and brand awareness through SEO, content marketing, and social media strategies.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?fit=crop&w=600&q=80',
  },
  {
    title: '7. Data-Driven Strategies',
    content: 'As an experienced digital marketing company in Thailand, we use analytics and performance tracking to create result-oriented digital marketing campaigns optimised for better traffic, leads, engagement, and conversions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=600&q=80',
  },
];

const processSteps = [
  { step: '01', title: 'Industry & Market Research', description: 'We analyze your industry, target audience, and competitors to identify key opportunities for digital growth.' },
  { step: '02', title: 'Competitive Analysis & Insights', description: 'Deep competitor analysis helps understand market trends, customer behaviour, and successful strategies.' },
  { step: '03', title: 'Choosing the Right Services', description: 'Based on analysis, we recommend suitable services: SEO, SMO, SMM, SEM for your business.' },
  { step: '04', title: 'Custom Strategy Development', description: 'Goal-oriented strategy including content planning, ad targeting, keyword research, and benchmarks.' },
  { step: '05', title: 'Execution & Implementation', description: 'Expert team executes the strategy across various digital platforms with precision.' },
  { step: '06', title: 'Performance Tracking & Optimisation', description: 'Continuously monitor campaign performance and optimize based on insights for better results.' },
  { step: '07', title: 'Reporting & Growth Recommendations', description: 'Detailed performance reports showcasing impact and suggestions for long-term success.' },
];

const testimonials = [
  { name: 'Anan Chaiyaporn', feedback: 'Li-Mat Soft Solutions is the best digital marketing agency in Thailand for business growth. Their digital marketing services improved our website traffic and helped us generate quality leads across Thailand. Highly recommended digital marketing company in Thailand.', stars: 5 },
  { name: 'Nattaya Wongsa', feedback: 'We were searching for a reliable digital agency in Thailand and Li-Mat Soft Solutions exceeded our expectations. Their digital marketing strategy helped our brand reach more customers online and increased conversions quickly.', stars: 5 },
  { name: 'Kritsada Boonmee', feedback: 'Professional digital marketing services with excellent support. This digital marketing agency in Thailand team helped our company improve SEO rankings, social media engagement, and online visibility.', stars: 5 },
  { name: 'Supansa Rattanakul', feedback: 'Li-Mat Soft Solutions is a trusted digital marketing company in Thailand. Their team created a powerful digital marketing strategy for our business and delivered measurable results within months.', stars: 5 },
  { name: 'Thanawat Srisuk', feedback: 'One of the most result-driven digital marketing agency in Thailand companies we have worked with. Their digital marketing services helped our business grow faster in the competitive Thailand market.', stars: 5 },
  { name: 'Pimchanok Kittipong', feedback: 'Excellent experience with this digital agency in Thailand. Li-Mat Soft Solutions provided complete digital marketing solutions including SEO, paid ads, and branding strategies that improved our online presence.', stars: 5 },
];

const faqs = [
  { q: 'What makes Li-Mat Soft Solutions a leading digital marketing agency in Thailand?', a: 'Li-Mat Soft Solutions is a trusted digital marketing agency in Thailand offering result-driven digital marketing services for businesses looking to improve online visibility, generate leads, and increase sales. As a professional digital marketing company in Thailand and experienced digital agency in Thailand, we create customized digital marketing strategy solutions tailored to every business.' },
  { q: 'What digital marketing services do you provide in Thailand?', a: 'Our digital marketing services include SEO, social media marketing, PPC advertising, website development, branding, content marketing, and performance marketing. As a full-service digital marketing company in Thailand, our digital marketing Thailand solutions are designed to help businesses achieve long-term online growth.' },
  { q: 'Why is digital marketing important for businesses in Thailand?', a: 'Digital marketing helps businesses in Thailand reach targeted customers online, improve brand awareness, and increase conversions. A strong digital marketing strategy from an experienced digital marketing agency in Thailand can help businesses stay competitive in the fast-growing digital market.' },
  { q: 'How can a digital marketing strategy improve business growth?', a: 'A customized digital marketing strategy helps businesses attract the right audience, improve search engine rankings, and generate quality leads. Our digital agency in Thailand develops data-driven digital marketing services that maximize ROI and business growth.' },
  { q: 'Why should I choose a digital marketing company in Thailand?', a: 'Choosing a local digital marketing company in Thailand gives businesses access to market-specific strategies, local SEO expertise, and targeted campaigns. Li-Mat Soft Solutions understands the Thailand market and provides effective digital marketing Thailand solutions for different industries.' },
  { q: 'Do you provide SEO services as part of your digital marketing services?', a: 'Yes, our digital marketing services include advanced SEO solutions designed to improve website rankings on Google. As a trusted digital marketing agency in Thailand, we use powerful digital marketing strategy techniques to increase organic traffic and online visibility.' },
  { q: 'Can your digital agency in Thailand help small businesses?', a: 'Absolutely. Our digital agency in Thailand works with startups, local businesses, and large companies by providing affordable digital marketing services and customized digital marketing strategy plans that match different business goals and budgets.' },
  { q: 'How long does digital marketing take to show results?', a: 'Digital marketing results depend on the competition, industry, and strategy used. Most businesses start seeing improvements within a few months. Our digital marketing company in Thailand focuses on long-term growth through effective digital marketing services and performance-based campaigns.' },
  { q: 'What industries do you serve in Thailand?', a: 'Our digital marketing Thailand solutions support industries including real estate, healthcare, education, eCommerce, hospitality, technology, and local businesses. As a professional digital marketing agency in Thailand, we create industry-specific digital marketing strategy plans for maximum growth.' },
  { q: 'How do I get started with your digital marketing services?', a: 'You can contact Li-Mat Soft Solutions to discuss your business goals and marketing needs. Our team will create a customized digital marketing strategy and recommend the best digital marketing services to help your business grow online in Thailand.' },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatBadge({ icon: Icon, value, label, color }: { icon: React.ElementType; value: string; label: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-1 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-4 border border-white/20"
    >
      <Icon className={`w-6 h-6 ${color}`} />
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-red-100 text-center leading-tight">{label}</span>
    </motion.div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" />
      ))}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ThailandDigitalMarketingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  return (
    <>
      <title>Best Digital Marketing Services in Thailand | 2026</title>
      <meta name="description" content="Grow your business with expert digital marketing services in Thailand. Our digital marketing agency in Thailand delivers best digital marketing services." />
      <meta name="keywords" content="digital marketing in Thailand, digital marketing services, digital marketing, digital marketing strategy, digital marketing agency in Thailand, digital agency in Thailand, digital marketing company in Thailand" />
      <link rel="canonical" href="https://www.limatsoftsolutions.co.in/thailand/digital-marketing-services-in-thailand" />

      <div className="min-h-screen bg-white font-sans">
        <Header />

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="relative min-h-[95vh] flex items-center overflow-hidden pt-20">
          {/* Bangkok/Thailand background */}
          <div className="absolute inset-0 bg-cover bg-center scale-105" style={{ backgroundImage: `url(${HERO_IMG})` }} />
          {/* Split overlay — strong left, transparent right so temple is visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a0e]/93 via-[#6b1020]/78 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

          {/* Gold glow top-left */}
          <div className="absolute top-20 left-0 w-80 h-80 bg-[#D4A017]/12 rounded-full blur-3xl pointer-events-none" />
          {/* Thai-inspired decorative rings */}
          <div className="absolute top-12 right-16 w-72 h-72 rounded-full border border-[#D4A017]/25 pointer-events-none" />
          <div className="absolute top-32 right-32 w-44 h-44 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute bottom-28 right-8 w-52 h-52 rounded-full bg-[#D4A017]/6 blur-3xl pointer-events-none" />

          <div className="relative z-10 w-full container mx-auto px-6 lg:px-12 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* ── Left: Content ── */}
              <div>
                {/* Country pill */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2.5 bg-[#D4A017]/15 border border-[#D4A017]/50 rounded-full px-5 py-2 mb-7 backdrop-blur-sm"
                >
                  <span className="text-2xl">🇹🇭</span>
                  <span className="text-[#D4A017] text-sm font-bold tracking-widest uppercase">Thailand</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] animate-pulse" />
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className="text-4xl md:text-5xl xl:text-[3.5rem] font-extrabold text-white leading-[1.12] mb-6"
                >
                  Best{' '}
                  <span style={{ background: 'linear-gradient(135deg, #D4A017 0%, #f5c842 50%, #D4A017 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Digital Marketing
                  </span>
                  <br />
                  <span className="text-white">Services in Thailand</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-red-100/90 text-lg leading-relaxed mb-8 max-w-xl"
                >
                  Best digital marketing services in Thailand by Li-Mat Soft Solutions help businesses grow online with result-driven digital marketing strategy solutions. As a trusted digital marketing agency in Thailand, we deliver innovative services tailored for business success.
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap gap-4 mb-10"
                >
                  <a href="#contact" className="group inline-flex items-center gap-2.5 bg-[#D4A017] hover:bg-[#b8891a] text-white font-bold px-8 py-3.5 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4A017]/40 hover:-translate-y-1">
                    <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Get Free Consultation
                  </a>
                  <a href="#services" className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-8 py-3.5 rounded-2xl transition-all duration-300 backdrop-blur-md hover:-translate-y-1">
                    Explore Services <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                >
                  <StatBadge icon={Award}    value="10+"  label="Years Experience"     color="text-[#D4A017]"   />
                  <StatBadge icon={Users}    value="300+" label="Domestic Clients"      color="text-emerald-400" />
                  <StatBadge icon={Globe}    value="50+"  label="International Clients" color="text-cyan-300"    />
                  <StatBadge icon={BarChart} value="100+" label="Local Clients"         color="text-pink-400"    />
                </motion.div>
              </div>

              {/* ── Right: Image card ── */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 0.25 }}
                className="hidden lg:flex flex-col gap-4"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?fit=crop&w=750&q=90"
                    alt="Bangkok Thailand — digital marketing agency in Thailand"
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5">
                    <span className="text-2xl">🛕</span>
                    <div>
                      <p className="text-white font-bold text-sm">Bangkok, Thailand</p>
                      <p className="text-red-200 text-xs">450+ businesses served nationwide</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-[#D4A017] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    🇹🇭 #1 Ranked Agency
                  </div>
                </div>

                {/* KPI row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { emoji: '📈', label: 'Traffic Growth',  value: '+310%' },
                    { emoji: '🎯', label: 'Lead Generation', value: '+175%' },
                    { emoji: '💰', label: 'ROI Improvement', value: '+90%'  },
                  ].map((kpi, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex flex-col items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-4 px-2"
                    >
                      <span className="text-xl">{kpi.emoji}</span>
                      <span className="text-[#D4A017] font-extrabold text-xl">{kpi.value}</span>
                      <span className="text-red-200 text-[10px] text-center leading-tight">{kpi.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path d="M0 45 C180 90 360 0 540 45 C720 90 900 10 1080 45 C1260 80 1350 20 1440 45 L1440 90 L0 90 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* ── INTRO ────────────────────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-10 bg-[#D4A017] rounded-full" />
                  <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">About Us in Thailand</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-6 leading-tight">
                  Your Trusted Digital Marketing Partner in Thailand
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Best Digital marketing services in Thailand by Li-Mat Soft Solutions help businesses grow online with result-driven digital marketing strategy solutions. As a trusted digital marketing agency in Thailand and digital marketing company in Thailand, we deliver innovative digital marketing services tailored for business success.
                  </p>
                  <p>
                    Among the best digital marketing agencies in Thailand, Li-Mat Soft Solutions are designed to help businesses grow with innovative and result-driven strategies. As a leading digital marketing company in Thailand, we provide advanced digital marketing services using data-driven insights and modern tools to improve online visibility, engagement, and ROI.
                  </p>
                  <p>
                    Our comprehensive digital marketing strategy solutions are tailored to transform your business and drive long-term success across Thailand.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { label: '10+ Years Experience',      color: 'bg-[#2D2A4A]' },
                    { label: '300+ Domestic Clients',     color: 'bg-[#D4A017]'  },
                    { label: '50+ International Clients', color: 'bg-[#2E7D32]'  },
                    { label: '100+ Local Clients',        color: 'bg-[#A51931]'  },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0`} />
                      <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1563492065599-3520f775eeed?fit=crop&w=700&q=80"
                    alt="Wat Phra Kaew Bangkok Thailand digital marketing"
                    className="w-full h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A4A]/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 shadow-xl">
                    <div className="flex -space-x-2">
                      {['🇹🇭', '🛕', '📈', '🚀'].map((em, i) => (
                        <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A51931] to-[#D4A017] flex items-center justify-center text-lg border-2 border-white">
                          {em}
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-[#2D2A4A] text-sm">Trusted in Thailand</p>
                      <p className="text-xs text-gray-500">450+ businesses served across Thailand</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#D4A017]/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#A51931]/10 rounded-full blur-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────────────────────── */}
        <section id="services" className="py-20 bg-gradient-to-br from-[#fdf6ee] to-white">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">What We Offer</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-4">Our Best Digital Marketing Services in Thailand</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Li-Mat Soft Solutions delivers innovative digital marketing services in Thailand tailored to different industries and business goals. As a leading digital marketing company in Thailand, we help brands grow online using data-driven campaigns.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 border border-gray-100 hover:border-[#D4A017]/30 flex flex-col"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img src={svc.image} alt={svc.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${svc.gradient} opacity-30 group-hover:opacity-50 transition-opacity`} />
                      <div className={`absolute top-3 left-3 w-10 h-10 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-bold text-[#2D2A4A] text-base mb-2">{svc.title}</h3>
                      <p className="text-gray-500 text-sm mb-4 flex-1 leading-relaxed">{svc.description}</p>

                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ────────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-[#1a0508] via-[#2D0A10] to-[#1a0508] text-white relative overflow-hidden">
          {/* Thai silk pattern overlay */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `repeating-linear-gradient(60deg, #D4A017 0, #D4A017 1px, transparent 0, transparent 40%)`, backgroundSize: '24px 24px' }} />

          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Businesses Choose Our Digital Marketing Agency in Thailand</h2>
              <p className="text-red-200 text-lg max-w-3xl mx-auto">
                We combine transparency, expertise, and innovation to deliver measurable digital marketing results for businesses across Thailand.
              </p>
            </motion.div>

            {/* Feature cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {whyChooseFeatures.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4A017]/50 transition-all"
                  >
                    <img src={item.img} alt={item.alt} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a0508] via-[#1a0508]/60 to-transparent" />
                    <div className="relative p-5">
                      <div className="w-10 h-10 rounded-xl bg-[#D4A017]/20 border border-[#D4A017]/30 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-[#D4A017]" />
                      </div>
                      <h3 className="font-bold text-white text-base mb-2">{item.title}</h3>
                      <p className="text-red-200 text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Industry focus mini grid */}
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-center mb-8 text-[#D4A017]">Industries We Specialise In</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: 'E-commerce', icon: ShoppingCart, alt: 'digital marketing company in Thailand' },
                  { label: 'Education',  icon: GraduationCap, alt: 'digital agency in Thailand'            },
                  { label: 'Healthcare', icon: HeartPulse, alt: 'digital marketing in Thailand'         },
                  { label: 'Real Estate',icon: Building2, alt: 'digital marketing services'           },
                  { label: 'Startups',   icon: Rocket, alt: 'digital marketing strategy'           },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D4A017]/30 transition-all cursor-default group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-[#D4A017]" />
                      </div>
                      <span className="text-xs text-red-200 text-center font-medium">{item.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── INDUSTRIES WE SERVE ──────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">Industries</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-4">Industries We Serve Across Thailand</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                As a trusted digital marketing agency in Thailand, Li-Mat Soft Solutions delivers result-driven digital marketing services and customized digital marketing strategy solutions for businesses across eCommerce, healthcare, education, real estate, hospitality, finance, travel, startups, and IT sectors.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {industries.map((industry, i) => {
                const Icon = industry.icon;
                const isOpened = openIndustry === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={`rounded-2xl border overflow-hidden shadow-sm transition-all duration-300 ${
                      isOpened 
                        ? 'border-[#D4A017] shadow-[#D4A017]/10 shadow-lg' 
                        : 'border-gray-200 hover:border-[#D4A017]/40 hover:shadow-md'
                    }`}
                  >
                    <button onClick={() => setOpenIndustry(isOpened ? null : i)} className="group w-full text-left p-6 hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                            isOpened
                              ? 'bg-[#D4A017] text-white shadow-lg shadow-[#D4A017]/30'
                              : 'bg-[#D4A017]/10 text-[#D4A017] group-hover:scale-105'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-[#2D2A4A] text-base mb-1">{industry.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{industry.description}</p>
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-[#D4A017] flex-shrink-0 mt-1 transition-transform duration-300 ${isOpened ? 'rotate-180' : ''}`} />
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

        {/* ── WHY YOU NEED DIGITAL MARKETING – TABS ─────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-[#fdf6ee] to-white">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">Business Benefits</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-4">Why Your Business Needs Digital Marketing Services</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Our digital marketing agency in Thailand helps businesses improve online visibility, generate quality leads, increase customer engagement, and maximize ROI.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                {tabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`w-full text-left px-5 py-3.5 rounded-xl transition-all duration-300 text-sm font-medium border ${activeTab === i ? 'bg-[#D4A017] text-white border-[#D4A017] shadow-lg shadow-[#D4A017]/20' : 'bg-white text-gray-700 border-gray-200 hover:border-[#D4A017]/30 hover:bg-amber-50'}`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 h-full"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img src={tabs[activeTab].image} alt={tabs[activeTab].title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#A51931]/80 to-transparent flex items-end p-6">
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

        {/* ── PROCESS TIMELINE ─────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-[#2D2A4A] via-[#1a1830] to-[#0d0b1a] text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4A017]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#A51931]/5 rounded-full blur-3xl" />

          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">Our Process</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Digital Marketing Service Process</h2>
              <p className="text-purple-200 text-lg max-w-3xl mx-auto">A structured and data-driven approach to help businesses grow online.</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4A017] via-[#D4A017]/50 to-transparent hidden md:block" />
                <div className="space-y-6">
                  {processSteps.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A017] to-[#b8891a] flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-[#D4A017]/30 z-10">
                        {item.step}
                      </div>
                      <div className="flex-1 bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/12 hover:border-[#D4A017]/30 transition-all">
                        <h3 className="font-bold text-white text-base mb-1.5">{item.title}</h3>
                        <p className="text-purple-200 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-red-50 to-white">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">Client Stories</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-4">Client Success Stories</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">We take pride in the success of our clients across Thailand.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-[#D4A017]/30 transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A51931] to-[#D4A017] flex items-center justify-center text-white font-bold text-lg">
                      {t.name.charAt(0)}
                    </div>
                    <img
                      src="https://www.limatsoftsolutions.co.in/assets/assets/images/google-review-icon.png"
                      alt="Google Review"
                      className="h-8 object-contain"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  <StarRating count={t.stars} />
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1">"{t.feedback}"</p>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="font-bold text-[#2D2A4A] text-sm">— {t.name}</p>
                    <p className="text-xs text-gray-400">Verified Client · Thailand 🇹🇭</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-12 bg-[#D4A017]" />
                <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-wider">FAQs</span>
                <div className="h-px w-12 bg-[#D4A017]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2A4A] mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600 text-lg">Everything you need to know about our digital marketing services in Thailand.</p>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:border-[#D4A017]/40 transition-colors"
                >
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                    <h3 className="font-semibold text-[#2D2A4A] text-sm leading-relaxed">{faq.q}</h3>
                    <ChevronDown className={`w-5 h-5 text-[#D4A017] flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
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

        {/* ── CTA BANNER ───────────────────────────────────────────────── */}
        <section id="contact" className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#A51931] via-[#7a1020] to-[#2D2A4A]" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1508009603885-50cf7c579365?fit=crop&w=1600&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute top-8 right-8 text-8xl opacity-10">🇹🇭</div>
          <div className="absolute bottom-8 left-8 w-32 h-32 rounded-full border-4 border-[#D4A017]/20" />

          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex items-center justify-center gap-4 mb-8">
                <img src={logo} alt="Li-Mat Soft Solutions" className="w-16 h-16 object-contain" />
                <div className="text-left">
                  <p className="text-white font-bold text-xl">LI-MAT SOFT SOLUTIONS</p>
                  <p className="text-red-300 text-xs">Technologies Expertise Here</p>
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                Ready to Grow Your Business in{' '}
                <span className="text-[#D4A017]">Thailand?</span>
              </h2>
              <p className="text-red-200 text-lg mb-10 max-w-2xl mx-auto">
                Get in touch with our expert digital marketing team and let us build a customized strategy to grow your business across Thailand.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="tel:+918799488096" className="inline-flex items-center gap-2 bg-[#D4A017] hover:bg-[#b8891a] text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-[#D4A017]/30 hover:-translate-y-0.5">
                  <PhoneCall className="w-5 h-5" />
                  Call Us Now
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl transition-all backdrop-blur-sm">
                  Get Free Consultation <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── COMPLIANCES ──────────────────────────────────────────────── */}
        <section className="py-16 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-2xl font-bold text-[#2D2A4A] mb-2">Our Compliances</h2>
            <p className="text-gray-500 mb-10">Certified and trusted by industry leaders</p>
            <div className="flex justify-center items-center gap-8 flex-wrap">
              {[1, 2, 3, 4].map((num) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: num * 0.1 }}
                  whileHover={{ scale: 1.1, y: -6 }}
                  className="w-28 h-28 bg-white rounded-2xl shadow-md border border-gray-100 flex items-center justify-center hover:shadow-lg hover:border-[#D4A017]/30 transition-all"
                >
                  <img
                    src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`}
                    alt={`Compliance ${num}`}
                    className="max-w-full max-h-full object-contain p-4 grayscale hover:grayscale-0 transition-all duration-500"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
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
