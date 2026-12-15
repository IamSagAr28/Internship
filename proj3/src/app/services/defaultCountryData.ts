import { CountryPageData, CountrySubPageData } from '../types/countryPage';

export function generateDefaultWebDevData(countryName: string, flag = '🌐', slug?: string): CountrySubPageData {
  const safeSlug = (slug || countryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '');
  return {
    seo: {
      title: `Top Web Development Company in ${countryName} | Li-Mat Soft Solutions`,
      description: `Looking for the best web development company in ${countryName}? Li-Mat Soft Solutions delivers responsive, fast, and SEO-friendly web development services across ${countryName}.`,
      keywords: `web development company ${countryName}, website development ${countryName}, web design ${countryName}, ecommerce web development ${countryName}, custom web development ${countryName}`,
      canonical: `https://www.limatsoftsolutions.com/${safeSlug}/web-development-company-in-${safeSlug}`
    },
    hero: {
      badge: `Web Development in ${countryName}`,
      titlePrefix: `Premier Web `,
      titleHighlight: `Development Company`,
      titleSuffix: ` in ${countryName}`,
      description: `Li-Mat Soft Solutions is a premier web development company in ${countryName}, building high-performance, responsive, and SEO-friendly websites tailored for business growth.`,
      primaryCtaText: 'Get Free Consultation',
      primaryCtaLink: '#contact',
      secondaryCtaText: 'Explore Services',
      secondaryCtaLink: '#services',
      heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop',
      floatingBadgeText: 'Top Web Agency',
      floatingBadgeSubtext: `${countryName} Certified Developers`,
      techPills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'TailwindCSS', 'Python', 'AWS', 'MongoDB']
    },
    services: {
      badge: 'Our Web Development Services',
      headingPrefix: 'Comprehensive ',
      headingHighlight: 'Web Development Solutions',
      headingSuffix: ` in ${countryName}`,
      description: `From high-converting business websites to complex enterprise SaaS web applications, our ${countryName} developers build robust platforms tailored for your market.`,
      services: [
        { title: 'SaaS Application Development', iconName: 'Cloud', description: `Our SaaS application development services focus on creating secure, multi-tenant SaaS web solutions that enable you to scale your web app in ${countryName}.` },
        { title: 'Front-end Development', iconName: 'Code2', description: 'With reusable and component-driven architecture of React.js, Angular, and Vue.js, our front-end services create highly interactive single-page web applications.' },
        { title: 'Back-end Development', iconName: 'Database', description: `As a leading web development company in ${countryName}, our backend developers use microservices architecture, AWS/Azure, and reliable SQL/NoSQL databases.` },
        { title: 'Progressive Web Apps (PWA)', iconName: 'Smartphone', description: `Our website development in ${countryName} includes progressive web apps that reduce bounce rates and increase engagement through mobile-first design.` },
        { title: 'Full-Cycle Web App Services', iconName: 'Globe2', description: `We provide end-to-end web development in ${countryName}, offering full-cycle web app services from UI/UX to cloud deployment and ongoing maintenance.` },
        { title: 'Digital Transformation & Migration', iconName: 'Zap', description: `As a trusted web development company in ${countryName}, we ensure secure, seamless migration of existing applications to modern cloud technologies.` },
        { title: 'Mobile Responsive Web Apps', iconName: 'Layers', description: 'Our responsive web development services use advanced mobile-first principles to create fast, user-friendly layouts across all devices.' },
        { title: 'AI-Powered Web Apps', iconName: 'Cpu', description: 'We specialize in AI web application development, building intelligent web apps that power recommendation engines, analytics, and automated workflows.' },
        { title: 'Custom Web Development', iconName: 'Sparkles', description: `Our custom web development services focus on building tailored web applications that ensure scalability and compatibility for ${countryName} businesses.` },
        { title: 'E-commerce Web Development', iconName: 'ShoppingCart', description: `Our e-commerce website development helps create high-converting online stores with secure checkout, payment gateways, and inventory automation in ${countryName}.` }
      ]
    },
    whyChoose: {
      badge: 'Why Choose Us',
      headingPrefix: `Why ${countryName} Businesses Choose Us for `,
      headingHighlight: 'Web Development',
      description: `We combine technical excellence, responsive UI design, and search engine optimization to deliver websites that generate real business growth in ${countryName}.`,
      features: [
        { iconName: 'Target', title: 'Result-Driven Approach', description: `As a trusted web development company in ${countryName}, we focus on delivering real conversions and business growth.` },
        { iconName: 'Palette', title: 'Tailored Architecture', description: `We provide custom web development in ${countryName} tailored to your audience behaviors and industry demands.` },
        { iconName: 'Search', title: 'SEO-Optimized Codebase', description: 'We build websites with clean semantic HTML, schema markup, and speed optimizations for high search engine rankings.' },
        { iconName: 'Layers', title: 'Scalable Technology', description: 'Modern component-driven frameworks allow your website to scale smoothly as user traffic grows.' },
        { iconName: 'Zap', title: 'Fast & On-Time Delivery', description: `Agile development sprints ensure your ${countryName} web project launches on time with rigorous QA testing.` },
        { iconName: 'ShieldCheck', title: 'Enterprise Security', description: 'Security best practices, SSL, OWASP compliance, and secure API integrations protect your data from day one.' },
        { iconName: 'BarChartBig', title: 'Cost-Effective ROI', description: `Affordable, transparent pricing models for startups, SMEs, and large enterprise brands in ${countryName}.` },
        { iconName: 'Users', title: 'Mobile-First UX', description: 'Fluid, responsive user experiences optimized for smartphones, tablets, and modern desktop screens.' }
      ]
    },
    technologies: {
      badge: 'Technology Stack',
      headingPrefix: 'Technologies We Use for ',
      headingHighlight: 'Web Development',
      description: `We leverage industry-standard modern frameworks and cloud platforms to build scalable, reliable web solutions for ${countryName} businesses.`,
      technologies: [
        { name: 'React', iconName: 'Code2', color: 'from-blue-500 to-blue-600', features: ['Interactive UI for modern web apps', 'Fast virtual DOM rendering', 'Scalable component design'] },
        { name: 'Node.js', iconName: 'Cpu', color: 'from-emerald-500 to-teal-600', features: ['High-performance backend API', 'Real-time WebSocket capabilities', 'Asynchronous scalable architecture'] },
        { name: 'Laravel', iconName: 'Layers', color: 'from-purple-500 to-indigo-600', features: ['Secure PHP framework', 'Robust MVC architecture', 'Advanced backend data routing'] },
        { name: 'Python / Django', iconName: 'Brain', color: 'from-violet-500 to-purple-600', features: ['AI & ML backend integration', 'Data-intensive web applications', 'Secure enterprise architecture'] },
        { name: 'TypeScript', iconName: 'Sparkles', color: 'from-blue-600 to-cyan-500', features: ['Type-safe frontend code', 'Reliable refactoring', 'Enterprise maintainability'] },
        { name: 'MongoDB / PostgreSQL', iconName: 'Database', color: 'from-teal-500 to-emerald-600', features: ['Scalable data storage', 'ACID-compliant transactions', 'High-throughput database engine'] },
        { name: 'AWS & Cloud', iconName: 'Cloud', color: 'from-orange-500 to-amber-600', features: ['Elastic cloud server hosting', 'Global CDN delivery', 'Zero-downtime CI/CD deployment'] },
        { name: 'TailwindCSS', iconName: 'Palette', color: 'from-cyan-500 to-blue-500', features: ['Modern responsive design', 'Fluid cross-browser layout', 'Optimized bundle size'] }
      ]
    },
    industries: {
      badge: 'Industries We Serve',
      headingPrefix: `Industries We Empower Across `,
      headingHighlight: countryName,
      description: `We deliver specialized web development solutions tailored to industry regulations, workflows, and target markets in ${countryName}.`,
      industries: [
        { title: 'E-commerce & Retail', iconName: 'ShoppingCart', description: 'Online stores with payment gateway integrations and inventory tracking.', details: ['Custom checkout workflows', 'Mobile shopping optimization', 'Secure multi-currency gateways'] },
        { title: 'Healthcare & Pharma', iconName: 'HeartPulse', description: 'HIPAA/GDPR-aligned patient booking and hospital management portals.', details: ['Online doctor consultation booking', 'Secure medical records management', 'Accessible UI for all patients'] },
        { title: 'Education & E-learning', iconName: 'GraduationCap', description: 'Student portals, course LMS, and university web applications.', details: ['Interactive video lesson streaming', 'Student progress tracking', 'Automated admissions portals'] },
        { title: 'Finance & Banking', iconName: 'Landmark', description: 'Fintech dashboards, investment portals, and secure financial platforms.', details: ['256-bit encryption standards', 'Real-time transaction tracking', 'Regulatory compliance audit support'] },
        { title: 'Real Estate & Construction', iconName: 'Building2', description: 'Property listing search portals with virtual tours and lead capture.', details: ['Interactive property maps', 'Agent inquiry workflows', 'Fast image gallery loading'] },
        { title: 'Logistics & Supply Chain', iconName: 'Truck', description: 'Shipment tracking, fleet dispatching, and warehouse management portals.', details: ['Live GPS route tracking', 'Automated dispatching dashboards', 'Carrier API integrations'] }
      ]
    },
    process: {
      badge: 'Our Web Process',
      headingPrefix: 'Our Web Development ',
      headingHighlight: 'Methodology',
      description: 'A proven, agile approach that delivers polished, bug-free, high-performance web products.',
      steps: [
        { step: '01', title: 'Discovery & Requirement Analysis', description: 'We map out your business objectives, target audience personas, and tech stack requirements.' },
        { step: '02', title: 'UI/UX Wireframing & Prototyping', description: 'We design responsive, intuitive layouts and user flows tailored to maximize engagement.' },
        { step: '03', title: 'Full-Stack Agile Development', description: 'Our developers build frontend and backend components with modern code standards and security.' },
        { step: '04', title: 'QA Testing & Performance Audits', description: 'Cross-browser testing, mobile responsiveness checks, load testing, and SEO validation.' },
        { step: '05', title: 'Deployment & Ongoing Support', description: 'Zero-downtime server deployment, analytics integration, and dedicated post-launch support.' }
      ]
    },
    testimonials: {
      badge: 'Client Reviews',
      headingPrefix: 'What Clients Say About Our ',
      headingHighlight: 'Web Development',
      description: `Hear from business leaders whose websites and web applications we transformed in ${countryName}.`,
      testimonials: [
        { name: 'Marcus Vance', role: 'CTO, TechVentures', feedback: `The web development team delivered our platform ahead of schedule. The site speed and conversion rates in ${countryName} exceeded our expectations!`, stars: 5, location: `${countryName} ${flag}` },
        { name: 'Elena Rostova', role: 'Founder, RetailHub', feedback: `Our e-commerce store redesign resulted in a 65% increase in mobile checkouts. Exceptional communication and technical mastery.`, stars: 5, location: `${countryName} ${flag}` },
        { name: 'David Chen', role: 'Operations Director', feedback: `A truly reliable web development company. The custom portal they engineered streamlined our entire customer onboarding workflow.`, stars: 5, location: `${countryName} ${flag}` }
      ]
    },
    faqs: {
      badge: 'Web Development FAQs',
      headingPrefix: 'Frequently Asked ',
      headingHighlight: 'Questions',
      description: `Everything you need to know about our website and web app development services in ${countryName}.`,
      faqs: [
        { q: `Why should I hire Li-Mat Soft Solutions for web development in ${countryName}?`, a: `We bring 10+ years of enterprise engineering experience, responsive design expertise, SEO-friendly coding, and ongoing technical support tailored specifically for businesses in ${countryName}.` },
        { q: 'How long does it take to develop a custom website?', a: 'Standard corporate websites typically take 3 to 6 weeks. Larger enterprise web applications or e-commerce platforms take 8 to 14 weeks depending on scope.' },
        { q: 'Will my website be mobile-friendly and search engine optimized?', a: 'Yes! Every website we develop is 100% responsive across smartphones, tablets, and desktop devices, and built with SEO best practices from day one.' },
        { q: 'Do you provide maintenance and updates after launch?', a: 'Yes, we offer ongoing maintenance, security patch updates, performance monitoring, and content support packages.' }
      ]
    }
  };
}

