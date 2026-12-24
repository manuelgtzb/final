"use client";

import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL, whatsappUrl } from "../pricing";
import { translations } from "../translations";
import { useLanguage } from "./LanguageProvider";

export default function SiteFooter() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <footer className="footer">
        <a href="#" className="footerLogo"><img src="/Romafooter.png" alt="Roma Digital" /></a>
        <div className="footerCenter">
          <p>{t.footer.copyright}</p>
          <Link href="/terminos">{t.footer.terms}</Link>
          <Link href="/privacidad">{t.footer.privacy}</Link>
        </div>
        <div className="footerSocials">
          <a href="https://discord.com/users/779824297530097675" target="_blank" rel="noreferrer" className="socialRound" aria-label="Discord">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
              <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 2.9l-.6 1.3a18.3 18.3 0 0 0-5.5 0l-.7-1.3a19.7 19.7 0 0 0-4.9 1.5C.5 9 -.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-1.9-.9l.4-.3a14.2 14.2 0 0 0 12.2 0l.4.3c-.6.4-1.2.7-1.9.9l1.3 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.800 10.500 8 10.500s2.200 1.100 2.200 2.400S9.200 15.300 8 15.300Zm8 0c-1.200 0-2.200-1.100-2.200-2.400s1-2.400 2.200-2.400 2.200 1.100 2.200 2.400-1 2.400-2.200 2.400Z" />
            </svg>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="socialRound" aria-label={t.footer.emailLabel}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="m4 7.500 8 5.500 8-5.500" />
            </svg>
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="socialRound" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="socialRound" aria-label="TikTok">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
              <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
            </svg>
          </a>
        </div>
      </footer>

      <a href={whatsappUrl(t.whatsapp.message)} target="_blank" rel="noreferrer" className="floatingWhatsapp" aria-label={t.whatsapp.label} title={t.whatsapp.label}>
        <img src="/whatsapp.png" alt="" width={64} height={64} />
      </a>
    </>
  );
}
