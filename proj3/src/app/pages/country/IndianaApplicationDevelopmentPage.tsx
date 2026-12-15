import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Code2, Smartphone, Globe2, Layers, Zap, ShoppingCart, Cloud, Sparkles,
  Database, Cpu, Star, CheckCircle2, PhoneCall, ArrowRight, Globe,
  ShieldCheck, BarChartBig, Building2, GraduationCap, Rocket, Check,
  ChevronDown, HelpCircle, Mail, MapPin, ExternalLink, ShieldAlert,
  ServerCog, MonitorSmartphone, Laptop, Terminal, Lock, Send, Clock, CheckCircle
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { FloatingCTA } from '../../components/FloatingCTA';

// ── Application Development Services ──────────────────────────────────────────
const appDevServices = [
  {
    number: '01',
    title: 'Custom Application Development',
    description: 'We transform business ideas into functional applications with customized features and workflows. Our development approach focuses on your business objectives, user requirements, and long-term goals.',
    icon: Sparkles,
    gradient: 'from-cyan-500 to-blue-600',
    tags: ['Tailored Workflows', 'Custom Architecture', 'Long-term Growth']
  },
  {
    number: '02',
    title: 'Mobile Application Development',
    description: 'We build mobile applications that make your business services accessible to users wherever they are. With convenient features and simple navigation, we create apps that offer smooth everyday interactions.',
    icon: Smartphone,
    gradient: 'from-blue-500 to-indigo-600',
    tags: ['iOS & Android', 'Cross-Platform', 'Intuitive UI/UX']
  },
  {
    number: '03',
    title: 'Business Application Development',
    description: 'We develop digital applications that simplify business processes, reduce repetitive tasks, and organize important information. Our solutions help businesses manage daily activities and improve operational efficiency.',
    icon: Building2,
    gradient: 'from-indigo-500 to-purple-600',
    tags: ['Process Automation', 'Task Streamlining', 'Operational Efficiency']
  },
  {
    number: '04',
    title: 'Web Application Development',
    description: 'We create browser-based applications that connect users with your business services and digital tools. Our solutions focus on easy accessibility, functional layouts, and consistent performance across supported devices.',
    icon: Globe2,
    gradient: 'from-purple-500 to-pink-600',
    tags: ['Cloud Browser Apps', 'Responsive Layouts', 'Cross-Device Sync']
  },
  {
    number: '05',
    title: 'Secure Application Development',
    description: 'We follow security-focused development practices to help safeguard application data and user information. Our solutions prioritize controlled access, reliable functionality, and data protection.',
    icon: ShieldCheck,
    gradient: 'from-emerald-500 to-teal-600',
    tags: ['Role-Based Access', 'Data Encryption', 'Security Compliance']
  }
];

// ── Who Can Benefit ───────────────────────────────────────────────────────────
const targetAudiences = [
  {
    title: 'Startups',
    description: 'Our application development solutions in Indiana help startups transform new business ideas into functional digital products. We develop applications with essential features, flexible functionality, and room for future expansion.',
    icon: Rocket,
    highlight: 'MVP & Expansion Ready',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Small Businesses',
    description: 'Our custom application development in Indiana helps small businesses organize daily operations and manage customer information. We create practical applications that simplify routine activities and improve business efficiency.',
    icon: Laptop,
    highlight: 'Operational Efficiency',
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    title: 'Educational Institutions',
    description: 'We provide application development services in Indiana for educational institutions looking to improve student engagement and academic management. Our applications support learning activities, communication, and administrative processes.',
    icon: GraduationCap,
    highlight: 'Learning & Admin Portals',
    gradient: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'eCommerce Businesses',
    description: 'Our app development services in Indiana help eCommerce businesses create convenient online shopping experiences. We develop applications with product browsing, order management, and customer-focused features.',
    icon: ShoppingCart,
    highlight: 'Seamless Online Shopping',
    gradient: 'from-pink-500 to-rose-600'
  },
  {
    title: 'Established Companies',
    description: 'Our business application development in Indiana supports established companies in organizing workflows and managing complex business operations. We create customized applications that improve coordination, information management, and productivity.',
    icon: Building2,
    highlight: 'Enterprise Coordination',
    gradient: 'from-amber-500 to-orange-600'
  }
];