export function generateDefaultDigitalMarketingData(countryName: string, flag = '🌐', slug?: string): CountrySubPageData {
  const safeSlug = (slug || countryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '');
  return {
    seo: {
      title: `Top Digital Marketing Company in ${countryName} | Li-Mat Soft Solutions`,
      description: `Scale your brand with performance-driven digital marketing in ${countryName}. SEO, PPC, Social Media Ads, and lead generation campaigns that drive revenue.`,
      keywords: `digital marketing agency ${countryName}, SEO company ${countryName}, PPC advertising ${countryName}, social media marketing ${countryName}, lead generation ${countryName}`,
      canonical: `https://www.limatsoftsolutions.com/${safeSlug}/digital-marketing-services-in-${safeSlug}`
    },
    hero: {
      badge: `Digital Marketing in ${countryName}`,
      titlePrefix: `High-ROI `,
      titleHighlight: `Digital Marketing Services`,
      titleSuffix: ` in ${countryName}`,
      description: `Drive high-intent traffic, qualified leads, and measurable sales growth in ${countryName} with data-backed SEO, Google Ads, Meta advertising, and content marketing.`,
      primaryCtaText: 'Get Free Marketing Audit',
      primaryCtaLink: '#contact',
      secondaryCtaText: 'Explore Marketing Channels',
      secondaryCtaLink: '#services',
      heroImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=700&fit=crop',
      floatingBadgeText: '+320% Lead Growth',
      floatingBadgeSubtext: `Verified ${countryName} Campaigns`,
      techPills: ['Google Ads', 'Meta Ads', 'GA4', 'SEMrush', 'Ahrefs', 'HubSpot', 'Mailchimp', 'Yoast SEO']
    },
    services: {
      badge: 'Marketing Services',
      headingPrefix: 'Full-Funnel ',
      headingHighlight: 'Digital Marketing Solutions',
      headingSuffix: ` in ${countryName}`,
      description: `We design omnichannel growth campaigns that attract, engage, and convert potential customers across ${countryName}.`,
      services: [
        { title: 'Search Engine Optimization (SEO)', iconName: 'Search', description: `Dominate ${countryName} search rankings with technical audits, on-page optimizations, and high-authority link acquisition.` },
        { title: 'Pay-Per-Click (PPC) Ads', iconName: 'Target', description: `Laser-targeted Google Search, Display, and Performance Max campaigns with maximized ROAS and lead tracking.` },
        { title: 'Social Media Marketing (SMM)', iconName: 'Share2', description: `Engaging paid and organic campaigns across Facebook, Instagram, LinkedIn, and YouTube in ${countryName}.` },
        { title: 'Content Strategy & Copywriting', iconName: 'FileText', description: 'High-converting landing page copy, technical blog articles, and case studies designed to educate and convert prospects.' },
        { title: 'Google Business Profile & Local Maps', iconName: 'MapPin', description: `Dominate local search in ${countryName} with optimized Google Map listings, review management, and local citations.` },
        { title: 'Conversion Rate Optimization (CRO)', iconName: 'BarChart3', description: 'A/B testing, heatmap tracking, and conversion funnel optimization to turn existing visitors into paying clients.' },
        { title: 'Email Marketing & Drip Funnels', iconName: 'Globe2', description: 'Automated email nurture sequences, newsletters, and cart abandonment triggers that boost customer lifetime value.' },
        { title: 'B2B Lead Generation', iconName: 'TrendingUp', description: `Targeted LinkedIn account-based marketing and lead capture funnels tailored for B2B enterprises in ${countryName}.` }
      ]
    },
    whyChoose: {
      badge: 'Why Choose Us',
      headingPrefix: `Why Businesses Choose Us for `,
      headingHighlight: 'Digital Marketing',
      description: 'We prioritize measurable ROI, transparent analytics, and high-converting campaigns over vanity metrics.',
      features: [
        { iconName: 'Target', title: 'Data-Driven Strategies', description: `Every campaign in ${countryName} is backed by competitor intelligence, search intent data, and conversion tracking.` },
        { iconName: 'BarChartBig', title: 'Transparent Live Dashboards', description: 'Real-time GA4 and Google Looker Studio reports showing cost-per-lead, CTR, and revenue attribution clearly.' },
        { iconName: 'Zap', title: 'Fast Ramp-Up & Scaling', description: 'Speedy campaign launch with tested ad creatives, responsive landing pages, and rapid bid optimizations.' },
        { iconName: 'ShieldCheck', title: 'Zero Hidden Fees', description: 'Complete transparency with 100% ad account ownership and direct communication with senior marketing strategists.' }
      ]
    },
    technologies: {
      badge: 'Platforms & Tools',
      headingPrefix: 'Marketing Platforms We ',
      headingHighlight: 'Master & Optimize',
      description: `We leverage enterprise marketing suites to ensure maximum efficiency for your ${countryName} campaigns.`,
      technologies: [
        { name: 'Google Ads & GA4', iconName: 'Target', color: 'from-blue-500 to-indigo-600', features: ['High-intent search keyword bidding', 'Multi-channel conversion attribution', 'Lookalike audience targeting'] },
        { name: 'Meta Ads (FB & IG)', iconName: 'Share2', color: 'from-blue-600 to-cyan-500', features: ['Visual storytelling ad creatives', 'Lead-generation forms', 'Custom retargeting funnels'] },
        { name: 'SEMrush & Ahrefs', iconName: 'Search', color: 'from-purple-500 to-pink-600', features: ['Deep competitor search audits', 'Keyword difficulty evaluation', 'Backlink gap analysis'] },
        { name: 'HubSpot & CRM', iconName: 'Database', color: 'from-orange-600 to-red-500', features: ['Automated pipeline workflows', 'Closed-loop ROI tracking', 'Lead score automation'] }
      ]
    },
    industries: {
      badge: 'Industries We Grow',
      headingPrefix: 'Proven Marketing Growth in ',
      headingHighlight: countryName,
      description: `We specialize in performance marketing across key high-growth industries in ${countryName}.`,
      industries: [
        { title: 'E-commerce & D2C Brands', iconName: 'ShoppingCart', description: 'ROAS-optimized shopping campaigns and cart abandonment remarketing.', details: ['Dynamic product ads', 'Influencer partnerships', 'Lifetime value retention funnels'] },
        { title: 'Healthcare & Wellness', iconName: 'HeartPulse', description: 'Patient acquisition and local Google Maps search visibility.', details: ['Reputation management', 'Local search booking ads', 'Educational health content'] },
        { title: 'Professional & Legal Services', iconName: 'Landmark', description: 'High-ticket client acquisition for consulting, legal, and financial firms.', details: ['High-intent search query bids', 'Credibility whitepapers', 'B2B LinkedIn outreach'] },
        { title: 'Real Estate & Development', iconName: 'Building2', description: 'Qualified buyer and investor lead generation for property listings.', details: ['Hyper-local geo targeting', 'Video property ads', 'Instant lead WhatsApp integration'] }
      ]
    },
    process: {
      badge: 'Our Marketing Framework',
      headingPrefix: 'Our 5-Step Marketing ',
      headingHighlight: 'Growth Engine',
      description: 'A battle-tested methodology to systematically lower customer acquisition costs and scale volume.',
      steps: [
        { step: '01', title: 'Market & Competitor Audit', description: `We analyze your ${countryName} competitor search landscape, audience demand, and current conversion bottlenecks.` },
        { step: '02', title: 'Funnel & Creative Architecture', description: 'We craft high-converting landing page experiences, compelling ad copy, and targeted keyword sets.' },
        { step: '03', title: 'Multi-Channel Campaign Launch', description: 'We launch synchronized PPC, SEO, and social campaigns with precise conversion tracking enabled.' },
        { step: '04', title: 'Continuous A/B Optimization', description: 'We refine bidding strategies, test copy variants, and eliminate wasted budget daily.' },
        { step: '05', title: 'Scale & Revenue Attribution', description: 'We double down on the highest-performing channels and scale ad spend efficiently.' }
      ]
    },
    testimonials: {
      badge: 'Client Wins',
      headingPrefix: 'Measurable Results in ',
      headingHighlight: countryName,
      description: `See how our marketing campaigns helped businesses dominate search results in ${countryName}.`,
      testimonials: [
        { name: 'Julian Hayes', role: 'CMO, Midwest Health', feedback: `Our lead acquisition cost dropped by 42% within 90 days. The transparency and weekly analytics reviews gave us complete confidence!`, stars: 5, location: `${countryName} ${flag}` },
        { name: 'Sophia Sterling', role: 'Head of Growth, EduGlobal', feedback: `Our enrollment campaign broke all previous records. The team truly understands search intent and audience targeting.`, stars: 5, location: `${countryName} ${flag}` }
      ]
    },
    faqs: {
      badge: 'Marketing FAQs',
      headingPrefix: 'Frequently Asked ',
      headingHighlight: 'Questions',
      description: `Common questions about our digital marketing and advertising services in ${countryName}.`,
      faqs: [
        { q: `How soon can I expect results from digital marketing in ${countryName}?`, a: 'PPC campaigns on Google and Meta deliver leads within the first week of launch. SEO campaigns build long-term sustainable authority with significant organic traffic increases typically seen within 3 to 6 months.' },
        { q: 'Do you require long-term contracts?', a: 'We offer flexible, performance-driven monthly agreements because we believe our results should earn your continued partnership.' },
        { q: 'How do you measure marketing success and ROI?', a: 'We track qualified leads, phone calls, online checkouts, and cost-per-acquisition (CPA) using GA4, CRM integrations, and customized Looker Studio reporting.' }
      ]
    }
  };
}

