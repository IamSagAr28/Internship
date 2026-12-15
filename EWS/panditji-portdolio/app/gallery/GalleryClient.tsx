"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import heroImg from "@/app/assets/images/trimbakeshwar-nashik-mandir1-removebg-preview.webp";
import downWave from "@/app/assets/images/downwave.png";

// WhatsApp images — renamed for SEO===================
import imgKalsarp from "@/app/assets/images/kalsarp-dosh-puja-trimbakeshwar.jpeg";
import imgNarayan from "@/app/assets/images/narayan-nagbali-puja-trimbakeshwar.jpeg";
import imgRudrabhishek from "@/app/assets/images/rudrabhishek-puja-trimbakeshwar.jpeg";
import imgVedicPuja from "@/app/assets/images/trimbakeshwar-pandit-vedic-puja.jpeg";
import imgPitruDosh from "@/app/assets/images/pitru-dosh-puja-trimbakeshwar.jpeg";
import imgMahamritu from "@/app/assets/images/mahamrityunjay-jaap-trimbakeshwar.jpeg";
import imgGangajal from "@/app/assets/images/gangajal-abhishek-trimbakeshwar.jpeg";
import imgHinduPuja from "@/app/assets/images/hindu-puja-ceremony-trimbakeshwar.jpeg";
import imgHavan from "@/app/assets/images/vedic-havan-puja-trimbakeshwar.jpeg";
import imgShivPuja from "@/app/assets/images/shiv-puja-ritual-trimbakeshwar.jpeg";
import imgAnushthan from "@/app/assets/images/puja-anushthan-trimbakeshwar.jpeg";
import imgGurujiFamily1 from "@/app/assets/images/guriji-family-puja-trimbakeshwar.jpeg";
import imgGurujiFamily2 from "@/app/assets/images/panditji-family-puja-ceremony-trimbakeshwar.jpeg";

const WHATSAPP_NUMBER = "919960278522";
const WHATSAPP_MSG = encodeURIComponent("Namaste Pandit Ji! Mujhe puja book karni hai.");

/* ── Gallery Data ───────────────────────────────────────────────── */
const GALLERY_ITEMS = [
    {
        src: imgGurujiFamily1,
        name: "गुरु जी परिवार के साथ पूजा",
        location: "त्र्यंबकेश्वर मंदिर, नाशिक",
        alt: "Guru Ji Sri Ayushacharya performing puja with devotee family at Trimbakeshwar — गुरु जी परिवार के साथ पूजा संपन्न करते हुए",
    },
    {
        src: imgGurujiFamily2,
        name: "परिवार पूजा अनुष्ठान",
        location: "त्र्यंबकेश्वर, नाशिक",
        alt: "Pandit Ji Ayushacharya Guru Ji conducting family puja ceremony at Trimbakeshwar Nashik — परिवार के साथ पूजा अनुष्ठान",
    },
    {
        src: imgKalsarp,
        name: "काल सर्प दोष पूजा",
        location: "त्र्यंबकेश्वर मंदिर, नाशिक",
        alt: "Kalsarp Dosh Puja at Trimbakeshwar Temple Nashik — काल सर्प दोष पूजा performed by Sri Ayushacharya Guru Ji",
    },
    {
        src: imgNarayan,
        name: "नारायण नागबली पूजा",
        location: "त्र्यंबकेश्वर, नाशिक",
        alt: "Narayan Nagbali Puja in Trimbakeshwar Nashik — नारायण नागबली 3-day vedic ritual for ancestral peace by Pandit Ji",
    },
    {
        src: imgRudrabhishek,
        name: "रुद्राभिषेक पूजा",
        location: "त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर",
        alt: "Rudrabhishek Puja performed by Trimbakeshwar Pandit — रुद्राभिषेक पूजा Shiva Abhishek at Jyotirlinga Temple Nashik",
    },
    {
        src: imgVedicPuja,
        name: "वैदिक पूजा अनुष्ठान",
        location: "त्र्यंबकेश्वर मंदिर, नाशिक",
        alt: "Trimbakeshwar Pandit performing Vedic Puja ritual — त्र्यंबकेश्वर वैदिक मंत्र पूजा by Sri Ayushacharya Guru Ji Nashik",
    },
    {
        src: imgPitruDosh,
        name: "पितृ दोष पूजा",
        location: "त्र्यंबकेश्वर तीर्थ क्षेत्र",
        alt: "Pitru Dosh Puja at Trimbakeshwar — पितृ दोष निवारण पूजा ancestral blessings ritual by Pandit Ji Nashik",
    },
    {
        src: imgMahamritu,
        name: "महामृत्युंजय जाप",
        location: "त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर",
        alt: "Maha Mrityunjaya Jaap Puja Trimbakeshwar Nashik — महामृत्युंजय जाप 1,08,000 chants for health and longevity by Pandit Ji",
    },
    {
        src: imgGangajal,
        name: "गंगाजल अभिषेक",
        location: "त्र्यंबकेश्वर शिव मंदिर",
        alt: "Gangajal Abhishek puja at Trimbakeshwar Shiv Temple — गंगाजल अभिषेक sacred water ritual by Trimbakeshwar Pandit Ji",
    },
    {
        src: imgHinduPuja,
        name: "हिंदू पूजा विधि",
        location: "त्र्यंबकेश्वर, नाशिक",
        alt: "Hindu Puja ceremony at Trimbakeshwar Nashik — हिंदू पूजा विधि traditional vedic ceremony by Sri Ayushacharya Guru Ji",
    },
    {
        src: imgHavan,
        name: "वैदिक हवन पूजा",
        location: "त्र्यंबकेश्वर मंदिर, नाशिक",
        alt: "Vedic Havan Puja at Trimbakeshwar Temple — वैदिक हवन पूजा sacred fire ritual for prosperity and blessings by Pandit Ji",
    },
    {
        src: imgShivPuja,
        name: "शिव पूजा अनुष्ठान",
        location: "त्र्यंबकेश्वर ज्योतिर्लिंग",
        alt: "Shiv Puja ritual at Trimbakeshwar Jyotirlinga — शिव पूजा अनुष्ठान Lord Shiva worship ceremony by Trimbakeshwar Pandit Ji",
    },
    {
        src: imgAnushthan,
        name: "पूजा अनुष्ठान",
        location: "त्र्यंबकेश्वर तीर्थ, नाशिक",
        alt: "Puja Anushthan Trimbakeshwar — पूजा अनुष्ठान complete vedic puja ritual performed by Sri Ayushacharya Guru Ji Nashik",
    },
];