// ── Development Process ───────────────────────────────────────────────────────
const processSteps = [
  {
    step: '01',
    title: 'Requirement Analysis',
    description: 'We understand your business objectives, target audience, and essential application features. This helps us identify suitable development requirements and establish a clear direction for your project.',
    icon: TargetIcon
  },
  {
    step: '02',
    title: 'Planning',
    description: 'We prepare a structured development roadmap by organizing application features, project requirements, and technical specifications. This keeps the development process organized and aligned with your business goals.',
    icon: Layers
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description: 'We create engaging application layouts with simple navigation and attractive interfaces. Our design approach focuses on usability and making everyday interactions comfortable for users.',
    icon: LayoutGridIcon
  },
  {
    step: '04',
    title: 'Development',
    description: 'We transform approved designs into functional applications using suitable development technologies. Our approach focuses on useful features, flexible functionality, and reliable performance.',
    icon: Code2
  },
  {
    step: '05',
    title: 'Testing',
    description: 'We evaluate applications for functionality, usability, security, and performance issues. This process helps identify errors and improve the overall application experience.',
    icon: ShieldCheck
  },
  {
    step: '06',
    title: 'Launch and Support',
    description: 'We assist with application deployment and post-launch improvements. Our technical support helps maintain application performance through updates, troubleshooting, and ongoing improvements.',
    icon: Rocket
  }
];

function TargetIcon(props: any) {
  return <Sparkles {...props} />;
}

function LayoutGridIcon(props: any) {
  return <Layers {...props} />;
}

// ── Creating an App from Scratch in Indiana ───────────────────────────────────
const scratchPillars = [
  {
    title: 'Custom App Development',
    description: 'We create customized applications that match your business objectives and working requirements. From unique features to specific functionalities, every application is developed to suit your business needs. Our solutions help turn your ideas into practical digital products.',
    icon: Code2
  },
  {
    title: 'User-Friendly App Design',
    description: 'We design attractive application interfaces with clear layouts and easy navigation. Our focus is on making applications simple to understand and comfortable to use. This helps users interact with your app without unnecessary complexity.',
    icon: MonitorSmartphone
  },
  {
    title: 'Business App Development',
    description: 'We develop business applications that help manage daily operations, customer information, and internal workflows. Our solutions simplify routine activities and improve information management. Each application is planned to support your business processes.',
    icon: Building2
  },
  {
    title: 'Secure App Development',
    description: 'We follow security-focused development practices to help protect important business and user information. Our applications are designed with reliable functionality and appropriate data protection measures. We prioritize secure access and dependable performance.',
    icon: Lock
  },
  {
    title: 'Scalable App Solutions',
    description: 'We build flexible applications that can adapt as your business requirements change. Our Creating an App from Scratch in Indiana solutions support future feature additions and improvements. This allows your application to grow alongside your business.',
    icon: Zap
  }
];

