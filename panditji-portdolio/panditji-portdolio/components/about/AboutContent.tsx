"use client";

import Image from "next/image";
import Link from "next/link";
import Guruji from "../../app/assets/images/nashik-guru-ji.webp";

const trustBadges = [
    { icon: "🎓", label: "Vedic Certified", sub: "Shashtri Degree" },
    { icon: "📅", label: "15+ Years", sub: "Experience" },
    { icon: "🙏", label: "5000+ Pujas", sub: "Performed" },
    { icon: "👨‍👩‍👧‍👦", label: "3500+ Families", sub: "Served" },
] as const;

interface AboutGuruProps {
    headingLevel?: "h1" | "h2" | "h3";
}

// Defined outside the component to avoid re-creation on every render
const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ayushcharya Tripathi Maharaj",
    jobTitle: "Hindu Pandit",
    description:
        "Highly revered and experienced Hindu Pandit in Trimbakeshwar, Nashik with over 20 years of practice in Vedic rituals.",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Trimbakeshwar",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
    },
    knowsLanguage: ["Hindi", "Marathi"],
    alumniOf: "Vedic Sciences",
    makesOffer: [
        {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Kalsarp Puja Trimbakeshwar" },
        },
        {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Narayan Nagbali" },
        },
    ],
};

export default function AboutGuru({ headingLevel = "h2" }: AboutGuruProps) {
    const Heading = headingLevel;

    return (
        <section
            className="relative overflow-hidden bg-white py-12 sm:py-20"
            aria-labelledby="about-guru-heading"
            itemScope
            itemType="https://schema.org/Person"
        >
            {/* JSON-LD schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

                    {/* ── LEFT: Textual content ── */}
                    <div className="space-y-6">

                        {/* Label + Heading */}
                        <header className="space-y-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold tracking-widest text-[#FF6B00] ring-1 ring-inset ring-orange-200 uppercase">
                                <span aria-hidden="true">🙏</span> Our Guru Ji
                            </span>

                            <Heading
                                id="about-guru-heading"
                                className="text-[1.75rem] sm:text-[2.20rem] font-extrabold text-[#1A1A1A] font-serif leading-[1.2] tracking-tight"
                                itemProp="name"
                            >
                                About <span className="text-[#8B1A1A]">Pandit Ji</span> —
                                <br className="hidden sm:block" /> Trimbakeshwar, Nashik
                            </Heading>
                        </header>

                        {/* Biography paragraphs */}
                        <article
                            className="space-y-4 text-[0.9375rem] leading-[1.75] text-gray-600"
                            itemProp="description"
                        >
                            <p>
                                Pandit Ji is a highly revered and experienced{" "}
                                <strong className="text-gray-800 font-semibold">
                                    Hindu Pandit in Trimbakeshwar, Nashik
                                </strong>
                                . With over{" "}
                                <strong className="text-gray-800 font-semibold">
                                    15+ years of dedicated practice
                                </strong>{" "}
                                in Vedic rituals, he has guided thousands of families through
                                their most sacred life ceremonies at the holy Trimbakeshwar
                                Jyotirlinga — one of the 12 sacred Jyotirlingas of India.
                            </p>

                            <p>
                                Holding a{" "}
                                <em className="not-italic font-semibold text-gray-800">
                                    Shashtri degree
                                </em>{" "}
                                in Sanskrit and Vedic Sciences, Guru Ji is a certified specialist
                                in{" "}
                                <strong className="text-gray-800 font-semibold">
                                    Kalsarp Puja Trimbakeshwar
                                </strong>
                                , Narayan Nagbali, Pitru Dosh Nivaran, Rudrabhishek, and various{" "}
                                <strong className="text-gray-800 font-semibold">
                                    puja bookings in Nashik
                                </strong>
                                . Every ritual is performed with strict adherence to Vedic
                                scriptures, proper Sanskrit mantras, and traditional methods
                                passed down through generations.
                            </p>

                            <p>
                                His deep knowledge of astrology and Vedic traditions allows him
                                to prescribe the right remedy for your specific{" "}
                                <em className="not-italic font-semibold text-gray-800">
                                    Kundali dosha
                                </em>
                                . Guru Ji communicates in Hindi and Marathi, ensuring you
                                understand every step of your puja for a truly meaningful
                                spiritual experience.
                            </p>
                        </article>

                        {/* Info card */}
                        <address
                            className="not-italic bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-[#FF6B00] rounded-r-xl p-4 space-y-2"
                            itemProp="address"
                            itemScope
                            itemType="https://schema.org/PostalAddress"
                        >
                            <div className="flex items-start gap-2.5">
                                <span aria-hidden="true">🗓</span>
                                <p className="text-sm font-bold text-[#8B1A1A]">
                                    Available: 24×7 — All Days
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span aria-hidden="true">📍</span>
                                <p className="text-sm text-gray-700 font-medium" itemProp="addressLocality">
                                    Based in Trimbakeshwar, Nashik, Maharashtra
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span aria-hidden="true">🏠</span>
                                <p className="text-sm text-gray-700 font-medium">
                                    Home visits available across Nashik district
                                </p>
                            </div>
                        </address>

                        {/* CTA buttons */}
                        <nav aria-label="About section actions" className="flex flex-col sm:flex-row gap-3">
                            <Link
                                href="/services"
                                className="group relative inline-flex items-center justify-center gap-2 px-7 py-3 text-sm text-white font-bold rounded-full overflow-hidden bg-gradient-to-r from-[#FF6B00] to-[#E65100] shadow-md shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-px transition-all duration-200"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-white/15 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out"
                                />
                                <span className="relative z-10">📿 View All Puja Services</span>
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-bold rounded-full transition-all duration-200 hover:-translate-y-px"
                            >
                                📞 Book a Puja
                            </Link>
                        </nav>
                    </div>

                    {/* ── RIGHT: Image + trust badges ── */}
                    <div className="flex flex-col items-center lg:items-end gap-8">

                        {/* Image frame */}
                        <div className="relative w-full max-w-[440px] group">
                            {/* Soft decorative glow — pointer-events-none prevents layout impact */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#FF6B00]/20 to-[#D4A017]/20 opacity-70 blur-2xl"
                            />

                            {/* Image container with stable aspect ratio to prevent CLS */}
                            <div className="relative rounded-3xl overflow-hidden border border-orange-100 shadow-[0_16px_40px_rgba(205,107,0,0.12)] transition-transform duration-500 group-hover:-translate-y-1 aspect-[4/5]">
                                <Image
                                    src={Guruji}
                                    alt="Ayushcharya Tripathi Maharaj performing havan in Trimbakeshwar Nashik"
                                    fill
                                    priority={false}
                                    loading="lazy"
                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                    sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 45vw, 440px"
                                    itemProp="image"
                                />
                                {/* Subtle inner vignette */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl pointer-events-none"
                                />
                            </div>

                            {/* Floating experience badge */}
                            <div className="absolute -bottom-5 -left-4 sm:-left-6 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-sm border border-orange-100 px-4 py-3 shadow-lg shadow-orange-900/8 hover:-translate-y-0.5 transition-transform duration-200 z-10">
                                <div
                                    aria-hidden="true"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B00] to-[#D4A017] text-white font-extrabold text-base"
                                >
                                    15+
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 leading-tight">Years of</p>
                                    <p className="text-xs font-semibold text-[#8B1A1A]">Experience</p>
                                </div>
                            </div>
                        </div>

                        {/* Trust badge grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 w-full max-w-[440px] pt-6 lg:pt-0">
                            {trustBadges.map((b) => (
                                <div
                                    key={b.label}
                                    className="group flex flex-col items-center justify-center gap-1 p-3.5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-200 text-center"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="text-2xl group-hover:-translate-y-0.5 transition-transform duration-200"
                                    >
                                        {b.icon}
                                    </span>
                                    <h3 className="text-[#8B1A1A] font-bold text-xs leading-tight">
                                        {b.label}
                                    </h3>
                                    <p className="text-gray-500 text-[11px]">{b.sub}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

