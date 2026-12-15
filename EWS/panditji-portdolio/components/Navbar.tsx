"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Guru Ji", href: "/about-guru-ji" },
    { label: "All Puja", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close menu on route change    पंडित आयुषाचार्य तिवारी
    useEffect(() => { setMenuOpen(false); }, [pathname]);

    return (
        <nav
            role="navigation"
            aria-label="Main Navigation"
            className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-md shadow-sm"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 group"
                        aria-label="Pandit Ayushacharya Tiwari — Vaidik Puja Trimbakeshwar Jyotirlinga, Nashik — Home"
                    >
                        {/* OM badge */}
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#D4A017] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform flex-shrink-0">
                            <span className="text-white text-lg font-bold" aria-hidden="true">ॐ</span>
                        </div>
                        {/* Brand text */}
                        <div className="leading-tight">
                            <p
                                className="text-[#8B1A1A] font-extrabold text-[15px] leading-none font-serif tracking-tight"
                                title="श्री आयुषाचार्य गुरुजी — त्र्यंबकेश्वर"
                            >
                                श्री आयुषाचार्य गुरुजी
                            </p>

                            <p className="text-[#FF6B00] text-[10px] font-semibold tracking-widest uppercase mt-0.5">
                                त्र्यंबकेश्वर ज्योतिर्लिंग · नाशिक
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex items-center gap-1" role="menubar">
                        {navLinks.map((link) => {
                            const isActive =
                                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                            return (
                                <li key={link.href} role="none">
                                    <Link
                                        href={link.href}
                                        role="menuitem"
                                        className={`px-4 py-2 font-medium text-sm rounded-lg transition-all duration-200 ${isActive
                                            ? "text-[#FF6B00] bg-orange-50 font-semibold"
                                            : "text-gray-700 hover:text-[#FF6B00] hover:bg-orange-50"
                                            }`}
                                        aria-current={isActive ? "page" : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                        <li role="none">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white font-bold rounded-full transition-colors duration-200 will-change-[background-color,color]"
                            >
                                📞 Book a Puja
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-orange-50 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span className={`block h-0.5 bg-[#8B1A1A] rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                            <span className={`block h-0.5 bg-[#8B1A1A] rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                            <span className={`block h-0.5 bg-[#8B1A1A] rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-orange-100 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                aria-hidden={!menuOpen}
            >
                <ul className="px-4 py-3 space-y-1" role="menu">
                    {navLinks.map((link) => {
                        const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                        return (
                            <li key={link.href} role="none">
                                <Link
                                    href={link.href}
                                    role="menuitem"
                                    className={`w-full block px-4 py-3 font-medium rounded-lg transition-colors ${isActive
                                        ? "text-[#FF6B00] bg-orange-50 font-semibold"
                                        : "text-gray-700 hover:text-[#FF6B00] hover:bg-orange-50"
                                        }`}
                                    aria-current={isActive ? "page" : undefined}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                    <li role="none" className="pt-1">
                        <Link
                            href="/contact"
                            className="w-full block px-4 py-3 bg-gradient-to-r from-[#FF6B00] to-[#D4A017] text-white font-semibold rounded-lg text-center"
                        >
                            📿 Book Puja Now
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
