"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { HeroLangCode } from "@/lib/multilang";

type LanguageContextType = {
    language: HeroLangCode;
    setLanguage: (lang: HeroLangCode) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<HeroLangCode>("hi"); // Default is Hindi

    const setLanguage = (lang: HeroLangCode) => {
        setLanguageState(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