export function generateDefaultSEOData(countryName: string, flag = '🌐', slug?: string): CountrySubPageData {
  const safeSlug = (slug || countryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '');
  return {
    seo: {
      title: `Top SEO Company in ${countryName} | Search Engine Optimization | Li-Mat Soft Solutions`,
      description: `Dominate Google search results in ${countryName} with Li-Mat Soft Solutions. Technical SEO, local SEO, on-page optimization, and authoritative backlink building.`,
      keywords: `SEO company ${countryName}, SEO agency ${countryName}, local SEO ${countryName}, search engine optimization ${countryName}, top SEO services ${countryName}`,
      canonical: `https://www.limatsoftsolutions.com/${safeSlug}/seo-company-in-${safeSlug}`
    },
    hero: {
      badge: `SEO Services in ${countryName}`,
      titlePrefix: `Top Search Engine `,
      titleHighlight: `Optimization (SEO) Company`,
      titleSuffix: ` in ${countryName}`,
      description: `Rank #1 on Google for high-value search queries in ${countryName}. Data-driven technical SEO, authoritative link building, and local Google Maps optimization that drives continuous organic leads.`,
      primaryCtaText: 'Get Free SEO Audit',
      primaryCtaLink: '#contact',
      secondaryCtaText: 'View SEO Services',
      secondaryCtaLink: '#services',
      heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      floatingBadgeText: '#1 Google Rankings',
      floatingBadgeSubtext: `Targeted ${countryName} Keywords`,
      techPills: ['Keyword Strategy', 'Technical SEO', 'On-Page SEO', 'Backlink Outreach', 'Google Maps SEO', 'Core Web Vitals']
    },
    services: {
      badge: 'Our SEO Capabilities',
      headingPrefix: 'Data-Driven ',
      headingHighlight: 'SEO Optimization Services',
      headingSuffix: ` in ${countryName}`,
      description: `From local Google Maps dominance to global organic keyword authority, our ${countryName} SEO team helps you capture high-intent search traffic.`,
      services: [
        { title: 'Keyword Research & Search Intent', iconName: 'Search', description: `Identify high-volume, high-converting keyword opportunities specifically searched by buyers in ${countryName}.`, details: ['Commercial intent keyword mapping', 'Competitor keyword gap analysis', 'Long-tail keyword targeting'] },
        { title: 'Technical SEO & Core Web Vitals', iconName: 'Settings', description: 'Optimize site speed, mobile responsiveness, XML sitemaps, structured data markup, and crawlability.', details: ['Core Web Vitals acceleration', 'Schema.org JSON-LD markup', 'HTTPS & mobile indexing fixes'] },
        { title: 'On-Page SEO Optimization', iconName: 'FileText', description: 'Optimize title tags, meta descriptions, header structures (H1-H4), content depth, and internal link architecture.', details: ['Keyword placement optimization', 'Content readability enhancements', 'Image alt tags and compression'] },
        { title: 'Authoritative Link Building (Off-Page)', iconName: 'Link2', description: `Build high-DR backlink profiles from authoritative industry publications and news outlets in ${countryName}.`, details: ['Digital PR outreach', 'Guest posting on relevant domains', 'Toxic backlink disavowal'] },
        { title: 'Local SEO & Google Business Profile', iconName: 'MapPin', description: `Dominate the Google 3-Pack Map rankings in ${countryName} and capture nearby high-intent customer inquiries.`, details: ['Google Business Profile verification', 'Local citation consistency (NAP)', 'Review acquisition strategies'] },
        { title: 'E-commerce SEO Optimization', iconName: 'ShoppingCart', description: 'Optimize category structures, product schema, faceted navigation, and checkout conversions for online stores.', details: ['Product schema markup', 'Category search optimization', 'Out-of-stock SEO handling'] }
      ]
    },
    whyChoose: {
      badge: 'Why Choose Us',
      headingPrefix: `Why Businesses Choose Us for `,
      headingHighlight: 'SEO Excellence',
      description: 'We follow 100% white-hat, Google-compliant SEO methods designed for sustainable, long-term search dominance.',
      features: [
        { iconName: 'ShieldCheck', title: '100% White-Hat Strategies', description: 'Zero risky shortcuts. We adhere strictly to Google Webmaster guidelines to protect your domain reputation.' },
        { iconName: 'TrendingUp', title: 'Sustainable Traffic Growth', description: 'Build enduring search equity that continues generating free organic leads month after month.' },
        { iconName: 'BarChartBig', title: 'Transparent Keyword Tracking', description: 'Weekly ranking reports tracking your positions for all primary and secondary search queries.' },
        { iconName: 'Zap', title: 'Technical Excellence', description: 'Full-stack developers and SEO engineers working together to resolve complex technical indexing issues.' }
      ]
    },
    technologies: {
      badge: 'SEO Tools & Diagnostics',
      headingPrefix: 'Enterprise Tools We Use for ',
      headingHighlight: 'SEO Audits',
      description: `We leverage leading industry intelligence platforms to audit, analyze, and optimize your ${countryName} web presence.`,
      technologies: [
        { name: 'Ahrefs & SEMrush', iconName: 'Search', color: 'from-blue-600 to-indigo-600', features: ['Competitor backlink audits', 'Keyword difficulty calculation', 'Organic search traffic estimation'] },
        { name: 'Google Search Console', iconName: 'BarChart3', color: 'from-amber-500 to-orange-600', features: ['Indexing and crawl error resolution', 'Search query CTR analysis', 'Core Web Vitals health tracking'] },
        { name: 'Screaming Frog SEO Spider', iconName: 'Settings', color: 'from-emerald-500 to-teal-600', features: ['Deep technical crawl diagnostics', 'Broken link & redirect audits', 'Duplicate meta tag detection'] },
        { name: 'Surfer SEO & Clearscope', iconName: 'FileText', color: 'from-purple-500 to-pink-600', features: ['NLP semantic keyword optimization', 'Search intent content scoring', 'Competitor content density analysis'] }
      ]
    },
    industries: {
      badge: 'Industries We Rank',
      headingPrefix: 'SEO Ranking Authority Across ',
      headingHighlight: countryName,
      description: `We help businesses in competitive niches achieve top 3 Google positions in ${countryName}.`,
      industries: [
        { title: 'Local Contractors & Home Services', iconName: 'Building2', description: 'Dominate local Google Maps for high-intent emergency and repair services.', details: ['Local 3-Pack Google Maps SEO', 'Neighborhood keyword targeting', 'Review generation workflows'] },
        { title: 'Legal & Professional Practices', iconName: 'Landmark', description: 'Capture high-value search queries for legal, accounting, and consulting firms.', details: ['Practice area landing pages', 'Authoritative legal citations', 'Thought leadership content'] },
        { title: 'Healthcare & Dental Clinics', iconName: 'HeartPulse', description: 'Attract new patients searching for nearby medical specialists.', details: ['Doctor profile optimization', 'Local search visibility', 'Medical content review compliance'] },
        { title: 'E-commerce & Online Brands', iconName: 'ShoppingCart', description: 'Scale organic product discovery and non-branded search impressions.', details: ['Category navigation optimization', 'Product schema enhancement', 'Informational buying guides'] }
      ]
    },
    process: {
      badge: 'Our SEO Process',
      headingPrefix: 'Our Proven 5-Phase ',
      headingHighlight: 'SEO Growth Roadmap',
      description: 'A structured blueprint that systematically improves domain authority and organic rankings.',
      steps: [
        { step: '01', title: 'Comprehensive SEO & Competitor Audit', description: `We identify all technical crawl errors, backlink deficits, and keyword opportunities in ${countryName}.` },
        { step: '02', title: 'Technical & On-Page Foundation', description: 'We fix Core Web Vitals, implement schema, rewrite meta tags, and optimize content structure.' },
        { step: '03', title: 'Content Clustering & Search Intent', description: 'We publish authoritative content clusters that satisfy user intent and establish topical relevance.' },
        { step: '04', title: 'High-Authority Backlink Acquisition', description: 'We execute digital PR and outreach to build authentic, high-DR inbound backlinks.' },
        { step: '05', title: 'Monitoring & Continuous Refinement', description: 'We analyze rank improvements, conversion data, and search engine algorithm updates monthly.' }
      ]
    },
    testimonials: {
      badge: 'SEO Testimonials',
      headingPrefix: 'Rankings That Drive ',
      headingHighlight: 'Real Revenue',
      description: `Read what business owners in ${countryName} say about our search engine optimization results.`,
      testimonials: [
        { name: 'Arthur Pendelton', role: 'Managing Partner', feedback: `Within 4 months of partnering with Li-Mat, our firm went from page 4 to #1 on Google for our top 15 target keywords in ${countryName}. Invaluable service!`, stars: 5, location: `${countryName} ${flag}` },
        { name: 'Claire Dubois', role: 'E-commerce Director', feedback: `Our organic organic traffic jumped 180% year-over-year. The technical audit and schema markup strategy made a massive difference.`, stars: 5, location: `${countryName} ${flag}` }
      ]
    },
    faqs: {
      badge: 'SEO FAQs',
      headingPrefix: 'Frequently Asked ',
      headingHighlight: 'Questions',
      description: `Got questions about how SEO works in ${countryName}? We have clear, straightforward answers.`,
      faqs: [
        { q: `How long does SEO take to rank on Google in ${countryName}?`, a: 'Most businesses start seeing measurable ranking movements within 60 to 90 days, with substantial organic traffic and lead increases typically occurring between months 4 and 6 as domain authority compounds.' },
        { q: 'What is the difference between Local SEO and Organic SEO?', a: 'Local SEO focuses on ranking in the Google Maps 3-Pack and location-specific queries (e.g. "web development in Indianapolis"), whereas organic SEO targets broader regional or national search terms.' },
        { q: 'Can you guarantee #1 ranking on Google?', a: 'No ethical SEO agency guarantees specific #1 rankings because Google algorithm updates evolve constantly. However, we have a 98% track record of securing first-page rankings for our clients target keywords.' }
      ]
    }
  };
}

