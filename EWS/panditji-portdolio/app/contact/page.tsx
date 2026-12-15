import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

/**
 * /contact page
 *
 * SEO:
 * - Title targets "Sarva Dosh Nivaran Pandit Trimbakeshwar" + "Nashik Pandit Ji"
 * - Description includes Kaal Sarp Puja, Narayan Nagbali keywords
 * - Canonical URL set to prevent duplicate content
 * - OpenGraph for social sharing
 * - JSON-LD LocalBusiness schema for Google rich results
 */

const SITE_URL = "https://www.panditjitrimbakeshwar.com";

export const metadata: Metadata = {
    title: "Contact Sarva Dosh Nivaran Pandit Ji Trimbakeshwar Nashik | Puja Booking",
    description:
        "Contact experienced Pandit Ji in Trimbakeshwar Nashik for Kaal Sarp Dosh Puja, Narayan Nagbali, Rudrabhishek and Sarva Dosh Nivaran. Book authentic Vedic puja — call or WhatsApp for instant response.",
    alternates: { canonical: `${SITE_URL}/contact` },
    keywords: [
        "Trimbakeshwar Pandit",
        "Nashik Pandit Ji",
        "Kaal Sarp Puja Trimbakeshwar",
        "Sarva Dosh Nivaran",
        "Narayan Nagbali Trimbakeshwar",
        "contact Pandit Ji",
        "puja booking Nashik",
    ],
    openGraph: {
        title: "Contact Pandit Ji Trimbakeshwar | Kaal Sarp Puja Booking Nashik",
        description:
            "Book Kaal Sarp Dosh Puja, Narayan Nagbali, Rudrabhishek in Trimbakeshwar, Nashik. Call or WhatsApp our expert Brahmin Pandit Ji for instant booking.",
        url: `${SITE_URL}/contact`,
        type: "website",
    },
};



/** LocalBusiness JSON-LD schema for Google rich results and Maps integration */
const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Pandit Ji Trimbakeshwar — Sarva Dosh Nivaran",
    description:
        "Experienced Brahmin Pandit Ji in Trimbakeshwar, Nashik performing Kaal Sarp Dosh Puja, Narayan Nagbali, Rudrabhishek and all Vedic rituals with Shastrokta vidhi.",
    url: SITE_URL,
    telephone: "+919876543210",
    address: {
        "@type": "PostalAddress",
        streetAddress: "Trimbakeshwar Mandir Road",
        addressLocality: "Trimbakeshwar",
        addressRegion: "Nashik",
        postalCode: "422212",
        addressCountry: "IN",
    },
    geo: {
        "@type": "GeoCoordinates",
        latitude: 19.934217,
        longitude: 73.52596,
    },
    openingHours: "Mo-Su 06:00-21:00",
    areaServed: ["Trimbakeshwar", "Nashik", "Igatpuri", "Sinnar"],
    priceRange: "₹₹",
    serviceType: [
        "Kaal Sarp Dosh Puja",
        "Narayan Nagbali",
        "Rudrabhishek",
        "Sarva Dosh Nivaran",
    ],
};

export default function ContactPage() {
    return (
        <>
            {/* JSON-LD LocalBusiness schema — Google rich results */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
            />
            <ContactContent />
        </>
    );
}
