"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PujaService } from "@/lib/services";
import { WHATSAPP_NUMBER, PHONE } from "@/lib/constants";
import {
    LANGUAGES,
    PUJA_TRANSLATIONS,
    DEFAULT_TRANSLATION,
    type LangCode,
} from "@/lib/translations";

interface ServiceContentProps {
    service: PujaService;
    waMsg: string;
}

/* ── Per-slug samagri (puja items) map ─────────────────────────────────────
   Provides meaningful samagri lists for each puja. Falls back to a generic
   list for any future service additions.                                    */
const SAMAGRI: Record<string, string[]> = {
    "kalsarp-dosh-puja-trimbakeshwar": [
        "Copper snake idol (Naag Pratima)",
        "Bilva leaves (Bel Patra)",
        "Panchamrit (milk, curd, ghee, honey, sugar)",
        "Black sesame seeds (Kala Til)",
        "Rudraksha mala",
        "Red cloth and sacred thread (Mauli)",
        "Camphor, incense sticks (Agarbatti)",
        "Flowers — marigold and lotus",
    ],
    "mahamrityunjay-jaap-nashik": [
        "Havan kund (copper/brass fire pit)",
        "Ghee, sesame, barley (Havan samagri)",
        "108 bilva leaf sets",
        "Rudraksha mala (108 beads)",
        "White flowers and dhatura",
        "Camphor and incense",
        "Copper water pot (Kalash)",
        "Sacred red thread (Kalawa)",
    ],
    "rudrabhishek-trimbakeshwar": [
        "Panchamrit (milk, curd, ghee, honey, sugar)",
        "Gangajal (holy water)",
        "Bilva leaves (Bel Patra)",
        "Dhatura flowers",
        "Chandrama (white sandalwood paste)",
        "Bhasma (sacred ash)",
        "Marigold garlands",
        "Camphor and diyas",
    ],
    "narayan-nagbali-trimbakeshwar": [
        "3-day samagri kit (provided by Pandit Ji)",
        "Wheat flour dough for ritual effigies",
        "Sesame, rice, and barley",
        "Copper vessel (Kalash) with Gangajal",
        "Red and white cloth",
        "Marigold and lotus flowers",
        "Sacred thread and Rudraksha",
        "Havan samagri and ghee",
    ],
    "pitru-dosh-puja-trimbakeshwar": [
        "Black sesame seeds (Kala Til)",
        "Kusha grass (Darbha)",
        "Barley (Jau) and rice",
        "Copper vessel and Gangajal",
        "White flowers and dhatura",
        "Sesame oil lamps (Til Diya)",
        "Kheer (sweet rice pudding)",
        "Sacred thread and red cloth",
    ],
    "tantra-vidya-siddhi-puja": [
        "Yantra (copper-engraved sacred diagram)",
        "Specific herbs as per ritual requirement",
        "Ghee, sesame, and havan samagri",
        "Rudraksha, gemstones (sadhana-specific)",
        "Incense and camphor",
        "Sacred ash (Vibhuti) and sandal paste",
        "Red and black cloth (vidhi-specific)",
        "Flowers and fruits as per deity",
    ],
};

const DEFAULT_SAMAGRI = [
    "Copper water vessel (Kalash) with Gangajal",
    "Bilva leaves and marigold flowers",
    "Panchamrit (milk, curd, ghee, honey, sugar)",
    "Havan samagri, ghee, and camphor",
    "Sacred thread (Mauli) and Rudraksha",
    "Incense sticks and oil lamps (Diyas)",
];

/**
 * Main content section for an individual /services/[slug] page.
 * Desktop: LEFT image · RIGHT content. Mobile: stacked.
 * Server Component — no client JS, optimised for Core Web Vitals.
 */