// ── Why Choose Li-Mat Soft Solutions ──────────────────────────────────────────
const whyChoosePoints = [
  {
    title: 'Customized Application Solutions',
    description: 'We develop applications tailored to your business goals, requirements, and workflows. Each solution includes relevant features designed around your specific needs. This helps deliver practical and effective business applications.',
    icon: Sparkles
  },
  {
    title: 'Modern Development Technologies',
    description: 'We use modern development technologies to build functional and reliable applications. Our approach focuses on performance, flexibility, and compatibility. This helps businesses keep up with changing digital requirements.',
    icon: Cpu
  },
  {
    title: 'User-Friendly Application Interfaces',
    description: 'We create clean and attractive application interfaces with simple navigation. Our designs make it easier for users to access features and complete tasks.',
    icon: Laptop
  },
  {
    title: 'Secure and Scalable Development',
    description: 'We follow security-focused practices to help protect application data and information. Our scalable development approach allows applications to adapt as business needs change. This supports reliable performance and future improvements.',
    icon: ShieldCheck
  },
  {
    title: 'Professional Technical Support',
    description: 'We provide technical assistance to help maintain application functionality. Our support includes updates, improvements, and troubleshooting when required. We aim to keep your application running smoothly.',
    icon: Terminal
  },
  {
    title: 'Business-Focused Development Strategies',
    description: 'We plan application development around your business objectives and operational needs. Our strategies focus on useful features and practical solutions. This helps businesses improve workflows and achieve their digital goals.',
    icon: BarChartBig
  }
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  {
    question: 'What is application development?',
    answer: 'Application development is the process of planning, designing, building, testing, and maintaining software applications. It involves creating digital solutions that meet specific user needs and business requirements. Applications can be developed for mobile devices, websites, and business operations.'
  },
  {
    question: 'Why choose application development services in Indiana?',
    answer: 'Professional application development services help Indiana businesses build digital solutions that match their goals and customer expectations. Customized applications can simplify daily operations, improve productivity, and provide better user experiences. They also help businesses adapt to changing technology requirements.'
  },
  {
    question: 'Can you develop custom business applications?',
    answer: 'Yes, we develop custom business applications based on your specific requirements, workflows, and operational goals. Our solutions can include customized features, simple navigation, and business-focused functionality. We aim to create applications that make everyday business activities easier.'
  },
  {
    question: 'Do you develop mobile and web applications?',
    answer: 'Yes, Li-Mat Soft Solutions develops both mobile and web applications for different business needs. We focus on user-friendly designs, useful features, and smooth functionality across supported devices. Our development approach helps businesses make their services more accessible to customers.'
  },
  {
    question: 'How does application development help businesses?',
    answer: 'Application development helps businesses manage operations, automate repetitive tasks, and organize important information. It can also improve customer communication, simplify workflows, and provide convenient access to services. These improvements support productivity and long-term business growth.'
  }
];

