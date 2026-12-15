"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { HERO_TRANSLATIONS } from "@/lib/multilang";

const PHONE = "+919960278522";
const WHATSAPP_NUMBER = "919960278522";
const WHATSAPP_MSG = encodeURIComponent("Namaste Pandit Ji! Mujhe puja book karni hai. Please guide.");

export default function HeroSection() {
    const { language } = useLanguage();
    const t = HERO_TRANSLATIONS[language as keyof typeof HERO_TRANSLATIONS];

    return (
        <section
            className="temple-hero relative min-h-[92vh] flex items-center justify-center overflow-hidden"
            aria-label="Hero — Pandit Ji Trimbakeshwar"
        >
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl" aria-hidden="true" />
            <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-yellow-500/10 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
                <p className="text-[#D4A017] font-bold text-lg sm:text-xl tracking-widest mb-4 animate-pulse" aria-hidden="true">
                    {t.chant}
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 font-serif">
                    {t.mrityunjayPrefix}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#D4A017]">
                        {t.highlight}
                    </span>
                    <br />
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white/80">{t.locationSuffix}</span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                    <strong className="text-amber-300">{t.descPart1}</strong>{t.descHighlight1}
                    <strong className="text-amber-300">{t.descPart2}</strong>{t.descHighlight2}
                    {t.descPart3}
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-10">
                    {t.badges.map((b: { icon: string; label: string }) => (
                        <div key={b.label} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-white text-sm font-medium">
                            <span>{b.icon}</span><span>{b.label}</span>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                        target="_blank" rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold text-base rounded-full shadow-xl"
                        aria-label="Book Puja on WhatsApp"
                    >
                        {t.bookBtn}
                    </Link>
                    <Link
                        href={`tel:${PHONE}`}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/50 hover:bg-white hover:text-[#8B1A1A] text-white font-bold text-base rounded-full transition-all duration-300"
                        aria-label="Call Pandit Ji"
                    >
                        {t.callBtn}
                    </Link>
                </div>

                <div className="mt-14 flex flex-col items-center gap-2 text-white/60 text-sm animate-bounce">
                    <span>{t.scrollText}</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
