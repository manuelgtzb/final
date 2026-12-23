"use client";

import BackgroundVideo from "../components/BackgroundVideo";
import ContactForm from "../components/ContactForm";
import { useLanguage } from "../components/LanguageProvider";
import PlanGrid from "../components/PlanGrid";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { videoPrices } from "../pricing";
import { translations } from "../translations";

// Versión provisional: el diseño completo de esta sección se definirá después
export default function VideosPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="page videosPage">
      <SiteHeader active="videos" />

      <section className="hero videosHero">
        <BackgroundVideo src="/RomaLabs_Breakdown.mp4" poster="/selector-videos.webp" />
        <div className="heroContent">
          <p className="sectionTag">{t.videosPage.tag}</p>
          <h1>{t.videosPage.title} <strong>{t.videosPage.titleAccent}</strong></h1>
          <p>{t.videosPage.intro}</p>
          <div className="heroActions">
            <a href="#prices" className="btnPrimary">{t.videosPage.cta} <span>→</span></a>
          </div>
        </div>
      </section>

      <section id="prices" className="pricing">
        <div className="pricingGroup">
          <p className="sectionTag">{t.pricing.videoGroup.tag}</p>
          <h3>{t.pricing.videoGroup.title} <span>{t.pricing.videoGroup.titleAccent}</span></h3>
        </div>
        <PlanGrid plans={t.pricing.videoPlans} prices={videoPrices} />

        <ContactForm />
        <SiteFooter />
      </section>
    </main>
  );
}
