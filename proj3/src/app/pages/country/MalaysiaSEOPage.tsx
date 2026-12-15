import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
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
    description: 'Keyword research and strategy help businesses target the right audience by identifying high-performing search terms that improve rankings and organic traffic in Malaysia.',
    icon: Search,
    details: [
      'Malaysia-specific keyword analysis',
      'Competitor keyword research',
      'High-volume local keyword targeting',
      'Long-tail keyword optimization',
      'Search intent analysis',
      'SEO content planning',
      'Kuala Lumpur & regional keyword research',
      'Conversion-focused keyword strategy',
    ],
  },
  {
    title: 'Technical SEO Optimization',
    description: 'Technical SEO optimization improves website structure and performance to help search engines crawl, index, and rank Malaysian websites effectively.',
    icon: Settings,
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
    description: 'On-page SEO focuses on optimizing website content and structure to improve search visibility and user experience for Malaysian audiences.',
    icon: FileText,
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
    description: 'Off-page SEO helps improve website authority and credibility in the Malaysian digital ecosystem through external optimization and link-building strategies.',
    icon: Link2,
    details: [
      'High-authority backlink building',
      'Guest posting campaigns',
      'Business citation creation',
      'Brand mention strategies',
      'Influencer outreach in Malaysia',
      'Social sharing optimization',
      'Authority domain linking',
      'Competitor backlink analysis',
    ],
  },
  {
    title: 'Local SEO Optimization',
    description: 'Local SEO optimization helps Malaysian businesses improve visibility in regional search results, attracting nearby customers in KL, Penang, and Johor Bahru.',
    icon: MapPin,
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
    description: 'SEO content marketing helps Malaysian brands attract and engage audiences through optimized, valuable, and search-friendly content.',
    icon: Palette,
    details: [
      'SEO blog writing',
      'Landing page content creation',
      'Keyword-focused articles',
      'Content optimization strategies',
      'Evergreen content development',
      'SEO copywriting',
      'Content publishing strategy',
      'Audience engagement content',
    ],
  },
  {
    title: 'Website Performance Optimization',
    description: 'Website performance optimization improves speed, responsiveness, and overall user experience for better rankings and conversions.',
    icon: Zap,
    details: [
      'Website speed enhancement',
      'Mobile performance optimization',
      'Image compression optimization',
      'Server performance improvements',
      'Code optimization',
      'Caching implementation',
      'Performance monitoring',
      'User experience enhancement',
    ],
  },
  {
    title: 'SEO Reporting And Analytics',
    description: 'SEO reporting and analytics help businesses track SEO performance, measure growth, and improve optimization strategies using data insights.',
    icon: BarChart3,
    details: [
      'Keyword ranking reports',
      'Organic traffic analysis',
      'Conversion tracking',
      'SEO audit reporting',
      'Competitor performance analysis',
      'User behavior insights',
      'Website analytics monitoring',
      'Monthly SEO performance reports',
    ],
  },
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyChooseFeatures = [
  {
    icon: Award,
    title: 'Experienced SEO Experts',
    description: 'Our SEO specialists have years of experience delivering professional seo services in Malaysia for businesses across multiple industries. As a trusted seo agency malaysia, we use modern SEO strategies and data-driven optimization methods to improve online visibility and search performance.',
  },
  {
    icon: Target,
    title: 'Customized SEO Strategies',
    description: 'Every business is unique, which is why our seo company in malaysia creates customized SEO strategies tailored to specific business goals and industries. Our personalized search engine optimisation malaysia approach ensures better rankings, increased traffic, and improved conversions.',
  },
  {
    icon: BarChartBig,
    title: 'Transparent SEO Reporting',
    description: 'Our seo services in Malaysia include detailed SEO reporting and performance analytics. We provide keyword ranking reports, traffic analysis, SEO growth tracking, conversion monitoring, competitor analysis, and performance insights.',
  },
  {
    icon: TrendingUp,
    title: 'Long-Term Organic Growth',
    description: 'Businesses choose our seo company in malaysia because we focus on sustainable and long-term SEO success. Our advanced search engine optimisation malaysia strategies help businesses achieve better Google rankings, increased traffic, and higher lead generation.',
  },
];

