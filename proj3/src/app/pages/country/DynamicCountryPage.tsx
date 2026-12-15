import { motion, AnimatePresence } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import {
  Globe2, Smartphone, Layers, ServerCog, CloudCog, BarChartBig,
  MessagesSquare, ShieldCheck, ShieldAlert, TrendingUp, BarChart3,
  PhoneCall, Zap, Award, Users, Star, ChevronDown,
  ArrowRight, Globe, Sparkles, Check, MapPin, Building2,
  Factory, HeartPulse, ShoppingCart, GraduationCap, Landmark, Wheat, Truck,
  Monitor, Shield, Rocket, Lock, CheckCircle2,
  Facebook, Twitter, Linkedin, Instagram, Youtube
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { CaseStudies } from '../../components/CaseStudies';
import { CountryPageData } from '../../types/countryPage';
import { CountryPageService } from '../../services/countryPageService';
import { INDIANA_DEFAULT_DATA } from '../../services/defaultCountryData';
import logo2 from '../../../assets/images/logo2.png';

// Dynamic Icon Helper
function DynamicIcon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as any)[name] || Globe;
  return <IconComponent className={className} />;
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: Math.min(5, Math.max(1, count || 5)) }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

interface DynamicCountryPageProps {
  slug?: string;
}

export default function DynamicCountryPage({ slug: propSlug }: DynamicCountryPageProps) {
  const params = useParams<{ countrySlug?: string }>();
  const activeSlug = (propSlug || params.countrySlug || 'indiana').toLowerCase();

  const [pageData, setPageData] = useState<CountryPageData>(INDIANA_DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    CountryPageService.getPageBySlug(activeSlug)
      .then(data => {
        if (isMounted) {
          if (data) {
            setPageData(data);
          }
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Error fetching country page data:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeSlug]);

  // Resilient deep-merge with fallback defaults
  const def = INDIANA_DEFAULT_DATA;
  const seo = { ...def.seo, ...(pageData.seo || {}) };
  const hero = {
    ...def.hero,
    ...(pageData.hero || {}),
    stats: pageData.hero?.stats || def.hero.stats || [],
    floatingCards: { ...def.hero.floatingCards, ...(pageData.hero?.floatingCards || {}) },
    kpis: pageData.hero?.kpis || def.hero.kpis || []
  };
  const about = {
    ...def.about,
    ...(pageData.about || {}),
    paragraphs: pageData.about?.paragraphs || def.about.paragraphs || [],
    badges: pageData.about?.badges || def.about.badges || []
  };
  const services = {
    ...def.services,
    ...(pageData.services || {}),
    services: pageData.services?.services || def.services.services || []
  };
  const whyChoose = {
    ...def.whyChoose,
    ...(pageData.whyChoose || {}),
    features: pageData.whyChoose?.features || def.whyChoose.features || [],
    industryTags: pageData.whyChoose?.industryTags || def.whyChoose.industryTags || []
  };
  const industries = {
    ...def.industries,
    ...(pageData.industries || {}),
    industries: pageData.industries?.industries || def.industries.industries || []
  };
  const benefits = {
    ...def.benefits,
    ...(pageData.benefits || {}),
    tabs: pageData.benefits?.tabs || def.benefits.tabs || []
  };
  const process = {
    ...def.process,
    ...(pageData.process || {}),
    steps: pageData.process?.steps || def.process.steps || []
  };
  const testimonials = {
    ...def.testimonials,
    ...(pageData.testimonials || {}),
    testimonials: pageData.testimonials?.testimonials || def.testimonials.testimonials || []
  };
  const faqs = {
    ...def.faqs,
    ...(pageData.faqs || {}),
    faqs: pageData.faqs?.faqs || def.faqs.faqs || []
  };
  const ctaBanner = {
    ...def.ctaBanner,
    ...(pageData.ctaBanner || {}),
    indiaOffice: { ...def.ctaBanner.indiaOffice, ...(pageData.ctaBanner?.indiaOffice || {}) },
    localOffice: { ...def.ctaBanner.localOffice, ...(pageData.ctaBanner?.localOffice || {}) }
  };

  useEffect(() => {
    if (seo?.title) {
      document.title = seo.title;
    }
    if (seo?.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', seo.description);
    }
    if (seo?.keywords) {
      let metaKw = document.querySelector('meta[name="keywords"]');
      if (!metaKw) {
        metaKw = document.createElement('meta');
        metaKw.setAttribute('name', 'keywords');
        document.head.appendChild(metaKw);
      }
      metaKw.setAttribute('content', seo.keywords);
    }

    // Set or update canonical link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', `https://www.limatsoftsolutions.com/${activeSlug}`);

    // Set or update robots meta
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  }, [seo, activeSlug]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1: HERO  ★ DARK ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f]">
          {/* Animated mesh gradient background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
            <div
              className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full filter blur-3xl animate-pulse"
              style={{ animationDelay: '1s' }}
            />
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 rounded-full filter blur-3xl animate-pulse"
              style={{ animationDelay: '2s' }}
            />
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(6, 255, 165, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)',
                backgroundSize: '60px 60px'
              }}
            />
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
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${hero.heroImage || INDIANA_DEFAULT_DATA.hero.heroImage})` }}
          />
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
                  <span className="text-2xl">{hero.badgeFlag || pageData.flag || '🌐'}</span>
                  <span className="text-cyan-300 text-sm font-semibold tracking-widest uppercase">
                    {hero.badgeCountry || pageData.countryName}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6 tracking-tight"
                >
                  <span className="text-white">{hero.titlePrefix || 'Best '}</span>
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    {hero.titleHighlight || 'Software & Digital'}
                  </span>{' '}
                  <span className="text-white">{hero.titleSuffix || `Services in ${pageData.countryName}`}</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
                >
                  {hero.description}
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap gap-4 mb-12"
                >
                  <a
                    href={hero.primaryCtaLink || '#contact'}
                    className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-1 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2.5">
                      <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      {hero.primaryCtaText || 'Get Free Consultation'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a
                    href={hero.secondaryCtaLink || '#services'}
                    className="group inline-flex items-center gap-2.5 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                  >
                    {hero.secondaryCtaText || 'Explore Services'}{' '}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <Link
                    to={`/${activeSlug}/packages`}
                    className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-fuchsia-500/40 hover:-translate-y-1 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-yellow-300" />
                      Digital Marketing Packages
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.div>

                {/* Stats row */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                >
                  {(hero.stats || []).map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="relative group"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${stat.color || 'from-cyan-400 to-blue-500'} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`}
                      />
                      <div className="relative flex flex-col items-center gap-1.5 bg-white/5 backdrop-blur-md rounded-2xl px-4 py-4 border border-white/10 hover:border-cyan-500/30 transition-all">
                        <DynamicIcon name={stat.iconName || 'Award'} className="w-5 h-5 text-cyan-400" />
                        <span
                          className={`text-2xl font-bold bg-gradient-to-r ${stat.color || 'from-cyan-400 to-blue-500'} bg-clip-text text-transparent`}
                        >
                          {stat.value}
                        </span>
                        <span className="text-xs text-gray-400 text-center">{stat.label}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right: Glassmorphic image + floating cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="hidden lg:block relative"
              >
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm" />
                    <img
                      src={hero.heroImage || INDIANA_DEFAULT_DATA.hero.heroImage}
                      alt={`${pageData.countryName} — software development & digital marketing`}
                      className="relative z-10 w-full h-80 object-cover rounded-2xl opacity-90"
                    />
                  </div>
                  {hero.floatingCards && (
                    <>
                      <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                        className="absolute -top-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl shadow-cyan-500/20 backdrop-blur-md z-20"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                            <MapPin className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">{hero.floatingCards.hqTitle || `${pageData.countryName} HQ`}</div>
                            <div className="text-cyan-400 font-semibold">{hero.floatingCards.hqLocation}</div>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                        className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-purple-500/30 shadow-xl shadow-purple-500/20 backdrop-blur-md z-20"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                            <TrendingUp className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">{hero.floatingCards.growthTitle || 'Client Growth'}</div>
                            <div className="text-purple-400 font-semibold">{hero.floatingCards.growthValue || '+280% Avg ROI'}</div>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                  <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl" />
                  <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl" />
                </div>

                <div className="grid grid-cols-3 gap-3 mt-8">
                  {(hero.kpis || []).map((kpi, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl py-4 px-2 hover:border-cyan-500/30 transition-all"
                    >
                      <DynamicIcon name={kpi.iconName || 'Monitor'} className="w-5 h-5 text-cyan-400 mb-1" />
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
            SECTION 2: ABOUT  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
                >
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 text-sm font-semibold">{about.badge || `About Our ${pageData.countryName} Practice`}</span>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  {about.headingPrefix || 'Your Trusted '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {about.headingHighlight || 'Technology & Growth Partner'}
                  </span>
                  {about.headingSuffix || ` in ${pageData.countryName}`}
                </h2>

                <div className="space-y-4 text-gray-600 leading-relaxed">
                  {(about.paragraphs || []).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Stats badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {(about.badges || []).map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color || 'from-cyan-500 to-blue-600'} rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity`}
                      />
                      <div
                        className={`relative bg-gradient-to-r ${item.color || 'from-cyan-500 to-blue-600'} text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform text-sm font-semibold`}
                      >
                        <Check className="w-4 h-4" />
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative h-full flex flex-col"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 flex-1 min-h-[480px]">
                  <img
                    src={about.aboutImage || INDIANA_DEFAULT_DATA.about.aboutImage}
                    alt={`${pageData.countryName} business team — technology & software development`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-blue-900/20 to-transparent z-10" />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 shadow-xl border border-blue-100 z-20"
                  >
                    <div className="flex -space-x-2">
                      {[Globe, Monitor, TrendingUp, Rocket].map((Icon, i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center border-2 border-white shadow-md"
                        >
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{about.trustedTitle || `Trusted Across ${pageData.countryName}`}</p>
                      <p className="text-xs text-gray-500">{about.trustedSubtitle || `Businesses in ${pageData.countryName} served & growing`}</p>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">{services.badge || 'What We Offer'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                {services.headingPrefix || 'Our Best '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {services.headingHighlight || 'Technology Services'}
                </span>
                {services.headingSuffix || ` in ${pageData.countryName}`}
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">{services.description}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(services.services || []).map((svc, i) => (
                <Link key={i} to={svc.link || '/development'} className="no-underline">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 h-full cursor-pointer hover:translate-y-[-4px]"
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${svc.gradient || 'from-cyan-500 to-blue-600'} rounded-xl flex items-center justify-center shadow-lg mb-4`}
                    >
                      <DynamicIcon name={svc.iconName || 'Globe2'} className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{svc.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{svc.description}</p>
                  </motion.div>
                </Link>
              ))}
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
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, #3b82f6 0, #3b82f6 1px, transparent 0, transparent 50%)`,
                backgroundSize: '20px 20px'
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Award className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">{whyChoose.badge || 'Why Choose Us'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                {whyChoose.headingPrefix || `Why ${pageData.countryName} Businesses Choose `}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {whyChoose.headingHighlight || 'Li-Mat Soft Solutions'}
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">{whyChoose.description}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {(whyChoose.features || []).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm hover:translate-y-[-4px] hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <DynamicIcon name={item.iconName || 'ShieldCheck'} className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {pageData.countryName} Industries We Specialise In
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {(whyChoose.industryTags || []).map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 transition-all cursor-default group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <DynamicIcon name={item.iconName || 'Factory'} className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="text-xs text-gray-300 text-center font-medium">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 5: INDUSTRIES WE SERVE  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                <Building2 className="w-4 h-4 text-purple-600" />
                <span className="text-purple-600 text-sm font-semibold">{industries.badge || 'Industries'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                {industries.headingPrefix || 'Industries We Serve Across '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  {industries.headingHighlight || pageData.countryName}
                </span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">{industries.description}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(industries.industries || []).map((industry, i) => {
                const isOpened = openIndustry === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={`rounded-2xl border overflow-hidden bg-white shadow-sm transition-all duration-300 ${
                      isOpened
                        ? 'border-blue-500 shadow-blue-500/10 shadow-lg'
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndustry(isOpened ? null : i)}
                      className="group w-full text-left p-6 hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                              isOpened
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                : 'bg-blue-50 text-blue-600 group-hover:scale-105'
                            }`}
                          >
                            <DynamicIcon name={industry.iconName || 'Factory'} className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 text-base mb-1">{industry.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{industry.description}</p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-blue-500 flex-shrink-0 mt-1 transition-transform duration-300 ${
                            isOpened ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    <AnimatePresence>
                      {openIndustry === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 border-t border-gray-100 pt-4">
                            <p className="text-sm text-gray-600 leading-relaxed">{industry.details}</p>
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
            SECTION 6: BUSINESS BENEFITS TABS  ★ LIGHT ★
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 text-sm font-semibold">{benefits.badge || 'Business Benefits'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                {benefits.headingPrefix || `Why Your ${pageData.countryName} Business Needs `}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {benefits.headingHighlight || 'a Technology Partner'}
                </span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">{benefits.description}</p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                {(benefits.tabs || []).map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`w-full text-left px-5 py-3.5 rounded-xl transition-all duration-300 text-sm font-medium border ${
                      activeTab === i
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {benefits.tabs && benefits.tabs[activeTab] && (
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 h-full"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={benefits.tabs[activeTab].image}
                          alt={benefits.tabs[activeTab].title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-end p-6">
                          <h3 className="text-white text-xl font-bold">
                            {benefits.tabs[activeTab].title.replace(/^\d+\.\s*/, '')}
                          </h3>
                        </div>
                      </div>
                      <div className="p-8">
                        <p className="text-gray-600 leading-relaxed text-base">{benefits.tabs[activeTab].content}</p>
                      </div>
                    </motion.div>
                  )}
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">{process.badge || 'Our Process'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                {process.headingPrefix || `Our ${pageData.countryName} Project `}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {process.headingHighlight || 'Delivery Process'}
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">{process.description}</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 hidden md:block" />
                <div className="space-y-6">
                  {(process.steps || []).map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/30 z-10">
                        {item.step}
                      </div>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">{testimonials.badge || 'Client Stories'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                {testimonials.headingPrefix || 'Client '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {testimonials.headingHighlight || 'Success Stories'}
                </span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">{testimonials.description}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(testimonials.testimonials || []).map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
                      {t.name.charAt(0)}
                    </div>
                    <img
                      src="https://www.limatsoftsolutions.co.in/assets/assets/images/google-review-icon.png"
                      alt="Google Review"
                      className="h-8 object-contain"
                      onError={e => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <StarRating count={t.stars} />
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1">"{t.feedback}"</p>
                  <div className="border-t border-blue-100 pt-3">
                    <p className="font-bold text-gray-900 text-sm">— {t.name}</p>
                    <p className="text-xs text-gray-400">{t.role} · {t.location || `${pageData.countryName} ${pageData.flag || '🌐'}`}</p>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">{faqs.badge || 'FAQs'}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                {faqs.headingPrefix || 'Frequently Asked '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {faqs.headingHighlight || 'Questions'}
                </span>
              </h2>
              <p className="text-gray-600 text-lg">{faqs.description}</p>
            </motion.div>

            <div className="space-y-3">
              {(faqs.faqs || []).map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-colors bg-white shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-semibold text-gray-900 text-sm leading-relaxed">{faq.q}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-500 flex-shrink-0 transition-transform duration-300 ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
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
          <div
            className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse"
            style={{ animationDelay: '1.5s' }}
          />
          <div className="absolute top-8 right-8 text-8xl opacity-10">{pageData.flag || '🌐'}</div>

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
                {ctaBanner.headingPrefix || 'Ready to Grow Your Business in '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {ctaBanner.headingHighlight || `${pageData.countryName}?`}
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">{ctaBanner.description}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a
                  href={ctaBanner.primaryCtaLink || 'mailto:info@limatsoftsolutions.com'}
                  className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-0.5 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <PhoneCall className="w-5 h-5" /> {ctaBanner.primaryCtaText || 'Get Free Consultation'}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <Link
                  to={ctaBanner.secondaryCtaLink || '/contact'}
                  className="group inline-flex items-center justify-center gap-2 border-2 border-cyan-500/50 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 transition-all backdrop-blur-sm"
                >
                  {ctaBanner.secondaryCtaText || `Contact Our ${pageData.countryName} Team`}{' '}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="flex flex-col items-center gap-4 text-sm text-gray-400 text-center max-w-4xl mx-auto border-t border-white/10 pt-8">
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    <span>{ctaBanner.email || 'info@limatsoftsolutions.com'}</span>
                  </div>
                  {ctaBanner.indiaPhone && (
                    <a href={`tel:${ctaBanner.indiaPhone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                      <PhoneCall className="w-4 h-4 text-cyan-400" />
                      <span>India: {ctaBanner.indiaPhone}</span>
                    </a>
                  )}
                  {ctaBanner.localPhone && (
                    <a href={`tel:${ctaBanner.localPhone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                      <PhoneCall className="w-4 h-4 text-cyan-400" />
                      <span>{pageData.countryName}: {ctaBanner.localPhone}</span>
                    </a>
                  )}
                </div>
                <div className="grid md:grid-cols-2 gap-6 w-full mt-4 text-left max-w-2xl">
                  {ctaBanner.indiaOffice && (
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <div className="text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {ctaBanner.indiaOffice.label || 'India Head Office'}
                      </div>
                      <div className="text-white text-xs leading-relaxed">{ctaBanner.indiaOffice.address}</div>
                    </div>
                  )}
                  {ctaBanner.localOffice && (
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <div className="text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {ctaBanner.localOffice.label || `${pageData.countryName} Office`}
                      </div>
                      <div className="text-white text-xs leading-relaxed">{ctaBanner.localOffice.address}</div>
                    </div>
                  )}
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
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Compliances</h2>
              <p className="text-gray-600 text-lg">Certified and trusted by industry leaders</p>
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
                    {[1, 2, 3, 4].map(num => (
                      <motion.div
                        key={num}
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: num * 0.12,
                          type: 'spring',
                          stiffness: 120,
                          damping: 15
                        }}
                        whileHover={{
                          scale: 1.15,
                          y: -8,
                          transition: { duration: 0.3, type: 'spring' }
                        }}
                        className="flex items-center justify-center group relative"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gray-300/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        ></motion.div>
                        <div className="relative">
                          <div className="absolute inset-0 bg-gray-400 rounded-xl opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                          <img
                            src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`}
                            alt={`Compliance ${num}`}
                            className="relative max-w-full h-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:drop-shadow-lg"
                            onError={e => {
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
