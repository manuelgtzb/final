"use client";

import AcceptTerms from "../components/AcceptTerms";
import { useLanguage } from "../components/LanguageProvider";
import LegalDocument from "../components/LegalDocument";
import styles from "../components/LegalDocument.module.css";
import { whatsappUrl } from "../pricing";
import { termsPage, termsText } from "./content";

export default function TermsPage() {
  const { language } = useLanguage();
  const page = termsPage[language];
  const terms = termsText[language];

  return (
    <LegalDocument title={terms.title} intro={page.intro} updated={terms.updated} summary={terms.summary} sections={terms.sections}>
      <AcceptTerms />
      <div className={styles.question}>
        <h2>{page.question}</h2>
        <a href={whatsappUrl(page.message)} target="_blank" rel="noreferrer" className="btnPrimary">{page.cta}</a>
      </div>
    </LegalDocument>
  );
}