// ── Industries ────────────────────────────────────────────────────────────────
const industries = [
  {
    title: 'E-Commerce',
    icon: ShoppingCart,
    description: 'We help Malaysian e-commerce businesses improve product visibility, increase organic sales, and attract high-converting customers.',
    details: [
      'E-commerce keyword optimization',
      'Product page SEO',
      'Category page optimization',
      'Shopping search visibility',
      'Conversion-focused SEO strategies',
      'Mobile commerce optimization',
      'Technical SEO for online stores',
      'SEO content marketing for products',
    ],
  },
  {
    title: 'Healthcare',
    icon: HeartPulse,
    description: 'We help healthcare practices in Malaysia improve local visibility, attract more patients, and build trust.',
    details: [
      'Local healthcare SEO',
      'Medical keyword targeting',
      'Appointment booking optimization',
      'Google Maps visibility',
      'SEO for healthcare websites',
      'Mobile-friendly medical platforms',
      'Healthcare content optimization',
      'Patient-focused SEO strategies',
    ],
  },
  {
    title: 'Education',
    icon: GraduationCap,
    description: 'We help educational institutions and private academies in Malaysia improve student engagement, increase admissions, and grow online learning visibility.',
    details: [
      'SEO for educational websites',
      'Student portal optimization',
      'E-learning platform SEO',
      'Education keyword research',
      'Course page optimization',
      'SEO content for institutions',
      'Organic traffic growth strategies',
      'Search visibility improvement',
    ],
  },
  {
    title: 'Finance',
    icon: Landmark,
    description: 'We help financial firms and fintech startups in Malaysia improve credibility, generate qualified leads, and increase online trust.',
    details: [
      'Financial website SEO',
      'Banking keyword optimization',
      'Lead generation SEO',
      'Authority-building strategies',
      'Secure SEO optimization',
      'Local finance SEO',
      'Financial content marketing',
      'Conversion-focused SEO campaigns',
    ],
  },
  {
    title: 'Real Estate',
    icon: Building2,
    description: 'We help property developers and agencies in Malaysia rank higher for property-related searches and improve lead generation.',
    details: [
      'Property listing SEO',
      'Local real estate SEO',
      'Real estate keyword targeting',
      'SEO for property portals',
      'Lead generation optimization',
      'Mobile-friendly property websites',
      'Google ranking improvements',
      'Content optimization for listings',
    ],
  },
  {
    title: 'Hospitality',
    icon: Hotel,
    description: 'Advanced SEO solutions for Malaysian hotels, resorts, and restaurants to improve direct bookings.',
    details: [
      'Hotel website SEO',
      'Restaurant SEO optimization',
      'Local hospitality SEO',
      'Booking platform optimization',
      'Travel keyword targeting',
      'Google Maps optimization',
      'Hospitality content marketing',
      'Organic traffic growth strategies',
    ],
  },
  {
    title: 'Logistics',
    icon: Truck,
    description: 'We help Malaysian logistics and shipping companies improve search rankings and increase service inquiries.',
    details: [
      'Logistics website SEO',
      'Shipment service optimization',
      'Logistics keyword research',
      'Local logistics SEO',
      'SEO for transportation businesses',
      'Lead-focused SEO campaigns',
      'Technical SEO optimization',
      'Logistics content marketing',
    ],
  },
  {
    title: 'Technology',
    icon: Cpu,
    description: 'We help technology firms and IT service providers in Malaysia improve digital visibility and SaaS traffic.',
    details: [
      'SaaS SEO optimization',
      'Software platform SEO',
      'Technology keyword research',
      'SEO for IT businesses',
      'B2B SEO strategies',
      'Cloud platform optimization',
      'Technical SEO solutions',
      'Organic lead generation',
    ],
  },
  {
    title: 'Startups',
    icon: Rocket,
    description: 'We help startups in Malaysia establish a strong online presence and scale organic traffic rapidly.',
    details: [
      'Startup SEO strategies',
      'Brand visibility optimization',
      'Organic growth campaigns',
      'SEO for MVP platforms',
      'Local startup SEO',
      'Keyword-focused SEO planning',
      'Scalable digital marketing',
      'Conversion-driven SEO solutions',
    ],
  },
];

// ── E-Commerce SEO ────────────────────────────────────────────────────────────
const ecommerceSEO = [
  'Product page optimization',
  'Category page SEO',
  'E-commerce keyword research',
  'Technical SEO for online stores',
  'SEO content strategies',
  'Conversion-focused optimization',
];

