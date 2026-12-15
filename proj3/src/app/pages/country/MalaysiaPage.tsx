import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Globe2, Smartphone, Layers, ServerCog, CloudCog, BarChartBig,
  MessagesSquare, ShieldCheck, ShieldAlert, TrendingUp, BarChart3,
  PhoneCall, Zap, Award, Users, Star, ChevronDown,
  ArrowRight, Globe, Sparkles, Check, MapPin, Building2,
  BadgeCheck, Target, Rocket, Lock, CheckCircle2,
  Factory, HeartPulse, ShoppingCart, GraduationCap, Landmark, Wheat, Truck,
  Monitor, Shield, Facebook, Twitter, Linkedin, Instagram, Youtube
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { CaseStudies } from '../../components/CaseStudies';
import { useState, useEffect } from 'react';
import logo2 from '../../../assets/images/logo2.png';

// ── Malaysia Page — Premium Design (Same as limatsolutions.com Home Page & IndianaPage) ──────
// Dark Sections:  Hero, Why Choose Us, Process, CTA
// Light Sections: About, Services, Industries, Tabs, Testimonials, FAQ, Compliances
// ─────────────────────────────────────────────────────────────────────────────

const HERO_IMG = 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=1400&q=80';

// ── Services ──────────────────────────────────────────────────────────────────
const devServices = [
  {
    icon: Globe2,
    title: 'Web Development',
    description: 'Future-ready, high-converting websites built with modern frameworks — designed to rank, perform, and grow your Malaysia business.',
    gradient: 'from-cyan-500 to-blue-600',
    link: '/malaysia/web-development-company-in-malaysia',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native & cross-platform iOS and Android apps with exceptional UI/UX — built for Malaysian businesses that demand seamless experiences.',
    gradient: 'from-blue-500 to-violet-600',
    link: '/development/mobile',
  },
  {
    icon: Layers,
    title: 'Custom Software',
    description: 'Bespoke enterprise software that automates complexity — from ERP systems to AI-powered workflows for Malaysian companies.',
    gradient: 'from-violet-500 to-purple-600',
    link: '/development',
  },
  {
    icon: ServerCog,
    title: 'API & Backend',
    description: 'Scalable, secure backend architectures and API ecosystems — the reliable engine powering your Malaysian digital products.',
    gradient: 'from-purple-500 to-fuchsia-600',
    link: '/development',
  },
  {
    icon: CloudCog,
    title: 'Cloud & DevOps',
    description: 'AWS, Azure, and GCP cloud environments with full CI/CD pipelines — elastic, secure, and always available for Malaysia enterprises.',
    gradient: 'from-emerald-500 to-teal-600',
    link: '/development',
  },
  {
    icon: BarChartBig,
    title: 'SEO & Analytics',
    description: 'Data-driven SEO strategy built to dominate Malaysia search rankings — from technical audits to authoritative link ecosystems.',
    gradient: 'from-orange-500 to-amber-500',
    link: '/malaysia/seo-company-in-malaysia',
  },
  {
    icon: MessagesSquare,
    title: 'Social Media Marketing',
    description: 'Audience-first social campaigns that build community, amplify reach, and drive measurable conversions for Malaysia brands.',
    gradient: 'from-pink-500 to-rose-600',
    link: '/malaysia/digital-marketing-services-in-malaysia',
  },
  {
    icon: ShieldAlert,
    title: 'Cyber Security',
    description: 'Enterprise-grade cybersecurity covering threat detection, compliance, and zero-trust architecture for Malaysian businesses.',
    gradient: 'from-red-500 to-rose-600',
    link: '/cyber-security',
  },
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyChooseFeatures = [
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 and ISO 27001-aligned security built into every solution from day one, protecting your Malaysia business data.',
  },
  {
    icon: Zap,
    title: 'Rapid Delivery',
    description: 'Agile sprints and streamlined workflows mean your Malaysia project launches 2x faster than industry standard.',
  },
  {
    icon: Target,
    title: 'Custom Strategy',
    description: 'Solutions built around Malaysian market conditions, industry trends, and your unique business growth goals.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Senior-level developers and certified marketers with 10+ years of deep enterprise market experience.',
  },
];

