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
import { useState } from 'react';
import logo2 from '../../../assets/images/logo2.png';

// ── Indiana Page — Premium Design (Same as limatsolutions.com Home Page) ──────
// Dark Sections:  Hero, Why Choose Us, Process, CTA
// Light Sections: About, Services, Industries, Tabs, Testimonials, FAQ, Compliances
// ─────────────────────────────────────────────────────────────────────────────

const HERO_IMG =
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?fit=crop&w=1400&q=80';

// ── Services ──────────────────────────────────────────────────────────────────
const devServices = [
  {
    icon: Globe2,
    title: 'Web Development',
    description: 'Future-ready, high-converting websites built with modern frameworks — designed to rank, perform, and grow your Indiana business.',
    gradient: 'from-cyan-500 to-blue-600',
    link: '/indiana/web-development-company-in-indiana',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native & cross-platform iOS and Android apps with exceptional UI/UX — built for Indiana businesses that demand seamless experiences.',
    gradient: 'from-blue-500 to-violet-600',
    link: '/development/mobile',
  },
  {
    icon: Layers,
    title: 'Custom Software',
    description: 'Bespoke enterprise software that automates complexity — from ERP systems to AI-powered workflows for Indiana companies.',
    gradient: 'from-violet-500 to-purple-600',
    link: '/development',
  },
  {
    icon: ServerCog,
    title: 'API & Backend',
    description: 'Scalable, secure backend architectures and API ecosystems — the reliable engine powering your Indiana digital products.',
    gradient: 'from-purple-500 to-fuchsia-600',
    link: '/development',
  },
  {
    icon: CloudCog,
    title: 'Cloud & DevOps',
    description: 'AWS, Azure, and GCP cloud environments with full CI/CD pipelines — elastic, secure, and always available for Indiana enterprises.',
    gradient: 'from-emerald-500 to-teal-600',
    link: '/development',
  },
  {
    icon: BarChartBig,
    title: 'SEO & Analytics',
    description: 'Data-driven SEO strategy built to dominate Indiana search rankings — from technical audits to authoritative link ecosystems.',
    gradient: 'from-orange-500 to-amber-500',
    link: '/indiana/seo-company-in-indiana',
  },
  {
    icon: MessagesSquare,
    title: 'Social Media Marketing',
    description: 'Audience-first social campaigns that build community, amplify reach, and drive measurable conversions for Indiana brands.',
    gradient: 'from-pink-500 to-rose-600',
    link: '/indiana/digital-marketing-services-in-indiana',
  },
  {
    icon: ShieldAlert,
    title: 'Cyber Security',
    description: 'Enterprise-grade cybersecurity covering threat detection, compliance, and zero-trust architecture for Indiana businesses.',
    gradient: 'from-red-500 to-rose-600',
    link: '/cyber-security',
  },
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyChooseFeatures = [
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 and HIPAA-aligned security built into every solution from day one, protecting your Indiana business data.',
  },
  {
    icon: Zap,
    title: 'Rapid Delivery',
    description: 'Agile sprints and streamlined workflows mean your Indiana project launches 2x faster than industry standard.',
  },
  {
    icon: Target,
    title: 'Custom Strategy',
    description: 'Solutions built around Indiana market conditions, industry trends, and your unique business growth goals.',
  },
  {
    icon: Users,
    title: 'Expert US Team',
    description: 'Senior-level developers and certified marketers with 10+ years of deep US enterprise market experience.',
  },
];

