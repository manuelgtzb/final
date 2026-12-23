"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "../translations";

// Al entrar, el sitio siempre abre en español. Si la persona elige inglés,
// se recuerda solo mientras tenga abierta la pestaña.
const STORAGE_KEY = "roma-digital-language";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    const savedLanguage = window.sessionStorage.getItem(STORAGE_KEY);
    if (savedLanguage !== "en" && savedLanguage !== "es") return;

    const restoreLanguage = window.setTimeout(() => setLanguage(savedLanguage), 0);
    return () => window.clearTimeout(restoreLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function toggleLanguage() {
    setLanguage((currentLanguage) => {
      const nextLanguage = currentLanguage === "en" ? "es" : "en";
      window.sessionStorage.setItem(STORAGE_KEY, nextLanguage);
      return nextLanguage;
    });
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
