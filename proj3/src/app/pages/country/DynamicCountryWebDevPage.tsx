import { motion, AnimatePresence } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import {
  ArrowLeft, ChevronDown, Code2, Smartphone, Globe2, Layers, Zap,
  ShoppingCart, Cloud, Sparkles, Database, Cpu, Star, CheckCircle2,
  PhoneCall, ArrowRight, Globe, Settings, Brain, MonitorSmartphone,
  Blocks, ShoppingBag, Target, Search, Palette, Users, ShieldCheck,
  BarChartBig, Building2, HeartPulse, GraduationCap, Landmark, Hotel,
  Truck, Rocket, Facebook, Twitter, Linkedin, Instagram, Youtube
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ContactCTA } from '../../components/ContactCTA';
import { FloatingCTA } from '../../components/FloatingCTA';
import { CountryPageData } from '../../types/countryPage';
import { CountryPageService } from '../../services/countryPageService';
import { INDIANA_DEFAULT_DATA, generateDefaultWebDevData } from '../../services/defaultCountryData';

function DynamicIcon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as any)[name] || Code2;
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

interface DynamicCountryWebDevPageProps {
  slug?: string;
}

export default function DynamicCountryWebDevPage({ slug: propSlug }: DynamicCountryWebDevPageProps) {
  const params = useParams<{ countrySlug?: string; serviceSlug?: string }>();
  const activeSlug = (propSlug || params.countrySlug || 'indiana').toLowerCase();

  const [pageData, setPageData] = useState<CountryPageData>(INDIANA_DEFAULT_DATA);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    CountryPageService.getPageBySlug(activeSlug)
      .then(data => {
        if (isMounted) {
          if (data) setPageData(data);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Error fetching web dev country data:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeSlug]);

  const countryName = pageData?.countryName || 'Indiana';
  const flag = pageData?.flag || '🌐';
  const defaultWebDev = generateDefaultWebDevData(countryName, flag, pageData?.slug || activeSlug);

  // Resilient deep-merge
  const webDev = {
    ...defaultWebDev,
    ...(pageData?.webDev || {}),
    seo: { ...defaultWebDev.seo, ...(pageData?.webDev?.seo || {}) },
    hero: { ...defaultWebDev.hero, ...(pageData?.webDev?.hero || {}) },
    services: {
      ...defaultWebDev.services,
      ...(pageData?.webDev?.services || {}),
      services: pageData?.webDev?.services?.services || defaultWebDev.services.services || []
    },
    whyChoose: {
      ...defaultWebDev.whyChoose,
      ...(pageData?.webDev?.whyChoose || {}),
      features: pageData?.webDev?.whyChoose?.features || defaultWebDev.whyChoose.features || []
    },
    technologies: {
      ...defaultWebDev.technologies,
      ...(pageData?.webDev?.technologies || {}),
      technologies: pageData?.webDev?.technologies?.technologies || defaultWebDev.technologies.technologies || []
    },
    industries: {
      ...defaultWebDev.industries,
      ...(pageData?.webDev?.industries || {}),
      industries: pageData?.webDev?.industries?.industries || defaultWebDev.industries.industries || []
    },
    process: {
      ...defaultWebDev.process,
      ...(pageData?.webDev?.process || {}),
      steps: pageData?.webDev?.process?.steps || defaultWebDev.process.steps || []
    },
    testimonials: {
      ...defaultWebDev.testimonials,
      ...(pageData?.webDev?.testimonials || {}),
      testimonials: pageData?.webDev?.testimonials?.testimonials || defaultWebDev.testimonials.testimonials || []
    },
    faqs: {
      ...defaultWebDev.faqs,
      ...(pageData?.webDev?.faqs || {}),
      faqs: pageData?.webDev?.faqs?.faqs || defaultWebDev.faqs.faqs || []
    }
  };

  const ctaBanner = pageData?.ctaBanner || INDIANA_DEFAULT_DATA.ctaBanner;

  useEffect(() => {
    if (webDev?.seo?.title) {
      document.title = webDev.seo.title;
    }
    if (webDev?.seo?.description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', webDev.seo.description);
    }
    if (webDev?.seo?.keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', webDev.seo.keywords);
    }

    // Set canonical link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', `https://www.limatsoftsolutions.com/${activeSlug}/web-development-company-in-${activeSlug}`);

    // Set robots meta
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  }, [webDev, activeSlug]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION  ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] pt-36 sm:pt-40 pb-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Home</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <Link to={`/${activeSlug}`} className="text-cyan-400 hover:text-cyan-300 transition-colors">{countryName}</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <span className="text-gray-400">Web Development</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-semibold mb-6 backdrop-blur-sm"
              >
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>{webDev.hero.badge || `Web Development in ${countryName}`}</span>
                <span className="text-base">{flag}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6"
              >
                {webDev.hero.titlePrefix}{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {webDev.hero.titleHighlight}
                </span>
                {webDev.hero.titleSuffix}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
              >
                {webDev.hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-8"
              >
                <a
                  href={webDev.hero.primaryCtaLink || '#contact'}
                  className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:-translate-y-0.5 transition-all overflow-hidden"
                >
                  <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>{webDev.hero.primaryCtaText || 'Get Free Consultation'}</span>
                </a>
                <a
                  href={webDev.hero.secondaryCtaLink || '#services'}
                  className="inline-flex items-center gap-2 border-2 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 font-semibold px-8 py-4 rounded-xl transition-all"
                >
                  <span>{webDev.hero.secondaryCtaText || 'Explore Services'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Dynamic Tech Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {(webDev.hero.techPills && webDev.hero.techPills.length > 0
                  ? webDev.hero.techPills
                  : ['React', 'Next.js', 'Node.js', 'TypeScript', 'TailwindCSS', 'Python', 'AWS', 'MongoDB']
                ).map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/20">
                <img
                  src={webDev.hero.heroImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop'}
                  alt={`Web Development in ${countryName}`}
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
              </div>

              {/* Floating Metric Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 bg-gradient-to-br from-[#1a1a24] to-[#2d2d3d] p-4 rounded-2xl border border-cyan-500/30 shadow-xl backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{webDev.hero.floatingBadgeText || 'Top Web Agency'}</div>
                    <div className="text-cyan-400 text-xs">{webDev.hero.floatingBadgeSubtext || `${countryName} Certified Developers`}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES SECTION  ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold">
              <Zap className="w-4 h-4" />
              <span>{webDev.services.badge || 'Our Services'}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
              {webDev.services.headingPrefix}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {webDev.services.headingHighlight}
              </span>
              {webDev.services.headingSuffix}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">{webDev.services.description}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webDev.services.services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                  <DynamicIcon name={svc.iconName || 'Code2'} className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{svc.description}</p>
                {Array.isArray(svc.details) && svc.details.length > 0 && (
                  <ul className="space-y-1 text-xs text-gray-500 pt-2 border-t border-gray-100">
                    {svc.details.map((d, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY CHOOSE US SECTION  ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>{webDev.whyChoose.badge || 'Why Choose Us'}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">
              {webDev.whyChoose.headingPrefix}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {webDev.whyChoose.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">{webDev.whyChoose.description}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {webDev.whyChoose.features.map((feat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/40 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                  <DynamicIcon name={feat.iconName || 'Target'} className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TECHNOLOGY STACK GRID  ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {webDev.technologies.headingPrefix}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {webDev.technologies.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">{webDev.technologies.description}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {webDev.technologies.technologies.map((tech, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color || 'from-blue-500 to-indigo-600'} flex items-center justify-center text-white mb-4`}>
                  <DynamicIcon name={tech.iconName || 'Code2'} className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{tech.name}</h3>
                <ul className="space-y-1.5 text-xs text-gray-600">
                  {tech.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          INDUSTRIES WE SERVE  ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {webDev.industries.headingPrefix}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {webDev.industries.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">{webDev.industries.description}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webDev.industries.industries.map((ind, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                  <DynamicIcon name={ind.iconName || 'Building2'} className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{ind.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{ind.description}</p>
                {Array.isArray(ind.details) && (
                  <ul className="space-y-1 text-xs text-gray-500">
                    {ind.details.map((d, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS SECTION  ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">
              {webDev.process.headingPrefix}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {webDev.process.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">{webDev.process.description}</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {webDev.process.steps.map((st, i) => (
              <div key={i} className="flex gap-6 items-start p-5 bg-white/5 rounded-2xl border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-lg text-white flex-shrink-0">
                  {st.step}
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1">{st.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TESTIMONIALS SECTION  ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {webDev.testimonials.headingPrefix}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {webDev.testimonials.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">{webDev.testimonials.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {webDev.testimonials.testimonials.map((t, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div className="space-y-3">
                  <StarRating count={t.stars} />
                  <p className="text-gray-600 text-sm leading-relaxed italic">"{t.feedback}"</p>
                </div>
                <div className="border-t border-gray-100 pt-3 mt-4">
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role} · {t.location || `${countryName} ${flag}`}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FAQ SECTION  ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {webDev.faqs.headingPrefix}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {webDev.faqs.headingHighlight}
              </span>
            </h2>
            <p className="text-gray-600 text-lg">{webDev.faqs.description}</p>
          </div>

          <div className="space-y-3">
            {webDev.faqs.faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 text-sm">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-blue-500 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 border-t border-gray-100 pt-4 text-gray-600 text-sm leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA BANNER  ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      {(() => {
        const cta = webDev.ctaBanner || ctaBanner;
        return (
          <section id="contact" className="py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-bold mb-6">
                {cta.headingPrefix}{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {cta.headingHighlight}
                </span>
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                {cta.description}
              </p>
              <div className="flex justify-center gap-4 flex-wrap mb-8">
                {cta.primaryCtaText && (
                  cta.primaryCtaLink?.startsWith('http') || cta.primaryCtaLink?.startsWith('mailto:') ? (
                    <a
                      href={cta.primaryCtaLink}
                      className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/40 transition-all"
                    >
                      {cta.primaryCtaText}
                    </a>
                  ) : (
                    <Link
                      to={cta.primaryCtaLink || '/contact'}
                      className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/40 transition-all"
                    >
                      {cta.primaryCtaText}
                    </Link>
                  )
                )}
                {cta.secondaryCtaText && (
                  cta.secondaryCtaLink?.startsWith('http') || cta.secondaryCtaLink?.startsWith('mailto:') ? (
                    <a
                      href={cta.secondaryCtaLink}
                      className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-300 rounded-xl hover:bg-cyan-500/10 transition-all font-semibold"
                    >
                      {cta.secondaryCtaText}
                    </a>
                  ) : (
                    <Link
                      to={cta.secondaryCtaLink || '/contact'}
                      className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-300 rounded-xl hover:bg-cyan-500/10 transition-all font-semibold"
                    >
                      {cta.secondaryCtaText}
                    </Link>
                  )
                )}
              </div>
            </div>
          </section>
        );
      })()}

      <ContactCTA />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
