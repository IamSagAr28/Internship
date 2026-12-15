import { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.panditjitrimbakeshwar.com";
    const now = new Date();

    const servicePages: MetadataRoute.Sitemap = SERVICES.map((s) => ({
        url: `${baseUrl}/services/${s.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
    }));

    return [
        { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
        { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
        { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
        ...servicePages,
    ];
}