// ── Process Steps ─────────────────────────────────────────────────────────────
const processSteps = [
  { step: '01', title: 'SEO Audit And Analysis', details: ['Complete website analysis', 'Technical SEO audit', 'Competitor research', 'SEO performance evaluation'] },
  { step: '02', title: 'Keyword Research Strategy', details: ['Industry-specific keywords', 'Search intent analysis', 'Competitor keyword research', 'SEO content planning'] },
  { step: '03', title: 'On-Page Optimization', details: ['SEO content optimization', 'Metadata improvements', 'Internal linking', 'User experience optimization'] },
  { step: '04', title: 'Technical SEO Improvements', details: ['Website speed optimization', 'Mobile responsiveness', 'Core Web Vitals optimization', 'Crawlability improvements'] },
  { step: '05', title: 'Content Marketing', details: ['SEO blog writing', 'Optimized landing pages', 'Keyword-focused content', 'Content strategy planning'] },
  { step: '06', title: 'Link Building And Authority Growth', details: ['High-quality backlinks', 'Guest posting campaigns', 'Authority link building', 'SEO outreach strategies'] },
  { step: '07', title: 'SEO Monitoring And Reporting', details: ['Monthly SEO reports', 'Ranking analysis', 'Organic traffic monitoring', 'Continuous optimization'] },
];

