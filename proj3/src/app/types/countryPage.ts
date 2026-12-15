export interface SEOMetaData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
}

export interface StatItem {
  iconName: string;
  value: string;
  label: string;
  color: string;
}

export interface FloatingCardData {
  hqTitle: string;
  hqLocation: string;
  growthTitle: string;
  growthValue: string;
}

export interface KPIMiniItem {
  iconName: string;
  label: string;
  value: string;
}

export interface HeroSectionData {
  badgeCountry: string;
  badgeFlag: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  heroImage: string;
  stats?: StatItem[];
  floatingCards?: FloatingCardData;
  kpis?: KPIMiniItem[];
}

export interface FeatureBadge {
  label: string;
  color: string;
}

export interface AboutSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  paragraphs: string[];
  badges: FeatureBadge[];
  aboutImage: string;
  trustedTitle: string;
  trustedSubtitle: string;
}

export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  gradient?: string;
  link?: string;
  image?: string;
  details?: string[];
}

export interface ServicesSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  services: ServiceItem[];
}

export interface WhyChooseFeature {
  iconName: string;
  title: string;
  description: string;
}

export interface WhyChooseSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  features: WhyChooseFeature[];
  industryTags?: { label: string; iconName: string }[];
}

export interface TechPlatformItem {
  name: string;
  iconName: string;
  color: string;
  features: string[];
}

export interface TechnologiesSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  technologies: TechPlatformItem[];
}

export interface IndustryItem {
  iconName: string;
  title: string;
  description: string;
  details?: string | string[];
}

export interface IndustriesSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  industries: IndustryItem[];
}

export interface BenefitTab {
  title: string;
  content: string;
  image: string;
}

export interface BenefitsSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  tabs: BenefitTab[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProcessSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  steps: ProcessStep[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  feedback: string;
  stars: number;
  location?: string;
}

export interface TestimonialsSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  testimonials: TestimonialItem[];
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQSectionData {
  badge: string;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  faqs: FAQItem[];
}

export interface OfficeAddress {
  label: string;
  address: string;
}

export interface CTABannerData {
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  email: string;
  indiaPhone: string;
  localPhone: string;
  indiaOffice: OfficeAddress;
  localOffice: OfficeAddress;
}

export interface CountrySubPageData {
  seo: SEOMetaData;
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    heroImage: string;
    floatingBadgeText?: string;
    floatingBadgeSubtext?: string;
    techPills?: string[];
  };
  services: ServicesSectionData;
  whyChoose: WhyChooseSectionData;
  technologies: TechnologiesSectionData;
  industries: IndustriesSectionData;
  process: ProcessSectionData;
  testimonials: TestimonialsSectionData;
  faqs: FAQSectionData;
  ctaBanner?: CTABannerData;
}

export interface CountryPageData {
  id?: number | string;
  countryName: string;
  slug: string;
  flag: string;
  isActive: boolean;
  seo: SEOMetaData;
  hero: HeroSectionData;
  about: AboutSectionData;
  services: ServicesSectionData;
  whyChoose: WhyChooseSectionData;
  industries: IndustriesSectionData;
  benefits: BenefitsSectionData;
  process: ProcessSectionData;
  testimonials: TestimonialsSectionData;
  faqs: FAQSectionData;
  ctaBanner: CTABannerData;
  // Country Sub-pages
  webDev?: CountrySubPageData;
  digitalMarketing?: CountrySubPageData;
  seoPage?: CountrySubPageData;
  updatedAt?: string;
}
