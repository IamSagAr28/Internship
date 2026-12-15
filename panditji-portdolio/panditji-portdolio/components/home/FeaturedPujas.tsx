"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { FEATURED_PUJAS_TRANSLATIONS } from "@/lib/multilang";

/* ── Scroll-reveal hook ───────────────────────────────────────────── */
function useScrollReveal() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("puja-revealed");
                    observer.unobserve(el);
                }
            },
            { threshold: 0.08 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return ref;
}

/* ── Data ─────────────────────────────────────────────────────────── */
// Dynamic PUJAS list generated inside the component based on language

/* ── Single Puja Card ─────────────────────────────────────────────── */
function PujaCard({ puja, index }: { puja: any; index: number }) {
    const ref = useScrollReveal();
    const isReverse = puja.reverse;

    return (
        <article
            ref={ref}
            className="puja-card-reveal"
            style={{ "--delay": `${index * 0.08}s` } as React.CSSProperties}
        >
            <div className="bg-white rounded-3xl shadow-xl shadow-orange-100/60 border border-orange-50 overflow-hidden">
                <div className={`grid lg:grid-cols-2 items-stretch`}>

                    {/* ── Image column ── */}
                    <div className={`relative min-h-[300px] sm:min-h-[380px] ${isReverse ? "lg:order-2" : "lg:order-1"}`}>
                        <Image
                            src={puja.image}
                            alt={puja.imageAlt}
                            fill
                            className="object-cover"
                            loading={index === 0 ? "eager" : "lazy"}
                            title={puja.titleEn}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Gradient overlay for premium feel */}
                        <div className={`absolute inset-0 ${isReverse
                            ? "bg-gradient-to-l from-black/20 via-transparent to-transparent"
                            : "bg-gradient-to-r from-black/20 via-transparent to-transparent"}`}
                            aria-hidden="true"
                        />
                        {/* Badge on image */}
                        <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase bg-white/90 backdrop-blur-sm text-[#FF6B00] border border-orange-200 rounded-full px-3 py-1.5 shadow-sm">
                            {puja.badge}
                        </span>
                    </div>

                    {/* ── Content column ── */}
                    <div className={`flex flex-col justify-center p-8 sm:p-10 xl:p-12 ${isReverse ? "lg:order-1" : "lg:order-2"}`}>

                        {/* Title */}
                        <h3 className="text-2xl sm:text-3xl xl:text-[2rem] font-extrabold font-serif text-[#f97316] leading-tight mb-5">
                            {puja.title}
                        </h3>

                        {/* Description paragraphs */}
                        <div className="space-y-3 mb-6">
                            {puja.paras.map((para: string, i: number) => (
                                <p key={i} className="text-gray-600 leading-relaxed text-[15px]">
                                    {para}
                                </p>
                            ))}
                        </div>

                        {/* Guru Ji highlighted authority line */}
                        <div className="flex gap-3 items-start bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-[#FF6B00] rounded-r-xl px-4 py-3 mb-6">
                            <span className="text-lg mt-0.5 shrink-0">🔱</span>
                            <p className="text-[#8B1A1A] font-semibold text-sm leading-relaxed">
                                {puja.guruLine}
                            </p>
                        </div>

                        {/* Benefit list */}
                        <ul className="space-y-2 mb-8">
                            {puja.benefits.map((benefit: string, i: number) => (
                                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                                    <span className="mt-0.5 text-[#FF6B00] font-bold shrink-0">✔</span>
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>

                        {/* CTA */}
                        <div>
                            <Link
                                href={puja.href}
                                className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-bold text-sm rounded-full shadow-lg shadow-orange-300/40 hover:shadow-xl hover:shadow-orange-400/40 hover:scale-105 active:scale-100 transition-all duration-300"
                            >
                                {puja.btnLabel}
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </article>
    );
}

/* ── Main Section ─────────────────────────────────────────────────── */
export default function FeaturedPujas() {
    const { language } = useLanguage();
    const t = FEATURED_PUJAS_TRANSLATIONS[language as keyof typeof FEATURED_PUJAS_TRANSLATIONS];

    const PUJAS = [
        {
            id: "kalsarp",
            reverse: false,
            image: "/images/kalsarp-mahapuja.webp",
            imageAlt: "Kalsarp Dosh Puja at Trimbakeshwar Nashik by expert Pandit Ji Guru Ji",
            badge: t.pujas.kalsarp.badge,
            title: t.pujas.kalsarp.title,
            titleEn: "Kalsarp Dosh Puja Trimbakeshwar Nashik",
            paras: t.pujas.kalsarp.paras,
            guruLine: t.pujas.kalsarp.guruLine,
            benefits: t.pujas.kalsarp.benefits,
            href: "/services/kalsarp-dosh-puja-trimbakeshwar",
            btnLabel: t.pujas.kalsarp.btnLabel,
        },
        {
            id: "narayan-nagbali",
            reverse: true,
            image: "/images/narayan-nagabali-puja.webp",
            imageAlt: "Narayan Nagbali Puja Trimbakeshwar by experienced Pandit Ji Nashik",
            badge: t.pujas.narayanNagbali.badge,
            title: t.pujas.narayanNagbali.title,
            titleEn: "Narayan Nagbali Puja Trimbakeshwar Pandit Ji Nashik",
            paras: t.pujas.narayanNagbali.paras,
            guruLine: t.pujas.narayanNagbali.guruLine,
            benefits: t.pujas.narayanNagbali.benefits,
            href: "/services/narayan-nagbali-trimbakeshwar",
            btnLabel: t.pujas.narayanNagbali.btnLabel,
        },
        {
            id: "pitra-dosh",
            reverse: false,
            image: "/images/pitr-dosh-nashik.jpeg",
            imageAlt: "Pitra Dosh Puja Trimbakeshwar Nashik — Pandit Ji ancestral peace puja",
            badge: t.pujas.pitraDosh.badge,
            title: t.pujas.pitraDosh.title,
            titleEn: "Pitra Dosh Puja Trimbakeshwar Nashik Pandit Ji",
            paras: t.pujas.pitraDosh.paras,
            guruLine: t.pujas.pitraDosh.guruLine,
            benefits: t.pujas.pitraDosh.benefits,
            href: "/services/pitru-dosh-puja-trimbakeshwar",
            btnLabel: t.pujas.pitraDosh.btnLabel,
        },
        {
            id: "tripindi-shradh",
            reverse: false,
            image: "/images/tripindi-shradh-nashik.jpeg",
            imageAlt: "Tripindi Shradh Puja Trimbakeshwar Nashik — Pandit Ji Pitra Dosh Nivaran Puja",
            badge: t.pujas.tripindiShradh.badge,
            title: t.pujas.tripindiShradh.title,
            titleEn: "Tripindi Shradh Puja Trimbakeshwar Nashik Pandit Ji",
            paras: t.pujas.tripindiShradh.paras,
            guruLine: t.pujas.tripindiShradh.guruLine,
            benefits: t.pujas.tripindiShradh.benefits,
            href: "/services/tripindi-shradh-trimbakeshwar",
            btnLabel: t.pujas.tripindiShradh.btnLabel,
        }
    ];

    return (
        <>
            {/* Scroll-reveal animation styles */}
            <style>{`
                .puja-card-reveal {
                    opacity: 0;
                    transform: translateY(52px);
                    transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1) calc(var(--delay,0s)),
                                transform 0.7s cubic-bezier(0.22,1,0.36,1) calc(var(--delay,0s));
                }
                .puja-revealed {
                    opacity: 1;
                    transform: translateY(0);
                }
            `}</style>

            <section
                className="py-20 sm:py-28 bg-gradient-to-b from-[#FDF8F2] to-white"
                aria-label="Featured Puja Services — Trimbakeshwar Pandit Ji Nashik"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* ── Section Header ── */}
                    <div className="text-center mb-16 sm:mb-20">
                        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF6B00] bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5 mb-4">
                            {t.sectionBadge}
                        </span>
                        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold font-serif text-[#1A1A1A] leading-snug">
                            {t.sectionH2Part1}
                            <span className="text-[#8B1A1A]">{t.sectionH2Highlight}</span>
                        </h2>
                        <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
                            {t.sectionDesc}
                        </p>
                        <div className="mt-5 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#D4A017]" />
                    </div>

                    {/* ── Puja Cards ── */}
                    <div className="space-y-10 sm:space-y-14">
                        {PUJAS.map((puja, i) => (
                            <PujaCard key={puja.id} puja={puja} index={i} />
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}
