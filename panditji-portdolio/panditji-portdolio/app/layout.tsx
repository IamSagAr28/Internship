import type { Metadata } from "next";
import "./globals.css";
import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { LanguageProvider } from "@/components/LanguageContext";
import Script from "next/script";

const SITE_URL = "https://www.panditjitrimbakeshwar.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pandit in Trimbakeshwar Nashik | Kalsarp Puja Booking",
    template: "%s | Pandit Ji Trimbakeshwar Nashik",
  },
  description:
    "Trusted Pandit in Trimbakeshwar, Nashik for Kalsarp Puja, Rudrabhishek, Narayan Nagbali, Pitru Dosh & Mahamrityunjay Jaap. 20+ years experience. Book now.",
  keywords: [
    "trimbakeshwar pandit",
    "pandit in nashik",
    "trimbakeshwar puja booking",
    "kalsarp puja trimbakeshwar",
    "narayan nagbali trimbakeshwar",
    "pitru dosh puja nashik",
    "rudrabhishek trimbakeshwar",
    "best pandit nashik",
  ],
  authors: [{ name: "Pandit Ji Trimbakeshwar", url: SITE_URL }],
  creator: "Pandit Ji Trimbakeshwar",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Pandit Ji Trimbakeshwar",
    locale: "en_IN",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Pandit Ji Trimbakeshwar Nashik" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "Pandit Ji Trimbakeshwar — Hindu Puja Services",
      description: "Experienced Pandit offering authentic Hindu puja services in Trimbakeshwar, Nashik.",
      url: SITE_URL,
      telephone: "+919876543210",
      image: `${SITE_URL}/og-image.jpg`,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Trimbakeshwar Mandir Road",
        addressLocality: "Trimbakeshwar",
        addressRegion: "Nashik",
        postalCode: "422212",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 19.9331, longitude: 73.5295 },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "06:00",
        closes: "20:00",
      }],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#panditji`,
      name: "Pandit Ji",
      jobTitle: "Hindu Priest & Puja Specialist",
      url: SITE_URL,
      telephone: "+919960278522",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Trimbakeshwar",
        addressRegion: "Nashik",
        addressCountry: "IN",
      },
      worksFor: { "@id": `${SITE_URL}/#localbusiness` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W5VKQG35"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W5VKQG35');
          `}
        </Script>
        <LanguageProvider>
          <header>
            <TopHeader />
          </header>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
        </LanguageProvider>
      </body>
    </html>
  );
}