/* ── Lightbox ───────────────────────────────────────────────────── */
function Lightbox({
    item,
    onClose,
    onPrev,
    onNext,
}: {
    item: (typeof GALLERY_ITEMS)[0];
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
}) {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") onPrev();
            if (e.key === "ArrowRight") onNext();
        };
        document.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handler);
            document.body.style.overflow = "";
        };
    }, [onClose, onPrev, onNext]);

    return (
        <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            onClick={onClose}
        >
            <div
                className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    aria-label="Close lightbox"
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors flex items-center justify-center text-sm font-bold"
                >
                    ✕
                </button>

                {/* Image */}
                <div className="relative w-full aspect-[4/3] bg-gray-100">
                    <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        placeholder="blur"
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 672px"
                        priority
                    />
                </div>

                {/* Caption + Nav */}
                <div className="px-5 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <p className="font-bold text-[#8B1A1A] font-serif text-base truncate">{item.name}</p>
                        <p className="text-gray-500 text-xs mt-0.5 flex items-center gap-1">
                            <span aria-hidden="true">📍</span>{item.location}
                        </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                        <button
                            onClick={onPrev}
                            aria-label="Previous image"
                            className="w-9 h-9 rounded-full border border-orange-200 text-[#FF6B00] hover:bg-orange-50 flex items-center justify-center transition-colors"
                        >←</button>
                        <button
                            onClick={onNext}
                            aria-label="Next image"
                            className="w-9 h-9 rounded-full border border-orange-200 text-[#FF6B00] hover:bg-orange-50 flex items-center justify-center transition-colors"
                        >→</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ── Gallery Card ───────────────────────────────────────────────── */
function GalleryCard({
    item,
    index,
    onClick,
}: {
    item: (typeof GALLERY_ITEMS)[0];
    index: number;
    onClick: () => void;
}) {
    return (
        <article
            className="group cursor-pointer rounded-2xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl hover:border-orange-200 bg-white transition-all duration-300"
            onClick={onClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onClick()}
            aria-label={`${item.name} देखें — ${item.location}`}
        >
            <div className="relative overflow-hidden aspect-[4/3]">
                <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    placeholder="blur"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    loading={index < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-xl">
                        <span className="text-[#FF6B00] text-xl">🔍</span>
                    </div>
                </div>
            </div>
            <div className="p-4">
                <h3 className="font-bold text-[#8B1A1A] font-serif text-base">{item.name}</h3>
                <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                    <span aria-hidden="true">📍</span>{item.location}
                </p>
            </div>
        </article>
    );
}

/* ── Main Export ────────────────────────────────────────────────── */
export default function GalleryPageClient() {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
    const closeLightbox = useCallback(() => setLightboxIndex(null), []);
    const prevImage = useCallback(
        () => setLightboxIndex((i) => (i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)),
        []
    );
    const nextImage = useCallback(
        () => setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length)),
        []
    );

    return (
        <>
            {/* ── HERO ─────────────────────────────────────────────── */}
            <section
                className="relative overflow-hidden bg-gradient-to-br from-[#8B1A1A] via-[#6B1414] to-[#3D0C0C] pt-10 sm:pt-14 pb-16 sm:pb-20"
                aria-label="Gallery Hero — Trimbakeshwar Puja Photos"
            >
                {/* Spiritual + / cross repeating pattern — pure CSS, no JS */}
                <div
                    className="absolute inset-0 opacity-[0.07] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-rule='evenodd'%3E%3Crect x='14' y='10' width='2' height='10' rx='1'/%3E%3Crect x='10' y='14' width='10' height='2' rx='1'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: "30px 30px",
                    }}
                    aria-hidden="true"
                />
                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" aria-hidden="true" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

                        {/* Left — Circular Image (enlarged) */}
                        <div className="order-1 flex items-center justify-center">
                            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden ring-4 ring-white/30 shadow-2xl shadow-black/40">
                                <Image
                                    src={heroImg}
                                    alt="Trimbakeshwar Jyotirlinga Mandir Nashik — त्र्यंबकेश्वर मंदिर — puja gallery by Guru Ji"
                                    fill
                                    className="object-cover object-center"
                                    priority
                                    placeholder="blur"
                                    sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                                />
                            </div>
                            {/* Glow */}
                            <div className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-orange-400/20 blur-3xl pointer-events-none" aria-hidden="true" />
                        </div>

                        {/* Right — Content */}
                        <div className="order-2 space-y-5">
                            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#D4A017] bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                                📸 पूजा गैलरी
                            </span>

                            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold font-serif text-white leading-snug">
                                त्र्यंबकेश्वर में{" "}
                                <span className="text-[#D4A017]">गुरु जी द्वारा</span>{" "}
                                संपन्न पूजाओं की गैलरी
                            </h1>

                            <p className="text-white/80 leading-relaxed text-[15px]">
                                यह गैलरी{" "}
                                <strong className="text-white">त्र्यंबकेश्वर मंदिर, नासिक</strong> में{" "}
                                <strong className="text-[#D4A017]">श्री आयुषाचार्य गुरु जी</strong> द्वारा
                                संपन्न कराई गई विभिन्न धार्मिक पूजाओं के पवित्र क्षणों को दर्शाती है।
                                यहाँ आप देख सकते हैं कि किस प्रकार गुरु जी श्रद्धा, विधि-विधान और
                                वैदिक मंत्रों के साथ भक्तों की पूजा संपन्न करवाते हैं।
                            </p>

                            {/* Stats row */}
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { icon: "🛕", val: "5000+", lbl: "पूजाएं सम्पन्न" },
                                    { icon: "📍", val: "त्र्यंबकेश्वर", lbl: "नाशिक" },
                                    { icon: "⭐", val: "3500+", lbl: "परिवार" },
                                ].map((s) => (
                                    <div key={s.lbl} className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-center">
                                        <div className="text-lg">{s.icon}</div>
                                        <div className="text-white font-bold text-sm">{s.val}</div>
                                        <div className="text-white/60 text-[11px]">{s.lbl}</div>
                                    </div>
                                ))}
                            </div>

                            {/* CTA */}
                            <Link
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-bold text-sm rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-100 transition-all duration-300"
                            >
                                📿 Book Puja with Guru Ji
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom wave image */}
                <div className="absolute -bottom-[1px] left-0 right-0" aria-hidden="true">
                    <Image
                        src={downWave}
                        alt=""
                        width={1440}
                        height={80}
                        className="w-full h-auto block"
                        priority
                    />
                </div>
            </section>

            {/* ── GALLERY GRID ─────────────────────────────────────── */}
            <section
                className="py-16 sm:py-24 bg-white"
                aria-label="Puja Gallery Grid — Trimbakeshwar Nashik"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF6B00] bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5 mb-4">
                            🔱 सभी पूजाओं की झलकियां
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#1A1A1A]">
                            पूजा <span className="text-[#8B1A1A]">चित्र गैलरी</span>
                        </h2>
                        <p className="mt-3 text-gray-500 max-w-lg mx-auto text-sm">
                            किसी भी चित्र पर क्लिक करें उसे बड़े आकार में देखने के लिए।
                        </p>
                        <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#D4A017]" />
                    </div>

                    {/* Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {GALLERY_ITEMS.map((item, i) => (
                            <GalleryCard
                                key={item.alt}
                                item={item}
                                index={i}
                                onClick={() => openLightbox(i)}
                            />
                        ))}
                    </div>

                </div>
            </section>

            {/* ── LIGHTBOX ─────────────────────────────────────────── */}
            {lightboxIndex !== null && (
                <Lightbox
                    item={GALLERY_ITEMS[lightboxIndex]}
                    onClose={closeLightbox}
                    onPrev={prevImage}
                    onNext={nextImage}
                />
            )}
        </>
    );
}