export const INDIANA_DEFAULT_DATA: CountryPageData = {
  countryName: 'Indiana',
  slug: 'indiana',
  flag: '🇺🇸',
  isActive: true,
  seo: {
    title: 'Software Development & Digital Marketing Agency | Indiana | Li-Mat Soft Solutions',
    description: "Li-Mat Soft Solutions is Indiana's leading software development, digital marketing, and cybersecurity agency. Get expert services tailored for Indiana businesses.",
    keywords: 'software development Indiana, digital marketing agency Indiana, web development Indiana, SEO Indiana, cyber security Indiana, IT company Indiana, app development Indiana',
    canonical: 'https://www.limatsoftsolutions.com/Indiana'
  },
  hero: {
    badgeCountry: 'Indiana, USA',
    badgeFlag: '🇺🇸',
    titlePrefix: 'Best ',
    titleHighlight: 'Software & Digital',
    titleSuffix: 'Services in Indiana',
    description: "Li-Mat Soft Solutions is Indiana's trusted technology partner delivering next-generation software development, performance-driven digital marketing, and enterprise cybersecurity — all under one platform.",
    primaryCtaText: 'Get Free Consultation',
    primaryCtaLink: '#contact',
    secondaryCtaText: 'Explore Services',
    secondaryCtaLink: '#services',
    heroImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?fit=crop&w=1400&q=80',
    stats: [
      { iconName: 'Award', value: '10+', label: 'Years Experience', color: 'from-cyan-400 to-blue-500' },
      { iconName: 'Users', value: '150+', label: 'Indiana Clients', color: 'from-blue-400 to-indigo-500' },
      { iconName: 'Globe', value: '200+', label: 'Projects Delivered', color: 'from-indigo-400 to-purple-500' },
      { iconName: 'BarChart3', value: '98%', label: 'Success Rate', color: 'from-purple-400 to-pink-500' }
    ],
    floatingCards: {
      hqTitle: 'Indiana HQ',
      hqLocation: 'Indianapolis',
      growthTitle: 'Client Growth',
      growthValue: '+280% Avg ROI'
    },
    kpis: [
      { iconName: 'Monitor', label: 'Software Delivered', value: '200+' },
      { iconName: 'TrendingUp', label: 'Lead Generation', value: '+250%' },
      { iconName: 'Shield', label: 'Security Audits', value: '100+' }
    ]
  },
  about: {
    badge: 'About Our Indiana Practice',
    headingPrefix: 'Your Trusted ',
    headingHighlight: 'Technology & Growth Partner',
    headingSuffix: ' in Indiana',
    paragraphs: [
      "Li-Mat Soft Solutions is Indiana's premier technology agency providing result-oriented software development, digital marketing, and cybersecurity solutions for businesses of all sizes. Our Indiana team focuses on helping businesses improve performance, leads, security, and customer engagement.",
      'As an experienced Indiana technology partner, we create customised solutions designed for long-term growth and measurable ROI — combining modern software architecture, strategic digital marketing, and enterprise-grade security.',
      'Businesses across Indiana choose Li-Mat Soft Solutions because we bring SEO, branding, custom software, cloud infrastructure, and cybersecurity expertise under one roof — delivering a fully integrated approach to digital transformation.'
    ],
    badges: [
      { label: '10+ Years US Experience', color: 'from-cyan-500 to-blue-600' },
      { label: '150+ Indiana Clients', color: 'from-blue-500 to-indigo-600' },
      { label: '98% Client Retention', color: 'from-indigo-500 to-purple-600' },
      { label: 'SOC 2 & HIPAA Ready', color: 'from-purple-500 to-pink-600' }
    ],
    aboutImage: 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&q=90',
    trustedTitle: 'Trusted Across Indiana',
    trustedSubtitle: '150+ Indiana businesses served & growing'
  },
  services: {
    badge: 'What We Offer',
    headingPrefix: 'Our Best ',
    headingHighlight: 'Technology Services',
    headingSuffix: ' in Indiana',
    description: 'Li-Mat Soft Solutions delivers innovative software, marketing, and cybersecurity services in Indiana tailored to different industries and business goals.',
    services: [
      {
        iconName: 'Globe2',
        title: 'Web Development',
        description: 'Future-ready, high-converting websites built with modern frameworks — designed to rank, perform, and grow your Indiana business.',
        gradient: 'from-cyan-500 to-blue-600',
        link: '/indiana/web-development-company-in-indiana'
      },
      {
        iconName: 'Smartphone',
        title: 'Application Development',
        description: 'Build custom, scalable, and user-friendly web and mobile applications engineered for Indiana businesses to accelerate digital growth.',
        gradient: 'from-blue-500 to-violet-600',
        link: '/indiana/best-application-development-software-in-indiana'
      },
      {
        iconName: 'Layers',
        title: 'Custom Software',
        description: 'Bespoke enterprise software that automates complexity — from ERP systems to AI-powered workflows for Indiana companies.',
        gradient: 'from-violet-500 to-purple-600',
        link: '/development'
      },
      {
        iconName: 'ServerCog',
        title: 'API & Backend',
        description: 'Scalable, secure backend architectures and API ecosystems — the reliable engine powering your Indiana digital products.',
        gradient: 'from-purple-500 to-fuchsia-600',
        link: '/development'
      },
      {
        iconName: 'CloudCog',
        title: 'Cloud & DevOps',
        description: 'AWS, Azure, and GCP cloud environments with full CI/CD pipelines — elastic, secure, and always available for Indiana enterprises.',
        gradient: 'from-emerald-500 to-teal-600',
        link: '/development'
      },
      {
        iconName: 'BarChartBig',
        title: 'SEO & Analytics',
        description: 'Data-driven SEO strategy built to dominate Indiana search rankings — from technical audits to authoritative link ecosystems.',
        gradient: 'from-orange-500 to-amber-500',
        link: '/indiana/seo-company-in-indiana'
      },
      {
        iconName: 'MessagesSquare',
        title: 'Social Media Marketing',
        description: 'Audience-first social campaigns that build community, amplify reach, and drive measurable conversions for Indiana brands.',
        gradient: 'from-pink-500 to-rose-600',
        link: '/indiana/digital-marketing-services-in-indiana'
      },
      {
        iconName: 'ShieldAlert',
        title: 'Cyber Security',
        description: 'Enterprise-grade cybersecurity covering threat detection, compliance, and zero-trust architecture for Indiana businesses.',
        gradient: 'from-red-500 to-rose-600',
        link: '/cyber-security'
      }
    ]
  },
  whyChoose: {
    badge: 'Why Choose Us',
    headingPrefix: 'Why Indiana Businesses Choose ',
    headingHighlight: 'Li-Mat Soft Solutions',
    description: 'We combine transparency, expertise, and innovation to deliver measurable technology and marketing results for Indiana businesses of all sizes.',
    features: [
      {
        iconName: 'ShieldCheck',
        title: 'Enterprise-Grade Security',
        description: 'SOC 2 and HIPAA-aligned security built into every solution from day one, protecting your Indiana business data.'
      },
      {
        iconName: 'Zap',
        title: 'Rapid Delivery',
        description: 'Agile sprints and streamlined workflows mean your Indiana project launches 2x faster than industry standard.'
      },
      {
        iconName: 'Target',
        title: 'Custom Strategy',
        description: 'Solutions built around Indiana market conditions, industry trends, and your unique business growth goals.'
      },
      {
        iconName: 'Users',
        title: 'Expert US Team',
        description: 'Senior-level developers and certified marketers with 10+ years of deep US enterprise market experience.'
      }
    ],
    industryTags: [
      { label: 'Manufacturing', iconName: 'Factory' },
      { label: 'Healthcare', iconName: 'HeartPulse' },
      { label: 'Real Estate', iconName: 'Building2' },
      { label: 'Agriculture', iconName: 'Wheat' },
      { label: 'Startups', iconName: 'Rocket' }
    ]
  },
  industries: {
    badge: 'Industries',
    headingPrefix: 'Industries We Serve Across ',
    headingHighlight: 'Indiana',
    description: 'As a trusted technology company in Indiana, Li-Mat Soft Solutions provides result-oriented software, marketing, and cybersecurity services for a wide range of Indiana industries.',
    industries: [
      {
        title: 'Manufacturing',
        iconName: 'Factory',
        description: "Digital solutions powering Indiana's top manufacturing companies with automation and IoT integration.",
        details: 'We help Indiana manufacturers improve operational efficiency through custom ERP systems, IoT automation, and data-driven digital marketing campaigns.'
      },
      {
        title: 'Healthcare',
        iconName: 'HeartPulse',
        description: 'HIPAA-compliant software and patient-focused digital marketing for Indiana healthcare providers.',
        details: 'Our HIPAA-compliant platforms help Indiana healthcare providers manage patients, improve online reputation, and generate quality leads through targeted SEO.'
      },
      {
        title: 'Real Estate',
        iconName: 'Building2',
        description: 'Maximize Indiana property visibility with high-converting SEO and PPC campaigns.',
        details: 'We help Indiana real estate companies generate quality property leads through advanced SEO, PPC advertising, and professional property listing platforms.'
      },
      {
        title: 'E-commerce',
        iconName: 'ShoppingCart',
        description: 'Boost Indiana online sales through custom e-commerce development and digital marketing.',
        details: 'Our team builds high-converting Indiana e-commerce platforms and runs targeted campaigns that improve customer acquisition and retention.'
      },
      {
        title: 'Education',
        iconName: 'GraduationCap',
        description: 'Attract students across Indiana with performance-driven digital marketing strategies.',
        details: 'We help Indiana educational institutions improve student engagement and enrollment through SEO, social media, and targeted advertising campaigns.'
      },
      {
        title: 'Finance & Banking',
        iconName: 'Landmark',
        description: "Trust-building campaigns and lead generation for Indiana's financial sector.",
        details: 'Our Indiana finance marketing team creates trust-building campaigns, secure fintech platforms, and compliance-ready software for banking and financial services.'
      },
      {
        title: 'Agriculture',
        iconName: 'Wheat',
        description: "Smart digital solutions for Indiana's thriving agriculture and agri-tech sector.",
        details: "Li-Mat Soft Solutions supports Indiana's agricultural businesses with IoT-enabled farm management systems, e-commerce platforms, and digital outreach campaigns."
      },
      {
        title: 'Logistics & Supply Chain',
        iconName: 'Truck',
        description: 'Streamlined logistics software and digital marketing for Indiana transport companies.',
        details: "We build custom logistics management systems and run targeted digital campaigns for Indiana's supply chain and transport businesses."
      },
      {
        title: 'Startups',
        iconName: 'Rocket',
        description: 'Scale your Indiana startup faster with innovative tech solutions and growth campaigns.',
        details: 'From MVP development to full-scale marketing campaigns, we help Indiana startups establish a strong digital presence and accelerate growth from day one.'
      }
    ]
  },
  benefits: {
    badge: 'Business Benefits',
    headingPrefix: 'Why Your Indiana Business Needs ',
    headingHighlight: 'a Technology Partner',
    description: 'A professional Indiana technology agency helps businesses improve online visibility, software performance, security posture, and long-term customer growth.',
    tabs: [
      {
        title: '1. Expand Your Indiana Market',
        content: 'Li-Mat Soft Solutions helps Indiana businesses expand their digital reach with targeted technology and marketing strategies. Our software and digital marketing team in Indiana provides scalable solutions to attract both local and national customers.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop'
      },
      {
        title: '2. Boost Online Visibility',
        content: 'Our Indiana SEO and digital marketing team improves search rankings, organic traffic, and brand visibility through advanced local and national campaigns. We help Indiana businesses dominate search engines and social media platforms.',
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=350&fit=crop'
      },
      {
        title: '3. Drive More Leads & Sales',
        content: 'Our software and marketing services help Indiana businesses generate quality leads and increase conversions through SEO, PPC, and social media marketing. We create result-driven campaigns for measurable Indiana business growth.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop'
      },
      {
        title: '4. Secure Your Business',
        content: 'Indiana businesses face growing cyber threats daily. Our cybersecurity team provides 24/7 monitoring, penetration testing, SOC 2 readiness, and HIPAA compliance audits to protect your digital infrastructure and customer data.',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&fit=crop'
      },
      {
        title: '5. Outperform Competition',
        content: 'Our Indiana technology agency helps businesses stay ahead of competitors with innovative software architecture, intelligent marketing automation, and data-driven strategy — built to deliver sustainable, long-term competitive advantages.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=350&fit=crop'
      },
      {
        title: '6. Scale with Confidence',
        content: "From a solo Indiana entrepreneur to a growing enterprise, our cloud-native, modular technology solutions scale with your business. We ensure your platforms perform at peak — even during Indiana's highest-traffic periods.",
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=350&fit=crop'
      },
      {
        title: '7. Data-Driven Decisions',
        content: 'As an experienced Indiana technology partner, we use advanced analytics, GA4 tracking, and custom dashboards to make every business decision data-backed — improving traffic, conversions, and long-term ROI for your Indiana business.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop'
      }
    ]
  },
  process: {
    badge: 'Our Process',
    headingPrefix: 'Our Indiana Project ',
    headingHighlight: 'Delivery Process',
    description: 'A structured, data-driven approach to help Indiana businesses grow, scale, and stay secure through technology and smart marketing.',
    steps: [
      { step: '01', title: 'Discovery & Strategy', description: 'We analyze your Indiana business goals, target audience, and tech stack to design a precision technology and growth roadmap.' },
      { step: '02', title: 'Competitive Analysis', description: 'We conduct in-depth analysis of your Indiana market and competitors to uncover growth opportunities and winning approaches.' },
      { step: '03', title: 'Choosing the Right Services', description: 'We recommend the most suitable software, marketing, or cybersecurity solutions tailored for your Indiana business objectives.' },
      { step: '04', title: 'Custom Solution Development', description: 'We design and build tailored technology and marketing solutions based on your Indiana business goals and audience behaviour.' },
      { step: '05', title: 'Execution & Implementation', description: 'We deploy your Indiana project with zero-downtime strategies and activate all marketing channels with precision and expertise.' },
      { step: '06', title: 'Performance Tracking & Optimisation', description: 'We continuously refine software and marketing campaigns to boost Indiana traffic, engagement, and overall business ROI.' },
      { step: '07', title: 'Reporting & Growth Recommendations', description: "We provide detailed performance reports and actionable insights to support your Indiana business's long-term success." }
    ]
  },
  testimonials: {
    badge: 'Client Stories',
    headingPrefix: 'Client ',
    headingHighlight: 'Success Stories',
    description: "Hear from businesses we've helped grow with our Indiana technology, marketing, and cybersecurity services.",
    testimonials: [
      { name: 'Ismail', role: 'CEO, Weblogic', feedback: 'Our experience with Li-Mat Soft Solutions has been excellent from the beginning. The team understood our requirements and delivered a solution that transformed our workflow and customer engagement. Outstanding communication throughout.', stars: 5, location: 'Indiana, USA 🇺🇸' },
      { name: 'Samuel', role: 'Director, Spotlight PLC', feedback: 'The digital marketing strategies delivered exceptional results for our Indiana operations. We saw a marked improvement in visibility, customer reach, and engagement in a very short period. Professional, creative, and a genuine pleasure to work with.', stars: 5, location: 'Indiana, USA 🇺🇸' },
      { name: 'Emanuel', role: 'Operations Manager, Power OT Farms', feedback: 'The final platform exceeded every expectation. The process was smooth from start to finish and the technical guidance was invaluable in helping us modernize our Indiana operations completely.', stars: 5, location: 'Indiana, USA 🇺🇸' },
      { name: 'Nawab', role: 'Founder, VEUZ', feedback: 'Their dedication and understanding of our Indiana business needs made all the difference. Delivered on time, proactive support, and a team that genuinely cares about your success. Highly recommended for any Indiana business.', stars: 5, location: 'Indiana, USA 🇺🇸' },
      { name: 'Rachel', role: 'Marketing Head, IndiTech', feedback: 'Li-Mat transformed our Indiana digital presence completely. Our organic traffic doubled within 3 months and the software they built reduced our operational costs significantly.', stars: 5, location: 'Indiana, USA 🇺🇸' },
      { name: 'Marcus', role: 'COO, Midwest Logistics', feedback: 'We needed a reliable tech partner for our Indiana expansion and Li-Mat delivered beyond expectations. The custom logistics platform they built has been a game changer for our operations.', stars: 5, location: 'Indiana, USA 🇺🇸' }
    ]
  },
  faqs: {
    badge: 'FAQs',
    headingPrefix: 'Frequently Asked ',
    headingHighlight: 'Questions',
    description: 'Everything you need to know about our software, marketing, and cybersecurity services in Indiana.',
    faqs: [
      { q: 'What services does Li-Mat Soft Solutions offer in Indiana?', a: 'We provide end-to-end software development, digital marketing, and cybersecurity in Indiana — covering web development, mobile apps, custom software, SEO, paid advertising, network security, cloud infrastructure, and compliance audits.' },
      { q: 'How long does a typical Indiana software project take?', a: 'Simple websites typically take 4–8 weeks. Complex custom software or enterprise platforms range from 3–6 months. We provide a precise timeline after our discovery session with your Indiana team.' },
      { q: 'Can you help small businesses in Indiana?', a: "Absolutely. We serve Indiana businesses of all sizes — from solo entrepreneurs to large enterprises — with scalable packages tailored to Indiana's specific market conditions and competitive landscape." },
      { q: 'What cybersecurity services do you provide in Indiana?', a: 'Our cybersecurity practice covers network security, 24/7 threat monitoring, vulnerability assessments, cloud security, identity management, and full compliance audits (HIPAA, SOC 2, GDPR) for Indiana businesses.' },
      { q: 'Do you offer digital marketing services in Indiana?', a: 'Yes. Our Indiana digital marketing team provides SEO, social media marketing, Google & Meta Ads, content marketing, brand strategy, and advanced analytics to help Indiana businesses grow online.' },
      { q: 'Why choose Li-Mat Soft Solutions for Indiana businesses?', a: 'We bring 10+ years of US enterprise experience, senior-level talent, enterprise-grade security, and 24/7 support — all tailored specifically for Indiana businesses looking to grow and scale digitally.' },
      { q: 'Do you offer ongoing support after project launch in Indiana?', a: 'Yes — every Indiana engagement includes post-launch monitoring, performance optimization, and dedicated support. We treat every client as a long-term partner, not a one-off project.' },
      { q: 'What industries do you serve in Indiana?', a: 'We serve a wide range of Indiana industries including manufacturing, healthcare, real estate, e-commerce, education, finance, agriculture, logistics, and startups with customised technology and marketing solutions.' },
      { q: 'Can Li-Mat help Indiana businesses with compliance?', a: 'Yes. We specialize in HIPAA, SOC 2, and GDPR readiness assessments with detailed remediation roadmaps — helping Indiana businesses meet regulatory requirements confidently.' },
      { q: 'How do I get started with Li-Mat Soft Solutions in Indiana?', a: "Simply contact our Indiana team for a free strategy session. We'll analyze your goals, technology stack, and market opportunities — completely free — and recommend the best path forward for your Indiana business." }
    ]
  },
  ctaBanner: {
    headingPrefix: 'Ready to Grow Your Business in ',
    headingHighlight: 'Indiana?',
    description: 'Get in touch with our expert Indiana technology team and let us build a customised software, marketing, or cybersecurity strategy to grow your Indiana business.',
    primaryCtaText: 'Get Free Consultation',
    primaryCtaLink: 'mailto:info@limatsoftsolutions.com',
    secondaryCtaText: 'Contact Our Indiana Team',
    secondaryCtaLink: '/contact',
    email: 'info@limatsoftsolutions.com',
    indiaPhone: '+91 87994 88096',
    localPhone: '+1 317-832-6775',
    indiaOffice: {
      label: 'India Head Office',
      address: '227, Axisbank Building, 4th Floor, 2nd Cross Rd, Neeladri Nagar, Electronic City Phase I, Bengaluru, Karnataka 560100'
    },
    localOffice: {
      label: 'USA Office',
      address: '5868 E 71st St, Ste E #1443, Indianapolis, IN 46220, United States'
    }
  },
  webDev: generateDefaultWebDevData('Indiana', '🇺🇸', 'indiana'),
  digitalMarketing: generateDefaultDigitalMarketingData('Indiana', '🇺🇸', 'indiana'),
  seoPage: generateDefaultSEOData('Indiana', '🇺🇸', 'indiana')
};

