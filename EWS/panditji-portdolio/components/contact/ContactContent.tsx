/**
 * ContactContent — Server Component (orchestrator)
 *
 * Replaced the old "use client" form-based component.
 * This is now a pure server component that composes the 4
 * contact page sections in order. No client JS needed.
 *
 * Section order:
 * 1. ContactHero    — SEO headline + hero
 * 2. ConnectSection — info bullets + social icons
 * 3. DevoteeFeedback — testimonial cards
 * 4. LocationMap    — address + Google Maps embed
 */
import ContactHero from "@/components/contact/ContactHero";
import ConnectSection from "@/components/contact/ConnectSection";
import DevoteeFeedback from "@/components/contact/DevoteeFeedback";
import LocationMap from "@/components/contact/LocationMap";

export default function ContactContent() {
    return (
        <>
            {/* 1 — Hero (contains H1, SEO keywords, CTAs) */}
            <ContactHero />

            {/* 2 — Connect (info + social icons) */}
            <ConnectSection />

            {/* 3 — Devotee testimonials */}
            <DevoteeFeedback />

            {/* 4 — Location map */}
            <LocationMap />
        </>
    );
}
