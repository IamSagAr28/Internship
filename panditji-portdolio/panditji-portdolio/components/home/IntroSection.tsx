"use client";

import Link from "next/link";
import Image from "next/image";
import guruJiImg from "@/app/assets/images/nashik-guru-ji.webp";
import { useLanguage } from "@/components/LanguageContext";
import { INTRO_TRANSLATIONS } from "@/lib/multilang";

export default function IntroSection() {
    const { language } = useLanguage();
    const t = INTRO_TRANSLATIONS[language as keyof typeof INTRO_TRANSLATIONS];

    const STATS = [
        { value: "15+", label: t.statsExp, icon: "🎓" },
        { value: "5000+", label: t.statsPujas, icon: "🛕" },
        { value: "3500+", label: t.statsTrust, icon: "👨‍👩‍👧‍👦" },
        { value: "PhD", label: t.statsExpert, icon: "📜" },
    ];

    return (
        <section
            className="py-16 sm:py-20 bg-white"
            aria-label="Guru Ji Introduction — Trimbakeshwar Pandit"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">

                    {/* ── LEFT — Text Content ─────────────────────────────── */}
                    <div className="order-2 lg:order-1 space-y-5">
                        {/* Top label */}
                        <p className="text-[#FF6B00] font-semibold text-sm tracking-widest uppercase">
                            {t.labelTop}
                        </p>

                        {/* H2 — SEO heading */}
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] font-serif leading-snug">
                            {t.h2Part1}
                            <span className="text-[#8B1A1A]">
                                {t.h2Highlight}
                            </span>
                        </h2>

                        {/* Paragraph 1 */}
                        <p className="text-gray-600 leading-relaxed">
                            {t.p1Part1}
                            <strong className="text-gray-800">
                                {t.p1Highlight}
                            </strong>
                            {t.p1Part2}
                        </p>

                        {/* Paragraph 2 — keywords: Kalsarp, Rudrabhishek, Narayan Nagbali */}
                        <p className="text-gray-600 leading-relaxed">
                            {t.p2Part1}
                            <strong className="text-gray-800">{t.p2P1}</strong>{t.p2Part2}
                            <strong className="text-gray-800">{t.p2P2}</strong>{t.p2Part3}
                            <strong className="text-gray-800">{t.p2P3}</strong>
                            {t.p2Part4}
                        </p>

                        {/* Paragraph 3 */}
                        <p className="text-gray-600 leading-relaxed">
                            {t.p3}
                        </p>

                        {/* CTA buttons */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            <Link
                                href="/about-guru-ji"
                                className="px-6 py-2.5 border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-semibold rounded-full text-sm transition-all"
                            >
                                {t.btnAbout}
                            </Link>
                            <Link
                                href="/services"
                                className="px-6 py-2.5 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-semibold rounded-full text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all"
                            >
                                {t.btnServices}
                            </Link>
                        </div>
                    </div>

                    {/* ── RIGHT — Photo + Stats ────────────────────────────── */}
                    <div className="order-1 lg:order-2 flex flex-col items-center gap-6">

                        {/* Guru Ji Photo */}
                        <div className="relative w-full max-w-sm mx-auto">
                            <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-amber-100">
                                <Image
                                    src={guruJiImg}
                                    alt="Pandit Ji — Trimbakeshwar Nashik Vedic Guru"
                                    placeholder="blur"
                                    className="w-full h-auto object-cover object-top"
                                    priority
                                />
                            </div>

                            {/* Name badge — top-left of photo */}
                            <div className="absolute top-4 left-4 bg-black/55 backdrop-blur-sm text-white rounded-lg px-3 py-1.5 flex flex-col leading-tight">
                                <span className="text-[10px] text-amber-300 font-medium tracking-wide">{t.badgeRole}</span>
                                <span className="text-sm font-bold font-serif">{t.badgeName}</span>
                            </div>

                            {/* Decorative glow */}
                            <div
                                className="absolute -inset-1 rounded-xl bg-gradient-to-br from-orange-400/20 to-amber-400/20 blur-lg -z-10"
                                aria-hidden="true"
                            />
                        </div>

                        {/* 2x2 Stat Cards */}
                        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mx-auto">
                            {STATS.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="flex flex-col items-center text-center p-3 rounded-lg border border-amber-100 bg-amber-50/60 hover:bg-amber-50 hover:border-amber-300 hover:shadow-md transition-all duration-200 cursor-default"
                                >
                                    <span className="text-2xl mb-1" aria-hidden="true">
                                        {stat.icon}
                                    </span>
                                    <span className="text-xl font-extrabold text-[#8B1A1A] font-serif leading-none">
                                        {stat.value}
                                    </span>
                                    <span className="text-gray-500 text-xs mt-1 leading-tight">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
