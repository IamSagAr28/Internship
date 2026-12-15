import type { Metadata } from "next";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/constants";
import ServicesHero from "@/components/services/ServicesHero";
import PujaCards from "@/components/services/PujaCards";
import ServicesBottomCTA from "@/components/services/ServicesBottomCTA";

export const metadata: Metadata = {
    title: "All Puja Services in Trimbakeshwar | Expert Pandit Nashik",
    description:
        "Book authentic puja services in Trimbakeshwar with experienced Pandit Ji. Kalsarp Puja, Rudrabhishek, Mahamrityunjay Jaap, Narayan Nagbali and more. Call or WhatsApp now.",
    keywords: [
        "puja services trimbakeshwar",
        "kalsarp puja trimbakeshwar",
        "rudrabhishek nashik",
        "narayan nagbali trimbakeshwar",
        "pitru dosh puja nashik",
        "pandit booking trimbakeshwar",
    ],
    alternates: { canonical: `${SITE_URL}/services` },
    openGraph: {
        title: "All Puja Services in Trimbakeshwar | Expert Pandit Nashik",
        description:
            "All Vedic puja services at Trimbakeshwar Jyotirlinga — Kalsarp Puja, Rudrabhishek, Narayan Nagbali & more. Book via WhatsApp.",
        url: `${SITE_URL}/services`,
        images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
        card: "summary_large_image",
        title: "All Puja Services in Trimbakeshwar | Expert Pandit Nashik",
        description: "Kalsarp Puja, Rudrabhishek, Narayan Nagbali & more at Trimbakeshwar.",
        images: ["/og-image.jpg"],
    },
};

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Puja Services at Trimbakeshwar by Pandit Ji",
    url: `${SITE_URL}/services`,
    itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/services/${s.slug}`,
        item: {
            "@type": "Service",
            name: s.name,
            description: s.shortDesc,
            offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                price: s.startingPrice.replace(/[^\d]/g, ""),
            },
            provider: {
                "@type": "LocalBusiness",
                name: "Pandit Ji Trimbakeshwar",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Trimbakeshwar",
                    addressRegion: "Nashik",
                    addressCountry: "IN",
                },
            },
        },
    })),
};

export default function ServicesPage() {
    return (
        <>
            {/* JSON-LD structured data — SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />

            {/* ─── HERO ─── */}
            <ServicesHero />

            {/* ─── SERVICE CARDS GRID ─── */}
            <PujaCards services={SERVICES} />

            {/* ─── BOTTOM CTA + INTERNAL NAV ─── */}
            <ServicesBottomCTA />
        </>
    );
}
