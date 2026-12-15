"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { HERO_LANGUAGES, HeroLangCode } from "@/lib/multilang";

const PHONE = "+919960278522";
const MAPS_URL =
    "https://www.google.com/maps/search/Trimbakeshwar+Jyotirlinga+Trimbak+Nashik+Maharashtra";

/**
 * TopHeader — Sitewide top bar
 * LEFT  : Site heading + small looping puja services ticker (inline, not full-width)
 * RIGHT : Call Now pill + Location bordered pill
 * SEO   : Semantic HTML, crawlable <a> links, proper aria-labels, CSS-only animation
 */
export default function TopHeader() {
    const { language, setLanguage } = useLanguage();

    return (
        <div
            className="bg-gradient-to-r from-[#8B1A1A] to-[#5C0F0F] text-white overflow-hidden"
            role="banner"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 sm:gap-6">

                {/* ── LEFT — Heading + small inline ticker ─────────────── */}
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    {/* Heading: SEO-rich, links home */}
                    <Link
                        href="/"
                        aria-label="Pandit Ayushacharya Tiwari Trimbakeshwar Jyotirlinga Nashik — Home"
                        className="group w-fit"
                    >
                        <span className="text-amber-200 font-bold text-[13px] sm:text-sm tracking-wide whitespace-nowrap truncate max-w-[140px] sm:max-w-none group-hover:text-amber-100 transition-colors duration-150 block">
                            Trimbakeshwar, Nashik
                        </span>
                    </Link>

                    {/* Small looping ticker — hidden on mobile to avoid overlap */}
                    <div
                        className="overflow-hidden w-fit max-w-[200px] sm:max-w-[320px]"
                        aria-label="Vedic puja services: Kaal Sarp Dosh, Rudrabhishek, Pitra Dosh, Narayan Nagbali"
                    >
                        <span className="ticker-inline inline-block whitespace-nowrap text-[10px] sm:text-[11px] text-white/60 font-medium">
                            🙏 Kaal Sarp Dosh &nbsp;·&nbsp; 🔱 Rudrabhishek &nbsp;·&nbsp; 🕉 Pitra Dosh &nbsp;·&nbsp; 🌸 Narayan Nagbali &nbsp;·&nbsp; 🪔 Trimbakeshwar Puja &nbsp;·&nbsp; ✨ Mangal Dosh &nbsp;&nbsp;&nbsp;&nbsp;
                            🙏 Kaal Sarp Dosh &nbsp;·&nbsp; 🔱 Rudrabhishek &nbsp;·&nbsp; 🕉 Pitra Dosh &nbsp;·&nbsp; 🌸 Narayan Nagbali &nbsp;·&nbsp; 🪔 Trimbakeshwar Puja &nbsp;·&nbsp; ✨ Mangal Dosh
                        </span>
                    </div>
                </div>

                {/* ── RIGHT — Dropdown + Contextual Pill ───────────────────────── */}
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">

                    {/* Language Dropdown */}
                    <div className="relative">
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value as HeroLangCode)}
                            className="appearance-none bg-white/10 hover:bg-white/20 transition-colors duration-150 rounded-full pl-3 pr-7 py-1.5 text-white font-semibold text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-amber-300 border border-transparent cursor-pointer"
                            aria-label="Select Language"
                        >
                            {HERO_LANGUAGES.map((lang) => (
                                <option key={lang.code} value={lang.code} className="text-gray-900">
                                    {lang.label}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-amber-300">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Call Now pill (Visible on Mobile, Hidden on Desktop) */}
                    <a
                        href={`tel:${PHONE}`}
                        aria-label={`Call Pandit Ayushacharya Tiwari at ${PHONE}`}
                        className="flex sm:hidden items-center gap-1.5 bg-white/10 hover:bg-white/20 focus-visible:bg-white/20 transition-colors duration-150 rounded-full px-3 py-1.5 text-white font-semibold text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                        <svg className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                        <span className="hidden sm:inline">{PHONE}</span>
                    </a>

                    {/* Location pill — amber bordered (Visible on Desktop, Hidden on Mobile) */}
                    <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Trimbakeshwar Jyotirlinga Mandir location on Google Maps, Nashik, Maharashtra"
                        className="hidden sm:flex items-center gap-1.5 border border-amber-300/50 hover:border-amber-300 bg-white/5 hover:bg-white/12 transition-all duration-150 rounded-full px-3 py-1.5 text-amber-200 hover:text-amber-100 font-semibold text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                        <span className="hidden sm:inline">Trimbakeshwar, Nashik</span>
                    </a>

                </div>
            </div>

            {/* CSS-only ticker — translateX(-50%) loops seamlessly on duplicate text */}
            <style>{`
                .ticker-inline {
                    animation: tickerInline 20s linear infinite;
                    display: inline-block;
                }
                .ticker-inline:hover { animation-play-state: paused; }
                @keyframes tickerInline {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .ticker-inline { animation: none; }
                }
            `}</style>
        </div>
    );
}
