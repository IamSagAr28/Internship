"use client";

import Link from "next/link";
import { WHATSAPP_NUMBER, PHONE } from "@/lib/constants";

import Image from "next/image";
import downwave from "@/app/assets/images/downwave.png";
import { useLanguage } from "@/components/LanguageContext";
import { CONTACT_HERO_TRANSLATIONS } from "@/lib/multilang";

/**
 * ContactHero — Server Component (SEO critical)
 *
 * - Single H1 with primary keyword: "Sarva Dosh Nivaran Pandit in Trimbakeshwar Nashik"
 * - All text SSR-rendered → fully crawlable
 * - CSS-only entrance animations → zero JS overhead, no CLS
 * - SVG wave bottom → seamless transition, no hard divider line
 * - No overflow-hidden on <section> → wave bleeds -2px as needed
 */
export default function ContactHero() {
    const { language } = useLanguage();
    const t = CONTACT_HERO_TRANSLATIONS[language as keyof typeof CONTACT_HERO_TRANSLATIONS];
    const waMsg = encodeURIComponent(t.waMsg);

    return (
        <section
            className="temple-hero relative pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36"
            aria-label="Contact Pandit Ji Trimbakeshwar"
        >
            {/* Glow blurs — overflow-hidden scoped only here */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-orange-400/10 blur-3xl glow-pulse" />
                <div className="absolute bottom-16 right-8 w-80 h-80 rounded-full bg-yellow-400/8 blur-3xl glow-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-red-900/5 blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">

                {/* Eyebrow */}
                <p className="hero-animate inline-flex items-center gap-2 text-[#D4A017] font-semibold tracking-[0.2em] text-xs uppercase mb-5">
                    {t.eyebrow}
                </p>

                {/* H1 — single on page, keyword-rich, server-rendered */}
                <h1 className="hero-animate hero-animate-delay-1 font-serif font-extrabold leading-[1.18] tracking-tight text-white mb-6
                               text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem]">
                    {t.h1Start}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#D4A017]">
                        {t.h1Highlight}
                    </span>
                </h1>

                {/* Subheading */}
                <p className="hero-animate hero-animate-delay-2 text-gray-200 text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto mb-4">
                    {t.subheadingStart}
                    <strong className="text-amber-300">{t.subheadingHighlight1}</strong>{t.subheadingMiddle}
                    <strong className="text-amber-300">{t.subheadingHighlight2}</strong>{t.subheadingEnd}
                </p>

                {/* Support text */}
                <p className="hero-animate hero-animate-delay-2 text-gray-300/80 text-sm sm:text-base max-w-2xl mx-auto mb-10">
                    {t.supportStart}
                    <strong className="text-amber-200/90">{t.supportHighlight}</strong>
                    {t.supportEnd}
                </p>

                {/* CTAs */}
                <div className="hero-animate hero-animate-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                        target="_blank" rel="noopener noreferrer"
                        className="btn-whatsapp inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold rounded-full shadow-xl text-base"
                        aria-label="Book Puja via WhatsApp with Pandit Ji Trimbakeshwar"
                    >
                        {t.waBtn}
                    </Link>
                    <Link
                        href={`tel:${PHONE}`}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border-2 border-white/40 hover:bg-white hover:text-[#8B1A1A] text-white font-bold rounded-full transition-all duration-300 text-base"
                        aria-label="Call Pandit Ji Trimbakeshwar"
                    >
                        {t.callBtn}
                    </Link>
                </div>
            </div>

            {/* Smooth SVG wave bottom — no hard divider */}
            {/* section has NO overflow-hidden so this bleeds -2px correctly */}
            <div className="absolute -bottom-[2px] left-0 w-full pointer-events-none z-20" aria-hidden="true">
                <Image
                    src={downwave}
                    alt=""
                    sizes="100vw"
                    style={{ width: "100%", height: "auto", display: "block" }}
                    priority={false}
                />
            </div>
        </section>
    );
}
