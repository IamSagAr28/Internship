import Link from "next/link";
import { PHONE, WHATSAPP_NUMBER } from "@/lib/constants";

/**
 * LocationMap — Server Component
 *
 * - Left: address + service areas + Get Directions CTA
 * - Right: lazy-loaded Google Maps iframe (loading="lazy")
 * - aspect-ratio on iframe wrapper → CLS = 0
 * - No JS required
 */

const GMAPS_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Trimbakeshwar+Temple,Trimbakeshwar,Nashik,Maharashtra";
const GMAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.6837836283185!2d73.52596!3d19.934217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd8d3e81e12f99%3A0x16f3c3a2d17d16c3!2sTrimbakeshwar%20Temple!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

const ADDRESS_ITEMS = [
    {
        icon: "📍",
        label: "Address",
        content: (
            <p className="text-gray-600 text-sm leading-relaxed">
                Trimbakeshwar Mandir Road,<br />
                Trimbakeshwar, Nashik,<br />
                Maharashtra — 422212
            </p>
        ),
    },
    {
        icon: "🗺️",
        label: "Service Area",
        content: (
            <p className="text-gray-600 text-sm leading-relaxed">
                Trimbakeshwar · Nashik · Igatpuri · Sinnar<br />
                <span className="text-[#FF6B00]">All Kaal Sarp Dosh Puja at Trimbakeshwar Jyotirlinga</span>
            </p>
        ),
    },
    {
        icon: "⏰",
        label: "Hours",
        content: (
            <p className="text-gray-600 text-sm">
                <time dateTime="00:00" className="font-semibold text-gray-800">
                    24×7
                </time>
                {" "}— Available All Days
            </p>
        ),
    },
    {
        icon: "📞",
        label: "Quick Contact",
        content: (
            <Link
                href={`tel:${PHONE}`}
                className="text-[#FF6B00] font-bold text-sm hover:underline"
                aria-label={`Call Pandit Ji at ${PHONE}`}
            >
                {PHONE}
            </Link>
        ),
    },
];

export default function LocationMap() {
    const waMsg = encodeURIComponent("Namaste Pandit Ji! Mujhe puja booking karni hai. Please directions batayein.");

    return (
        <section
            className="bg-gradient-to-b from-white to-[#FFF8F0] py-16 sm:py-20"
            aria-label="Location of Pandit Ji Trimbakeshwar Nashik"
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="text-center mb-12">
                    <p className="text-[#FF6B00] font-semibold tracking-widest text-xs uppercase mb-3">
                        📍 Find Us
                    </p>
                    <h2 className="font-serif font-extrabold text-[#8B1A1A] text-3xl sm:text-4xl section-title">
                        Visit Pandit Ji in Trimbakeshwar
                    </h2>
                    <p className="text-gray-500 mt-8 max-w-xl mx-auto text-sm sm:text-base">
                        Located near the sacred{" "}
                        <strong className="text-[#8B1A1A]">Trimbakeshwar Jyotirlinga Temple</strong>,
                        Nashik — the only authorized place for Kaal Sarp Dosh Puja.
                    </p>
                </div>

                {/* Two-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

                    {/* ── LEFT — address info ── */}
                    <address className="not-italic bg-white rounded-2xl shadow-sm border border-orange-100 p-6 sm:p-8 space-y-6">
                        <div>
                            <h3 className="font-serif font-bold text-[#8B1A1A] text-xl mb-5">
                                Pandit Ji&apos;s Location Details
                            </h3>

                            <div className="space-y-5">
                                {ADDRESS_ITEMS.map((item) => (
                                    <div key={item.label} className="flex items-start gap-3.5">
                                        <span className="text-xl mt-0.5 flex-shrink-0">{item.icon}</span>
                                        <div>
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                                {item.label}
                                            </p>
                                            {item.content}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <Link
                                href={GMAPS_DIRECTIONS}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-full text-sm shadow-lg"
                                aria-label="Get directions to Pandit Ji Trimbakeshwar on Google Maps"
                            >
                                🗺️ Get Directions
                            </Link>
                            <Link
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-full text-sm shadow-lg"
                                aria-label="WhatsApp Pandit Ji for directions or booking"
                            >
                                💬 WhatsApp Us
                            </Link>
                        </div>
                    </address>

                    {/* ── RIGHT — embedded map ── */}
                    {/*
                     * Style aspect-ratio 4/3 on the wrapper → browser reserves exact
                     * space before iframe loads → CLS = 0
                     * loading="lazy" → deferred, doesn't block LCP
                     */}
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-orange-100">
                        <div style={{ aspectRatio: "4/3", position: "relative", width: "100%" }}>
                            <iframe
                                title="Trimbakeshwar Temple, Nashik — Google Maps location for Pandit Ji puja booking"
                                src={GMAPS_EMBED}
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                aria-label="Google Maps showing location of Pandit Ji near Trimbakeshwar Temple, Nashik"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
