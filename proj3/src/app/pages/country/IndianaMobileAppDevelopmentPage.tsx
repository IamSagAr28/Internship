import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Smartphone, Code2, Layers, Cpu, ShieldCheck, Rocket, CheckCircle2,
  PhoneCall, ArrowRight, Globe, Building2, Factory, HeartPulse, Tractor,
  Car, GraduationCap, MapPin, ChevronDown, HelpCircle, Send, Clock,
  CheckCircle, Sparkles, MonitorSmartphone, ServerCog, Cloud, Zap, Users, Award
} from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { FloatingCTA } from '../../components/FloatingCTA';

const services = [
  {
    title: 'iOS App Development',
    description:
      "Build applications for Apple's ecosystem with interfaces and functionality designed around your business requirements. Our iOS development services cover application planning, interface design, development, testing and App Store deployment.",
    icon: Smartphone,
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    title: 'Android App Development',
    description:
      'Reach Android users with mobile applications designed for smartphones and tablets. Development requirements can include application functionality, device compatibility, user experience and integration with existing business systems.',
    icon: MonitorSmartphone,
    gradient: 'from-blue-500 to-indigo-600'
  },
  {
    title: 'Cross-Platform App Development',
    description:
      'Develop applications for iOS and Android using a shared development approach. Cross-platform development can help businesses reduce duplicated development effort and maintain a consistent user experience across platforms.',
    icon: Layers,
    gradient: 'from-indigo-500 to-purple-600'
  },
  {
    title: 'Mobile App UI/UX Design',
    description:
      'An effective mobile application should be easy to understand and navigate. Our UI/UX design process focuses on user requirements, application structure, wireframes and interface prototypes to create clear and intuitive experiences.',
    icon: Sparkles,
    gradient: 'from-purple-500 to-pink-600'
  },
  {
    title: 'Backend and API Development',
    description:
      'Mobile applications often depend on backend systems to manage information and connect different services. Li-Mat provides backend functionality and API integration to support application data, user authentication, business workflows and communication with external systems.',
    icon: ServerCog,
    gradient: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'App Maintenance and Support',
    description:
      'Application development continues after launch. Maintenance and support can help businesses manage application updates, resolve technical issues, monitor performance and introduce new functionality as requirements evolve.',
    icon: ShieldCheck,
    gradient: 'from-amber-500 to-orange-600'
  }
];

const industries = [
  {
    title: 'Manufacturing and Logistics App Development',
    description:
      'Mobile applications can support operational activities such as inventory management, warehouse workflows, field service coordination, fleet operations and driver communication.',
    icon: Factory,
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    title: 'Healthcare and Life Sciences App Development',
    description:
      'Healthcare applications can support patient-facing services, appointment scheduling, access to information and secure communication workflows. Application requirements should be assessed against the applicable privacy and regulatory obligations.',
    icon: HeartPulse,
    gradient: 'from-rose-500 to-pink-600'
  },
  {
    title: 'Agriculture App Development',
    description:
      'Agriculture-focused applications can help businesses manage equipment information, orders, operational activities and farm-related data.',
    icon: Tractor,
    gradient: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'Automotive App Development',
    description:
      'Automotive applications can support dealership interactions, service appointment scheduling, vehicle-related information and customer communication.',
    icon: Car,
    gradient: 'from-indigo-500 to-purple-600'
  },
  {
    title: 'Education App Development',
    description:
      'Educational applications can provide digital access to student information, learning resources, administrative services and communication between students, parents and staff.',
    icon: GraduationCap,
    gradient: 'from-amber-500 to-orange-600'
  }
];

const indianaCities = [
  'Indianapolis',
  'Fort Wayne',
  'Evansville',
  'South Bend',
  'Carmel',
  'Fishers',
  'Bloomington',
  'Lafayette',
  'Muncie'
];