// ── Industries ────────────────────────────────────────────────────────────────
const industries = [
  {
    title: 'Manufacturing',
    description: 'Digital solutions powering Indiana\'s top manufacturing companies with automation and IoT integration.',
    icon: Factory,
    details: 'We help Indiana manufacturers improve operational efficiency through custom ERP systems, IoT automation, and data-driven digital marketing campaigns.',
  },
  {
    title: 'Healthcare',
    description: 'HIPAA-compliant software and patient-focused digital marketing for Indiana healthcare providers.',
    icon: HeartPulse,
    details: 'Our HIPAA-compliant platforms help Indiana healthcare providers manage patients, improve online reputation, and generate quality leads through targeted SEO.',
  },
  {
    title: 'Real Estate',
    description: 'Maximize Indiana property visibility with high-converting SEO and PPC campaigns.',
    icon: Building2,
    details: 'We help Indiana real estate companies generate quality property leads through advanced SEO, PPC advertising, and professional property listing platforms.',
  },
  {
    title: 'E-commerce',
    description: 'Boost Indiana online sales through custom e-commerce development and digital marketing.',
    icon: ShoppingCart,
    details: 'Our team builds high-converting Indiana e-commerce platforms and runs targeted campaigns that improve customer acquisition and retention.',
  },
  {
    title: 'Education',
    description: 'Attract students across Indiana with performance-driven digital marketing strategies.',
    icon: GraduationCap,
    details: 'We help Indiana educational institutions improve student engagement and enrollment through SEO, social media, and targeted advertising campaigns.',
  },
  {
    title: 'Finance & Banking',
    description: 'Trust-building campaigns and lead generation for Indiana\'s financial sector.',
    icon: Landmark,
    details: 'Our Indiana finance marketing team creates trust-building campaigns, secure fintech platforms, and compliance-ready software for banking and financial services.',
  },
  {
    title: 'Agriculture',
    description: 'Smart digital solutions for Indiana\'s thriving agriculture and agri-tech sector.',
    icon: Wheat,
    details: 'Li-Mat Soft Solutions supports Indiana\'s agricultural businesses with IoT-enabled farm management systems, e-commerce platforms, and digital outreach campaigns.',
  },
  {
    title: 'Logistics & Supply Chain',
    description: 'Streamlined logistics software and digital marketing for Indiana transport companies.',
    icon: Truck,
    details: 'We build custom logistics management systems and run targeted digital campaigns for Indiana\'s supply chain and transport businesses.',
  },
  {
    title: 'Startups',
    description: 'Scale your Indiana startup faster with innovative tech solutions and growth campaigns.',
    icon: Rocket,
    details: 'From MVP development to full-scale marketing campaigns, we help Indiana startups establish a strong digital presence and accelerate growth from day one.',
  },
];