export default function IndianaApplicationDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'application-development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formPayload = new FormData();
      formPayload.append('name', formData.name);
      formPayload.append('email', formData.email);
      formPayload.append('phone', formData.phone);
      formPayload.append('service', formData.service || 'Application Development (Indiana)');
      formPayload.append('project_details', formData.message || '');

      const endpoints = [
        '/Admin/free_consultant.php',
        '/free_consultant.php',
        'https://limatsoftsolutions.com/Admin/free_consultant.php'
      ];

      let data = null;
      for (const url of endpoints) {
        try {
          const response = await fetch(url, {
            method: 'POST',
            body: formPayload
          });
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const resJson = await response.json();
            if (resJson && (resJson.rc === '1' || resJson.success === true)) {
              data = resJson;
              break;
            }
          }
        } catch {
          // try next endpoint
        }
      }

      if (data) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', service: 'application-development', message: '' });
        window.location.href = '/indiana/thank-you.html';
      } else {
        setError('Error submitting form. Please try again or call us at +91 8799488096');
      }
    } catch {
      setError('Error submitting form. Please try again or call us at +91 8799488096');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Meta Title
    document.title = 'Best Application Development Software in Indiana | Li-Mat';

    // 2. Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Discover the best application development software in Indiana with Li-Mat Soft Solutions. Build custom, scalable, and user-friendly applications for your business.'
    );

    // 3. Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content',
      'best application development software in indiana, application development indiana, app development software indiana, custom application development indiana, mobile application development indiana, business application development indiana, web application development indiana, create app from scratch indiana'
    );

    // 4. Meta Robots for full crawling access
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 5. Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', 'https://www.limatsoftsolutions.com/indiana/best-application-development-software-in-indiana');

    // 6. JSON-LD Structured Data Schema
    const schemaId = 'schema-app-dev-indiana';
    let scriptTag = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = schemaId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://www.limatsoftsolutions.com/indiana/best-application-development-software-in-indiana#service',
          name: 'Best Application Development Software in Indiana',
          serviceType: 'Application Development, Web & Mobile App Development',
          provider: {
            '@type': 'Organization',
            name: 'Li-Mat Soft Solutions',
            url: 'https://limatsoftsolutions.com/',
            telephone: '+91 8799488096',
            email: 'info@limatsoftsolutions.co.in'
          },
          areaServed: {
            '@type': 'State',
            name: 'Indiana',
            addressCountry: 'US'
          },
          description: 'Li-Mat Soft Solutions provides the Best Application Development Software in Indiana to help businesses build customized, secure, and user-friendly applications for business growth.'
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://www.limatsoftsolutions.com/indiana/best-application-development-software-in-indiana#faq',
          mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://www.limatsoftsolutions.com/indiana/best-application-development-software-in-indiana#breadcrumb',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.limatsoftsolutions.com/'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Indiana',
              item: 'https://www.limatsoftsolutions.com/indiana'
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Best Application Development Software in Indiana',
              item: 'https://www.limatsoftsolutions.com/indiana/best-application-development-software-in-indiana'
            }
          ]
        }
      ]
    };

    scriptTag.textContent = JSON.stringify(structuredData);

    return () => {
      // Optional cleanup on unmount
    };
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-cyan-500 selection:text-white">
      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO BANNER
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-[#070b19] via-[#0f172a] to-[#020617] pt-32 sm:pt-36 pb-20">
        {/* Glow Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400 mb-8 flex-wrap">
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/indiana" className="text-cyan-400 hover:text-cyan-300 transition-colors">Indiana</Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-300 font-medium">Best Application Development Software in Indiana</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Indiana's Premier Software & App Partner</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6"
              >
                Best Application Development{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Software in Indiana
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl font-normal"
              >
                Li-Mat Soft Solutions provides the Best Application Development Software in Indiana to help businesses build customized, secure, and user-friendly applications for business growth.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={scrollToContact}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-semibold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Build Your Application</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="tel:+918799488096"
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
                >
                  <PhoneCall className="w-5 h-5 text-cyan-400" />
                  <span>+91 8799488096</span>
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white">100%</div>
                  <div className="text-xs sm:text-sm text-gray-400">Custom Built</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-cyan-400">Enterprise</div>
                  <div className="text-xs sm:text-sm text-gray-400">Security Aligned</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-purple-400">24/7</div>
                  <div className="text-xs sm:text-sm text-gray-400">Support & Guidance</div>
                </div>
              </motion.div>
            </div>

            {/* Hero Right Visual Image */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-3xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500" />
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1974&auto=format&fit=crop"
                    alt="Best Application Development Software in Indiana - Custom Web and Mobile Apps"
                    className="w-full h-[380px] sm:h-[440px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b19]/90 via-[#070b19]/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">Custom Web &amp; Mobile Apps</div>
                        <div className="text-cyan-300 text-xs">Scalable &amp; Secure Solutions in Indiana</div>
                      </div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1: OUR APPLICATION DEVELOPMENT SERVICES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5 text-cyan-700" />
              <span>Full-Stack Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Our Application Development Services
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Li-Mat Soft Solutions provides application development solutions for businesses looking to build reliable and user-friendly digital products. We focus on customized features, modern technologies, and practical development approaches to meet different business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {appDevServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-md`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-3xl font-extrabold text-gray-200 tracking-tight font-mono">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-xs font-medium px-2.5 py-1 rounded-md bg-gray-100 text-gray-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Quick Consultation CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="rounded-2xl p-8 bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-950 text-white flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Have a Unique Application Concept?</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Talk to our Indiana application development architects today to receive a free roadmap and feasibility analysis.
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-950 font-bold text-sm hover:opacity-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Free Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2: WHO CAN BENEFIT FROM APPLICATION DEVELOPMENT?
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Building2 className="w-3.5 h-3.5 text-purple-700" />
              <span>Tailored for Every Industry</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Who Can Benefit from Application Development?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Application development can support businesses across different industries. Li-Mat Soft Solutions creates customized solutions for startups, small businesses, educational institutions, and established companies looking to improve their digital operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {targetAudiences.map((audience, idx) => {
              const Icon = audience.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-2xl p-7 bg-white border border-gray-200 hover:border-blue-400/60 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${audience.gradient} flex items-center justify-center text-white shadow`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{audience.title}</h3>
                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                          {audience.highlight}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {audience.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" />
                    <span>Engineered for Indiana Businesses</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3: OUR APPLICATION DEVELOPMENT PROCESS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-[#0a0f1d] to-[#040813] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Structured Execution</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Our Application Development Process
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Finding the Best Application Development Software in Indiana requires understanding project requirements, selecting suitable technologies, and following an organized development process. At Li-Mat Soft Solutions, we focus on each stage to create applications that meet business expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, sIdx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: sIdx * 0.08 }}
                  className="rounded-2xl p-7 bg-white/5 border border-white/10 hover:border-cyan-400/40 backdrop-blur-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30">
                        Step {step.step}
                      </span>
                      <Icon className="w-5 h-5 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.step}. {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4: CREATING AN APP FROM SCRATCH IN INDIANA
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Code2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Ground-Up Development</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Creating an App from Scratch in Indiana
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Li-Mat Soft Solutions helps businesses turn their ideas into functional and customized applications. Our Creating an App from Scratch in Indiana services focus on modern technologies, smooth functionality, and business-specific requirements. We build flexible applications designed to support your business goals and future growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {scratchPillars.map((pillar, pIdx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: pIdx * 0.1 }}
                  className="rounded-2xl p-7 bg-gray-50 border border-gray-200 hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2.5">
                      {pIdx + 1}. {pillar.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-200/60 flex items-center gap-2 text-xs font-medium text-emerald-700">
                    <Check className="w-4 h-4" /> Built for Scale &amp; Performance
                  </div>
                </motion.div>
              );
            })}

            {/* Quick Fact Card */}
            <div className="rounded-2xl p-7 bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Indiana Fast Delivery</span>
                <h3 className="text-2xl font-bold mt-2 mb-3">Turn Ideas into Reality</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Whether building an internal operations hub or a customer-facing mobile application, our Indiana team delivers clean architecture from day one.
                </p>
              </div>
              <button
                onClick={scrollToContact}
                className="mt-6 py-3 px-5 rounded-xl bg-white text-blue-700 font-bold text-sm hover:bg-gray-100 transition-colors text-center cursor-pointer"
              >
                Schedule Architecture Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 5: WHY CHOOSE LI-MAT SOFT SOLUTIONS?
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 text-blue-700" />
              <span>Proven Reliability</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Why Choose Li-Mat Soft Solutions?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              We bring decades of combined software engineering experience to deliver high-performing digital applications tailored to your business needs in Indiana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoosePoints.map((point, wIdx) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={wIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: wIdx * 0.08 }}
                  className="bg-white rounded-2xl p-7 border border-gray-200 hover:border-blue-500/50 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {wIdx + 1}. {point.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQ)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-700" />
              <span>Common Inquiries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Find answers to the most common questions about our application development services and software solutions in Indiana.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm transition-all hover:border-gray-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-semibold text-gray-900 hover:text-cyan-700 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg">
                      {index + 1}. {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-cyan-600' : ''}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 7: CONTACT LI-MAT SOFT SOLUTIONS
      ═══════════════════════════════════════════════════════════════ */}
      <section id="contact-section" className="py-20 sm:py-28 bg-gradient-to-br from-[#060a17] via-[#0f172a] to-[#020617] text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/15 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/15 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1.2s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left - Contact Info & Highlights */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6">
                <PhoneCall className="w-3.5 h-3.5 text-cyan-400" />
                <span>Indiana Dedicated Desk</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
                Contact Li-Mat{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Soft Solutions
                </span>
              </h2>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
                Need reliable application solutions for your Indiana business? Li-Mat Soft Solutions can help turn your ideas into functional applications.
              </p>

              <div className="space-y-4 mb-8">
                <a
                  href="tel:+918799488096"
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Phone</div>
                    <div className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      +91 8799488096
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:info@limatsoftsolutions.co.in"
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/50 hover:bg-white/[0.08] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Email</div>
                    <div className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors truncate">
                      info@limatsoftsolutions.co.in
                    </div>
                  </div>
                </a>

                <a
                  href="https://limatsoftsolutions.com/?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/50 hover:bg-white/[0.08] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Website</div>
                    <div className="text-base sm:text-lg font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                      <span>Li-Mat Soft Solutions</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              </div>

              {/* Trust Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                  <div className="text-lg font-bold text-white">24/7</div>
                  <div className="text-xs text-gray-400">Support</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Send className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                  <div className="text-lg font-bold text-white">48hrs</div>
                  <div className="text-xs text-gray-400">Response</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <CheckCircle className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                  <div className="text-lg font-bold text-white">100%</div>
                  <div className="text-xs text-gray-400">Custom</div>
                </div>
              </div>
            </div>

            {/* Right - Sleek Glassmorphic Consultation Form */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl pointer-events-none" />
                <div className="relative bg-white/[0.06] backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl">
                  <div className="mb-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                      Request a Free Consultation
                    </h3>
                    <p className="text-sm text-gray-400">
                      Share your application goals in Indiana and our engineering team will prepare a tailored roadmap.
                    </p>
                  </div>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2">Thank You!</h4>
                      <p className="text-gray-300 font-medium">
                        Thanks for submitting! Our team will approach you soon.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="indiana-app-name" className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="indiana-app-name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                            placeholder="John Doe"
                          />
                        </div>

                        <div>
                          <label htmlFor="indiana-app-phone" className="block text-sm font-medium text-gray-300 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="indiana-app-phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                            placeholder="+91 87994 88096"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="indiana-app-email" className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="indiana-app-email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                            placeholder="john@company.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="indiana-app-service" className="block text-sm font-medium text-gray-300 mb-2">
                            Application Type *
                          </label>
                          <select
                            id="indiana-app-service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                          >
                            <option value="application-development" className="bg-slate-900 text-white">Custom Application Development</option>
                            <option value="mobile" className="bg-slate-900 text-white">Mobile Application Development</option>
                            <option value="business-app" className="bg-slate-900 text-white">Business Application Development</option>
                            <option value="web-app" className="bg-slate-900 text-white">Web Application Development</option>
                            <option value="secure-app" className="bg-slate-900 text-white">Secure Application Development</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="indiana-app-message" className="block text-sm font-medium text-gray-300 mb-2">
                          Project Details
                        </label>
                        <textarea
                          id="indiana-app-message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 resize-none transition-all"
                          placeholder="Tell us about your application requirements, target users, and timeline..."
                        />
                      </div>

                      {error && (
                        <div className="p-3.5 bg-red-500/10 border border-red-500/40 rounded-xl text-red-300 text-sm">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <span>{loading ? 'Submitting Request...' : 'Send Consultation Request'}</span>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <p className="text-center text-xs text-gray-400">
                        We value your privacy. Read our{' '}
                        <Link to="/privacy-policy" className="text-cyan-400 underline hover:text-cyan-300">
                          Privacy Policy
                        </Link>.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Navigation links for Indiana to ensure deep crawlability */}
      <section className="py-12 bg-gray-900 border-t border-gray-800 text-gray-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white font-semibold block mb-1">Related Indiana Services:</span>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link to="/indiana" className="text-cyan-400 hover:underline">
                  Indiana Main Overview
                </Link>
                <Link to="/indiana/web-development-company-in-indiana" className="text-cyan-400 hover:underline">
                  Web Development Company in Indiana
                </Link>
                <Link to="/indiana/digital-marketing-services-in-indiana" className="text-cyan-400 hover:underline">
                  Digital Marketing Services in Indiana
                </Link>
                <Link to="/indiana/seo-company-in-indiana" className="text-cyan-400 hover:underline">
                  SEO Company in Indiana
                </Link>
                <Link to="/packages" className="text-cyan-400 hover:underline">
                  Digital Marketing Packages
                </Link>
              </div>
            </div>
            <div className="text-xs text-gray-500 text-center md:text-right">
              &copy; {new Date().getFullYear()} Li-Mat Soft Solutions. All rights reserved.
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
