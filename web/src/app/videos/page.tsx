"use client";

import BackgroundVideo from "../components/BackgroundVideo";
import BrandCarousel from "../components/BrandCarousel";
import CompareSlider from "../components/CompareSlider";
import { useLanguage } from "../components/LanguageProvider";
import PlanGrid from "../components/PlanGrid";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import VfxCompare from "../components/VfxCompare";
import WorksCarousel from "../components/WorksCarousel";
import { videoPrices, whatsappUrl } from "../pricing";
import { translations } from "../translations";
import { videosContent } from "./content";
import styles from "./videos.module.css";

export default function VideosPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const c = videosContent[language];
  const chat = { href: whatsappUrl(t.whatsapp.message), target: "_blank", rel: "noreferrer" };
  const chatAbout = (topic: string) => whatsappUrl(`${t.whatsapp.message} ${t.whatsapp.interest} ${topic}`);

  return (
    <main className="page videosPage">
      <SiteHeader active="videos" />

      <section className="hero videosHero">
        <BackgroundVideo src="/RomaLabs_Breakdown.mp4" poster="/RomaLabs_Breakdown.webp" />
        <div className="heroContent">
          <p className="sectionTag">{t.videosPage.tag}</p>
          <h1>{t.videosPage.title} <strong>{t.videosPage.titleAccent}</strong></h1>
          <p>{t.videosPage.intro}</p>
          <div className="heroActions">
            <a {...chat} className="btnPrimary">{t.videosPage.cta} <span>→</span></a>
            <a href="#works" className="btnSecondary">{c.heroWorks}</a>
          </div>
        </div>
      </section>

      <WorksCarousel />

      <section id="before-after" className={`${styles.section} ${styles.glowCompare}`}>
        <div className={styles.compareRow}>
          <CompareSlider
            className={styles.compareWide}
            label={`${c.compare.slider}: ${c.compare.real} / ${c.compare.model}`}
            beforeLabel={c.compare.real}
            afterLabel={c.compare.model}
            before={<img src="/videos/gorra-real.webp" alt={c.compare.realAlt} loading="lazy" draggable={false} />}
            after={<img src="/videos/gorra-3d.webp" alt={c.compare.modelAlt} loading="lazy" draggable={false} />}
          />
          <div className={styles.compareText}>
            <h2>{c.compare.title}</h2>
            <p>{c.compare.description}</p>
            <figure>
              <blockquote>“{c.compare.quote}”</blockquote>
              <figcaption>{c.compare.author}</figcaption>
            </figure>
          </div>
        </div>

        <div className={`${styles.compareRow} ${styles.compareRowVideo}`}>
          <div className={styles.compareText}>
            <h3>{c.compare.videoTitle}</h3>
            <p>{c.compare.videoDescription}</p>
          </div>
          <VfxCompare />
        </div>
      </section>

      <BrandCarousel />

      <section id="services" className={`${styles.section} ${styles.glowServices}`}>
        <h2>{c.services.title}</h2>
        <div className={styles.serviceList}>
          {c.services.items.map((service) => (
            <article key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <a href={service.href}>{service.link} <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className={`${styles.section} ${styles.glowProcess}`}>
        <h2>{c.process.title}</h2>
        <ol className={styles.steps}>
          {c.process.steps.map((step) => <li key={step.name}><h3>{step.name}</h3><p>{step.description}</p></li>)}
        </ol>
      </section>

      <section id="prices" className={`pricing ${styles.glowPrices}`}>
        <div className="pricingGroup">
          <p className="sectionTag">{t.pricing.videoGroup.tag}</p>
          <h3>{t.pricing.videoGroup.title} <span>{t.pricing.videoGroup.titleAccent}</span></h3>
        </div>
        <PlanGrid plans={t.pricing.videoPlans} prices={videoPrices} ctaHref={chatAbout} />

        <div className={styles.custom}>
          <div><h3>{c.custom.title}</h3><p>{c.custom.description}</p></div>
          <a {...chat} href={chatAbout("CGI / VFX")} className="btnPrimary">{c.custom.cta}</a>
        </div>
      </section>

      <section id="faq" className={`${styles.section} ${styles.faq} ${styles.glowFaq}`}>
        <h2>{c.faq.title}</h2>
        <div>
          {c.faq.items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
