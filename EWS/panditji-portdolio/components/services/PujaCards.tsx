"use client";

import Image from "next/image";
import Link from "next/link";
import type { PujaService } from "@/lib/services";
import { WHATSAPP_NUMBER } from "@/lib/constants";

/* ─── Bilingual badge labels ─── */
const BADGE_HI: Record<string, string> = {
    "Most Popular": "सबसे लोकप्रिय",
    "Health & Longevity": "स्वास्थ्य व दीर्घायु",
    "Lord Shiva Blessings": "शिव कृपा",
    "Rare 3-Day Ritual": "दुर्लभ अनुष्ठान",
    "Ancestral Blessings": "पितृ आशीर्वाद",
    "Specialized Ritual": "विशेष अनुष्ठान",
    "Spiritual Growth": "आध्यात्मिक विकास",
};

interface PujaCardsProps {
    services: PujaService[];
}

/**
 * Responsive 3-column service card grid for the /services listing page.
 * "use client" only because of potential future interactivity;
 * images use loading="lazy" to keep LCP fast.
 */
export default function PujaCards({ services }: PujaCardsProps) {
    return (
        <section
            className="bg-gradient-to-b from-[#FFF8F0] to-white"
            aria-labelledby="services-grid-heading"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">

                {/* ── Section intro ── */}
                <header className="text-center mb-10 sm:mb-14">
                    <h2
                        id="services-grid-heading"
                        className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] font-serif"
                    >
                        Choose Your Sacred Ceremony
                    </h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                        Each puja is conducted by our certified{" "}
                        <strong className="text-gray-700">Pandit Ji in Trimbakeshwar</strong> with strict
                        adherence to Vedic scriptures. Click{" "}
                        <em className="not-italic font-semibold text-[#FF6B00]">View Details</em>{" "}
                        for full ritual information, or book instantly via WhatsApp.
                    </p>
                </header>

                {/* ── Responsive 3-col grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {services.map((service, idx) => {
                        const waMsg = encodeURIComponent(
                            `Namaste Pandit Ji 🙏 Mujhe ${service.name} book karni hai. Kripya details batayein.`
                        );
                        const staggerClass = `card-stagger card-stagger-${Math.min(idx + 1, 6)}`;
                        const hiLabel = BADGE_HI[service.badge];

                        return (
                            <article
                                key={service.slug}
                                className={`${staggerClass} group bg-white rounded-2xl border border-orange-100/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col`}
                                aria-labelledby={`puja-title-${service.slug}`}
                                itemScope
                                itemType="https://schema.org/Service"
                            >
                                {/* ── Card Image / Visual Banner ── */}
                                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#8B1A1A] to-[#D45500]">

                                    {/* Real image if it exists in /public */}
                                    <Image
                                        src={service.image}
                                        alt={`${service.name} at Trimbakeshwar Nashik — performed by Pandit Ji`}
                                        fill
                                        loading="lazy"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        itemProp="image"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = "none";
                                        }}
                                    />

                                    {/* Duration badge — top-right */}
                                    <span className="absolute top-3 right-3 z-10 bg-black/40 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 whitespace-nowrap">
                                        ⏱ {service.duration}
                                    </span>

                                    {/* Badge — top-left */}
                                    <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
                                        <span className="bg-black/40 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-full leading-none">
                                            {service.badge}
                                        </span>
                                        {hiLabel && (
                                            <span className="bg-black/30 backdrop-blur-sm text-orange-100 text-[10px] font-medium px-2 py-0.5 rounded-full leading-none">
                                                {hiLabel}
                                            </span>
                                        )}
                                    </div>

                                </div>

                                {/* ── Card Body ── */}
                                <div className="flex-1 p-5 flex flex-col gap-3">

                                    {/* Title */}
                                    <h3
                                        id={`puja-title-${service.slug}`}
                                        className="text-[1.0625rem] font-bold text-[#8B1A1A] font-serif leading-snug"
                                        itemProp="name"
                                    >
                                        {service.name}
                                    </h3>

                                    {/* Description */}
                                    <p
                                        className="text-gray-600 text-sm leading-relaxed flex-1 line-clamp-3"
                                        itemProp="description"
                                    >
                                        {service.shortDesc}
                                    </p>

                                    {/* Key Benefits — first 3 */}
                                    <div className="flex flex-wrap gap-1.5" aria-label="Key benefits">
                                        {service.benefits.slice(0, 3).map((b) => (
                                            <span
                                                key={b}
                                                className="text-[11px] bg-orange-50 border border-orange-100 text-[#8B1A1A] font-medium px-2 py-0.5 rounded-full"
                                            >
                                                ✓ {b}
                                            </span>
                                        ))}
                                    </div>

                                    {/* ── CTA Buttons ── */}
                                    <div className="flex gap-2 pt-1">
                                        <Link
                                            href={`/services/${service.slug}`}
                                            className="flex-1 text-center py-2.5 rounded-xl border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-semibold text-sm transition-all duration-200"
                                            aria-label={`View details for ${service.name}`}
                                            itemProp="url"
                                        >
                                            View Details
                                        </Link>
                                        <Link
                                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 text-center py-2.5 rounded-xl btn-whatsapp text-white font-semibold text-sm transition-opacity duration-200 hover:opacity-90"
                                            aria-label={`Book ${service.name} on WhatsApp`}
                                        >
                                            📲 Book Now
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

