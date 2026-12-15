import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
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
import { useState, useEffect } from 'react';

// ── Services (same structure as WebDevelopmentPage) ───────────────────────────
const services = [
  {
    title: 'SaaS Application Development',
    description: 'Our SaaS application development services focus on creating secure, multi-tenant SaaS web solutions that enable you to scale the scope of your web app as your company grows.',
    icon: Cloud
  },
  {
    title: 'Front-end Development',
    description: 'With the reusable and component-driven architecture of React.js, Angular.js, and Vue.js, our front-end web development services help create highly interactive and responsive single-page web applications.',
    icon: Code2
  },
  {
    title: 'Back-end Development',
    description: 'As a leading web development company in Thailand, our backend developers use microservices architecture to achieve scalability, along with AWS and Azure services for hosting and SQL/NoSQL databases for reliable data management.',
    icon: Database
  },
  {
    title: 'Progressive Web Apps',
    description: 'Our website development in Thailand includes building progressive web apps that reduce bounce rates and increase engagement through mobile-first design, responsive UX, and modern web APIs.',
    icon: Smartphone
  },
  {
    title: 'Web App Development Services',
    description: 'We provide end-to-end web development in Thailand, offering full-cycle web app development services from design to integration and maintenance, ensuring secure, scalable, and high-performing applications.',
    icon: Globe2
  },
  {
    title: 'Digital Transformation',
    description: 'As a trusted website development company in Thailand, we support digital transformation by ensuring secure, seamless migration of existing applications to modern technologies without data loss.',
    icon: Zap
  },
  {
    title: 'Mobile Responsive Web Apps',
    description: 'Our responsive web development services use advanced mobile technologies to create scalable, user-friendly, and mobile-optimized web applications that enhance customer experience.',
    icon: Layers
  },
  {
    title: 'AI-based Web Apps',
    description: 'We specialize in AI web application development, building intelligent web apps that power recommendation engines, image recognition systems, and automation solutions.',
    icon: Cpu
  },
  {
    title: 'Custom Software Development Services',
    description: 'Our custom web development services focus on building tailored web applications that ensure scalability, compatibility, and consistent performance across multiple devices and browsers.',
    icon: Sparkles
  },
  {
    title: 'E-commerce Web Development Services',
    description: 'Our e-commerce website development services help create user-friendly online stores with seamless integrations, enabling businesses to build scalable and efficient e-commerce platforms.',
    icon: ShoppingCart
  }
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyChooseFeatures = [
  { icon: Target, title: 'Result-Driven Approach', description: 'As a trusted web development company in Thailand, we focus on delivering real business results. Our solutions are designed to improve engagement, increase conversions, and strengthen your online presence through effective website development in Thailand.' },
  { icon: Palette, title: 'Custom Solutions', description: 'We provide tailored web development in Thailand based on your business needs. Our team creates unique and scalable solutions that help your brand stand out in a competitive market.' },
  { icon: Search, title: 'SEO-Friendly Websites', description: 'Our website development company in Thailand builds websites optimized for search engines. We ensure fast performance, mobile responsiveness, and better visibility to attract organic traffic.' },
  { icon: Layers, title: 'Scalable Technology', description: 'We use modern tools and frameworks to deliver scalable web development in Thailand, allowing your website to grow smoothly as your business expands.' },
  { icon: Zap, title: 'Fast & Reliable Delivery', description: 'As a professional web development company in Thailand, we ensure timely project delivery while maintaining quality, security, and performance standards.' },
  { icon: ShieldCheck, title: 'Transparent Support', description: 'Our website development company in Thailand believes in clear communication and provides ongoing support to ensure your website runs smoothly.' },
  { icon: BarChartBig, title: 'Cost-Effective Services', description: 'We offer affordable website development in Thailand without compromising on quality, helping businesses get the best value for their investment.' },
  { icon: Users, title: 'User-Focused Design', description: 'Our web development in Thailand focuses on creating user-friendly and responsive designs that enhance user experience across all devices.' },
];

// ── Technologies ──────────────────────────────────────────────────────────────
const technologies = [
  { name: 'React', icon: Code2, color: 'from-blue-500 to-blue-600', features: ['Interactive UI for modern web development', 'Fast and responsive website development', 'Scalable front end web applications'] },
  { name: 'Node.js', icon: Cpu, color: 'from-emerald-500 to-teal-600', features: ['High-performance back end development', 'Real-time web app development solutions', 'Scalable server-side web development'] },
  { name: 'Laravel', icon: Layers, color: 'from-purple-500 to-indigo-600', features: ['Secure PHP website development framework', 'Custom web application development solutions', 'Advanced back end web development'] },
  { name: 'PHP', icon: Globe, color: 'from-blue-600 to-indigo-600', features: ['Dynamic website development solutions', 'Secure and flexible web development', 'Reliable server-side scripting'] },
  { name: 'Python', icon: Brain, color: 'from-violet-500 to-purple-600', features: ['Advanced web app development capabilities', 'Automation and scalable web development', 'High-performance back end development'] },
  { name: 'Angular', icon: Blocks, color: 'from-red-500 to-rose-600', features: ['Enterprise-level website development', 'Responsive front end web development', 'Dynamic web application development'] },
  { name: 'MongoDB', icon: Database, color: 'from-teal-500 to-emerald-600', features: ['Scalable database for web development', 'High-speed data management systems', 'Flexible web app development storage'] },
  { name: 'MySQL', icon: Database, color: 'from-cyan-500 to-blue-600', features: ['Reliable database for website development', 'Secure data management for web applications', 'Structured back end development support'] },
  { name: 'HTML5', icon: MonitorSmartphone, color: 'from-orange-500 to-amber-500', features: ['Modern responsive website development', 'SEO-friendly web development structure', 'Cross-device compatibility'] },
  { name: 'CSS3', icon: Palette, color: 'from-pink-500 to-rose-600', features: ['Attractive website development styling', 'Responsive web development layouts', 'Enhanced user interface design'] },
  { name: 'JavaScript', icon: Sparkles, color: 'from-amber-400 to-yellow-500', features: ['Interactive website development features', 'Dynamic front end web development', 'Improved user experience in web applications'] },
];

// ── Industries ────────────────────────────────────────────────────────────────
const industries = [
  { title: 'E-commerce', icon: ShoppingCart, description: 'E-commerce website development for online stores', details: ['E-commerce website development for online stores', 'Secure payment gateway integration', 'Responsive web development for better shopping experience'] },
  { title: 'Healthcare', icon: HeartPulse, description: 'Healthcare website development with appointment booking', details: ['Healthcare website development with appointment booking', 'Secure patient management systems', 'Responsive web development for medical platforms'] },
  { title: 'Education', icon: GraduationCap, description: 'Educational website development for schools and institutes', details: ['Educational website development for schools and institutes', 'E-learning and student portal systems', 'Interactive web development solutions for online learning'] },
  { title: 'Finance', icon: Landmark, description: 'Secure website development for financial businesses', details: ['Secure website development for financial businesses', 'Customer dashboard and banking portal development', 'Web development focused on security and performance'] },
  { title: 'Real Estate', icon: Building2, description: 'Real estate website development with property listings', details: ['Real estate website development with property listings', 'Lead generation and inquiry systems', 'Responsive web development for property platforms'] },
  { title: 'Hospitality', icon: Hotel, description: 'Hotel and restaurant website development', details: ['Hotel and restaurant website development', 'Online booking and reservation systems', 'Web development for better customer engagement'] },
  { title: 'Logistics', icon: Truck, description: 'Logistics website development with tracking systems', details: ['Logistics website development with tracking systems', 'Inventory and shipment management portals', 'Scalable web development solutions for operations'] },
  { title: 'Technology', icon: Cpu, description: 'SaaS and software website development', details: ['SaaS and software website development', 'Cloud-based web application development', 'Advanced web development for tech businesses'] },
  { title: 'Startups', icon: Rocket, description: 'Startup website development for online presence', details: ['Startup website development for online presence', 'Custom web development for MVP platforms', 'Scalable website development solutions for growth'] },
];

// ── Process Steps ─────────────────────────────────────────────────────────────
const processSteps = [
  { step: '01', title: 'Requirement Analysis', description: 'Understanding business goals and project requirements. Planning scalable web app development solutions. Research-focused web development strategy.' },
  { step: '02', title: 'UI/UX Design', description: 'User-friendly website development interfaces. Responsive and modern web development layouts. Optimized design for better user engagement.' },
  { step: '03', title: 'Front End & Back End Coding', description: 'Secure front end & back end development. Scalable web app development architecture. High-performance website and web application development.' },
  { step: '04', title: 'Testing & Deployment', description: 'Performance testing for web development projects. Secure deployment of website development solutions. Bug fixing and optimization before launch.' },
  { step: '05', title: 'Maintenance & Optimization', description: 'Regular updates for website development systems. Web app development performance monitoring. Ongoing support and security optimization.' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Anan Chaiyaporn', feedback: 'We hired this team for web development in Thailand, and the results were excellent. They understood our business needs and delivered a fast, modern, and user-friendly website. Highly recommended website development company in Thailand.', stars: 5 },
  { name: 'Suda Rattanakosin', feedback: 'Very professional web development company in Thailand. Their team handled everything from design to development smoothly. Our website performance improved a lot after their website development in Thailand service.', stars: 5 },
  { name: 'Kritsada Wongchai', feedback: 'Amazing experience working with this website development company in Thailand. They created a scalable and SEO-friendly website that helped us grow our online presence. Truly reliable for web development in Thailand.', stars: 5 },
  { name: 'Natcha Siriporn', feedback: 'I am very happy with their website development in Thailand services. The team was supportive, responsive, and delivered the project on time. One of the best web development companies in Thailand.', stars: 5 },
  { name: 'Somchai Boonmee', feedback: 'They provided high-quality web development in Thailand with great attention to detail. Our website now loads faster and looks more professional. Highly recommend this website development company in Thailand.', stars: 5 },
  { name: 'Pimchanok Kittipong', feedback: 'Excellent service and communication. This web development company in Thailand helped us build a strong online presence with a clean and responsive design. Very satisfied with their website development in Thailand.', stars: 5 },
  { name: 'Thanawat Suksan', feedback: 'Professional team with great technical knowledge. Their web development in Thailand services are reliable and efficient. I would definitely recommend this website development company in Thailand to others.', stars: 5 },
  { name: 'Orathai Phanich', feedback: 'Great experience from start to finish. They delivered a high-performing website through their website development in Thailand service. One of the most trusted web development companies in Thailand.', stars: 5 },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'Why is Li-Mat Soft Solutions considered a trusted web development company in Thailand?', a: 'Li-Mat Soft Solutions is a professional web development company in Thailand offering modern, scalable, and SEO-friendly digital solutions for businesses of all sizes. Our expertise in web development and website development helps brands build a strong online presence.' },
  { q: 'What web development services does Li-Mat Soft Solutions provide?', a: 'Our web development services include custom websites, e-commerce platforms, business portals, responsive design, web applications, and advanced digital solutions tailored to business requirements.' },
  { q: 'Why should businesses choose your website development company in Thailand?', a: 'As a leading website development company in Thailand, we focus on quality, performance, SEO optimization, and user experience to deliver high-performing websites that support business growth.' },
  { q: 'Do you provide website development in Thailand for startups and enterprises?', a: 'Yes, we provide website development in Thailand for startups, small businesses, and enterprises with scalable solutions customized to each business model.' },
  { q: 'What makes your web development in Thailand different from other agencies?', a: 'Our web development in Thailand combines advanced technologies, responsive design, SEO optimization, and secure architecture to create future-ready digital platforms.' },
  { q: 'Is Li-Mat Soft Solutions a reliable website development company for e-commerce websites?', a: 'Yes, our website development company specializes in e-commerce website development with secure payment integration, mobile responsiveness, and SEO-focused structure.' },
  { q: 'How does your web development company ensure website performance?', a: 'Our web development company uses optimized coding practices, fast-loading frameworks, secure hosting architecture, and responsive layouts to ensure high performance and reliability.' },
  { q: 'Do you offer SEO-friendly website development services?', a: 'Yes, our website development services are SEO optimized to improve rankings, increase visibility, and drive organic traffic for businesses in Thailand.' },
  { q: 'Can your website development company in Thailand create custom business solutions?', a: 'Yes, our website development company in Thailand creates custom websites and web applications tailored to business goals, industry requirements, and customer engagement strategies.' },
  { q: 'How can I get started with Li-Mat Soft Solutions for web development in Thailand?', a: 'You can contact Li-Mat Soft Solutions to discuss your web development, website development, or custom digital solution requirements for your business in Thailand.' },
];

const techStack = ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'];

const compliances = [
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/1.png', alt: 'Compliance 1' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/2.png', alt: 'Compliance 2' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/3.png', alt: 'Compliance 3' },
  { src: 'https://www.limatsoftsolutions.co.in/assets/images/Website/4.png', alt: 'Compliance 4' }
];

// ─── ServiceAccordion (same as WebDevelopmentPage) ───────────────────────────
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
export default function ThailandWebDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openIndustry, setOpenIndustry] = useState<number | null>(null);

  useEffect(() => {
    document.title = "BEST WEB DEVELOPMENT COMPANY IN THAILAND|2026";
    
    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Best Web Development Company in Thailand offering professional website development, website and app development.');

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'web development, website development, website development company, web development company, web development in thailand, website development in thailand, website development company in thailand, web development company in thailand');

    // Update or create canonical link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', 'https://limatsoftsolutions.com/thailand/web-development-company-in-thailand');
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <title>BEST WEB DEVELOPMENT COMPANY IN THAILAND|2026</title>
      <meta name="description" content="Best Web Development Company in Thailand offering professional website development, website and app development." />
      <meta name="keywords" content="web development, website development, website development company, web development company, web development in thailand, website development in thailand, website development company in thailand, web development company in thailand" />
      <link rel="canonical" href="https://limatsoftsolutions.com/thailand/web-development-company-in-thailand" />

      <Header />
      
      {/* ═══════════════════════════════════════════════════════════════
          HERO BANNER (same design as WebDevelopmentPage)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2074&auto=format&fit=crop"
            alt="Web Development Thailand"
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
            <Link to="/Thailand" className="text-cyan-400 hover:text-cyan-300 transition-colors">Thailand</Link>
            <ChevronDown className="w-4 h-4 text-gray-500 -rotate-90" />
            <span className="text-gray-400">Web Development</span>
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
                Web <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Development</span>
                <br />
                <span className="text-xl md:text-2xl">Services in Thailand</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-base md:text-lg mb-5 leading-relaxed"
              >
                Comprehensive solutions tailored to transform your digital presence. Li-Mat Soft Solutions is Thailand's leading web development company delivering high-performance, scalable, and SEO-friendly websites.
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

              <Link to="/Thailand" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Thailand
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
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop"
                    alt="Web developers working together on a project in Thailand"
                    className="rounded-2xl shadow-2xl shadow-cyan-500/30 border border-cyan-500/20"
                  />
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Code2 className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl shadow-2xl"
                >
                  <Globe2 className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CONTENT SECTION (same layout as WebDevelopmentPage)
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
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                  alt="Web Development Process in Thailand — Developer Team"
                  className="rounded-2xl shadow-2xl border border-gray-200"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Web <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Development in Thailand</span>
              </h2>
              
              <div className="text-gray-700 space-y-4 text-lg leading-relaxed">
                <p>
                  Web development is closely related to the design of website and app features and functionality. As a leading web development company in Thailand, we specialize in building modern, high-performance websites that help businesses grow online.
                </p>
                <p>
                  Our website development in Thailand covers everything from responsive front-end design to robust back-end architecture. We use cutting-edge technologies including React, Node.js, Python, and PHP to deliver scalable web solutions.
                </p>
                <p>
                  <span className="font-semibold text-cyan-600">LI-MAT Soft Solutions</span> has been delivering impactful and engaging web products for leading companies across Thailand for over 10 years, helping businesses establish a strong digital presence.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-4 order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                How does it <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">impact businesses in Thailand?</span>
              </h2>
              
              <div className="text-gray-600 space-y-3 text-base leading-relaxed">
                <p>
                  Web design and development help in promoting the brand name of companies across Thailand. If a company's website is accessible by the World Wide Web, the company is considered to be operating globally — opening doors to international customers.
                </p>
                <p>
                  At <span className="font-semibold text-cyan-600">LI-MAT Soft Solutions</span>, we professionally design, redesign, and support customer-facing and enterprise web apps to achieve high conversion and adoption rates using trending technologies like MERN, MEAN, Python, Java, Spring, and PHP.
                </p>
                <p>
                  As a trusted website development company in Thailand, we help businesses build scalable, SEO-friendly websites that drive traffic, engagement, and revenue growth across the Thai market.
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-1 lg:order-2">
              <div className="relative">
                <motion.img 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                  alt="Business Impact — web development company in Thailand"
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
                  <div className="text-sm text-gray-600">Years in Thailand</div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Visual Effects — 3 image cards */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 mt-20">
            <div className="grid md:grid-cols-3 gap-4">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop" alt="Frontend Development" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Frontend Development</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" alt="Backend Systems" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Backend Systems</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="relative group overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" alt="Full Stack Solutions" className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end p-4">
                  <p className="text-white font-semibold">Full Stack Solutions</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES ACCORDION (same design as WebDevelopmentPage)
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
              Our Web Development <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive web development solutions tailored to transform your digital presence in Thailand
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
              Why Choose Our <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Web Development Company</span> in Thailand
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">We combine expertise, innovation, and scalable technology to deliver exceptional web development results for businesses across Thailand.</p>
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
          TECHNOLOGIES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Technologies Used in Our <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Web Dev Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">As a modern web development company, we use advanced frameworks and technologies to deliver scalable solutions.</p>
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
              Website Development in Thailand for <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Every Industry</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">Our website development company in Thailand serves businesses across multiple industries with tailored, high-performance web solutions.</p>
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
                    {openIndustry === i && (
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
              Advanced Web App Development <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Solutions in Thailand</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">We provide advanced web app development services for companies seeking scalable digital transformation.</p>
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
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">If you are searching for a reliable website development company in Thailand, expert website developers, or scalable web application development services, Li-Mat Soft Solutions is your trusted partner.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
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
                  <p className="text-xs text-gray-400">Thailand 🇹🇭</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-gray-600 text-lg">Everything you need to know about our web development services in Thailand.</p>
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
          COMPLIANCES (same as WebDevelopmentPage)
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
