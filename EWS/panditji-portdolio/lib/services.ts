// ============================================================
// Centralized services data — single source of truth.
// All pages import from here (i18n-ready structure).
// ============================================================

export interface PujaService {
    slug: string;          // SEO-friendly URL segment
    emoji: string;
    name: string;
    badge: string;
    shortDesc: string;     // Card description (~25 words)
    fullDesc: string;      // Slug-page long description
    benefits: string[];
    duration: string;
    startingPrice: string; // e.g. "₹5,100"
    keywords: string[];    // for slug-page metadata
    image: string;
}

export const SERVICES: PujaService[] = [
    {
        slug: "kalsarp-dosh-puja-trimbakeshwar",
        emoji: "🐍",
        name: "Kalsarp Puja",
        badge: "Most Popular",
        shortDesc:
            "Remove Kalsarp Dosh from your Kundali and restore prosperity, peace, and success at Trimbakeshwar Jyotirlinga.",
        fullDesc:
            "Kalsarp Dosh Nivaran Puja is performed at the sacred Trimbakeshwar temple when all 7 planets are positioned between Rahu and Ketu in one's Kundali. This powerful ritual removes lifelong obstacles, restores peace, and brings prosperity. Our Pandit Ji has performed 500+ Kalsarp Pujas with devotion and strict Vedic Shastrokta vidhi. The puja is exclusively conducted at Trimbakeshwar — one of the few places in India authorized for this ritual.",
        benefits: ["Removes Kalsarp Dosh", "Restores prosperity", "Removes obstacles", "Peace of mind", "Career growth", "Relationship harmony"],
        duration: "4–6 hours",
        startingPrice: "₹5,100",
        keywords: ["kalsarp puja trimbakeshwar", "kalsarp dosh nivaran nashik", "kalsarp puja booking"],
        image: "/images/kalsarp-mahapuja.webp",
    },
    {
        slug: "mahamrityunjay-jaap-nashik",
        emoji: "🕉️",
        name: "Mahamrityunjay Jaap",
        badge: "Health & Longevity",
        shortDesc:
            "1,08,000 chants of the Mahamrityunjay Mantra for health, longevity, and protection from untimely death.",
        fullDesc:
            "The Mahamrityunjay Mantra is a powerful Vedic chant dedicated to Lord Shiva for health, longevity, and protection from untimely death. We perform 1,08,000 or 1,25,000 chants with havan by experienced Pandit Ji in Nashik. Ideal for those suffering from chronic illness, accident risk, or wishing to pray for the health of elders. This puja is especially recommended for individuals with Mahadasha or Antardasha of malefic planets.",
        benefits: ["Promotes good health", "Longevity blessings", "Disease protection", "Fear removal", "Accident prevention", "Mental peace"],
        duration: "1–2 days",
        startingPrice: "₹7,500",
        keywords: ["mahamrityunjay jaap nashik", "mahamrityunjay jaap trimbakeshwar", "mrityunjay mantra booking"],
        image: "/images/mahamrityunjay-jaap.webp",
    },
    {
        slug: "rudrabhishek-trimbakeshwar",
        emoji: "🔱",
        name: "Rudrabhishek",
        badge: "Lord Shiva Blessings",
        shortDesc:
            "Sacred Abhishek of Lord Shiva with Panchamrit, bilva leaves, and Vedic mantras at Trimbakeshwar Jyotirlinga.",
        fullDesc:
            "Rudrabhishek is the sacred Abhishek of Shivalinga at Trimbakeshwar Jyotirlinga with Panchamrit (milk, curd, ghee, honey, sugar), bilva leaves, and Vedic Rudra mantras. Performed by our expert Pandit Ji, it removes negativity, ill fortune, and invites Lord Shiva's divine blessings for success, peace, and spiritual growth. This Puja is highly recommended on Mondays, Shravan month, and Mahashivratri.",
        benefits: ["Shiva's blessings", "Removes negativity", "Success & peace", "Spiritual growth", "Family well-being", "Remove evil eye"],
        duration: "2–3 hours",
        startingPrice: "₹3,100",
        keywords: ["rudrabhishek trimbakeshwar", "rudrabhishek nashik", "shivabhishek trimbakeshwar booking"],
        image: "/images/pitru-dosh-puja-trimbakeshwar.webp",
    },
    {
        slug: "narayan-nagbali-trimbakeshwar",
        emoji: "💧",
        name: "Narayan Nagbali",
        badge: "Rare 3-Day Ritual",
        shortDesc:
            "Rare 3-day ritual exclusively at Trimbakeshwar for relief from ancestral curses, Pitru Dosha, and Nagbali Dosh.",
        fullDesc:
            "Narayan Nagbali is a rare and powerful 3-day Vedic ritual that can only be performed at Trimbakeshwar. It provides relief from ancestral curses (Pitru Shraap), accidental death karma, and Nagbali Dosha. It involves Narayan Bali — performed for untimely death karma — and Nagbali — performed for the curse from killing a snake. This ritual is highly potent and must be performed only by an authorized and experienced Pandit Ji.",
        benefits: ["Ancestral peace", "Removes family curses", "Dosha relief", "Generational healing", "Removes Nagbali Dosh", "Family prosperity"],
        duration: "3 days",
        startingPrice: "₹21,000",
        keywords: ["narayan nagbali trimbakeshwar", "nagbali puja trimbakeshwar", "pitru dosha nivaran nashik"],
        image: "/images/narayan-nagabali-puja.webp",
    },
    {
        slug: "pitru-dosh-puja-trimbakeshwar",
        emoji: "🪔",
        name: "Pitru Dosh Puja",
        badge: "Ancestral Blessings",
        shortDesc:
            "Pitru Dosh Nivaran Puja & Shradh ceremony to seek ancestral blessings and resolve generational family issues.",
        fullDesc:
            "Pitru Dosh occurs due to unsatisfied ancestors and leads to family problems, financial issues, childlessness, and recurring health difficulties. Our Pitru Dosh Nivaran Puja & Shradh ceremony at Trimbakeshwar seeks blessings from departed ancestors and removes this powerful dosha. Performed by our expert Pandit Ji specifically on auspicious Pitru Paksha days and other recommended dates as per your Kundali.",
        benefits: ["Ancestral blessings", "Family harmony", "Financial relief", "Health improvement", "Remove childlessness issue", "Removes Pitru Dosha"],
        duration: "Half day",
        startingPrice: "₹4,500",
        keywords: ["pitru dosh puja nashik", "pitru dosh trimbakeshwar", "shradh ceremony nashik"],
        image: "/images/pitr-dosh-nashik.jpeg",
    },
    {
        slug: "tantra-vidya-siddhi-puja",
        emoji: "✨",
        name: "Tantra Vidya Siddhi Puja",
        badge: "Spiritual Growth",
        shortDesc:
            "Unlock spiritual powers and achieve Siddhi with ancient Tantra Vidya rituals for protection and prosperity.",
        fullDesc:
            "Tantra Vidya Siddhi Puja is a profound spiritual practice aimed at awakening inner energies and achieving specific spiritual powers (Siddhis). Performed by highly experienced Tantric Pandits, these rituals involve complex mantras, yantras, and offerings to invoke divine forces for protection, prosperity, and spiritual enlightenment. This puja is customized based on individual needs and astrological charts, ensuring maximum efficacy for spiritual seekers.",
        benefits: ["Spiritual awakening", "Protection from evil", "Attain Siddhi", "Enhanced intuition", "Material prosperity", "Inner peace"],
        duration: "1–3 days",
        startingPrice: "₹11,000",
        keywords: ["tantra vidya puja", "siddhi puja", "tantric rituals", "spiritual awakening"],
        image: "/images/tantr-vidya-nashik.jpeg",
    },
    {
        slug: "tripindi-shradh-trimbakeshwar",
        emoji: "🙏",
        name: "Tripindi Shradh Puja",
        badge: "Pitra Shanti",
        shortDesc:
            "Perform Tripindi Shradh at Trimbakeshwar to resolve Pitra Dosh, appease unsettled ancestors, and remove life obstacles.",
        fullDesc:
            "Tripindi Shradh is a special Vedic ritual performed to resolve Pitra Dosh and bring peace to the souls of ancestors. When ancestors do not receive proper Shradh, Tarpan, or last rites, their unrest can cause various obstacles in life. Performing Tripindi Shradh on the banks of Godavari in Trimbakeshwar is highly effective. Through this ritual, Pitra Dosh is neutralized, and the ancestral souls attain peace.",
        benefits: ["Freedom from Pitra Dosh", "Peace to ancestral souls", "Removal of family obstacles", "Blessings for progeny", "Marital harmony", "Financial growth"],
        duration: "Half day",
        startingPrice: "₹4,500",
        keywords: ["tripindi shradh trimbakeshwar", "tripindi shradh nashik", "pitra dosh nivaran puja trimbakeshwar", "tripindi shradha puja"],
        image: "/images/tripindi-shradh-nashik.jpeg",
    },

];

export function getServiceBySlug(slug: string): PujaService | undefined {
    return SERVICES.find((s) => s.slug === slug);
}