// ── Industries ────────────────────────────────────────────────────────────────
const industries = [
  {
    title: 'Manufacturing',
    description: 'Digital solutions powering Malaysia\'s manufacturing and industrial sectors with automation.',
    icon: Factory,
    details: 'We help Malaysian manufacturers in Selangor, Johor, and Penang improve operational efficiency through custom ERP systems, IoT automation, and analytics.',
  },
  {
    title: 'Healthcare',
    description: 'Secure, modern software and patient-focused digital marketing for Malaysia medical providers.',
    icon: HeartPulse,
    details: 'Our secure clinic management platforms help Malaysian healthcare clinics and wellness centers manage patients, improve reputation, and drive search visibility.',
  },
  {
    title: 'Real Estate',
    description: 'Maximize property visibility in Kuala Lumpur and Selangor with high-converting SEO.',
    icon: Building2,
    details: 'We help Malaysian real estate agencies and property developers generate high-quality buyer leads through advanced local SEO and targeted Google and Meta campaigns.',
  },
  {
    title: 'E-commerce',
    description: 'Boost online sales in Malaysia with FPX-integrated custom stores and performance marketing.',
    icon: ShoppingCart,
    details: 'Our team builds high-converting e-commerce sites integrated with local gateways (FPX, GrabPay, Touch \'n Go) and runs social campaigns that scale customer acquisitions.',
  },
  {
    title: 'Education',
    description: 'Attract students across Malaysia with digital branding and lead generation.',
    icon: GraduationCap,
    details: 'We help Malaysian international schools, universities, and training academies improve student enrollments through targeted social media and localized SEO.',
  },
  {
    title: 'Finance & Banking',
    description: 'Secure fintech applications and growth campaigns aligned with Bank Negara Malaysia guidelines.',
    icon: Landmark,
    details: 'Our Malaysian finance marketing team designs secure fintech tools, compliant software systems, and trust-building advertising campaigns for financial institutions.',
  },
  {
    title: 'Agriculture',
    description: 'Smart tech and IoT solutions for Malaysia\'s agricultural and estate sectors.',
    icon: Wheat,
    details: 'Li-Mat Soft Solutions supports Malaysia\'s agro-businesses and palm oil estates with IoT-enabled farm monitoring platforms and digital logistics systems.',
  },
  {
    title: 'Logistics & Supply Chain',
    description: 'Streamlined supply chain software for transport hubs like Port Klang.',
    icon: Truck,
    details: 'We build custom logistics management portals and run targeted campaigns for Malaysian freight forwarders and distribution centers.',
  },
  {
    title: 'Startups',
    description: 'Launch and scale your Malaysia startup with rapid MVP development and growth SEO.',
    icon: Rocket,
    details: 'We help Malaysian tech startups build high-performance products and scale search presence rapidly to capture immediate market share.',
  },
];

