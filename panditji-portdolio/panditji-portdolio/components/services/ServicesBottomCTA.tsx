import Link from "next/link";
import { WHATSAPP_NUMBER, PHONE } from "@/lib/constants";

/**
 * Bottom CTA banner + internal breadcrumb nav for the /services listing page.
 * Server Component — no props required (static content).
 */
export default function ServicesBottomCTA() {
    const waMsg = encodeURIComponent("Namaste Pandit Ji! I need help with a custom puja booking.");

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            {/* Internal linking breadcrumb */}
            <nav aria-label="Internal Links" className="mt-10 text-center text-sm text-gray-500 flex flex-wrap justify-center gap-4">
                <Link href="/" className="hover:text-[#FF6B00] transition-colors">🏠 Home</Link>
                <span>›</span>
                <Link href="/about-guru-ji" className="hover:text-[#FF6B00] transition-colors">🙏 About Guru Ji</Link>
                <span>›</span>
                <span className="text-[#FF6B00] font-semibold">🪔 All Services</span>
                <span>›</span>
                <Link href="/contact" className="hover:text-[#FF6B00] transition-colors">📞 Book a Puja</Link>
            </nav>

            {/* Bottom CTA */}
            <div className="mt-14 bg-gradient-to-r from-[#8B1A1A] to-[#D45500] rounded-2xl p-10 text-white text-center">
                <h2 className="text-2xl font-bold font-serif mb-3">Need a Custom Puja or Consultation?</h2>
                <p className="text-orange-100 mb-6 max-w-xl mx-auto text-sm">
                    Contact our <strong>Trimbakeshwar Pandit Ji</strong> for personalized puja planning, auspicious
                    muhurat selection, and transparent pricing. Available daily 6 AM – 8 PM.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/contact"
                        className="bg-white text-[#8B1A1A] font-bold px-8 py-3 rounded-full hover:bg-orange-50 transition-colors"
                    >
                        📞 Contact Pandit Ji
                    </Link>
                    <Link
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                        target="_blank" rel="noopener noreferrer"
                        className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-full transition-colors"
                    >
                        💬 WhatsApp Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