export const THAILAND_DEFAULT_DATA: CountryPageData = {
  ...INDIANA_DEFAULT_DATA,
  countryName: 'Thailand',
  slug: 'thailand',
  flag: '🇹🇭',
  seo: {
    title: 'Software Development & Digital Marketing Agency | Thailand | Li-Mat Soft Solutions',
    description: "Li-Mat Soft Solutions is Thailand's leading software development, digital marketing, and cybersecurity agency. Get expert services tailored for businesses in Bangkok and across Thailand.",
    keywords: 'software development Thailand, digital marketing agency Thailand, web development Thailand, SEO Bangkok, cyber security Thailand, IT company Thailand',
    canonical: 'https://www.limatsoftsolutions.com/Thailand'
  },
  hero: {
    ...INDIANA_DEFAULT_DATA.hero,
    badgeCountry: 'Thailand',
    badgeFlag: '🇹🇭',
    titleSuffix: 'Services in Thailand',
    description: "Li-Mat Soft Solutions is Thailand's trusted technology partner delivering next-generation software development, performance-driven digital marketing, and enterprise cybersecurity.",
    heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?fit=crop&w=1400&q=80',
    stats: [
      { iconName: 'Award', value: '10+', label: 'Years Experience', color: 'from-cyan-400 to-blue-500' },
      { iconName: 'Users', value: '120+', label: 'Thailand Clients', color: 'from-blue-400 to-indigo-500' },
      { iconName: 'Globe', value: '180+', label: 'Projects Delivered', color: 'from-indigo-400 to-purple-500' },
      { iconName: 'BarChart3', value: '98%', label: 'Success Rate', color: 'from-purple-400 to-pink-500' }
    ],
    floatingCards: {
      hqTitle: 'Thailand Hub',
      hqLocation: 'Bangkok',
      growthTitle: 'Client Growth',
      growthValue: '+260% Avg ROI'
    }
  },
  about: {
    ...INDIANA_DEFAULT_DATA.about,
    badge: 'About Our Thailand Practice',
    headingSuffix: ' in Thailand',
    trustedTitle: 'Trusted Across Thailand',
    trustedSubtitle: '120+ Thailand businesses served & growing'
  },
  services: {
    ...INDIANA_DEFAULT_DATA.services,
    headingSuffix: ' in Thailand',
    services: INDIANA_DEFAULT_DATA.services.services.map(s => ({
      ...s,
      description: s.description.replace(/Indiana/g, 'Thailand'),
      link: s.link.replace(/indiana/g, 'thailand')
    }))
  },
  ctaBanner: {
    ...INDIANA_DEFAULT_DATA.ctaBanner,
    headingHighlight: 'Thailand?',
    secondaryCtaText: 'Contact Our Thailand Team',
    localPhone: '+66 2 123 4567',
    localOffice: {
      label: 'Thailand Office',
      address: 'Level 18, Sathorn Square Office Tower, 98 North Sathorn Road, Silom, Bangrak, Bangkok 10500, Thailand'
    }
  },
  webDev: generateDefaultWebDevData('Thailand', '🇹🇭', 'thailand'),
  digitalMarketing: generateDefaultDigitalMarketingData('Thailand', '🇹🇭', 'thailand'),
  seoPage: generateDefaultSEOData('Thailand', '🇹🇭', 'thailand')
};

