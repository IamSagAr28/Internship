export interface PackageDeliverableCategory {
  title: string;
  emoji: string;
  subtitle: string;
  image: string;
  items: string[];
}

export interface PackagePlan {
  slug: 'basic' | 'standard' | 'premium';
  packageNumber: string;
  name: string;
  fullName: string;
  price: string;
  billingPeriod: string;
  billingNote: string;
  audience: string;
  tagline: string;
  heroSummary: string;
  popular?: boolean;
  accentGradient: string;
  heroImage: string;
  razorpayButtonId: string;
  seo: {
    title: string;
    description: string;
  };
  idealFor: string[];
  deliverables: PackageDeliverableCategory[];
}

export const PACKAGE_PLANS: Record<string, PackagePlan> = {
  basic: {
    slug: 'basic',
    packageNumber: 'Package 01',
    name: 'Basic',
    fullName: 'Basic — $399/mo',
    price: '399',
    billingPeriod: '/ mo',
    billingNote: 'Billed Monthly',
    audience: 'Small Businesses & Startups',
    tagline: 'Essential website, foundational SEO, and consistent social presence to launch and grow online.',
    heroSummary:
      'Designed for startups and small businesses ready to establish a professional digital footprint. Get a responsive up-to-15-page business website, foundational on-page & technical SEO for 10 target keywords, 2 managed social platforms, 12 custom creatives every month, and monthly performance reporting.',
    accentGradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
    razorpayButtonId: 'pl_U6uTScAjQeupB4',
    seo: {
      title: 'Basic Digital Marketing Package ($399/mo) | Li-Mat Soft Solutions',
      description:
        'Explore the Basic Digital Marketing Package ($399/mo) by Li-Mat Soft Solutions: 15-page responsive website, 10-keyword SEO, 2 social media platforms, 12 monthly creatives & reporting.'
    },
    idealFor: [
      'New startups launching their first digital presence',
      'Local businesses seeking consistent search & social visibility',
      'Service providers needing a clean lead-capture website',
      'Teams wanting predictable monthly marketing deliverables'
    ],
    deliverables: [
      {
        title: 'Website Development',
        emoji: '🌐',
        subtitle: 'A modern, mobile-friendly digital storefront built to convert visitors into inquiries.',
        image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1964&auto=format&fit=crop',
        items: [
          'Basic Business Website (Up to 15 Pages)',
          'Mobile Responsive Design',
          'Basic UI/UX',
          'Contact Form Integration'
        ]
      },
      {
        title: 'SEO Services',
        emoji: '🔍',
        subtitle: 'Clean search-engine architecture and keyword targeting to help customers find you organically.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Keyword Planning (10 Keywords)',
          'Basic On-Page SEO Optimization',
          'Meta Tags & Image Optimization',
          'Sitemap & Robots.txt Setup',
          'Basic Technical SEO'
        ]
      },
      {
        title: 'SMO Services',
        emoji: '📱',
        subtitle: 'Consistent brand presence across your top two social channels with optimized profiles.',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
        items: [
          'Management of 2 Social Media Platforms',
          'Profile Optimization',
          'Basic Caption Writing & Hashtags'
        ]
      },
      {
        title: 'Graphic Designing & Reporting',
        emoji: '🎨',
        subtitle: 'Scroll-stopping monthly social creatives paired with transparent performance tracking.',
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop',
        items: [
          '3 Posts/Week — 12 Posts / Month',
          'Social Media Creative Designs',
          'Monthly SEO & SMO Performance Report'
        ]
      }
    ]
  },
  standard: {
    slug: 'standard',
    packageNumber: 'Package 02',
    name: 'Standard',
    fullName: 'Standard — $699/mo',
    price: '699',
    billingPeriod: '/ mo',
    billingNote: 'Billed Monthly',
    audience: 'Growing Businesses',
    tagline: 'Expanded 25-page website, 25-keyword SEO with link building, 3 social channels & 16 monthly creatives.',
    heroSummary:
      'Built for growing companies looking to accelerate organic rankings and lead generation. Includes a speed-optimized 25-page business website, advanced on-page & technical SEO for 25 keywords, competitor analysis, basic link building, 3 managed social platforms, 16 monthly creatives, and detailed reporting.',
    accentGradient: 'from-blue-600 via-purple-600 to-fuchsia-600',
    heroImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop',
    razorpayButtonId: 'pl_U6uUyQXzgxFyyM',
    seo: {
      title: 'Standard Digital Marketing Package ($699/mo) | Li-Mat Soft Solutions',
      description:
        'Explore the Standard Digital Marketing Package ($699/mo): 25-page speed-optimized website, 25-keyword SEO & link building, 3 social media platforms & 16 monthly creatives.'
    },
    idealFor: [
      'Growing companies expanding into competitive search markets',
      'Businesses ready for competitor benchmarking and backlink growth',
      'Brands active across 3 social media platforms needing weekly content',
      'Organizations focused on lead capture and conversion speed'
    ],
    deliverables: [
      {
        title: 'Website Development',
        emoji: '🌐',
        subtitle: 'High-speed, lead-focused web presence engineered for growing service & product catalogs.',
        image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2074&auto=format&fit=crop',
        items: [
          'Business Website (Up to 25 Pages)',
          'Mobile Responsive Design',
          'Speed Optimization',
          'Lead Capture Form Setup'
        ]
      },
      {
        title: 'SEO Services',
        emoji: '🔍',
        subtitle: 'Deeper keyword coverage, technical improvements, competitor insights, and off-page link building.',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Keyword Planning (25 Keywords)',
          'Advanced On-Page SEO',
          'Technical SEO Improvements',
          'Basic Link Building',
          'Competitor Analysis'
        ]
      },
      {
        title: 'SMO Services',
        emoji: '📱',
        subtitle: 'Structured content calendars and engagement strategy across three core social platforms.',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1974&auto=format&fit=crop',
        items: [
          'Management of 3 Social Media Platforms',
          'Content Planning & Caption Writing',
          'Hashtag & Engagement Strategy'
        ]
      },
      {
        title: 'Graphic Designing & Reporting',
        emoji: '📊',
        subtitle: 'Consistent 4-posts-per-week visual cadence backed by detailed monthly analytics.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
        items: [
          '4 Posts/Week — 16 Posts / Month',
          'Professional Social Media Creatives',
          'Detailed Monthly SEO & Social Report'
        ]
      }
    ]
  },
  premium: {
    slug: 'premium',
    packageNumber: 'Package 03',
    name: 'Premium',
    fullName: 'Premium — $1999/3mo',
    price: '1,999',
    billingPeriod: '/ 3 mo',
    billingNote: 'Billed Every 3 Months',
    audience: 'Strong Digital Growth',
    popular: true,
    tagline: 'Fully dynamic website + admin panel, 50-keyword SEO, 4 social platforms, 20 creatives & 10 video reels/mo.',
    heroSummary:
      'Our flagship 3-month growth engine for ambitious brands. Includes a fully dynamic website with custom Admin Panel integration, 50-keyword SEO with high-quality link building and market analysis, 4 managed social channels, 20 premium creatives/month, 10 short video reels/month, and executive growth insights.',
    accentGradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop',
    razorpayButtonId: 'pl_U6uVybegGWTDOn',
    seo: {
      title: 'Premium Digital Marketing Package ($1999/3mo) | Li-Mat Soft Solutions',
      description:
        'Explore the Most Popular Premium Package ($1999/3mo): Fully dynamic website + Admin Panel, 50-keyword SEO, 4 social platforms, 20 posts/mo & 10 video reels/mo.'
    },
    idealFor: [
      'Established brands scaling aggressively across search & social',
      'Businesses needing a fully dynamic website with Admin Panel control',
      'Teams wanting short-form video reels (10/month) alongside static creatives',
      'Companies targeting 50+ competitive keywords with high-authority backlinks'
    ],
    deliverables: [
      {
        title: 'Dynamic Website & Admin Panel',
        emoji: '🌐',
        subtitle: 'Custom-engineered dynamic web platform with advanced UI/UX, lead forms, and full admin control.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Fully Dynamic Website Development',
          'Mobile Responsive Design',
          'Speed Optimization',
          'Advanced UI/UX Design',
          'Lead Generation Forms',
          'Admin Panels Integration'
        ]
      },
      {
        title: 'Enterprise SEO & Market Analysis',
        emoji: '🔍',
        subtitle: 'Aggressive 50-keyword search strategy with high-quality backlinks and deep market intelligence.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Keyword Planning (50 Keywords)',
          'Advanced On-Page SEO',
          'Technical SEO Optimization',
          'High-Quality Link Building',
          'Competitor & Market Analysis'
        ]
      },
      {
        title: 'Multi-Platform SMO & Video Reels',
        emoji: '🎬',
        subtitle: 'Full-scale social media growth across 4 platforms with 20 creatives and 10 short video reels every month.',
        image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Management of 4 Social Media Platforms',
          'Content Strategy & Engagement',
          'Social Media Growth Strategy',
          '5 Posts/Week — 20 Posts / Month',
          'Premium Social Media Creatives',
          '10 Short Video Reels / Month'
        ]
      },
      {
        title: 'Executive Reporting & Growth Insights',
        emoji: '📊',
        subtitle: 'Comprehensive monthly performance reporting paired with actionable SEO & social growth insights.',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
        items: [
          'Advanced Monthly Performance Report',
          'SEO & Social Media Growth Insights'
        ]
      }
    ]
  }
};

export const PACKAGE_LIST: PackagePlan[] = [
  PACKAGE_PLANS.basic,
  PACKAGE_PLANS.standard,
  PACKAGE_PLANS.premium
];