export default function ServiceContent({ service, waMsg }: ServiceContentProps) {
    const samagri = SAMAGRI[service.slug] ?? DEFAULT_SAMAGRI;
    const [lang, setLang] = useState<LangCode>("hi");
    const translations = PUJA_TRANSLATIONS[service.slug] ?? DEFAULT_TRANSLATION;
    const selectedLangMeta = LANGUAGES.find((l) => l.code === lang)!;

    return (
        <div className="bg-gradient-to-b from-[#FFF8F0] to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

                {/* ── Breadcrumb ── */}
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex flex-wrap gap-2 items-center mb-10">
                    <Link href="/" className="hover:text-[#FF6B00] transition-colors">Home</Link>
                    <span aria-hidden="true">›</span>
                    <Link href="/services" className="hover:text-[#FF6B00] transition-colors">All Services</Link>
                    <span aria-hidden="true">›</span>
                    <span className="text-[#FF6B00] font-semibold" aria-current="page">{service.name}</span>
                </nav>

                {/* ── Two-column layout: image left | content right ── */}
                <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 lg:gap-12 items-start">

                    {/* ════ LEFT — Service Image ════ */}
                    <div className="w-full">
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-orange-100 bg-gradient-to-br from-[#8B1A1A] to-[#D45500]">
                            <Image
                                src={service.image}
                                alt={`${service.name} performed at Trimbakeshwar Nashik by expert Pandit Ji — ${service.badge}`}
                                fill
                                priority={false}
                                loading="lazy"
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 420px"
                                itemProp="image"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = "none";
                                }}
                            />
                            {/* Duration chip on image */}
                            <span className="absolute bottom-3 left-3 z-10 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                                ⏱ {service.duration}
                            </span>
                        </div>

                        {/* Trust indicators below image */}
                        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                            {[
                                { icon: "🏛️", label: "Trimbakeshwar\nJyotirlinga" },
                                { icon: "🎓", label: "25+ Years\nExperience" },
                                { icon: "🙏", label: "Vedic\nShastrokta Vidhi" },
                            ].map((t) => (
                                <div key={t.label} className="bg-white border border-orange-100 rounded-xl p-3 shadow-sm">
                                    <div className="text-xl mb-1">{t.icon}</div>
                                    <div className="text-[10px] sm:text-xs text-gray-500 font-medium leading-tight whitespace-pre-line">{t.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA box below trust indicators — desktop sticky feel */}
                        <div className="mt-5 bg-gradient-to-br from-[#8B1A1A] to-[#D45500] rounded-2xl p-5 text-white text-center space-y-3">
                            <p className="font-bold text-base font-serif">Book Your Consultation</p>
                            <p className="text-orange-100 text-xs leading-relaxed">
                                Personal attention · Proper Vedic Vidhi · Trimbakeshwar certified
                            </p>
                            <div className="flex flex-col gap-2">
                                <Link
                                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-whatsapp text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
                                    aria-label={`Book ${service.name} on WhatsApp`}
                                >
                                    📲 Book via WhatsApp
                                </Link>
                                <Link
                                    href={`tel:${PHONE}`}
                                    className="bg-white/15 border border-white/30 hover:bg-white hover:text-[#8B1A1A] text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all"
                                    aria-label="Call Pandit Ji"
                                >
                                    📞 Call Pandit Ji
                                </Link>
                            </div>
                        </div>

                        {/* ── Language Selector Widget ── */}
                        <div className="mt-5 bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                🌐 Read in Your Language
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {LANGUAGES.map((l) => (
                                    <button
                                        key={l.code}
                                        onClick={() => setLang(l.code)}
                                        lang={l.lang}
                                        aria-pressed={lang === l.code}
                                        className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-all duration-200 text-center ${lang === l.code
                                            ? "bg-[#8B1A1A] text-white border-[#8B1A1A] shadow-sm"
                                            : "bg-orange-50 text-[#8B1A1A] border-orange-100 hover:border-[#FF6B00] hover:bg-orange-100"
                                            }`}
                                    >
                                        <span className="block text-xs opacity-70 font-normal">{l.short}</span>
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                            <p className="text-[10px] text-gray-400 mt-3 text-center leading-relaxed">
                                Translation shown below · SEO content in English
                            </p>
                        </div>

                        {/* ── Puja Vivran — fills remaining left-column space ── */}
                        <div
                            className="mt-5 rounded-2xl overflow-hidden border border-orange-100 shadow-sm bg-white"
                            aria-label={`${service.name} — ${selectedLangMeta.label} nivaran`}
                        >
                            {/* Gradient header */}
                            <div className="bg-gradient-to-r from-[#8B1A1A] to-[#D45500] px-5 py-4">
                                <p className="text-[10px] text-orange-200 font-semibold uppercase tracking-widest mb-0.5">
                                    {service.emoji} {selectedLangMeta.label} में पूजा निवारण
                                </p>
                                <h3 className="text-white font-bold text-sm sm:text-base font-serif leading-snug">
                                    {service.name}
                                </h3>
                            </div>

                            {/* Description body */}
                            <div className="p-5">
                                {/* SEO-safe English always in DOM (screen-reader & crawler visible) */}
                                <p
                                    className="hidden sr-only"
                                    itemProp="description"
                                    aria-hidden="false"
                                >
                                    {service.fullDesc}
                                </p>

                                {/* Visible translated paragraph */}
                                <p
                                    className="text-gray-700 text-sm leading-relaxed"
                                    lang={selectedLangMeta.lang}
                                >
                                    {translations[lang]}
                                </p>

                                {/* Decorative OM divider */}
                                <div className="mt-5 flex items-center gap-2">
                                    <span className="h-px flex-1 bg-gradient-to-r from-[#FF6B00]/30 to-transparent" />
                                    <span className="text-[#FF6B00] text-base">🕉</span>
                                    <span className="h-px flex-1 bg-gradient-to-l from-[#FF6B00]/30 to-transparent" />
                                </div>

                                {/* Info chips */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="text-[11px] bg-orange-50 border border-orange-100 text-[#8B1A1A] font-semibold px-2.5 py-1 rounded-full">
                                        ⏱ {service.duration}
                                    </span>
                                    <span className="text-[11px] bg-orange-50 border border-orange-100 text-[#8B1A1A] font-semibold px-2.5 py-1 rounded-full">
                                        📍 Trimbakeshwar
                                    </span>
                                    <span className="text-[11px] bg-orange-50 border border-orange-100 text-[#8B1A1A] font-semibold px-2.5 py-1 rounded-full">
                                        ✓ {service.badge}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ════ RIGHT — Content Sections ════ */}
                    <div className="space-y-7">

                        {/* ── Section 1: Puja Overview ── */}
                        <section aria-labelledby="overview-heading">
                            <h2
                                id="overview-heading"
                                className="text-xl sm:text-2xl font-bold text-[#8B1A1A] font-serif mb-1 flex items-center gap-2"
                            >
                                <span className="text-[#FF6B00]">🪔</span> About {service.name} (पूजा परिचय)
                            </h2>
                            <div className="h-0.5 w-12 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] rounded mb-4" />
                            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5 sm:p-6 space-y-4">
                                {/* Language indicator pill */}
                                {lang !== "en" && (
                                    <div className="flex items-center gap-2 pb-1">
                                        <span className="text-[10px] bg-orange-50 border border-orange-200 text-[#8B1A1A] font-semibold px-2.5 py-1 rounded-full">
                                            🌐 {selectedLangMeta.label}
                                        </span>
                                        <button
                                            onClick={() => setLang("en")}
                                            className="text-[10px] text-gray-400 hover:text-[#FF6B00] underline transition-colors"
                                        >
                                            Switch to English
                                        </button>
                                    </div>
                                )}
                                {/* SEO-primary English description (always in DOM, visually hidden when other lang active) */}
                                <p
                                    className={`text-gray-700 leading-relaxed text-[0.9375rem] ${lang === "en" ? "block" : "hidden"
                                        }`}
                                    itemProp="description"
                                >
                                    {service.fullDesc}
                                </p>
                                {/* Translated description — shown when non-English lang selected */}
                                {lang !== "en" && (
                                    <p
                                        className="text-gray-700 leading-relaxed text-[0.9375rem]"
                                        lang={selectedLangMeta.lang}
                                    >
                                        {translations[lang]}
                                    </p>
                                )}
                                {/* Key benefits */}
                                <div>
                                    <h3 className="font-bold text-gray-800 text-sm mb-3 uppercase tracking-wide">
                                        Key Benefits (मुख्य लाभ)
                                    </h3>
                                    <div className="grid sm:grid-cols-2 gap-2">
                                        {service.benefits.map((b) => (
                                            <div key={b} className="flex items-start gap-2 text-sm text-gray-600">
                                                <span className="mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-[#FF6B00] text-xs font-bold border border-orange-100">
                                                    ✓
                                                </span>
                                                {b}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── Section 2: Duration & Location ── */}
                        <section aria-labelledby="duration-heading">
                            <h2
                                id="duration-heading"
                                className="text-xl sm:text-2xl font-bold text-[#8B1A1A] font-serif mb-1 flex items-center gap-2"
                            >
                                <span className="text-[#FF6B00]">⏱</span> Duration & Location (समय और स्थान)
                            </h2>
                            <div className="h-0.5 w-12 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] rounded mb-4" />
                            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5 sm:p-6">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <span className="text-2xl flex-shrink-0">⏳</span>
                                        <div>
                                            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-0.5">Time Required</p>
                                            <p className="font-bold text-[#8B1A1A]">{service.duration}</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Estimated time including all rituals, mantras, and havan as per Vedic Shastrokta Vidhi (शास्त्रोक्त विधि).
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="text-2xl flex-shrink-0">📍</span>
                                        <div>
                                            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-0.5">Location</p>
                                            <p className="font-bold text-[#8B1A1A]">Trimbakeshwar Jyotirlinga</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Nashik, Maharashtra — one of the 12 sacred Jyotirlingas of India (भारत के 12 ज्योतिर्लिंगों में से एक).
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── Section 3: Required Samagri ── */}
                        <section aria-labelledby="samagri-heading">
                            <h2
                                id="samagri-heading"
                                className="text-xl sm:text-2xl font-bold text-[#8B1A1A] font-serif mb-1 flex items-center gap-2"
                            >
                                <span className="text-[#FF6B00]">🌺</span> Required Samagri (पूजा सामग्री)
                            </h2>
                            <div className="h-0.5 w-12 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] rounded mb-4" />
                            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5 sm:p-6">
                                <p className="text-sm text-gray-500 mb-4 italic">
                                    Pandit Ji will guide you on all samagri requirements during the consultation. Key items include:
                                </p>
                                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5" role="list">
                                    {samagri.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                                            <span className="mt-0.5 text-[#FF6B00] flex-shrink-0 font-bold">›</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        {/* ── Section 4: About Pandit Ji ── */}
                        <section aria-labelledby="panditji-heading">
                            <h2
                                id="panditji-heading"
                                className="text-xl sm:text-2xl font-bold text-[#8B1A1A] font-serif mb-1 flex items-center gap-2"
                            >
                                <span className="text-[#FF6B00]">🎓</span> About Pandit Ji (पंडित जी के बारे में)
                            </h2>
                            <div className="h-0.5 w-12 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] rounded mb-4" />
                            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5 sm:p-6 space-y-4">
                                <p className="text-gray-700 leading-relaxed text-[0.9375rem]">
                                    <strong>Pandit Ayushacharya Tiwari</strong> is a highly respected Vedic Pandit based in{" "}
                                    <strong>Trimbakeshwar, Nashik</strong> with over <strong>25 years of experience</strong> in
                                    conducting authentic Vedic pujas and rituals. Holding a <em>Shashtri degree</em> in Sanskrit and
                                    Vedic Sciences, he has guided thousands of families through sacred life ceremonies.
                                </p>
                                <p className="text-gray-700 leading-relaxed text-[0.9375rem]">
                                    Every ritual — including <strong>{service.name}</strong> (
                                    <span lang="hi">पूजा</span>) — is conducted strictly as per{" "}
                                    <strong>Vedic Shastrokta Vidhi</strong> (
                                    <span lang="hi">शास्त्रोक्त विधि</span>). Guru Ji personally ensures proper Sanskrit
                                    mantra chanting, correct samagri usage, and a spiritually pure environment throughout the
                                    ceremony at Trimbakeshwar Jyotirlinga.
                                </p>
                                <div className="flex flex-wrap gap-2 pt-1">
                                    {[
                                        "Sanskrit Shashtri",
                                        "20+ Years Experience",
                                        "Trimbakeshwar Certified",
                                        "500+ Families Served",
                                    ].map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs bg-orange-50 border border-orange-100 text-[#8B1A1A] font-semibold px-3 py-1 rounded-full"
                                        >
                                            ✓ {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="pt-2 border-t border-orange-50">
                                    <Link
                                        href="/about-guru-ji"
                                        className="inline-flex items-center gap-1.5 text-[#FF6B00] font-semibold text-sm hover:underline"
                                    >
                                        Read full profile of Pandit Ji →
                                    </Link>
                                </div>
                            </div>
                        </section>

                        {/* ── Bottom CTA (mobile-visible) ── */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <Link
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp inline-flex items-center justify-center gap-2 flex-1 py-3.5 text-white font-bold rounded-xl text-sm"
                                aria-label={`Book ${service.name} via WhatsApp`}
                            >
                                📲 Book via WhatsApp
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 flex-1 py-3.5 border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-bold rounded-xl text-sm transition-all"
                            >
                                📞 Contact Pandit Ji
                            </Link>
                        </div>

                    </div>
                    {/* ── End right column ── */}

                </div>
            </div>
        </div>
    );
}