export const MALAYSIA_DEFAULT_DATA: CountryPageData = {
  ...INDIANA_DEFAULT_DATA,
  countryName: 'Malaysia',
  slug: 'malaysia',
  flag: '🇲🇾',
  seo: {
    title: 'Software Development & Digital Marketing Agency | Malaysia | Li-Mat Soft Solutions',
    description: "Li-Mat Soft Solutions is Malaysia's premier software development, digital marketing, and cybersecurity agency. Delivering digital excellence in Kuala Lumpur, Penang, and nationwide.",
    keywords: 'software development Malaysia, digital marketing agency Malaysia, web development Kuala Lumpur, SEO Malaysia, IT company Malaysia',
    canonical: 'https://www.limatsoftsolutions.com/Malaysia'
  },
  hero: {
    ...INDIANA_DEFAULT_DATA.hero,
    badgeCountry: 'Malaysia',
    badgeFlag: '🇲🇾',
    titleSuffix: 'Services in Malaysia',
    description: "Li-Mat Soft Solutions is Malaysia's premier technology partner delivering cutting-edge software development, digital marketing campaigns, and cybersecurity infrastructure.",
    heroImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?fit=crop&w=1400&q=80',
    stats: [
      { iconName: 'Award', value: '10+', label: 'Years Experience', color: 'from-cyan-400 to-blue-500' },
      { iconName: 'Users', value: '140+', label: 'Malaysia Clients', color: 'from-blue-400 to-indigo-500' },
      { iconName: 'Globe', value: '190+', label: 'Projects Delivered', color: 'from-indigo-400 to-purple-500' },
      { iconName: 'BarChart3', value: '98%', label: 'Success Rate', color: 'from-purple-400 to-pink-500' }
    ],
    floatingCards: {
      hqTitle: 'Malaysia HQ',
      hqLocation: 'Kuala Lumpur',
      growthTitle: 'Client Growth',
      growthValue: '+275% Avg ROI'
    }
  },
  about: {
    ...INDIANA_DEFAULT_DATA.about,
    badge: 'About Our Malaysia Practice',
    headingSuffix: ' in Malaysia',
    trustedTitle: 'Trusted Across Malaysia',
    trustedSubtitle: '140+ Malaysia businesses served & growing'
  },
  services: {
    ...INDIANA_DEFAULT_DATA.services,
    headingSuffix: ' in Malaysia',
    services: INDIANA_DEFAULT_DATA.services.services.map(s => ({
      ...s,
      description: s.description.replace(/Indiana/g, 'Malaysia'),
      link: s.link.replace(/indiana/g, 'malaysia')
    }))
  },
  ctaBanner: {
    ...INDIANA_DEFAULT_DATA.ctaBanner,
    headingHighlight: 'Malaysia?',
    secondaryCtaText: 'Contact Our Malaysia Team',
    localPhone: '+60 3 2182 9999',
    localOffice: {
      label: 'Malaysia Office',
      address: 'Level 23, Menara 3 Petronas, Persiaran KLCC, 50088 Kuala Lumpur, Malaysia'
    }
  },
  webDev: generateDefaultWebDevData('Malaysia', '🇲🇾', 'malaysia'),
  digitalMarketing: generateDefaultDigitalMarketingData('Malaysia', '🇲🇾', 'malaysia'),
  seoPage: generateDefaultSEOData('Malaysia', '🇲🇾', 'malaysia')
};

