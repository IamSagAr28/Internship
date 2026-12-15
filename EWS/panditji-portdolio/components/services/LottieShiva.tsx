"use client";

/**
 * LottieShiva — Client Component
 *
 * Isolated "use client" boundary so that the parent ServicesHero
 * remains a Server Component (SSR-rendered, fully SEO-crawlable).
 *
 * Performance notes:
 * - Dynamic import of lottie-react keeps it out of the critical JS bundle
 * - aria-hidden="true" → decorative, invisible to screen readers / SEO
 * - The wrapper div has a fixed aspect ratio so there is ZERO layout shift (CLS = 0)
 */

import dynamic from "next/dynamic";
import shivaAnimation from "@/app/assets/lottie/Lord Shiva with Snake.json";

// Load lottie-react only on the client, excluded from SSR bundle
const Lottie = dynamic(() => import("lottie-react"), {
    ssr: false,
    loading: () => (
        // Same size placeholder while JS loads — prevents CLS
        <div className="w-full aspect-square" aria-hidden="true" />
    ),
});

export default function LottieShiva() {
    return (
        <div
            // Fixed aspect-square wrapper → exact dimensions known by browser → CLS = 0
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto aspect-square"
            aria-hidden="true"          // decorative — not read by screen readers / crawlers
            role="presentation"
        >
            <Lottie
                animationData={shivaAnimation}
                loop
                autoplay
                style={{ width: "100%", height: "100%" }}
                // rendererSettings for best perf
                rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
            />
        </div>
    );
}
