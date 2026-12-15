import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutGuruJiContent from "@/components/about/AboutContent";

/* ── SEO Metadata ──────────────────────────────────────────────────────── */
const SITE_URL = "https://www.panditjitrimbakeshwar.com";
const PAGE_URL = `${SITE_URL}/about-guru-ji`;

export const metadata: Metadata = {
    title: "About Pandit Ayushacharya Tiwari | Trimbakeshwar Pandit",
    description:
        "Pandit Ayushacharya Tiwari Trimbakeshwar ke anubhavi pandit hain jo Kaal Sarp Dosh Puja, Rudrabhishek aur anya vedic puja sampann karte hain. 10+ varsh ka anubhav.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        type: "profile",
        url: PAGE_URL,
        siteName: "Pandit Ji Trimbakeshwar",
        locale: "hi_IN",
        title: "About Pandit Ayushacharya Tiwari | Trimbakeshwar Pandit",
        description:
            "Pandit Ayushacharya Tiwari Trimbakeshwar ke anubhavi pandit hain. Kaal Sarp Dosh, Rudrabhishek aur sabhi vedic puja ke visheshagya. 10+ varsh ka anubhav.",
        images: [
            {
                url: "/guruji.jpg",
                width: 800,
                height: 1000,
                alt: "Pandit Ayushacharya Tiwari performing puja at Trimbakeshwar",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Pandit Ayushacharya Tiwari | Trimbakeshwar Vedic Pandit",
        description:
            "Kaal Sarp Dosh, Rudrabhishek aur anya vedic puja ke anubhavi pandit — Trimbakeshwar, Nashik.",
        images: ["/guruji.jpg"],
    },
};

/* ── Structured Data (Person schema) ──────────────────────────────────── */
const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#pandit-ayushacharya-tiwari`,
    name: "Pandit Ayushacharya Tiwari",
    alternateName: "पंडित आयुषाचार्य तिवारी",
    jobTitle: "Vedic Pandit & Puja Specialist",
    description:
        "Trimbakeshwar ke anubhavi vaidik pandit. Kaal Sarp Dosh Puja, Rudrabhishek evam sabhi vedic puja visheshagya. 10+ varsh ka puja anubhav.",
    url: PAGE_URL,
    image: `${SITE_URL}/guruji.jpg`,
    telephone: "+919960278522",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Trimbakeshwar",
        addressRegion: "Nashik",
        addressCountry: "IN",
        postalCode: "422212",
    },
    knowsAbout: [
        "Kaal Sarp Dosh Puja",
        "Rudrabhishek",
        "Narayan Nagbali",
        "Pitru Dosh Nivaran",
        "Vedic Rituals",
    ],
    worksFor: {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: "Pandit Ji Trimbakeshwar — Hindu Puja Services",
    },
};

/* ── Page Component ────────────────────────────────────────────────────── */
export default function AboutGuruJiPage() {
    return (
        <>
            {/* Structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
            />

            {/*
             * Main page structure
             * ─ AboutHero   : contains the ONLY <h1> on this page
             * ─ AboutGuruJiContent : secondary bio content (no additional h1)
             */}
            <div className="bg-white">
                {/* Hero section with H1 */}
                <AboutHero />

                {/* Detailed bio / trust badges (existing component) */}
                <section
                    aria-label="Guru Ji ki vistrit jaankari"
                    className="bg-gradient-to-b from-white to-[#FFF8F0]"
                >
                    <AboutGuruJiContent headingLevel="h2" />
                </section>
            </div>
        </>
    );
}
