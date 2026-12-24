"use client";

import { useLanguage } from "../components/LanguageProvider";
import LegalDocument from "../components/LegalDocument";
import { privacyContent } from "./content";

export default function PrivacyPage() {
  const { language } = useLanguage();
  return <LegalDocument {...privacyContent[language]} />;
}