// ── Benefits ──────────────────────────────────────────────────────────────────
const benefits = [
  {
    icon: TrendingUp,
    title: 'Higher Search Engine Rankings',
    description: 'We use advanced search engine optimisation malaysia strategies to help businesses achieve higher rankings on Google and other search engines.',
    details: ['Google ranking improvement', 'Competitive keyword targeting', 'Advanced SEO optimization', 'Technical SEO enhancements', 'Search visibility improvement', 'High-authority SEO strategies', 'SEO-friendly website structure', 'Long-term ranking growth'],
  },
  {
    icon: Globe2,
    title: 'Increased Organic Traffic',
    description: 'Our result-driven seo agency malaysia focuses on increasing organic traffic through targeted SEO campaigns and optimized content.',
    details: ['Organic traffic growth', 'Keyword-focused SEO campaigns', 'SEO content optimization', 'Targeted audience reach', 'Mobile SEO optimization', 'Website engagement improvement', 'Search engine visibility growth', 'High-converting traffic strategies'],
  },
  {
    icon: Target,
    title: 'Better Lead Generation',
    description: 'We help businesses generate high-quality leads through strategic SEO campaigns and conversion-focused seo services in Malaysia.',
    details: ['Lead generation SEO', 'Conversion-focused optimization', 'Landing page SEO', 'Customer targeting strategies', 'SEO for business inquiries', 'High-intent keyword optimization', 'Organic customer acquisition', 'Performance-driven SEO campaigns'],
  },
  {
    icon: Eye,
    title: 'Improved Brand Visibility',
    description: 'We help businesses build stronger digital authority and increase brand awareness through scalable best seo services in Malaysia.',
    details: ['Online brand authority growth', 'SEO-driven brand awareness', 'Reputation-focused SEO strategies', 'Search visibility enhancement', 'Authority backlink building', 'Content marketing strategies', 'Customer trust optimization', 'Competitive digital positioning'],
  },
  {
    icon: Sparkles,
    title: 'Long-Term Digital Growth',
    description: 'Businesses trust our expert seo agency malaysia for sustainable digital growth and scalable search engine optimisation malaysia strategies.',
    details: ['Sustainable SEO growth', 'Long-term organic visibility', 'Scalable SEO campaigns', 'Continuous SEO optimization', 'ROI-focused SEO strategies', 'Data-driven SEO improvements', 'Business growth optimization', 'Ongoing SEO performance monitoring'],
  },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Wei Shen Tan', location: 'Kuala Lumpur', feedback: 'Li-Mat Soft Solutions is the best seo company in malaysia we have worked with. Their professional seo services in Malaysia helped our business rank higher on Google and generate more organic leads within a few months.', stars: 5 },
  { name: 'Nurul Aishah', location: 'Penang', feedback: 'We hired this seo agency malaysia for our boutique resort in Langkawi, and the results were outstanding. Their advanced search engine optimisation malaysia strategies increased our online bookings and website traffic significantly.', stars: 5 },
  { name: 'Muhammad Haris', location: 'Johor Bahru', feedback: 'Their team is a highly professional seo agency in malaysia with deep knowledge of local SEO and content optimization. We saw major improvements in visibility and customer engagement.', stars: 5 },
  { name: 'Kavitha Raj', location: 'Kuala Lumpur', feedback: 'If you are looking for the best seo services in Malaysia, Li-Mat Soft Solutions is the perfect choice. Their SEO strategies helped our e-commerce business grow faster with better rankings and organic sales.', stars: 5 },
  { name: 'Ahmad Fauzi', location: 'Ipoh', feedback: 'This seo company in malaysia provided complete SEO solutions for our healthcare clinic network. Their seo services in Malaysia improved our local rankings and helped us attract more patients online.', stars: 5 },
  { name: 'Mei Ling Wong', location: 'Melaka', feedback: 'Their search engine optimisation malaysia services helped our travel agency improve online visibility and increase customer inquiries. The team was professional, responsive, and highly experienced.', stars: 5 },
  { name: 'Syazwan Hadi', location: 'Selangor', feedback: 'We worked with this seo agency malaysia for our educational platform, and the SEO results exceeded expectations. Their keyword optimization and content marketing strategies were excellent.', stars: 5 },
  { name: 'Sharon Low', location: 'Kuching', feedback: 'Li-Mat Soft Solutions is a trusted seo agency in malaysia delivering real business growth. Their technical SEO and backlink strategies improved our rankings for highly competitive keywords.', stars: 5 },
  { name: 'Zulhelmy Majid', location: 'Kota Kinabalu', feedback: 'Their team truly offers the best seo services in Malaysia for startups and growing businesses. We achieved better organic traffic, stronger brand visibility, and higher-quality leads.', stars: 5 },
  { name: 'Rachel Lim', location: 'Kuala Lumpur', feedback: 'We highly recommend this seo company in malaysia for businesses looking for long-term SEO growth. Their advanced search engine optimisation malaysia strategies helped our company build strong online authority.', stars: 5 },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'Why is Li-Mat Soft Solutions a trusted seo company in malaysia?', a: 'Li-Mat Soft Solutions is a professional seo company in malaysia offering advanced SEO strategies focused on organic growth, higher rankings, and improved visibility.' },
  { q: 'What seo services in Malaysia do you provide?', a: 'Our seo services in Malaysia include technical SEO, on-page SEO, local SEO, keyword research, content optimization, and link building.' },
  { q: 'Why should businesses choose your seo agency malaysia?', a: 'Our seo agency malaysia focuses on data-driven SEO strategies, transparent reporting, and long-term search engine growth.' },
  { q: 'Do you provide local search engine optimisation malaysia?', a: 'Yes, we provide local search engine optimisation malaysia services for businesses targeting customers in specific locations like Kuala Lumpur, Penang, and Johor Bahru.' },
  { q: 'What makes your seo agency in malaysia different?', a: 'Our seo agency in malaysia combines technical expertise, SEO content strategies, and advanced optimization methods for better rankings.' },
  { q: 'Do you offer the best seo services in Malaysia for e-commerce websites?', a: 'Yes, we provide specialized best seo services in Malaysia for e-commerce businesses looking to improve product visibility and online sales.' },
  { q: 'How does your seo company in malaysia improve rankings?', a: 'Our seo company in malaysia improves rankings through technical optimization, quality content, keyword targeting, and authority link building.' },
  { q: 'Are your seo services in Malaysia suitable for startups?', a: 'Yes, our seo services in Malaysia are customized for startups, small businesses, and enterprise brands.' },
  { q: 'How long does search engine optimisation malaysia take to show results?', a: 'Most search engine optimisation malaysia campaigns begin showing measurable improvements within a few months depending on competition and website condition.' },
  { q: 'How can I get started with your seo agency malaysia?', a: 'You can contact Li-Mat Soft Solutions to discuss your SEO goals and get customized SEO solutions for your business in Malaysia.' },
];

const techStack = ['Google Analytics', 'SEMrush', 'Ahrefs', 'Moz', 'Search Console', 'Screaming Frog', 'GTmetrix', 'PageSpeed'];

const compliances = [
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/1.png', alt: 'Compliance 1' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/2.png', alt: 'Compliance 2' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/3.png', alt: 'Compliance 3' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/4.png', alt: 'Compliance 4' },
];

