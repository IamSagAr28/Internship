import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { SITE_URL, PHONE } from "@/lib/constants";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceContent from "@/components/services/ServiceContent";
import RelatedServices from "@/components/services/RelatedServices";

// Pre-generate all slug pages at build time (SSG)
export function generateStaticParams() {
    return SERVICES.map((s) => ({ slug: s.slug }));
}

// Dynamic per-service metadata — SEO critical, stays in page.tsx
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return { title: "Service Not Found" };

    return {
        title: `${service.name} in Trimbakeshwar | Book ${service.name} Nashik`,
        description: `${service.shortDesc}. Performed by expert Pandit Ji in Trimbakeshwar, Nashik with proper Vedic Shastrokta Vidhi. Book via WhatsApp or call now.`,
        keywords: service.keywords,
        alternates: { canonical: `${SITE_URL}/services/${service.slug}` },
        openGraph: {
            title: `${service.name} Trimbakeshwar | Pandit Ji Nashik`,
            description: service.shortDesc,
            url: `${SITE_URL}/services/${service.slug}`,
            images: [{ url: service.image.startsWith('/') ? service.image : '/og-image.jpg', width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${service.name} Trimbakeshwar`,
            description: service.shortDesc,
        },
    };
}

export default async function ServiceSlugPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) notFound();

    // Pre-compute once and pass down to components that need it
    const waMsg = encodeURIComponent(
        `Namaste Pandit Ji! Mujhe ${service.name} book karni hai. Please details batayein.`
    );

    // Service-specific JSON-LD structured data — SEO critical, stays in page.tsx
    const schema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${service.name} — Trimbakeshwar, Nashik`,
        description: service.fullDesc,
        url: `${SITE_URL}/services/${service.slug}`,
        image: `${SITE_URL}${service.image}`,
        offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceSpecification: {
                "@type": "UnitPriceSpecification",
                priceCurrency: "INR",
                description: "Price on consultation",
            },
        },
        provider: {
            "@type": "LocalBusiness",
            name: "Pandit Ji Trimbakeshwar",
            telephone: PHONE,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Trimbakeshwar",
                addressRegion: "Nashik",
                addressCountry: "IN",
            },
        },
    };

    // Related services: exclude current, show up to 3
    const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

    return (
        <>
            {/* JSON-LD structured data — SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            {/* ─── HERO ─── */}
            <ServiceHero service={service} waMsg={waMsg} />

            {/* ─── MAIN CONTENT (breadcrumb, details, benefits, CTA) ─── */}
            <ServiceContent service={service} waMsg={waMsg} />

            {/* ─── RELATED SERVICES ─── */}
            <RelatedServices related={related} />
        </>
    );
}