// ── Business Benefit Tabs ─────────────────────────────────────────────────────
const tabs = [
  {
    title: '1. Expand Your Indiana Market',
    content: 'Li-Mat Soft Solutions helps Indiana businesses expand their digital reach with targeted technology and marketing strategies. Our software and digital marketing team in Indiana provides scalable solutions to attract both local and national customers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop',
  },
  {
    title: '2. Boost Online Visibility',
    content: 'Our Indiana SEO and digital marketing team improves search rankings, organic traffic, and brand visibility through advanced local and national campaigns. We help Indiana businesses dominate search engines and social media platforms.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=350&fit=crop',
  },
  {
    title: '3. Drive More Leads & Sales',
    content: 'Our software and marketing services help Indiana businesses generate quality leads and increase conversions through SEO, PPC, and social media marketing. We create result-driven campaigns for measurable Indiana business growth.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
  {
    title: '4. Secure Your Business',
    content: 'Indiana businesses face growing cyber threats daily. Our cybersecurity team provides 24/7 monitoring, penetration testing, SOC 2 readiness, and HIPAA compliance audits to protect your digital infrastructure and customer data.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&fit=crop',
  },
  {
    title: '5. Outperform Competition',
    content: 'Our Indiana technology agency helps businesses stay ahead of competitors with innovative software architecture, intelligent marketing automation, and data-driven strategy — built to deliver sustainable, long-term competitive advantages.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=350&fit=crop',
  },
  {
    title: '6. Scale with Confidence',
    content: 'From a solo Indiana entrepreneur to a growing enterprise, our cloud-native, modular technology solutions scale with your business. We ensure your platforms perform at peak — even during Indiana\'s highest-traffic periods.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=350&fit=crop',
  },
  {
    title: '7. Data-Driven Decisions',
    content: 'As an experienced Indiana technology partner, we use advanced analytics, GA4 tracking, and custom dashboards to make every business decision data-backed — improving traffic, conversions, and long-term ROI for your Indiana business.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
];

// ── Process Steps ─────────────────────────────────────────────────────────────
const processSteps = [
  { step: '01', title: 'Discovery & Strategy', description: 'We analyze your Indiana business goals, target audience, and tech stack to design a precision technology and growth roadmap.' },
  { step: '02', title: 'Competitive Analysis', description: 'We conduct in-depth analysis of your Indiana market and competitors to uncover growth opportunities and winning approaches.' },
  { step: '03', title: 'Choosing the Right Services', description: 'We recommend the most suitable software, marketing, or cybersecurity solutions tailored for your Indiana business objectives.' },
  { step: '04', title: 'Custom Solution Development', description: 'We design and build tailored technology and marketing solutions based on your Indiana business goals and audience behaviour.' },
  { step: '05', title: 'Execution & Implementation', description: 'We deploy your Indiana project with zero-downtime strategies and activate all marketing channels with precision and expertise.' },
  { step: '06', title: 'Performance Tracking & Optimisation', description: 'We continuously refine software and marketing campaigns to boost Indiana traffic, engagement, and overall business ROI.' },
  { step: '07', title: 'Reporting & Growth Recommendations', description: 'We provide detailed performance reports and actionable insights to support your Indiana business\'s long-term success.' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Ismail', role: 'CEO, Weblogic', feedback: 'Our experience with Li-Mat Soft Solutions has been excellent from the beginning. The team understood our requirements and delivered a solution that transformed our workflow and customer engagement. Outstanding communication throughout.', stars: 5 },
  { name: 'Samuel', role: 'Director, Spotlight PLC', feedback: 'The digital marketing strategies delivered exceptional results for our Indiana operations. We saw a marked improvement in visibility, customer reach, and engagement in a very short period. Professional, creative, and a genuine pleasure to work with.', stars: 5 },
  { name: 'Emanuel', role: 'Operations Manager, Power OT Farms', feedback: 'The final platform exceeded every expectation. The process was smooth from start to finish and the technical guidance was invaluable in helping us modernize our Indiana operations completely.', stars: 5 },
  { name: 'Nawab', role: 'Founder, VEUZ', feedback: 'Their dedication and understanding of our Indiana business needs made all the difference. Delivered on time, proactive support, and a team that genuinely cares about your success. Highly recommended for any Indiana business.', stars: 5 },
  { name: 'Rachel', role: 'Marketing Head, IndiTech', feedback: 'Li-Mat transformed our Indiana digital presence completely. Our organic traffic doubled within 3 months and the software they built reduced our operational costs significantly.', stars: 5 },
  { name: 'Marcus', role: 'COO, Midwest Logistics', feedback: 'We needed a reliable tech partner for our Indiana expansion and Li-Mat delivered beyond expectations. The custom logistics platform they built has been a game changer for our operations.', stars: 5 },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'What services does Li-Mat Soft Solutions offer in Indiana?', a: 'We provide end-to-end software development, digital marketing, and cybersecurity in Indiana — covering web development, mobile apps, custom software, SEO, paid advertising, network security, cloud infrastructure, and compliance audits.' },
  { q: 'How long does a typical Indiana software project take?', a: 'Simple websites typically take 4–8 weeks. Complex custom software or enterprise platforms range from 3–6 months. We provide a precise timeline after our discovery session with your Indiana team.' },
  { q: 'Can you help small businesses in Indiana?', a: 'Absolutely. We serve Indiana businesses of all sizes — from solo entrepreneurs to large enterprises — with scalable packages tailored to Indiana\'s specific market conditions and competitive landscape.' },
  { q: 'What cybersecurity services do you provide in Indiana?', a: 'Our cybersecurity practice covers network security, 24/7 threat monitoring, vulnerability assessments, cloud security, identity management, and full compliance audits (HIPAA, SOC 2, GDPR) for Indiana businesses.' },
  { q: 'Do you offer digital marketing services in Indiana?', a: 'Yes. Our Indiana digital marketing team provides SEO, social media marketing, Google & Meta Ads, content marketing, brand strategy, and advanced analytics to help Indiana businesses grow online.' },
  { q: 'Why choose Li-Mat Soft Solutions for Indiana businesses?', a: 'We bring 10+ years of US enterprise experience, senior-level talent, enterprise-grade security, and 24/7 support — all tailored specifically for Indiana businesses looking to grow and scale digitally.' },
  { q: 'Do you offer ongoing support after project launch in Indiana?', a: 'Yes — every Indiana engagement includes post-launch monitoring, performance optimization, and dedicated support. We treat every client as a long-term partner, not a one-off project.' },
  { q: 'What industries do you serve in Indiana?', a: 'We serve a wide range of Indiana industries including manufacturing, healthcare, real estate, e-commerce, education, finance, agriculture, logistics, and startups with customised technology and marketing solutions.' },
  { q: 'Can Li-Mat help Indiana businesses with compliance?', a: 'Yes. We specialize in HIPAA, SOC 2, and GDPR readiness assessments with detailed remediation roadmaps — helping Indiana businesses meet regulatory requirements confidently.' },
  { q: 'How do I get started with Li-Mat Soft Solutions in Indiana?', a: 'Simply contact our Indiana team for a free strategy session. We\'ll analyze your goals, technology stack, and market opportunities — completely free — and recommend the best path forward for your Indiana business.' },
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
export default function IndianaPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  return (
    <>
      {/* ── SEO Meta ─────────────────────────────────────────────────── */}
      <title>Software Development & Digital Marketing Agency | Indiana | Li-Mat Soft Solutions</title>
      <meta name="description" content="Li-Mat Soft Solutions is Indiana's leading software development, digital marketing, and cybersecurity agency. Get expert services tailored for Indiana businesses." />
      <meta name="keywords" content="software development Indiana, digital marketing agency Indiana, web development Indiana, SEO Indiana, cyber security Indiana, IT company Indiana, app development Indiana" />
      <link rel="canonical" href="https://www.limatsoftsolutions.com/Indiana" />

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
                  <span className="text-2xl">🇺🇸</span>
                  <span className="text-cyan-300 text-sm font-semibold tracking-widest uppercase">Indiana, USA</span>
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
                  <span className="text-white">Services in Indiana</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
                >
                  Li-Mat Soft Solutions is Indiana's trusted technology partner delivering next-generation software development, performance-driven digital marketing, and enterprise cybersecurity — all under one platform.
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
                    { icon: Users, value: '150+', label: 'Indiana Clients', color: 'from-blue-400 to-indigo-500' },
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
                      src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?fit=crop&w=750&q=90"
                      alt="Indianapolis skyline — software development in Indiana"
                      className="relative z-10 w-full h-80 object-cover rounded-2xl opacity-90"
                    />
                  </div>
                  <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }} className="absolute -top-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl shadow-cyan-500/20 backdrop-blur-md z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Indiana HQ</div>
                        <div className="text-cyan-400 font-semibold">Indianapolis</div>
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
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 text-sm font-semibold">About Our Indiana Practice</span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  Your Trusted{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology & Growth Partner</span>
                  {' '}in Indiana
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>Li-Mat Soft Solutions is Indiana's premier technology agency providing result-oriented software development, digital marketing, and cybersecurity solutions for businesses of all sizes. Our Indiana team focuses on helping businesses improve performance, leads, security, and customer engagement.</p>
                  <p>As an experienced Indiana technology partner, we create customised solutions designed for long-term growth and measurable ROI — combining modern software architecture, strategic digital marketing, and enterprise-grade security.</p>
                  <p>Businesses across Indiana choose Li-Mat Soft Solutions because we bring SEO, branding, custom software, cloud infrastructure, and cybersecurity expertise under one roof — delivering a fully integrated approach to digital transformation.</p>
                </div>

                {/* Stats badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { label: '10+ Years US Experience', color: 'from-cyan-500 to-blue-600' },
                    { label: '150+ Indiana Clients', color: 'from-blue-500 to-indigo-600' },
                    { label: '98% Client Retention', color: 'from-indigo-500 to-purple-600' },
                    { label: 'SOC 2 & HIPAA Ready', color: 'from-purple-500 to-pink-600' },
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

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative h-full flex flex-col">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 flex-1 min-h-[480px]">
                  <img
                    src="https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&q=90"
                    alt="Indiana business team — software development"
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
                      <p className="font-bold text-gray-900 text-sm">Trusted Across Indiana</p>
                      <p className="text-xs text-gray-500">150+ Indiana businesses served & growing</p>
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
                Our Best <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology Services</span> in Indiana
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Li-Mat Soft Solutions delivers innovative software, marketing, and cybersecurity services in Indiana tailored to different industries and business goals.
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
                Why Indiana Businesses Choose{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Li-Mat Soft Solutions</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">We combine transparency, expertise, and innovation to deliver measurable technology and marketing results for Indiana businesses of all sizes.</p>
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
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Indiana Industries We Specialise In</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Manufacturing', icon: Factory },
                  { label: 'Healthcare', icon: HeartPulse },
                  { label: 'Real Estate', icon: Building2 },
                  { label: 'Agriculture', icon: Wheat },
                  { label: 'Startups', icon: Rocket },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                      className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 transition-all cursor-default group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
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
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                <Building2 className="w-4 h-4 text-purple-600" />
                <span className="text-purple-600 text-sm font-semibold">Industries</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Industries We Serve Across{' '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Indiana</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">As a trusted technology company in Indiana, Li-Mat Soft Solutions provides result-oriented software, marketing, and cybersecurity services for a wide range of Indiana industries.</p>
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
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 text-sm font-semibold">Business Benefits</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                Why Your Indiana Business Needs{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">a Technology Partner</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">A professional Indiana technology agency helps businesses improve online visibility, software performance, security posture, and long-term customer growth.</p>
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
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">Our Process</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Our Indiana Project{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Delivery Process</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">A structured, data-driven approach to help Indiana businesses grow, scale, and stay secure through technology and smart marketing.</p>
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
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">Hear from businesses we've helped grow with our Indiana technology, marketing, and cybersecurity services.</p>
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
                    <p className="text-xs text-gray-400">{t.role} · Indiana, USA 🇺🇸</p>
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
              <p className="text-gray-600 text-lg">Everything you need to know about our software, marketing, and cybersecurity services in Indiana.</p>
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
          <div className="absolute top-8 right-8 text-8xl opacity-10">🇺🇸</div>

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
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Indiana?</span>
              </h2>
              <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">Get in touch with our expert Indiana technology team and let us build a customised software, marketing, or cybersecurity strategy to grow your Indiana business.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a href="mailto:info@limatsoftsolutions.com" className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-0.5 overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2"><PhoneCall className="w-5 h-5" /> Get Free Consultation</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <Link to="/contact" className="group inline-flex items-center justify-center gap-2 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all backdrop-blur-sm">
                  Contact Our Indiana Team <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
                            src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`}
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
