"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import imgDurgaMahapuja from "@/app/assets/images/trimbakeshwar-pandit-vedic-puja.jpeg";
import imgDurgaSaptami from "@/app/assets/images/vedic-havan-puja-trimbakeshwar.jpeg";
import imgMahaRudra from "@/app/assets/images/puja-anushthan-trimbakeshwar.jpeg";

const PHONE = "9960278522";
const GURU_LINE =
    "यह पूजा श्री आयुषाचार्य गुरु जी पूरे विधि-विधान और शास्त्रों के अनुसार संपन्न करवाते हैं।";

/* ── Scroll-reveal hook ─────────────────────────────────────────── */
function useReveal() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { el.classList.add("srv-revealed"); io.unobserve(el); } },
            { threshold: 0.1 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return ref;
}

/* ── Services Data ──────────────────────────────────────────────── */
const SERVICES_GRID = [
    {
        name: "श्री दुर्गा महापूजा",
        nameEn: "Shri Durga Mahapuja",
        label: "🌸 Shakti Aradhana",
        image: imgDurgaMahapuja,
        imageAlt: "Shri Durga Mahapuja at Trimbakeshwar Temple by Pandit Ji Nashik — श्री दुर्गा महापूजा",
        desc: "श्री दुर्गा महापूजा माँ दुर्गा की विशेष वैदिक आराधना है जो संकट निवारण, शत्रु बाधा निवारण और जीवन में शक्ति व सफलता प्रदान करती है। यह पूजा पूरे विधि-विधान से गुरु जी द्वारा संपन्न कराई जाती है।",
        href: "/services/kalsarp-dosh-puja-trimbakeshwar",
    },
    {
        name: "श्री दुर्गा सप्तशती पाठ महापूजन",
        nameEn: "Shri Durga Saptashati Path Mahapujan",
        label: "🪔 Divine Saptashati Ritual",
        image: imgDurgaSaptami,
        imageAlt: "Shri Durga Saptami Snaan Anushthan at Trimbakeshwar by Pandit Ji — श्री दुर्गा सप्तमी स्नान अनुष्ठान",
        desc: "श्री दुर्गा सप्तमी स्नान अनुष्ठान एक पवित्र वैदिक अनुष्ठान है जो माँ दुर्गा के सप्तमी स्वरूप की पूजा-अर्चना के साथ विशेष स्नान विधि से संपन्न होता है। यह पूजा मनोकामना पूर्ति और दुर्गा कृपा प्राप्ति के लिए होती है।",
        href: "/services/rudrabhishek-trimbakeshwar",
    },
    {
        name: "महा रुद्र अभिषेक",
        nameEn: "Maha Rudra Abhishek",
        label: "� Shiva Mahapuja",
        image: imgMahaRudra,
        imageAlt: "Maha Rudra Abhishek Puja at Trimbakeshwar Jyotirlinga by Pandit Ji — महा रुद्र अभिषेक",
        desc: "महा रुद्र अभिषेक भगवान शिव की सर्वोच्च पूजा है जिसमें पंचामृत, गंगाजल और वैदिक रुद्र मंत्रों से अभिषेक होता है। यह महापूजा पाप नाश, ग्रह शांति, रोग निवारण और जीवन में मंगल के लिए अत्यंत फलदायी है।",
        href: "/services/rudrabhishek-trimbakeshwar",
    },
    {
        name: "यज्ञ हवन पूजा",
        nameEn: "Yagya Havan Puja",
        label: "🔥 Vedic Havan Ritual",
        image: "/images/yag-havan-puja.webp",
        imageAlt: "Yagya Havan Puja Trimbakeshwar — Vedic fire ritual for peace and prosperity",
        desc: "यज्ञ हवन पूजा एक प्राचीन वैदिक अनुष्ठान है जिसमें पवित्र अग्नि में मंत्रों के साथ आहुति दी जाती है। यह पूजा वातावरण को शुद्ध करने, नकारात्मक ऊर्जा को दूर करने, ग्रह दोष शांति, सुख-समृद्धि और आध्यात्मिक उन्नति के लिए की जाती है। अनुभवी वैदिक पंडितों द्वारा विधि-विधान से यह हवन संपन्न कराया जाता है।",
        href: "/services/yagya-havan-trimbakeshwar",
    },
    {
        name: "नवग्रह शांति पूजा",
        nameEn: "Navgraha Shanti Puja",
        label: "⭐ Planetary Peace",
        image: "/images/nav-grh-shanti-puja.webp",
        imageAlt: "Navgraha Shanti Puja Trimbakeshwar Nashik — nine planets peace",
        desc: "नवग्रह शांति पूजा में नौ ग्रहों को शांत करने के लिए विशेष उपाय किए जाते हैं। कुंडली दोष, मारकेश दशा और ग्रह पीड़ा से पीड़ित व्यक्तियों के लिए यह पूजा अत्यंत लाभकारी होती है।",
        href: "/services/kalsarp-dosh-puja-trimbakeshwar",
    },

    {
        name: "तंत्र विद्या पूजा",
        nameEn: "Tantra Vidya Puja",
        label: "✨ Spiritual Power",
        image: "/images/tantr-vidya-nashik.jpeg",
        imageAlt: "Tantra Vidya Puja Trimbakeshwar Temple — spiritual energy ritual by Pandit Ji",
        desc: "तंत्र विद्या पूजा एक विशेष आध्यात्मिक साधना है जो नकारात्मक ऊर्जा को दूर करने और जीवन में सकारात्मक शक्ति लाने के लिए की जाती है। यह पूजा आंतरिक शक्ति जाग्रत करके जीवन में रक्षा और समृद्धि प्रदान करती है।",
        href: "/services/tantra-vidya-siddhi-puja",
    },
    {
        name: "वास्तु शांति महापूजन",
        nameEn: "Vastu Shanti Mahapuja",
        label: "🏠 Peace & Prosperity",
        image: "/images/vastu-shanti-mahapujan-nashik.jpeg",
        imageAlt: "Vastu Shanti Mahapuja Trimbakeshwar Nashik — Vedic vastu shanti ritual by Pandit Ji",
        desc: "वास्तु शांति महापूजन घर, कार्यालय या किसी भी स्थान की नकारात्मक ऊर्जा को दूर करके सकारात्मक ऊर्जा स्थापित करने के लिए किया जाता है। यह वैदिक अनुष्ठान नए घर में प्रवेश, निर्माण पूर्ण होने या वास्तु दोष के निवारण के लिए अत्यंत शुभ माना जाता है।",
        href: "/services/vastu-shanti-mahapuja",
    },

    {
        name: "अर्क विवाह दोष पूजा",
        nameEn: "Ark Vivah Dosh Puja",
        label: "💍 Marriage Remedy",
        image: "/images/ark-vivah-trimbakeshwar.jpeg",
        imageAlt: "Ark Vivah Dosh Puja Trimbakeshwar Nashik — Manglik Dosh remedy ritual by Pandit Ji",
        desc: "अर्क विवाह एक विशेष वैदिक अनुष्ठान है जो मांगलिक दोष के निवारण के लिए किया जाता है। इस पूजा में वर या वधु का विवाह पहले अर्क (आक) वृक्ष के साथ कराया जाता है जिससे कुंडली में उपस्थित मांगलिक दोष का प्रभाव कम होता है और वैवाहिक जीवन में आने वाली बाधाएं दूर होती हैं।",
        href: "/services/ark-vivah-dosh-puja",
    },

    {
        name: "कुंभ विवाह दोष पूजा",
        nameEn: "Kumbh Vivah Dosh Puja",
        label: "💍 Marriage Remedy",
        image: "/images/kumbh-vivah.jpeg",
        imageAlt: "Kumbh Vivah Puja Trimbakeshwar Nashik — Manglik Dosh marriage remedy ritual by Pandit Ji",
        desc: "कुंभ विवाह एक पारंपरिक वैदिक उपाय है जो मांगलिक दोष के निवारण के लिए किया जाता है। इस अनुष्ठान में वर या वधु का प्रतीकात्मक विवाह एक पवित्र कलश (कुंभ) के साथ कराया जाता है जिससे मांगलिक दोष का प्रभाव समाप्त होता है और वैवाहिक जीवन में सुख, शांति और स्थिरता आती है।",
        href: "/services/kumbh-vivah-dosh-puja",
    },

    {
        name: "मांगलिक दोष पूजा",
        nameEn: "Manglik Dosh Puja",
        label: "💍 Marriage Remedy",
        image: "/images/mangal-dosh-trimbakeshwar.jpeg",
        imageAlt: "Manglik Dosh Puja Trimbakeshwar Nashik — Pandit Ji Manglik Dosh Nivaran ritual",
        desc: "मांगलिक दोष पूजा एक विशेष वैदिक अनुष्ठान है जो कुंडली में उपस्थित मंगल दोष के निवारण के लिए किया जाता है। जब किसी व्यक्ति की कुंडली में मांगलिक दोष होता है तब विवाह में देरी, वैवाहिक जीवन में तनाव और बाधाएं उत्पन्न हो सकती हैं। त्र्यंबकेश्वर में विधि-विधान से की जाने वाली मांगलिक दोष पूजा से इस दोष का प्रभाव कम होता है और सुखद वैवाहिक जीवन का मार्ग प्रशस्त होता है।",
        href: "/services/manglik-dosh-puja-trimbakeshwar",
    }
];

