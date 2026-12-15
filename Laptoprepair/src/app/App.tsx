import {
  Navigation,
  HeroSection,
  AboutSection,
  ServicesSection,
  WhyChooseUs,
  HowItWorks,
  BeforeAfterGallery,
  BrandsSection,
  PricingSection,
  TestimonialsSection,
  ContactSection,
  Footer,
} from '@/app/components';

export default function App() {
  return (
    <div className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <BeforeAfterGallery />
      <BrandsSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}