const processSteps = [
  {
    step: '01',
    title: '1. Discovery',
    description:
      'We begin by understanding your business, target audience, application idea and functional requirements. This stage helps establish project objectives and identify the features needed for the application.'
  },
  {
    step: '02',
    title: '2. Planning',
    description:
      'Once requirements are understood, we establish the project roadmap, development priorities, proposed technology approach and implementation timeline.'
  },
  {
    step: '03',
    title: '3. Design and Execution',
    description:
      'We translate the requirements into application designs and begin development. Our Agile approach supports regular communication, feedback and progress reviews throughout the project.'
  },
  {
    step: '04',
    title: '4. Testing and Quality Assurance',
    description:
      'The application undergoes testing to identify issues and verify that its features work according to the agreed requirements. Testing considerations can include functionality, performance and security.'
  },
  {
    step: '05',
    title: '5. Launch and Deployment',
    description:
      'After testing and approval, we prepare the application for deployment. This includes the relevant release and submission requirements for the Apple App Store and Google Play.'
  },
  {
    step: '06',
    title: '6. Support and Maintenance',
    description:
      'After launch, we provide technical support, maintenance, updates and improvements to help the application remain functional as business requirements change.'
  }
];

const comparisonRows = [
  {
    approach: 'Cross-platform',
    bestFor: 'Business applications, MVPs, booking platforms and internal tools',
    consideration: 'Shared development resources can reduce duplicated work'
  },
  {
    approach: 'Native iOS',
    bestFor: 'iPhone-focused applications and platform-specific features',
    consideration: 'Requires a separate Android application'
  },
  {
    approach: 'Native Android',
    bestFor: 'Android-focused applications and platform-specific integrations',
    consideration: 'Requires a separate iOS application'
  }
];

const capabilities = [
  {
    title: 'Mobile application development',
    description: 'Native and cross-platform applications for iOS and Android.',
    icon: Smartphone
  },
  {
    title: 'Backend development',
    description: 'Server-side functionality and application data management.',
    icon: ServerCog
  },
  {
    title: 'API integration',
    description: 'Connections between mobile applications and external systems.',
    icon: Code2
  },
  {
    title: 'UI/UX design',
    description: 'Application interfaces and user experience design.',
    icon: Sparkles
  },
  {
    title: 'Cloud solutions',
    description: 'Cloud infrastructure and application support.',
    icon: Cloud
  },
  {
    title: 'AI and IoT solutions',
    description: 'Intelligent software and connected-device capabilities.',
    icon: Cpu
  }
];

const whyChoosePoints = [
  {
    title: 'End-to-End Development Services',
    description:
      'From application planning and design to development, testing, deployment and maintenance, Li-Mat provides software development services across the application lifecycle.',
    icon: Layers
  },
  {
    title: 'Business-Focused Development',
    description:
      'We approach development by understanding your business requirements and the problems your application needs to address.',
    icon: Building2
  },
  {
    title: 'Agile Development Methodology',
    description:
      'Our development approach includes regular progress updates and feedback opportunities to help keep project work aligned with agreed requirements.',
    icon: Zap
  },
  {
    title: 'Quality and Security Considerations',
    description:
      'We include quality assurance, performance testing and security considerations in our software development approach.',
    icon: ShieldCheck
  },
  {
    title: 'Experienced Software Development Team',
    description:
      "Li-Mat's website reports more than 10 years of experience, 200+ projects delivered and a team of 50+ experts. These figures reflect the company's broader software and digital services, not exclusively mobile app projects.",
    icon: Award
  },
  {
    title: 'Ongoing Technical Support',
    description:
      'Our relationship with a project does not have to end at deployment. We also provide maintenance, updates and technical support as application needs evolve.',
    icon: Users
  }
];