// ── Business Benefit Tabs ─────────────────────────────────────────────────────
const tabs = [
  {
    title: '1. Expand Your Malaysia Market',
    content: 'Li-Mat Soft Solutions helps Malaysian businesses expand their digital reach with targeted technology and marketing strategies. Our software and digital marketing team in Malaysia provides scalable solutions to attract both local and national customers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop',
  },
  {
    title: '2. Boost Online Visibility',
    content: 'Our Malaysia SEO and digital marketing team improves search rankings, organic traffic, and brand visibility through advanced local and national campaigns. We help Malaysia businesses dominate search engines and social media platforms.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=350&fit=crop',
  },
  {
    title: '3. Drive More Leads & Sales',
    content: 'Our software and marketing services help Malaysian companies generate high-quality inquiries and conversion rates. We design campaigns to convert Malaysian prospects into repeat buyers.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
  {
    title: '4. Secure Your Business',
    content: 'Malaysian enterprises face growing cyber threat vectors. Our certified cybersecurity experts offer penetration testing, cloud security hardening, and vulnerability audits to safeguard your business assets.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&fit=crop',
  },
  {
    title: '5. Outperform Competition',
    content: 'Our technology agency in Malaysia gives you the competitive edge with scalable custom frameworks, intelligent marketing automation, and local marketing strategies that outperform competitors.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=350&fit=crop',
  },
  {
    title: '6. Scale with Confidence',
    content: 'Our cloud-native solutions are built to grow alongside your Malaysia business. We ensure robust page performance and uptime even during heavy local traffic spikes or campaigns.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=350&fit=crop',
  },
  {
    title: '7. Data-Driven Decisions',
    content: 'We set up comprehensive tracking (GA4, custom funnels, local conversions) so that every business decision is backed by metrics, maximizing digital return on investment.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
];

// ── Process Steps ─────────────────────────────────────────────────────────────
const processSteps = [
  { step: '01', title: 'Discovery & Strategy', description: 'We analyze your Malaysian business goals, target audience, and tech stack to design a precision technology and growth roadmap.' },
  { step: '02', title: 'Competitive Analysis', description: 'We conduct in-depth analysis of your Malaysian market competitors to uncover unique positioning and acquisition loops.' },
  { step: '03', title: 'Choosing Right Services', description: 'We align on the most suitable custom software development, digital marketing, or cybersecurity strategies for your budget.' },
  { step: '04', title: 'Custom Solution Development', description: 'We design and build tailored technology and marketing solutions based on your Malaysian business goals and audience behaviour.' },
  { step: '05', title: 'Execution & Implementation', description: 'We deploy your projects with clean zero-downtime integration and launch local campaigns with absolute precision.' },
  { step: '06', title: 'Performance Tracking', description: 'We continuously refine software and marketing campaigns to boost Malaysia traffic, engagement, and overall business ROI.' },
  { step: '07', title: 'Reporting & Strategy Scaling', description: 'We deliver comprehensive dashboards and scaling strategies to support your Malaysian business over the long run.' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Ahmad Rafiq', role: 'CEO, KL Tech', feedback: 'Outstanding communication and execution. Li-Mat Soft Solutions delivered a web platform that transformed our workflow and customer engagement in Malaysia. Highly responsive team!', stars: 5 },
  { name: 'Sarah Tan', role: 'Director, Zenith Group', feedback: 'The digital marketing strategies delivered exceptional results for our Penang operations. We saw a marked improvement in visibility, customer reach, and B2B engagement.', stars: 5 },
  { name: 'Muhammad Yusuf', role: 'Operations Manager, AgroHarvest', feedback: 'Their custom plantation tracking software modernization has completely transformed our business operations. The technical guidance from Li-Mat was outstanding.', stars: 5 },
  { name: 'Vanessa Lim', role: 'Founder, KL Eshop', feedback: 'Our custom e-commerce solution is blazing fast and handles thousands of GrabPay/FPX transactions without a hitch. Outstanding support!', stars: 5 },
  { name: 'Kumar Subramaniam', role: 'Marketing Head, SmartLogistics', feedback: 'Our local search presence in Selangor has tripled. We now consistently capture high-intent inquiries from logistics partners across Southeast Asia.', stars: 5 },
  { name: 'Nurul Huda', role: 'COO, MedCare Clinics', feedback: 'Li-Mat built a secure patient platform and managed our local search campaigns. They are highly professional and focused on real results.', stars: 5 },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'What services does Li-Mat Soft Solutions offer in Malaysia?', a: 'We provide end-to-end software development, digital marketing, and cybersecurity in Malaysia — covering web development, mobile apps, custom software, SEO, paid advertising, network security, cloud infrastructure, and compliance audits.' },
  { q: 'How long does a typical software project take in Malaysia?', a: 'Simple web designs usually take 4–8 weeks. Custom corporate software or complex API integrations can take 3–6 months. We outline clear timelines after the initial discovery phase.' },
  { q: 'Can you help Malaysian small businesses and SMEs?', a: 'Absolutely. We serve Malaysian SMEs and growing businesses with flexible and scalable packages tailored to the Malaysian business landscape.' },
  { q: 'What cybersecurity services do you provide in Malaysia?', a: 'We perform vulnerability assessments, security threat monitoring, penetration testing, compliance gap analysis, and security hardening for networks and cloud workloads.' },
  { q: 'Do you offer digital marketing services in Malaysia?', a: 'Yes. Our local digital marketing specialists offer SEO, Social Media Marketing, PPC Ads (Google & Meta), Content Writing, and analytical integrations.' },
  { q: 'Why choose Li-Mat Soft Solutions for Malaysia businesses?', a: 'We bring over 10 years of deep enterprise IT expertise, certified developer talent, secure delivery frameworks, and 24/7 client support to ensure your business scaling success.' },
  { q: 'Do you offer ongoing support after project launch?', a: 'Yes — every contract includes post-deployment monitoring, security patch applications, and performance tuning to keep your systems running at peak.' },
  { q: 'What industries do you serve in Malaysia?', a: 'We serve a wide range of Malaysia industries including Manufacturing, Healthcare, Real Estate, E-commerce, Education, Financial Services, Agriculture, Logistics, and Startups.' },
  { q: 'Can Li-Mat help Malaysian companies with compliance?', a: 'Yes. We assist businesses with security frameworks, ISO 27001 readiness, and data governance practices to align with industry regulatory requirements.' },
  { q: 'How do I get started with Li-Mat Soft Solutions in Malaysia?', a: 'Simply schedule a free strategy session with our Malaysia team. We will analyze your goals, technology architecture, and search markets, and outline a tailored roadmap.' },
];

// ── StarRating ────────────────────────────────────────────────────────────────
function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function MalaysiaPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Software Development & Digital Marketing Agency | Malaysia | Li-Mat Soft Solutions';
  }, []);

  return (
    <>
      {/* ── SEO Meta ─────────────────────────────────────────────────── */}
      <title>Software Development & Digital Marketing Agency | Malaysia | Li-Mat Soft Solutions</title>
      <meta name="description" content="Li-Mat Soft Solutions is Malaysia's leading software development, digital marketing, and cybersecurity agency. Get expert services tailored for Malaysia businesses." />
      <meta name="keywords" content="software development Malaysia, digital marketing agency Malaysia, web development Malaysia, SEO Malaysia, IT company Malaysia, app development Malaysia" />
      <link rel="canonical" href="https://www.limatsoftsolutions.com/Malaysia" />

      <div className="min-h-screen bg-white font-sans">
        <Header />

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1: HERO  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          {/* Animated mesh gradient background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full" style={{
              backgroundImage: 'linear-gradient(rgba(6, 255, 165, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)',
              backgroundSize: '60px 60px'
            }} />
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
                style={{ left: `${5 + (i * 4.7) % 90}%`, top: `${5 + (i * 7.3) % 90}%` }}
                animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: (i % 5) * 0.4 }}
              />
            ))}
          </div>

          {/* Background image */}
          <div className="absolute inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: `url(${HERO_IMG})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/90 via-[#1a1a24]/75 to-[#0a0a0f]/60" />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 xl:px-16 pt-28 pb-12 md:pb-16">
            {/* Social media icons below header */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5 }}
              className="flex justify-end items-center gap-4 mb-8"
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
                      className={`w-9 h-9 rounded-full ${item.bgClass} ${item.textClass} flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>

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
                  className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6 tracking-tight"
                >
                  <span className="text-white">Best </span>
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Software & Digital</span>
                  {' '}
                  <span className="text-white">Services in Malaysia</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
                >
                  Li-Mat Soft Solutions is Malaysia's trusted technology partner delivering next-generation software development, performance-driven digital marketing, and enterprise cybersecurity.
                </motion.p>

                {/* CTA buttons */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4 mb-12">
                  <a href="#contact" className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-1 overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2.5">
                      <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Get Free Consultation
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a href="#services" className="group inline-flex items-center gap-2.5 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1">
                    Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <Link to="/packages" className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-fuchsia-500/40 hover:-translate-y-1 overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-yellow-300" />
                      Digital Marketing Packages
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.div>

                {/* Stats row */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: Award, value: '10+', label: 'Years Experience', color: 'from-cyan-400 to-blue-500' },
                    { icon: Users, value: '150+', label: 'Malaysia Clients', color: 'from-blue-400 to-indigo-500' },
                    { icon: Globe, value: '200+', label: 'Projects Delivered', color: 'from-indigo-400 to-purple-500' },
                    { icon: BarChart3, value: '98%', label: 'Success Rate', color: 'from-purple-400 to-pink-500' },
                  ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`} />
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
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm" />
                    <img
                      src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=750&q=90"
                      alt="Kuala Lumpur skyline — software development in Malaysia"
                      className="relative z-10 w-full h-80 object-cover rounded-2xl opacity-90"
                    />
                  </div>
                  <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }} className="absolute -top-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl shadow-cyan-500/20 backdrop-blur-md z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Malaysia Office</div>
                        <div className="text-cyan-400 font-semibold">Kuala Lumpur</div>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-purple-500/30 shadow-xl shadow-purple-500/20 backdrop-blur-md z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Client Growth</div>
                        <div className="text-purple-400 font-semibold">+280% Avg ROI</div>
                      </div>
                    </div>
                  </motion.div>
                  <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl" />
                  <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl" />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-8">
                  {[
                    { icon: Monitor, label: 'Software Delivered', value: '200+' },
                    { icon: TrendingUp, label: 'Lead Generation', value: '+250%' },
                    { icon: Shield, label: 'Security Audits', value: '100+' },
                  ].map((kpi, i) => {
                    const Icon = kpi.icon;
                    return (
                      <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl py-4 px-2 hover:border-cyan-500/30 transition-all">
                        <Icon className="w-5 h-5 text-cyan-400 mb-1" />
                        <span className="text-cyan-400 font-bold text-lg">{kpi.value}</span>
                        <span className="text-gray-400 text-[10px] text-center leading-tight">{kpi.label}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2: ABOUT  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 text-sm font-semibold">About Our Malaysia Practice</span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  Your Trusted{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology & Growth Partner</span>
                  {' '}in Malaysia
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>Li-Mat Soft Solutions is Malaysia's premier technology agency providing result-oriented software development, digital marketing, and cybersecurity solutions for businesses of all sizes. Our Malaysia team focuses on helping businesses improve performance, leads, security, and customer engagement.</p>
                  <p>As an experienced Malaysia technology partner, we create customised solutions designed for long-term growth and measurable ROI — combining modern software architecture, strategic digital marketing, and enterprise-grade security.</p>
                  <p>Businesses across Malaysia choose Li-Mat Soft Solutions because we bring SEO, branding, custom software, cloud infrastructure, and cybersecurity expertise under one roof — delivering a fully integrated approach to digital transformation.</p>
                </div>

                {/* Stats badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { label: '10+ Years Experience', color: 'from-cyan-500 to-blue-600' },
                    { label: '150+ Malaysia Clients', color: 'from-blue-500 to-indigo-600' },
                    { label: '98% Client Retention', color: 'from-indigo-500 to-purple-600' },
                    { label: 'SOC 2 & ISO 27001 Ready', color: 'from-purple-500 to-pink-600' },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity`} />
                      <div className={`relative bg-gradient-to-r ${item.color} text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform text-sm font-semibold`}>
                        <Check className="w-4 h-4" />
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative h-full flex flex-col">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 flex-1 min-h-[480px]">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=1200&q=90"
                    alt="Malaysia business team — software development"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-blue-900/20 to-transparent z-10" />
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 shadow-xl border border-blue-100 z-20">
                    <div className="flex -space-x-2">
                      {[Globe, Monitor, TrendingUp, Rocket].map((Icon, i) => (
                        <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center border-2 border-white shadow-md">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Trusted Across Malaysia</p>
                      <p className="text-xs text-gray-500">150+ Malaysian businesses served & growing</p>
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
        <section id="services" className="relative py-12 md:py-16 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">What We Offer</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Our Best <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology Services</span> in Malaysia
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Li-Mat Soft Solutions delivers innovative software, marketing, and cybersecurity services in Malaysia tailored to different industries and business goals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {devServices.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <Link key={i} to={svc.link} className="no-underline">
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 h-full cursor-pointer hover:translate-y-[-4px]"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${svc.gradient} rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{svc.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{svc.description}</p>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 4: WHY CHOOSE US  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl" />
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
                Why Malaysia Businesses Choose{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Li-Mat Soft Solutions</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">We combine transparency, expertise, and innovation to deliver measurable technology and marketing results for Malaysia businesses of all sizes.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {whyChooseFeatures.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="group bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm hover:translate-y-[-4px] hover:shadow-xl hover:shadow-cyan-500/10"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 5: INDUSTRIES  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Globe className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">Industries We Serve</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Tailored Solutions for <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Diverse Industries</span> in Malaysia
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">We serve a wide range of Malaysia industries with customized software, web portals, digital branding, and cybersecurity protocols.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, i) => {
                const Icon = ind.icon;
                const isOpen = openIndustry === i;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <button onClick={() => setOpenIndustry(isOpen ? null : i)} className="w-full text-left p-6 flex items-center gap-4 hover:bg-gray-100 transition-colors">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg">{ind.title}</h4>
                        <p className="text-gray-500 text-xs mt-1 leading-tight">{ind.description}</p>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                          <div className="px-6 pb-6 pt-2 border-t border-gray-200/50 bg-white">
                            <p className="text-gray-600 text-sm leading-relaxed">{ind.details}</p>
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
            SECTION 6: BUSINESS BENEFIT TABS  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white border-t border-b border-gray-100">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Target className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">Business Benefits</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                How Li-Mat Soft Solutions <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Scales Your Business</span> in Malaysia
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">We build long-term value, increase conversions, and secure your systems with fully integrated technological execution.</p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Tab names (Left) */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                {tabs.map((tab, idx) => (
                  <button key={idx} onClick={() => setActiveTab(idx)}
                    className={`w-full text-left px-5 py-4 rounded-xl font-semibold border transition-all text-sm flex items-center justify-between ${activeTab === idx ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/20' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'}`}
                  >
                    <span>{tab.title}</span>
                    <ArrowRight className={`w-4 h-4 transition-transform ${activeTab === idx ? 'translate-x-1' : 'opacity-0'}`} />
                  </button>
                ))}
              </div>

              {/* Tab content (Right) */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-gray-200 flex flex-col gap-6">
                <AnimatePresence mode="wait">
                  <motion.div key={activeTab} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="space-y-6">
                    <div className="relative rounded-2xl overflow-hidden shadow-md h-64 w-full">
                      <img src={tabs[activeTab].image} alt={tabs[activeTab].title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{tabs[activeTab].title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{tabs[activeTab].content}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 7: PROCESS  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-white">
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full filter blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Rocket className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">How We Work</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Our Proven <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Execution Roadmap</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">We follow a transparent, highly strategic process to take your Malaysia business digital products from idea to scalable deployment.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {processSteps.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-gray-900/60 border border-gray-800 p-6 rounded-2xl backdrop-blur-sm relative group hover:border-cyan-500/40 transition-colors"
                >
                  <div className="text-cyan-400 text-4xl font-extrabold mb-4">{item.step}</div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 8: CASE STUDIES  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <CaseStudies />

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 9: TESTIMONIALS  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">Client Stories</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Client <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">Hear from businesses we've helped grow with our Malaysia technology, marketing, and cybersecurity services.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">{t.name.charAt(0)}</div>
                    <img src="https://www.limatsoftsolutions.com/assets/assets/images/google-review-icon.png" alt="Google Review" className="h-8 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                  <StarRating count={t.stars} />
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1">"{t.feedback}"</p>
                  <div className="border-t border-blue-100 pt-3">
                    <p className="font-bold text-gray-900 text-sm">— {t.name}</p>
                    <p className="text-xs text-gray-400">{t.role} · Malaysia 🇲🇾</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 10: FAQ  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">FAQs</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
              </h2>
              <p className="text-gray-600 text-lg">Everything you need to know about our software, marketing, and cybersecurity services in Malaysia.</p>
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
            SECTION 11: CTA BANNER  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section id="contact" className="relative py-12 md:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]" />
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-8 right-8 text-8xl opacity-10">🇲🇾</div>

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
              <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">Get in touch with our expert Malaysia technology team and let us build a customised software, marketing, or cybersecurity strategy to grow your business.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a href="tel:+918799488096" className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-0.5 overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2"><PhoneCall className="w-5 h-5" /> Get Free Consultation</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <Link to="/contact" className="group inline-flex items-center justify-center gap-2 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all backdrop-blur-sm">
                  Contact Our Team <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="flex flex-col items-center gap-4 text-sm text-gray-400 text-center max-w-4xl mx-auto border-t border-white/10 pt-8">
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    <span>info@limatsoftsolutions.com</span>
                  </div>
                  <a href="tel:+918799488096" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                    <PhoneCall className="w-4 h-4 text-cyan-400" />
                    <span>India: +91 87994 88096</span>
                  </a>
                  <a href="tel:+13178326775" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                    <PhoneCall className="w-4 h-4 text-cyan-400" />
                    <span>USA: +1 317-832-6775</span>
                  </a>
                </div>
                <div className="grid md:grid-cols-2 gap-6 w-full mt-4 text-left max-w-2xl">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> India Head Office
                    </div>
                    <div className="text-white text-xs leading-relaxed">
                      227, Axisbank Building, 4th Floor, 2nd Cross Rd, Neeladri Nagar, Electronic City Phase I, Bengaluru, Karnataka 560100
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> USA Office
                    </div>
                    <div className="text-white text-xs leading-relaxed">
                      5868 E 71st St, Ste E #1443, Indianapolis, IN 46220, United States
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 12: COMPLIANCES
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-12 md:py-16 relative overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Compliances
              </h2>
              <p className="text-gray-600 text-lg">
                Certified and trusted by industry leaders
              </p>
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
                            src={`https://www.limatsoftsolutions.com/assets/images/Website/${num}.png`}
                            alt={`Compliance ${num}`}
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
    </>
  );
}
