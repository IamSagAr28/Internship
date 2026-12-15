import Link from "next/link";

const PHONE = "+919960278522";
const WHATSAPP_NUMBER = "919960278522";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Guru Ji", href: "/about-guru-ji" },
    { label: "All Puja Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
];

const services = [
    { label: "Kalsarp Puja Trimbakeshwar", href: "/services" },
    { label: "Mahamrityunjay Jaap", href: "/services" },
    { label: "Rudrabhishek Nashik", href: "/services" },
    { label: "Narayan Nagbali Puja", href: "/services" },
    { label: "Pitru Dosh Puja", href: "/services" },
];

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-[#1A0800] to-[#0A0300] text-gray-300" role="contentinfo">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* Brand */}
                <div className="lg:col-span-1 space-y-4">
                    <Link href="/" className="flex items-center gap-2 group w-fit">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#D4A017] flex items-center justify-center">
                            <span className="text-white text-lg font-bold">ॐ</span>
                        </div>
                        <div>
                            <p className="text-white font-bold leading-none font-serif group-hover:text-orange-300 transition-colors">Pandit Ji</p>
                            <p className="text-[#FF6B00] text-xs font-semibold">Trimbakeshwar, Nashik</p>
                        </div>
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Trusted Hindu Pandit in Trimbakeshwar for authentic Vedic puja services. 15+ years experience.
                    </p>
                    <div className="flex gap-3">
                        <Link
                            href={`tel:${PHONE}`}
                            className="w-9 h-9 bg-orange-800/40 hover:bg-[#FF6B00] rounded-full flex items-center justify-center transition-colors"
                            aria-label="Call Pandit Ji"
                        >
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                            </svg>
                        </Link>
                        <Link
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank" rel="noopener noreferrer"
                            className="w-9 h-9 bg-green-800/40 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors"
                            aria-label="WhatsApp Pandit Ji"
                        >
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">Quick Links</h3>
                    <ul className="space-y-2">
                        {quickLinks.map((link) => (
                            <li key={link.href + link.label}>
                                <Link href={link.href} className="text-gray-400 hover:text-[#FF6B00] text-sm transition-colors flex items-center gap-1.5">
                                    <span className="w-1 h-1 bg-[#FF6B00] rounded-full flex-shrink-0" />
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Puja Services */}
                <div>
                    <h3 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">Puja Services</h3>
                    <ul className="space-y-2">
                        {services.map((s) => (
                            <li key={s.label}>
                                <Link href={s.href} className="text-gray-400 hover:text-[#FF6B00] text-sm transition-colors flex items-center gap-1.5">
                                    <span className="w-1 h-1 bg-[#D4A017] rounded-full flex-shrink-0" />
                                    {s.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">Contact Info</h3>
                    <address className="not-italic space-y-3">
                        <div className="flex items-start gap-2 text-sm text-gray-400">
                            <span className="text-[#FF6B00] mt-0.5 flex-shrink-0">📍</span>
                            <span>Trimbakeshwar Mandir Road, Nashik, Maharashtra 422212</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-[#FF6B00] flex-shrink-0">📞</span>
                            <Link href={`tel:${PHONE}`} className="text-gray-400 hover:text-[#FF6B00] transition-colors">{PHONE}</Link>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="flex-shrink-0">🕕</span>
                            <span>Available 24×7 — All Days</span>
                        </div>
                    </address>
                </div>
            </div>

            {/* SEO Text */}
            <div className="border-t border-white/10 bg-[#0A0300]/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <p className="text-gray-500 text-xs text-center leading-relaxed max-w-3xl mx-auto">
                        Looking for a <strong className="text-gray-400">Pandit in Trimbakeshwar</strong> or{" "}
                        <strong className="text-gray-400">Pandit in Nashik</strong> for{" "}
                        <strong className="text-gray-400">Kalsarp Puja</strong>, Rudrabhishek, Narayan Nagbali, or{" "}
                        <strong className="text-gray-400">Pitru Dosh Puja</strong>? Our certified Pandit Ji offers authentic
                        Vedic puja services at Trimbakeshwar Jyotirlinga and across Nashik.{" "}
                        <Link href="/contact" className="text-[#FF6B00] hover:underline">Book your Trimbakeshwar Puja today.</Link>
                    </p>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/5 py-4">
                <p className="text-center text-gray-600 text-xs">
                    © {new Date().getFullYear()} Pandit Ji Trimbakeshwar. All rights reserved. Serving devotees across Nashik, Maharashtra.
                </p>
            </div>
        </footer>
    );
}
