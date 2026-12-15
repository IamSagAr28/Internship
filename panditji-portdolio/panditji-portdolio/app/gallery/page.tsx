import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
    title: "त्र्यंबकेश्वर पूजा गैलरी | श्री आयुषाचार्य गुरु जी — Nashik",
    description:
        "त्र्यंबकेश्वर मंदिर नासिक में श्री आयुषाचार्य गुरु जी द्वारा संपन्न विभिन्न धार्मिक पूजाओं की गैलरी देखें — Kalsarp Puja, Rudrabhishek, Narayan Nagbali Photos.",
    alternates: { canonical: "https://www.panditjitrimbakeshwar.com/gallery" },
    openGraph: {
        title: "Trimbakeshwar Puja Gallery | Guru Ji Puja Photos Nashik",
        description:
            "View sacred puja ceremony photos by expert Pandit Ji at Trimbakeshwar, Nashik — Kalsarp Dosh Puja, Rudrabhishek, Narayan Nagbali & more.",
        url: "https://www.panditjitrimbakeshwar.com/gallery",
    },
};

export default function GalleryPage() {
    return <GalleryClient />;
}
