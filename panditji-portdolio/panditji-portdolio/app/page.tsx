import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import FeaturedPujas from "@/components/home/FeaturedPujas";
import FeaturedServices from "@/components/home/FeaturedServices";
import WhyUsSection from "@/components/home/WhyUsSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Pandit in Trimbakeshwar Nashik | Kalsarp Puja Booking | Guru Ji",
  description:
    "Book trusted Pandit in Trimbakeshwar, Nashik for Kalsarp Puja, Rudrabhishek, Narayan Nagbali & more. 25+ years experienced Pandit Ji. Call or WhatsApp now.",
  alternates: { canonical: "https://www.panditjitrimbakeshwar.com" },
  openGraph: {
    title: "Pandit in Trimbakeshwar Nashik | Kalsarp Puja Booking",
    description: "Trusted Pandit Ji for all Hindu puja ceremonies in Trimbakeshwar, Nashik. Expert in Kalsarp Puja, Rudrabhishek & more.",
    url: "https://www.panditjitrimbakeshwar.com",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturedPujas />
      <FeaturedServices />
      <WhyUsSection />
      <CtaSection />
    </>
  );
}
