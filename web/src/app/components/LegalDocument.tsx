"use client";

import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import styles from "./LegalDocument.module.css";

export type LegalSection = { title: string; text: (string | string[])[] };

type Props = {
  title: string; intro: string; updated: string;
  summary?: { title: string; text: string }[];
  sections: LegalSection[];
  children?: React.ReactNode;
};

// Página de texto legal: logo al centro, resumen opcional y secciones numeradas
export default function LegalDocument({ title, intro, updated, summary, sections, children }: Props) {
  return (
    <main className={`page ${styles.document}`}>
      <SiteHeader />

      <header className={styles.intro}>
        <img src="/LogoRomaLabs.png" alt="RomaLabs" width={948} height={266} />
        <h1>{title}</h1>
        <p>{intro}</p>
        <small>{updated}</small>
      </header>

      {summary && (
        <dl className={styles.summary}>
          {summary.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
        </dl>
      )}

      <ol className={styles.sections}>
        {sections.map((section) => (
          <li key={section.title}>
            <h2>{section.title}</h2>
            <div>
              {section.text.map((block) => typeof block === "string"
                ? <p key={block}>{block}</p>
                : <ul key={block[0]}>{block.map((item) => <li key={item}>{item}</li>)}</ul>)}
            </div>
          </li>
        ))}
      </ol>

      {children}
      <SiteFooter />
    </main>
  );
}
