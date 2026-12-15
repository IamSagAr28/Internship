"use client";

import Image from "next/image";
import downwave from "@/app/assets/images/downwave.png";
import LottieShiva from "@/components/services/LottieShiva";
import { useLanguage } from "@/components/LanguageContext";
import { SERVICES_HERO_TRANSLATIONS } from "@/lib/multilang";

/**
 * Hero section for the /services listing page.
 *
 * Architecture:
 * - Server Component → all H1/text is SSR HTML → fully SEO crawlable
 * - LottieShiva is an isolated "use client" child — only the animation
 *   requires the JS bundle; text stays static
 *
 * Divider fix (important):
 * - overflow-hidden is on the GLOW WRAPPER ONLY, NOT on <section>
 * - This lets the wave positioned at -bottom-[2px] actually bleed past
 *   the section edge and seal any sub-pixel rendering gap.
 *   If overflow-hidden were on <section>, it would clip the wave back to
 *   bottom-0 and the visible seam line would reappear.
 *
 * Layout:
 * - Mobile  : single-column stacked (text → circle animation)
 * - Tablet  : single-column, circle width-constrained
 * - Desktop : two-column (text left | circular animation top-right)
 */
export default function ServicesHero() {
    const { language } = useLanguage();
    const t = SERVICES_HERO_TRANSLATIONS[language as keyof typeof SERVICES_HERO_TRANSLATIONS];

    return (
        <section
            className="temple-hero relative pt-10 pb-24 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32"
            aria-label="Services Hero"
        >
            {/* ── Glow blurs — overflow-hidden scoped ONLY to this wrapper ── */}
            <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                aria-hidden="true"
            >
                <div className="absolute top-8 left-8 w-64 h-64 rounded-full bg-orange-400/10 blur-3xl glow-pulse" />
                <div className="absolute bottom-20 right-0 w-80 h-80 rounded-full bg-yellow-400/8 blur-3xl glow-pulse" />
            </div>

            {/* ── Two-column content grid ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-10 items-center">

                    {/* ──────── LEFT — text content ──────── */}
                    {/* pb-20/24 pushes trust badges above the wave overlay on mobile/tablet */}
                    <div className="text-center lg:text-left pb-20 sm:pb-24 lg:pb-0">

                        {/* Eyebrow label */}
                        <p className="hero-animate inline-flex items-center gap-2 text-[#D4A017] font-semibold tracking-[0.2em] text-xs uppercase mb-4 lg:mb-5">
                            {t.eyebrow}
                        </p>

                        {/* H1 — single, server-rendered, fully crawlable by Google */}
                        <h1 className="hero-animate hero-animate-delay-1 font-serif font-extrabold leading-[1.15] tracking-tight text-white mb-5 lg:mb-6 text-3xl sm:text-4xl md:text-5xl xl:text-[3.25rem]">
                            {t.h1Start}
                            <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#D4A017]">
                                {t.h1Highlight}
                            </span>
                        </h1>

                        {/* Decorative gold divider */}
                        <div
                            className="hero-animate hero-animate-delay-2 flex items-center gap-3 justify-center lg:justify-start mb-5 lg:mb-6"
                            aria-hidden="true"
                        >
                            <span className="w-10 h-[2px] bg-gradient-to-r from-[#FF6B00] to-transparent rounded-full" />
                            <span className="text-[#D4A017] text-sm">✦</span>
                            <span className="w-10 h-[2px] bg-gradient-to-l from-[#D4A017] to-transparent rounded-full" />
                        </div>

                        {/* Description */}
                        <p className="hero-animate hero-animate-delay-2 text-gray-300 text-[0.95rem] sm:text-base lg:text-lg leading-[1.85] max-w-lg mx-auto lg:mx-0">
                            {t.descStart}
                            <strong className="text-amber-300 font-semibold">{t.descHighlight1}</strong>
                            {t.descMiddle}
                            <strong className="text-amber-300 font-semibold">{t.descHighlight2}</strong>
                            {t.descEnd}
                        </p>

                        {/* Trust badges — crawlable SEO text replacing buttons */}
                        <div className="hero-animate hero-animate-delay-3 flex flex-wrap items-center gap-3 mt-6 justify-center lg:justify-start">
                            <span className="trust-badge text-white/80 text-xs font-medium px-3.5 py-1.5 rounded-full">
                                {t.badge1}
                            </span>
                            <span className="trust-badge text-white/80 text-xs font-medium px-3.5 py-1.5 rounded-full">
                                {t.badge2}
                            </span>
                            <span className="trust-badge text-white/80 text-xs font-medium px-3.5 py-1.5 rounded-full">
                                {t.badge3}
                            </span>
                        </div>
                    </div>

                    {/* ──────── RIGHT — Lottie inside circular container ──────── */}
                    {/*
                     * rounded-full + overflow-hidden → perfect circle clip
                     * aspect-square → CLS = 0 (browser knows size before JS)
                     * lg:self-start + lg:pt-2 → anchors circle to top of row on desktop
                     * scale-110 on inner div → fills circle edge-to-edge, no white gaps
                     * aria-hidden on the circle wrapper → decorative, SEO-invisible
                     */}
                    {/* Circle shifted slightly left on desktop via lg:justify-center + negative right margin */}
                    <div className="hero-animate hero-animate-delay-4 flex items-center justify-center lg:justify-center lg:self-start lg:pt-0 lg:-mr-4">
                        <div
                            className="relative aspect-square w-64 sm:w-72 md:w-80 lg:w-[380px] xl:w-[430px] rounded-full overflow-hidden bg-white/5 ring-1 ring-white/20 shadow-2xl shadow-orange-900/40"
                            aria-hidden="true"
                        >
                            {/* Inset ring for depth */}
                            <div
                                className="absolute inset-0 rounded-full ring-inset ring-1 ring-white/10 z-10 pointer-events-none"
                                aria-hidden="true"
                            />
                            {/* Scale up so Bhole Baba fills the circle fully */}
                            <div className="absolute inset-0 flex items-center justify-center scale-125">
                                <LottieShiva />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* ── Wave — works because <section> has NO overflow-hidden ──
                -bottom-[2px] bleeds 2px past section boundary, sealing the gap line */}
            <div
                className="absolute -bottom-[2px] left-0 w-full z-20 leading-none pointer-events-none"
                aria-hidden="true"
            >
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
