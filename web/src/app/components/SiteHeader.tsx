"use client";

import Link from "next/link";
import { Languages } from "lucide-react";
import { translations } from "../translations";
import { useLanguage } from "./LanguageProvider";

export type Section = "webs" | "videos";

export default function SiteHeader({ active }: { active?: Section }) {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  return (
    <header className="header">
      <Link href="/" className="logo"><img src="/LogoRoma.png" alt="Roma Labs" /></Link>

      <nav className="nav sectionNav" aria-label={t.nav.label}>
        <Link href="/" className={active === "webs" ? "active" : ""} aria-current={active === "webs" ? "page" : undefined}>{t.nav.webs}</Link>
        <Link href="/videos" className={active === "videos" ? "active" : ""} aria-current={active === "videos" ? "page" : undefined}>{t.nav.videos}</Link>
      </nav>

      <button type="button" className="langBtn" onClick={toggleLanguage} aria-label={t.language.switchLabel} title={t.language.switchTitle}>
        <Languages size={16} aria-hidden="true" />
        <span className={language === "en" ? "activeLanguage" : ""}>EN</span>
        <span aria-hidden="true">/</span>
        <span className={language === "es" ? "activeLanguage" : ""}>ES</span>
      </button>
    </header>
  );
}
