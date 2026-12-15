import Link from "next/link";
import type { PujaService } from "@/lib/services";
import { WHATSAPP_NUMBER, PHONE } from "@/lib/constants";

interface ServiceHeroProps {
    service: PujaService;
    waMsg: string;
}

/**
 * Hero section for an individual /services/[slug] page.
 * Server Component — price-free, semantic, SEO-ready.
 */
export default function ServiceHero({ service, waMsg }: ServiceHeroProps) {
    return (
        <section
            className="temple-hero relative overflow-hidden py-16 sm:py-24 flex items-center justify-center text-center"
            aria-labelledby="service-hero-heading"
        >
            <div className="absolute inset-0 glow-pulse opacity-25" aria-hidden="true" />
            <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">

                {/* Eyebrow */}
                <p className="hero-animate text-[#D4A017] font-bold tracking-widest text-xs sm:text-sm uppercase mb-3">
                    {service.emoji}&nbsp; {service.badge} · Trimbakeshwar Nashik
                </p>

                {/* H1 — Single on this page, SEO critical */}
                <h1
                    id="service-hero-heading"
                    className="hero-animate hero-animate-delay-1 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif leading-tight mb-4"
                >
                    {service.name}{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#D4A017]">
                        Trimbakeshwar
                    </span>
                </h1>

                {/* Short description */}
                <p className="hero-animate hero-animate-delay-2 text-gray-200 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
                    {service.shortDesc}
                </p>

                {/* Meta chips — duration only, no price */}
                <div className="hero-animate hero-animate-delay-3 flex items-center justify-center flex-wrap gap-3 mb-8">
                    <span className="bg-white/15 text-white text-sm font-medium px-4 py-1.5 rounded-full border border-white/20">
                        ⏱ Duration: {service.duration}
                    </span>
                    <span className="bg-white/15 text-white text-sm font-medium px-4 py-1.5 rounded-full border border-white/20">
                        📍 Trimbakeshwar, Nashik
                    </span>
                </div>

                {/* CTA buttons */}
                <div className="hero-animate hero-animate-delay-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp inline-flex items-center justify-center gap-2 px-7 py-3.5 text-white font-bold rounded-full shadow-xl"
                        aria-label={`Book ${service.name} via WhatsApp`}
                    >
                        📲 Book {service.name}
                    </Link>
                    <Link
                        href={`tel:${PHONE}`}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 border-2 border-white/50 hover:bg-white hover:text-[#8B1A1A] text-white font-bold rounded-full transition-all duration-300"
                        aria-label="Call Pandit Ji now"
                    >
                        📞 Call Now
                    </Link>
                </div>
            </div>
        </section>
    );
}