// ─── ServiceAccordion ────────────────────────────────────────────────────────
function ServiceAccordion({ service, index }: { service: typeof seoServices[0]; index: number }) {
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
              <div className="pl-14 text-gray-600 leading-relaxed space-y-3">
                <p>{service.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                  {service.details.map((detail, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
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
export default function MalaysiaSEOPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'BEST SEO COMPANY IN MALAYSIA | 2026';

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Best SEO Company in Malaysia, Li-Mat offering advanced SEO services, and result-driven solutions for businesses across Malaysia.');

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'seo company in malaysia, seo agency malaysia, seo agency in malaysia, best seo services in Malaysia, search engine optimisation malaysia, seo services in Malaysia');

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', 'https://www.limatsoftsolutions.com/malaysia/seo-company-in-malaysia');
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <title>BEST SEO COMPANY IN MALAYSIA | 2026</title>
      <meta name="description" content="Best SEO Company in Malaysia, Li-Mat offering advanced SEO services, and result-driven solutions for businesses across Malaysia." />
      <meta name="keywords" content="seo company in malaysia, seo agency malaysia, seo agency in malaysia, best seo services in Malaysia, search engine optimisation malaysia, seo services in Malaysia" />
      <link rel="canonical" href="https://www.limatsoftsolutions.com/malaysia/seo-company-in-malaysia" />

      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO BANNER ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2074&auto=format&fit=crop"
            alt="SEO Services Malaysia"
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
            <Link to="/Malaysia" className="text-cyan-400 hover:text-cyan-300 transition-colors">Malaysia</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <span className="text-gray-400">SEO Services</span>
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
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full px-5 py-2 mb-6 backdrop-blur-sm"
              >
                <Search className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-300 text-sm font-semibold tracking-widest uppercase">SEO Company in Malaysia</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight"
              >
                Professional <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">SEO Services</span>
                <br />
                <span className="text-xl md:text-2xl font-medium text-gray-300">For Business Growth In Malaysia</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-base md:text-lg mb-5 leading-relaxed"
              >
                Li-Mat Soft Solutions is a trusted seo company in malaysia delivering result-driven digital marketing strategies for businesses across Malaysia. As a leading seo agency malaysia, we help businesses improve search rankings, increase organic traffic, and build a strong online presence through advanced SEO solutions.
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

              <Link to="/Malaysia" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Malaysia Home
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
                    src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2070&auto=format&fit=crop"
                    alt="SEO analytics dashboard — seo company in malaysia"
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
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative">
                <motion.img
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop"
                  alt="SEO Analytics — seo services in Malaysia"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                SEO <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Company in Malaysia</span>
              </h2>

              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  Li-Mat Soft Solutions is a trusted seo company in malaysia delivering result-driven digital marketing strategies for businesses across Malaysia. As a leading seo agency malaysia, we help businesses improve search rankings, increase organic traffic, and build a strong online presence through advanced SEO solutions.
                </p>
                <p>
                  Our expert team provides complete seo services in Malaysia designed for startups, enterprises, e-commerce businesses, and service providers. As a professional seo agency in malaysia, we focus on increasing visibility, generating qualified leads, and improving long-term online growth.
                </p>
                <p>
                  <span className="font-semibold text-cyan-600">LI-MAT Soft Solutions</span> has been delivering impactful SEO strategies and advanced search engine optimisation malaysia solutions for leading companies across Malaysia for over 10 years.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Visual Effects — 3 image cards */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <div className="grid md:grid-cols-3 gap-4">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2064&auto=format&fit=crop" alt="Keyword Research" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Keyword Research</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2034&auto=format&fit=crop" alt="On-Page Optimization" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">On-Page Optimization</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2015&auto=format&fit=crop" alt="Analytics & Reporting" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Analytics & Reporting</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SEO SERVICES ACCORDION ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(6 182 212) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', duration: 0.6 }} className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                <Search className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our SEO <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services in Malaysia</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our professional seo services in Malaysia are designed to improve search engine visibility and drive consistent organic traffic for businesses in Malaysia. As a trusted seo agency in malaysia, our SEO solutions include:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {seoServices.map((service, index) => (
              <ServiceAccordion key={service.title} service={service} index={index} />
            ))}
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center text-gray-600 text-lg mt-12 max-w-4xl mx-auto">
            Our experienced SEO specialists implement advanced search engine optimisation malaysia strategies to help businesses achieve higher rankings and better online performance.
          </motion.p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          E-COMMERCE SEO ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                E-Commerce <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">SEO Services</span>
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                We provide specialized seo services in Malaysia for e-commerce businesses looking to improve online sales and product visibility. Our e-commerce SEO solutions include:
              </p>
              <ul className="space-y-3">
                {ecommerceSEO.map((item, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="text-gray-600 leading-relaxed">
                As a trusted seo agency in malaysia, we help online stores achieve sustainable growth through advanced SEO strategies.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative">
                <motion.img
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop"
                  alt="E-commerce SEO Services Malaysia"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tl from-cyan-500/20 to-transparent rounded-2xl"></div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-2xl border border-gray-100"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">+250%</div>
                  <div className="text-sm text-gray-600">Organic Traffic Growth</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY CHOOSE US ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Why Choose Our <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">SEO Company</span> in Malaysia
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">Companies searching for the best seo services in Malaysia trust our expertise for consistent growth and long-term digital success.</p>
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
          INDUSTRIES ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              SEO Solutions for <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Every Industry</span> in Malaysia
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">As a leading seo company in malaysia, we provide advanced seo services in Malaysia for businesses across multiple industries.</p>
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
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
          PROCESS ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Our SEO <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">A structured, data-driven approach to deliver measurable SEO results for businesses in Malaysia.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 hidden md:block" />
              <div className="space-y-6">
                {processSteps.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/30 z-10">{item.step}</div>
                    <div className="flex-1 bg-gradient-to-br from-gray-900/80 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 hover:bg-white/5 hover:border-cyan-500/30 transition-all">
                      <h3 className="font-bold text-white text-lg md:text-xl mb-3">{item.title}</h3>
                      <ul className="space-y-1.5">
                        {item.details.map((detail, j) => (
                          <li key={j} className="flex items-start gap-2 text-gray-400 text-sm leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          BENEFITS ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Benefits of Our <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">SEO Services</span> in Malaysia
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">Discover how our advanced seo services in Malaysia can transform your online presence and drive sustainable business growth.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 hover:border-cyan-300 h-full flex flex-col hover:translate-y-[-4px] duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{benefit.description}</p>
                  <ul className="space-y-2 mt-auto">
                    {benefit.details.slice(0, 4).map((detail, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-gradient-to-br from-cyan-500 to-blue-600" />
                        <span>{detail}</span>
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
          HIRE CTA ★ DARK ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a24] to-[#0a0a0f] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Hire the Best <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">SEO Company</span> in Malaysia
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-4xl mx-auto">
              If you are searching for a trusted seo company in malaysia, experienced seo agency malaysia, professional seo agency in malaysia, or advanced seo services in Malaysia, Li-Mat Soft Solutions is your trusted digital growth partner.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-4 max-w-4xl mx-auto">
              We provide advanced search engine optimisation malaysia strategies tailored for startups, enterprises, e-commerce businesses, and service providers looking for long-term online success.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-4xl mx-auto">
              Businesses looking for the best seo services in Malaysia choose Li-Mat Soft Solutions for scalable SEO campaigns, higher search rankings, and measurable business growth.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#contact" className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:-translate-y-1 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2.5">
                  <PhoneCall className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Get Free Consultation
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TESTIMONIALS ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Client <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Testimonials</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">Hear from businesses across Malaysia who trust our seo services in Malaysia for their digital growth.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl border border-gray-200 hover:border-cyan-300 transition-all duration-300 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">{t.name.charAt(0)}</div>
                  <img src="https://www.limatsoftsolutions.co.in/assets/assets/images/google-review-icon.png" alt="Google Review" className="h-7 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
                <StarRating count={t.stars} />
                <p className="text-gray-600 text-xs leading-relaxed italic flex-1">"{t.feedback}"</p>
                <div className="border-t border-gray-100 pt-2">
                  <p className="font-bold text-gray-900 text-sm">— {t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}, Malaysia 🇲🇾</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FAQ ★ LIGHT ★
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-gray-600 text-lg">Everything you need to know about our SEO services in Malaysia.</p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="border border-gray-200 rounded-2xl overflow-hidden hover:border-cyan-300 transition-colors bg-white shadow-sm"
              >
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-cyan-50/30 transition-colors">
                  <h3 className="font-semibold text-gray-900 text-sm leading-relaxed">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-cyan-500 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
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
                      transition={{ delay: index * 0.12, type: 'spring', stiffness: 120, damping: 15 }}
                      whileHover={{ scale: 1.15, y: -8, transition: { duration: 0.3, type: 'spring' } }}
                      className="flex items-center justify-center group relative"
                    >
                      <motion.div className="absolute inset-0 bg-gray-300/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}></motion.div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gray-400 rounded-xl opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                        <img src={compliance.src} alt={compliance.alt} className="relative max-w-full h-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:drop-shadow-lg" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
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