const faqs = [
  {
    question: 'What does mobile app development include?',
    answer:
      "Mobile app development includes planning, UI/UX design, application programming, backend integration, testing, deployment and maintenance. The exact scope depends on the application's features and business requirements."
  },
  {
    question: 'How much does it cost to develop a mobile app in Indiana?',
    answer:
      "The cost depends on the application's complexity, features, design requirements, platforms and integrations. A basic MVP generally requires a different investment from a larger application with payment functionality, real-time data and administrative dashboards. Li-Mat can review your requirements and provide a project estimate after discussing the scope."
  },
  {
    question: 'How long does it take to develop a mobile application?',
    answer:
      "The development timeline depends on the application's features, complexity, integrations and testing requirements. A focused MVP may require less development time than a larger application with multiple integrations and advanced functionality. The timeline can be estimated after the project requirements are defined."
  },
  {
    question: 'Should I choose native or cross-platform mobile app development?',
    answer:
      'Native development is suitable when an application requires platform-specific functionality, advanced device integration or specialised performance. Cross-platform development can be appropriate for applications that need to run on both iOS and Android while sharing development resources.'
  },
  {
    question: 'Does Li-Mat provide both iOS and Android app development?',
    answer:
      'Yes. Li-Mat lists native and cross-platform mobile application development for iOS and Android among its software development services. The appropriate approach depends on the project requirements.'
  },
  {
    question: 'Does Li-Mat work with businesses outside Indianapolis?',
    answer:
      "Li-Mat's US office is listed in Indianapolis, Indiana. Businesses in other Indiana locations can contact the team to discuss their requirements and remote project coordination."
  },
  {
    question: 'Can a mobile application integrate with existing business software?',
    answer:
      'Yes. Mobile applications can connect with backend systems, databases, APIs and other business software, depending on the available integration options and technical requirements. The integration scope should be evaluated during project discovery.'
  },
  {
    question: 'Does Li-Mat provide mobile app maintenance after launch?',
    answer:
      'Yes. Li-Mat lists application maintenance and support among its services. This can include technical issue resolution, updates, performance improvements and additional functionality, depending on the agreed support scope.'
  },
  {
    question: 'Can mobile applications support manufacturing and logistics operations?',
    answer:
      "Yes. Mobile applications can support inventory management, warehouse operations, fleet coordination, field service and driver workflows. The required functionality depends on the organisation's operational processes."
  },
  {
    question: 'How do I start a mobile app development project with Li-Mat?',
    answer:
      'Start by contacting Li-Mat and sharing your application idea, target users, required features and business objectives. The team can discuss the project scope and the appropriate next steps.'
  }
];