/**
 * 1-Click Smart Generator to create a complete CountryPageData with all sub-pages based on any country name
 */
export function generateDefaultCountryTemplate(
  countryName: string,
  flag = '🌐',
  slug?: string,
  officeCity = 'City Center',
  officeAddress?: string,
  officePhone = '+1 800-555-0199'
): CountryPageData {
  const safeSlug = (slug || countryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '');
  const template = JSON.parse(JSON.stringify(INDIANA_DEFAULT_DATA)) as CountryPageData;

  template.countryName = countryName;
  template.slug = safeSlug;
  template.flag = flag;
  template.isActive = true;

  // SEO
  template.seo.title = `Software Development & Digital Marketing Agency | ${countryName} | Li-Mat Soft Solutions`;
  template.seo.description = `Li-Mat Soft Solutions is ${countryName}'s leading software development, digital marketing, and cybersecurity agency. Get tailored enterprise services in ${countryName}.`;
  template.seo.keywords = `software development ${countryName}, digital marketing ${countryName}, web development ${countryName}, SEO ${countryName}, cyber security ${countryName}, IT company ${countryName}`;
  template.seo.canonical = `https://www.limatsoftsolutions.com/${safeSlug}`;

  // Hero
  template.hero.badgeCountry = countryName;
  template.hero.badgeFlag = flag;
  template.hero.titleSuffix = `Services in ${countryName}`;
  template.hero.description = `Li-Mat Soft Solutions is ${countryName}'s trusted technology partner delivering next-generation software development, performance-driven digital marketing, and enterprise cybersecurity — all under one platform.`;
  template.hero.stats[1].label = `${countryName} Clients`;
  template.hero.floatingCards.hqTitle = `${countryName} Hub`;
  template.hero.floatingCards.hqLocation = officeCity;

  // About
  template.about.badge = `About Our ${countryName} Practice`;
  template.about.headingSuffix = ` in ${countryName}`;
  template.about.paragraphs = template.about.paragraphs.map(p => p.replace(/Indiana/g, countryName));
  template.about.badges[1].label = `100+ ${countryName} Clients`;
  template.about.trustedTitle = `Trusted Across ${countryName}`;
  template.about.trustedSubtitle = `Top businesses in ${countryName} served & growing`;

  // Services
  template.services.headingSuffix = ` in ${countryName}`;
  template.services.description = `Li-Mat Soft Solutions delivers innovative software, marketing, and cybersecurity services in ${countryName} tailored to different industries and business goals.`;
  template.services.services = template.services.services.map(s => ({
    ...s,
    description: s.description.replace(/Indiana/g, countryName),
    link: `/${safeSlug}/${s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-in-${safeSlug}`
  }));

  // Why choose
  template.whyChoose.headingPrefix = `Why ${countryName} Businesses Choose `;
  template.whyChoose.description = `We combine transparency, expertise, and innovation to deliver measurable technology and marketing results for ${countryName} businesses of all sizes.`;
  template.whyChoose.features = template.whyChoose.features.map(f => ({
    ...f,
    description: f.description.replace(/Indiana/g, countryName)
  }));

  // Industries
  template.industries.headingHighlight = countryName;
  template.industries.description = `As a trusted technology company in ${countryName}, Li-Mat Soft Solutions provides result-oriented software, marketing, and cybersecurity services for a wide range of industries in ${countryName}.`;
  template.industries.industries = template.industries.industries.map(ind => ({
    ...ind,
    description: ind.description.replace(/Indiana/g, countryName),
    details: ind.details.replace(/Indiana/g, countryName)
  }));

  // Benefits
  template.benefits.headingPrefix = `Why Your ${countryName} Business Needs `;
  template.benefits.description = `A professional ${countryName} technology agency helps businesses improve online visibility, software performance, security posture, and long-term customer growth.`;
  template.benefits.tabs = template.benefits.tabs.map(tab => ({
    ...tab,
    title: tab.title.replace(/Indiana/g, countryName),
    content: tab.content.replace(/Indiana/g, countryName)
  }));

  // Process
  template.process.headingPrefix = `Our ${countryName} Project `;
  template.process.description = `A structured, data-driven approach to help ${countryName} businesses grow, scale, and stay secure through technology and smart marketing.`;
  template.process.steps = template.process.steps.map(step => ({
    ...step,
    description: step.description.replace(/Indiana/g, countryName)
  }));

  // Testimonials
  template.testimonials.description = `Hear from businesses we've helped grow with our ${countryName} technology, marketing, and cybersecurity services.`;
  template.testimonials.testimonials = template.testimonials.testimonials.map(t => ({
    ...t,
    feedback: t.feedback.replace(/Indiana/g, countryName),
    location: `${countryName} ${flag}`
  }));

  // FAQs
  template.faqs.description = `Everything you need to know about our software, marketing, and cybersecurity services in ${countryName}.`;
  template.faqs.faqs = template.faqs.faqs.map(f => ({
    q: f.q.replace(/Indiana/g, countryName),
    a: f.a.replace(/Indiana/g, countryName)
  }));

  // CTA Banner
  template.ctaBanner.headingHighlight = `${countryName}?`;
  template.ctaBanner.description = `Get in touch with our expert ${countryName} technology team and let us build a customised software, marketing, or cybersecurity strategy to grow your business.`;
  template.ctaBanner.secondaryCtaText = `Contact Our ${countryName} Team`;
  template.ctaBanner.localPhone = officePhone;
  template.ctaBanner.localOffice = {
    label: `${countryName} Office`,
    address: officeAddress || `${officeCity}, ${countryName}`
  };

  // Subpages
  template.webDev = generateDefaultWebDevData(countryName, flag, safeSlug);
  template.digitalMarketing = generateDefaultDigitalMarketingData(countryName, flag, safeSlug);
  template.seoPage = generateDefaultSEOData(countryName, flag, safeSlug);

  return template;
}
