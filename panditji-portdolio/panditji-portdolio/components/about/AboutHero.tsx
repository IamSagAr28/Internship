"use client";

import Image from "next/image";
import downwave from "../../app/assets/images/downwave.png";
import { useLanguage } from "@/components/LanguageContext";
import { ABOUT_HERO_TRANSLATIONS } from "@/lib/multilang";

import Guruji from "../../app/assets/images/nashik-guru-ji.webp";

/**
 * AboutHero
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium hero for /about-guru-ji page.
 *
 * Key design decisions:
 *  - Wave is INSIDE the <section> as absolute bottom-0 → zero gap, always flush
 *  - Section has extra pb to leave room for the wave so content isn't hidden behind it
 *  - Guru Ji image: clean professional card — no border ring, soft shadow + rounded
 *  - Left/right content uses gap-12 lg:gap-20 for generous breathing room
 *  - Single-line H1, one per page
 *  - CSS-only animations, prefers-reduced-motion respected
 */
export default function AboutHero() {
    const { language } = useLanguage();
    const t = ABOUT_HERO_TRANSLATIONS[language as keyof typeof ABOUT_HERO_TRANSLATIONS];

    return (
        <section
            aria-labelledby="about-hero-heading"
            className="relative overflow-hidden bg-gradient-to-br from-[#FFF8EF] via-[#FFF3E0] to-[#FFF8EF] pt-10 sm:pt-14 lg:pt-16"
        /* pb is set in the inner content div — section height is driven by content + wave */
        >
            {/* ── Ambient blobs — absolutely placed, CLS-safe ──────────── */}
            <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-[#FF6B00] opacity-[0.06] blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 h-72 w-72 rounded-full bg-[#D4A017] opacity-[0.08] blur-3xl" />

            {/* ── Main content grid ─────────────────────────────────────── */}
            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 pb-28 sm:pb-32 lg:pb-40">
                {/*
                  * pb-28/32/40 reserves vertical space for the wave image
                  * (wave is absolute bottom-0, height ≈ 8vw, add breathing room above it)
                  */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-28 items-start">

                    {/* ════════════════════════════════════════════════════
                        LEFT — Guru Ji Image
                        Clean professional card: soft shadow, no hard border
                    ════════════════════════════════════════════════════ */}
                    <div className="flex justify-center lg:justify-end lg:-translate-x-6 about-hero-img">
                        <div className="relative">

                            {/* Soft ambient glow behind card */}
                            <div
                                aria-hidden="true"
                                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#FF6B00]/20 to-[#D4A017]/15 blur-2xl"
                            />

                            {/* Image card — clean, no hard border */}
                            <div className="relative w-[270px] h-[350px] sm:w-[310px] sm:h-[410px] lg:w-[350px] lg:h-[460px] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-orange-900/15 z-10">
                                <Image
                                    src={Guruji}
                                    alt="Pandit Ayushacharya Tiwari performing Vedic puja at Trimbakeshwar Jyotirlinga, Nashik"
                                    fill
                                    priority={false}
                                    loading="lazy"
                                    sizes="(max-width: 640px) 270px, (max-width: 1024px) 310px, 350px"
                                    className="object-cover object-top"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = "none";
                                    }}
                                />
                                {/* Emoji fallback sits behind image */}
                                <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 to-amber-50">
                                    <span className="text-8xl" aria-hidden="true">🙏</span>
                                    <span className="mt-3 text-sm font-bold text-[#8B1A1A]">Pandit Ji</span>
                                </div>

                                {/* Subtle inner bottom gradient for depth */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"
                                />
                            </div>

                            {/* Experience badge — bottom-right */}
                            <div
                                className="absolute -bottom-4 -right-4 z-20 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#D4A017] px-5 py-3 text-white shadow-xl shadow-orange-400/30"
                                aria-label="10 plus years of Vedic puja experience"
                            >
                                <span className="text-3xl font-extrabold leading-none">{t.badgeExpYears}</span>
                                <span className="mt-0.5 text-[10px] font-semibold tracking-widest uppercase">{t.badgeExpText}</span>
                            </div>

                            {/* Spiritual chip — top left */}
                            <div
                                aria-hidden="true"
                                className="absolute -top-3 -left-3 z-20 flex items-center gap-1.5 rounded-xl bg-white/95 backdrop-blur-sm border border-orange-100 px-3 py-1.5 shadow-md"
                            >
                                <span className="text-base">ॐ</span>
                                <span className="text-[10px] font-bold text-[#8B1A1A] tracking-wide">{t.badgePandit}</span>
                            </div>
                        </div>
                    </div>

                    {/* ════════════════════════════════════════════════════
                        RIGHT — Text Content
                    ════════════════════════════════════════════════════ */}
                    <div className="about-hero-text flex flex-col gap-5 lg:gap-6">

                        {/* Eyebrow pill */}
                        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50/80 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-widest text-[#FF6B00]">
                            {t.eyebrow}
                        </p>

                        {/* H1 — single line, only one on page */}
                        <h1
                            id="about-hero-heading"
                            className="font-serif font-extrabold text-[#8B1A1A] leading-tight
                                       text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem]
                                       sm:whitespace-nowrap"
                        >
                            {t.h1Name}
                        </h1>

                        {/* Location line */}
                        <p className="text-sm sm:text-base font-medium text-gray-500 -mt-1">
                            {t.locationSub}
                        </p>

                        {/* Divider */}
                        <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#D4A017]" aria-hidden="true" />

                        {/* Specialisation bullets */}
                        <ul className="flex flex-col gap-3" aria-label="Pandit Ayushacharya Tiwari specializations">
                            {t.bullets.map((point: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                                    <span
                                        aria-hidden="true"
                                        className="mt-[3px] flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#D4A017] flex items-center justify-center shadow-sm"
                                    >
                                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Availability card */}
                        <div className="rounded-2xl border border-orange-100 bg-white/80 backdrop-blur-sm px-5 py-4 shadow-sm flex flex-col gap-1.5 text-sm text-gray-600">
                            <p className="font-bold text-[#8B1A1A] text-[15px]">
                                {t.availabilityHeading}
                            </p>
                            <p>{t.availabilityLocation}</p>
                            <p>{t.availabilityHome}</p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-1">
                            <a
                                href="tel:+919960278522"
                                aria-label="Call Pandit Ayushacharya Tiwari now"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#e05500] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-200 transition-all duration-200 hover:shadow-xl hover:shadow-orange-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
                            >
                                <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                {t.callBtn}
                            </a>
                            <a
                                href="https://wa.me/919960278522?text=Namaste%20Pandit%20Ji%2C%20mujhe%20puja%20booking%20ke%20baare%20mein%20jaankari%20chahiye."
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp consultation with Pandit Ayushacharya Tiwari"
                                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#25D366] bg-white px-8 py-3.5 text-base font-bold text-[#25D366] shadow-sm transition-all duration-200 hover:bg-[#25D366] hover:text-white hover:scale-[1.03] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                            >
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.556 4.121 1.527 5.855L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.306-1.557l-.38-.226-3.962 1.034 1.057-3.857-.248-.396A9.818 9.818 0 1112 21.818z" />
                                </svg>
                                {t.whatsappBtn}
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════════
                WAVE — absolute bottom-0 INSIDE the section.

                This is the definitive gap fix:
                  • The section's overflow:hidden does NOT clip absolute children
                    that are within the section's own bounds.
                  • Wave sits exactly at the section's bottom edge — zero gap,
                    guaranteed at every viewport size with no negative margin math.
                  • pb-28/32/40 on the content div prevents content being hidden
                    behind the wave (wave height ≈ 8vw at full width).
            ══════════════════════════════════════════════════════════════════ */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 w-full z-10 pointer-events-none"
                style={{ lineHeight: 0, fontSize: 0 }}
            >
                <Image
                    src={downwave}
                    alt="Decorative wave divider"
                    width={1440}
                    height={120}
                    priority={false}
                    loading="lazy"
                    sizes="100vw"
                    className="w-full h-auto block"
                    style={{ display: "block", verticalAlign: "bottom" }}
                />
            </div>

            {/* ── CSS-only animations ─────────────────────────────────────── */}
            <style>{`
                @media (prefers-reduced-motion: no-preference) {
                    .about-hero-img  { animation: heroImg  0.8s cubic-bezier(0.22,1,0.36,1) both; }
                    .about-hero-text { animation: heroText 0.75s 0.18s cubic-bezier(0.22,1,0.36,1) both; }
                }
                @keyframes heroImg {
                    from { opacity: 0; transform: scale(0.95) translateY(18px); }
                    to   { opacity: 1; transform: scale(1)    translateY(0); }
                }
                @keyframes heroText {
                    from { opacity: 0; transform: translateY(26px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}