export default function IndianaMobileAppDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'mobile-app-development',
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
      formPayload.append('service', formData.service || 'Mobile App Development (Indiana)');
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
        setFormData({ name: '', email: '', phone: '', service: 'mobile-app-development', message: '' });
        window.location.href = '/indiana/thank-you.html';
      } else {
        setError('Error submitting form. Please try again or call us at +1 317-832-6775');
      }
    } catch {
      setError('Error submitting form. Please try again or call us at +1 317-832-6775');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const pageUrl = 'https://www.limatsoftsolutions.com/indiana/mobile-app-development-company-in-indiana';

    // 1. Title Tag
    document.title = 'Mobile App Development Company in Indiana';

    // 2. Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Need a mobile app development company in Indiana? Li-Mat develops custom iOS, Android and cross-platform applications for business needs. Discuss your project with our team.'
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
      'Mobile App Development Company in Indiana, Mobile App Development Services in Indiana, iOS app development Indiana, Android app development Indiana, cross-platform app development Indiana'
    );

    // 4. Meta Robots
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
    linkCanonical.setAttribute('href', pageUrl);

    // 6. JSON-LD Organization, Service & BreadcrumbList Schema
    const serviceSchemaId = 'schema-mobile-app-indiana';
    let serviceScript = document.getElementById(serviceSchemaId) as HTMLScriptElement | null;
    if (!serviceScript) {
      serviceScript = document.createElement('script');
      serviceScript.id = serviceSchemaId;
      serviceScript.type = 'application/ld+json';
      document.head.appendChild(serviceScript);
    }

    serviceScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://www.limatsoftsolutions.com/#organization',
          name: 'Li-Mat Software Solutions',
          url: 'https://www.limatsoftsolutions.com/',
          telephone: '+1-317-832-6775',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '5868 E 71st St, Ste E #1443',
            addressLocality: 'Indianapolis',
            addressRegion: 'IN',
            postalCode: '46220',
            addressCountry: 'US'
          }
        },
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: 'Mobile App Development Services in Indiana',
          url: pageUrl,
          mainEntityOfPage: pageUrl,
          description:
            'Li-Mat Software Solutions provides mobile app development services, including iOS and Android app development, cross-platform development, mobile UI/UX design, backend and API development, testing, deployment, maintenance and support.',
          serviceType: [
            'iOS App Development',
            'Android App Development',
            'Cross-Platform App Development',
            'Mobile App UI/UX Design',
            'Backend and API Development',
            'Mobile App Maintenance and Support'
          ],
          provider: {
            '@id': 'https://www.limatsoftsolutions.com/#organization'
          },
          areaServed: {
            '@type': 'State',
            name: 'Indiana',
            containedInPlace: {
              '@type': 'Country',
              name: 'United States'
            }
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${pageUrl}#breadcrumb`,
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
              name: 'Mobile App Development Company in Indiana',
              item: pageUrl
            }
          ]
        }
      ]
    });

    // 7. JSON-LD FAQPage Schema
    const faqSchemaId = 'schema-mobile-app-indiana-faq';
    let faqScript = document.getElementById(faqSchemaId) as HTMLScriptElement | null;
    if (!faqScript) {
      faqScript = document.createElement('script');
      faqScript.id = faqSchemaId;
      faqScript.type = 'application/ld+json';
      document.head.appendChild(faqScript);
    }

    faqScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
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
          HERO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-[#070b19] via-[#0f172a] to-[#020617] pt-32 sm:pt-36 pb-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full filter blur-3xl" style={{ animationDelay: '1.5s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400 mb-8 flex-wrap">
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/indiana" className="text-cyan-400 hover:text-cyan-300 transition-colors">Indiana</Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-300 font-medium">Mobile App Development Company in Indiana</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6"
              >
                <Smartphone className="w-4 h-4 text-cyan-400" />
                <span>iOS, Android &amp; Cross-Platform Mobile Apps</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6"
              >
                Mobile App Development{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Company in Indiana
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-gray-300 leading-relaxed mb-4 max-w-2xl"
              >
                Looking for a mobile app development company in Indiana to turn your business idea into a functional application? Li-Mat Software Solutions provides mobile application development services covering planning, UI/UX design, development, backend integration, testing and ongoing support.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-base sm:text-lg text-gray-400 leading-relaxed mb-8 max-w-2xl"
              >
                Whether you are planning a new application or improving an existing one, Li-Mat can help you explore the development requirements and next steps.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <button
                  onClick={scrollToContact}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-semibold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <Link
                  to="/development"
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-cyan-300 hover:text-white font-semibold text-base transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <span>Explore Our Development Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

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
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop"
                    alt="Mobile App Development Company in Indiana - iOS and Android Apps"
                    className="w-full h-[380px] sm:h-[440px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b19]/90 via-[#070b19]/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">Indianapolis, IN Office</div>
                        <div className="text-cyan-300 text-xs">iOS, Android &amp; Cross-Platform</div>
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
          WHAT DOES A MOBILE APP DEVELOPMENT COMPANY DO?
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-5">
            What Does a Mobile App Development Company Do?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            A mobile app development company plans, designs, builds, tests and maintains applications for mobile devices. This can include iOS applications for Apple devices, Android applications and cross-platform applications designed to work across both platforms.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE APP DEVELOPMENT SERVICES IN INDIANA
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Mobile App Development Services in Indiana
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Every application has different functional and technical requirements. Li-Mat provides mobile app development services to support businesses throughout the application lifecycle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-md mb-6`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE APP SOLUTIONS FOR DIFFERENT INDIANA INDUSTRIES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Mobile App Solutions for Different Indiana Industries
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-3">
              Businesses across Indiana operate in sectors such as manufacturing, logistics, healthcare, agriculture, automotive and education. Mobile applications can help these organisations manage information, improve workflows and provide better digital experiences.
            </p>
            <p className="text-sm sm:text-base font-medium text-blue-700">
              Li-Mat approaches application development according to individual business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl p-7 bg-gray-50 border border-gray-200 hover:border-blue-400/60 hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE APP DEVELOPMENT FOR BUSINESSES ACROSS INDIANA
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-[#0a0f1d] via-[#0f172a] to-[#040813] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Indiana Local Presence</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-5">
                Mobile App Development for Businesses Across Indiana
              </h2>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">
                Li-Mat Software Solutions has a listed US office in Indianapolis, Indiana. Businesses in Indianapolis and other Indiana locations can contact our team to discuss mobile application requirements and remote project coordination.
              </p>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">US Office</div>
                    <div className="text-sm sm:text-base text-white font-medium">
                      5868 E 71st St, Ste E #1443, Indianapolis, IN 46220, United States.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Phone</div>
                    <a href="tel:+13178326775" className="text-sm sm:text-base text-cyan-300 hover:text-cyan-200 font-bold">
                      +1 317-832-6775
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-300">
                Contact Li-Mat to discuss your application requirements, project scope and consultation arrangements.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl p-8 bg-white/5 border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-5">Locations relevant to this service page include:</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {indianaCities.map((city, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-gray-200"
                    >
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{city}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          OUR MOBILE APP DEVELOPMENT PROCESS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Our Mobile App Development Process
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-2">
              A successful mobile application requires more than writing code. It involves understanding business objectives, planning functionality, choosing an appropriate development approach and testing the application before release.
            </p>
            <p className="text-sm font-semibold text-blue-700">Li-Mat follows a six-stage development approach.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm hover:shadow-lg transition-all"
              >
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 mb-4">
                  Stage {item.step}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          NATIVE VS. CROSS-PLATFORM APP DEVELOPMENT
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Native vs. Cross-Platform App Development: Which Is Right for Your Business?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Choosing between native and cross-platform mobile app development depends on your application requirements, performance expectations, available budget and development timeline.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-6 text-sm font-bold">Development approach</th>
                  <th className="py-4 px-6 text-sm font-bold">Best suited for</th>
                  <th className="py-4 px-6 text-sm font-bold">Key consideration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 font-bold text-gray-900 text-sm">{row.approach}</td>
                    <td className="py-4 px-6 text-gray-700 text-sm">{row.bestFor}</td>
                    <td className="py-4 px-6 text-gray-600 text-sm">{row.consideration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-2">When should you choose native development?</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Native development can be suitable when an application needs platform-specific functionality, advanced device integration or specialised performance.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-2">When should you choose cross-platform development?</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Cross-platform development can be appropriate when a business needs an application for both iOS and Android while sharing development resources.
              </p>
            </div>
          </div>

          <p className="text-center text-sm sm:text-base text-gray-600">
            The right approach depends on the features, integrations and long-term requirements of your application. Li-Mat can discuss these considerations during project planning.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TECHNOLOGY AND APPLICATION DEVELOPMENT CAPABILITIES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Technology and Application Development Capabilities
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-2">
              The technology used for a mobile application should support its functionality, integrations, performance and long-term maintenance requirements.
            </p>
            <p className="text-sm font-semibold text-blue-700">Li-Mat's broader software development services include:</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">{cap.title}</h3>
                    <p className="text-sm text-gray-600">{cap.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-gray-600">
            The final technology stack is selected according to the application's requirements and project scope.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY CHOOSE LI-MAT SOFTWARE SOLUTIONS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Why Choose Li-Mat Software Solutions for Mobile App Development?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Choosing an application development partner involves more than comparing development services. Businesses need a team that understands their objectives, communicates throughout the project and provides technical support beyond launch.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {whyChoosePoints.map((point, idx) => {
              const Icon = point.icon;
              return (
                <div key={idx} className="rounded-2xl p-7 bg-gray-50 border border-gray-200 hover:border-blue-500/40 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{point.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{point.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              onClick={scrollToContact}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-semibold text-base shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Discuss Your Mobile App Project</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FREQUENTLY ASKED QUESTIONS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-700" />
              <span>FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Frequently Asked Questions About Mobile App Development in Indiana
            </h2>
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
          READY TO BUILD YOUR MOBILE APPLICATION? + FORM
      ═══════════════════════════════════════════════════════════════ */}
      <section id="contact-section" className="py-20 sm:py-28 bg-gradient-to-br from-[#060a17] via-[#0f172a] to-[#020617] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6">
                <PhoneCall className="w-3.5 h-3.5 text-cyan-400" />
                <span>Indiana Mobile App Desk</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
                Ready to Build Your Mobile Application?
              </h2>
              <p className="text-base text-gray-300 leading-relaxed mb-4">
                Have an application idea or looking to improve an existing business system? Li-Mat Software Solutions can help you explore the right mobile application development approach for your requirements.
              </p>
              <p className="text-sm text-gray-400 leading-relaxed mb-8">
                Tell us about your project, the features you need and the business challenges you want to address. Our team can review your requirements and discuss the next steps.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="tel:+13178326775"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-95 transition-all inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book a Free Consultation</span>
                </a>
                <Link
                  to="/contact"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all inline-flex items-center gap-2"
                >
                  <span>Contact Li-Mat</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                  <div className="text-lg font-bold text-white">10+ yrs</div>
                  <div className="text-xs text-gray-400">Experience</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <Send className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                  <div className="text-lg font-bold text-white">200+</div>
                  <div className="text-xs text-gray-400">Projects</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <CheckCircle className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                  <div className="text-lg font-bold text-white">50+</div>
                  <div className="text-xs text-gray-400">Experts</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative bg-white/[0.06] backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">Book a Free Consultation</h3>
                <p className="text-sm text-gray-400 mb-8">
                  Share your mobile app requirements and our Indianapolis &amp; engineering team will follow up with next steps.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">Thank You!</h4>
                    <p className="text-gray-300 font-medium">Thanks for submitting! Our team will approach you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="indiana-mobile-name" className="block text-sm font-medium text-gray-300 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="indiana-mobile-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label htmlFor="indiana-mobile-phone" className="block text-sm font-medium text-gray-300 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="indiana-mobile-phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                          placeholder="+1 317-832-6775"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="indiana-mobile-email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="indiana-mobile-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                          placeholder="john@company.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="indiana-mobile-service" className="block text-sm font-medium text-gray-300 mb-2">
                          Platform / Service *
                        </label>
                        <select
                          id="indiana-mobile-service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
                        >
                          <option value="mobile-app-development" className="bg-slate-900 text-white">Cross-Platform App Development</option>
                          <option value="ios-app-development" className="bg-slate-900 text-white">iOS App Development</option>
                          <option value="android-app-development" className="bg-slate-900 text-white">Android App Development</option>
                          <option value="mobile-ui-ux" className="bg-slate-900 text-white">Mobile App UI/UX Design</option>
                          <option value="mobile-backend-api" className="bg-slate-900 text-white">Backend &amp; API Integration</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="indiana-mobile-message" className="block text-sm font-medium text-gray-300 mb-2">
                        Project Details
                      </label>
                      <textarea
                        id="indiana-mobile-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3.5 bg-slate-900/70 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 resize-none transition-all"
                        placeholder="Tell us about your mobile app idea, target platform, and business goals..."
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
                      className="group relative w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer"
                    >
                      <span>{loading ? 'Submitting Request...' : 'Send Consultation Request'}</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          RELATED SERVICES AND RESOURCES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 bg-gray-900 border-t border-gray-800 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-white mb-2">Related Services and Resources</h2>
          <p className="text-sm text-gray-400 mb-6">
            Explore other Li-Mat services that may support your digital development requirements:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <Link to="/indiana/web-development-company-in-indiana" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              Web Development →
            </Link>
            <Link to="/indiana/best-application-development-software-in-indiana" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              Custom Application Development →
            </Link>
            <Link to="/development/ml-ai" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              AI and Machine Learning Development →
            </Link>
            <Link to="/development/iot" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              IoT Development →
            </Link>
            <Link to="/cyber-security" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              Cybersecurity Solutions →
            </Link>
            <Link to="/contact" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-cyan-400 hover:text-cyan-300 transition-colors">
              Contact Li-Mat →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
