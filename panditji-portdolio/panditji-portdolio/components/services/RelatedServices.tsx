import Link from "next/link";
import type { PujaService } from "@/lib/services";

interface RelatedServicesProps {
    related: PujaService[];
}

/**
 * "Other Puja Services" grid on an individual /services/[slug] page.
 * Server Component — receives up to 3 related services as prop.
 */
export default function RelatedServices({ related }: RelatedServicesProps) {
    return (
        <div className="bg-gradient-to-b from-[#FFF8F0] to-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <section aria-label="Other Puja Services">
                    <h2 className="text-xl font-bold text-[#1A1A1A] font-serif mb-5">Other Puja Services</h2>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {related.map((s) => (
                            <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="service-card bg-white rounded-xl border border-orange-100 p-4 flex items-start gap-3 hover:border-orange-300"
                            >
                                <span className="text-3xl">{s.emoji}</span>
                                <div>
                                    <p className="font-bold text-[#8B1A1A] text-sm">{s.name}</p>
                                    <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">{s.shortDesc}</p>
                                    <p className="text-[#FF6B00] font-semibold text-xs mt-1">{s.badge}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-5 text-center">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-2 text-[#FF6B00] font-semibold text-sm hover:underline"
                        >
                            ← View All Puja Services
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