/* ── Single Service Card ────────────────────────────────────────── */
function ServiceCard({
    service,
    index,
}: {
    service: (typeof SERVICES_GRID)[0];
    index: number;
}) {
    const ref = useReveal();
    return (
        <article
            ref={ref}
            className="srv-card-reveal"
            style={{ "--srv-delay": `${index * 0.07}s` } as React.CSSProperties}
        >
            <div className="puja-card bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-lg hover:border-orange-200 transition-all duration-300">

                {/* Top label */}
                <div className="px-5 pt-4 pb-0">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#FF6B00]">
                        {service.label}
                    </span>
                </div>

                {/* Image — full-bleed cover, anchored to top so puja is visible */}
                <div className="relative mx-5 mt-2 rounded-xl overflow-hidden h-40">
                    <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        className="object-cover object-center"
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        title={service.nameEn}
                    />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#8B1A1A] mb-2 font-serif">
                        {service.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3 flex-1">
                        {service.desc}
                    </p>

                    {/* Guru Ji highlighted line */}
                    <p className="text-[#FF6B00] text-xs font-semibold leading-relaxed mb-4 border-l-2 border-[#FF6B00] pl-2.5">
                        {GURU_LINE}
                    </p>

                    {/* Call button */}
                    <Link
                        href={`tel:${PHONE}`}
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-semibold text-sm rounded-xl hover:shadow-md hover:scale-[1.02] active:scale-100 transition-all duration-200"
                        aria-label={`Call Guru Ji to book ${service.nameEn}`}
                    >
                        📞 Call Guru Ji
                    </Link>
                </div>
            </div>
        </article>
    );
}

/* ── Section ────────────────────────────────────────────────────── */
export default function FeaturedServices() {
    return (
        <>
            <style>{`
                .srv-card-reveal {
                    opacity: 0;
                    transform: translateY(36px);
                    transition: opacity 0.6s ease calc(var(--srv-delay, 0s)),
                                transform 0.6s ease calc(var(--srv-delay, 0s));
                }
                .srv-revealed {
                    opacity: 1;
                    transform: translateY(0);
                }
            `}</style>

            <section
                className="py-16 bg-gradient-to-b from-[#FFF8F0] to-white"
                aria-label="Featured Puja Services Trimbakeshwar Nashik"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Section header — unchanged from original */}
                    <div className="text-center mb-12">
                        <p className="text-[#FF6B00] font-semibold text-sm tracking-widest uppercase mb-2">
                            🕉️ Sacred Ceremonies
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] font-serif section-title">
                            Popular Puja Services
                        </h2>
                        <p className="text-gray-500 mt-6 max-w-xl mx-auto">
                            Authentic{" "}
                            <strong>Trimbakeshwar puja booking</strong> — performed by expert Pandit Ji.
                        </p>
                    </div>

                    {/* 6-card grid: 3 cols on desktop, 2 on tablet, 1 on mobile */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                        {SERVICES_GRID.map((service, i) => (
                            <ServiceCard key={service.nameEn} service={service} index={i} />
                        ))}
                    </div>

                    {/* Bottom CTA — unchanged from original */}
                    <div className="text-center">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            View All Puja Services →
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
}
