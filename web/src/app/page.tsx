"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Clapperboard, CreditCard, MonitorDot } from "lucide-react";
import ContactForm from "./components/ContactForm";
import PlanGrid from "./components/PlanGrid";
import ServiceSelector from "./components/ServiceSelector";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { useLanguage } from "./components/LanguageProvider";
import Reviews from "./components/Reviews";
import { webPrices } from "./pricing";
import { translations } from "./translations";

const serviceIcons = [CreditCard, MonitorDot, Clapperboard, CalendarCheck];

const projects = [
  { image: "/Nortama.png", url: "https://demo-landpage.netlify.app/" },
  { image: "/Pamacea.png", url: "https://www.pamacea.com.mx/" },
  { image: "/calendario.png", url: "https://calendario-chi-orpin.vercel.app/" },
];

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="page">
      <SiteHeader active="webs" />
      <ServiceSelector />

      <section className="hero">
        <div className="heroContent">
          <p className="heroSlogan"><span>{t.hero.lineOne}</span> {t.hero.lineTwo} <strong>{t.hero.lineThree}</strong></p>
          <h1 className="heroTitle">{t.hero.title}</h1>
          <a href="#prices" className="heroLaunch">{t.hero.launch} →</a>
          <div className="heroActions">
            <a href="#contact" className="btnPrimary">{t.hero.primaryAction} <span>→</span></a>
            <a href="#projects" className="btnSecondary">{t.hero.secondaryAction}</a>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="servicesTop">
          <div>
            <p className="sectionTag">{t.services.tag}</p>
            <h2>{t.services.title} <span>{t.services.titleAccent}</span></h2>
          </div>
          <p className="servicesIntro">{t.services.intro}</p>
        </div>
        <div className="servicesGrid">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article className="serviceCard" key={service.title}>
                <Icon className="serviceIcon" size={28} strokeWidth={1.8} />
                <h3>{service.title}</h3><p>{service.description}</p>
                {index >= 2
                  ? <Link href="/videos" aria-label={`${t.services.viewLabel}: ${service.title}`}>→</Link>
                  : <a href="#contact" aria-label={`${t.nav.contact}: ${service.title}`}>→</a>}
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="projectsHeader">
          <p className="sectionTag">{t.projects.tag}</p>
          <h2>{t.projects.title} <span>{t.projects.titleAccent}</span></h2>
        </div>
        <div className="projectsCarousel">
          <div className="projectsTrack">
            {[...projects, ...projects].map((project, index) => {
              const title = t.projects.titles[index % projects.length];
              return (
                <a href={project.url} target="_blank" rel="noreferrer" className="projectCard" key={`${title}-${index}`} aria-label={`${t.projects.openLabel}: ${title}`}>
                  <img src={project.image} alt={title} />
                  <div className="projectInfo"><h3>{title}</h3><span>→</span></div>
                </a>
              );
            })}
          </div>
        </div>
        <p className="projectsText">{t.projects.description}</p>
      </section>

      <section id="prices" className="pricing">
        <div className="pricingTop">
          <div className="pricingHeader">
            <p className="sectionTag">{t.pricing.tag}</p>
            <h2>{t.pricing.title} <span>{t.pricing.titleAccent}</span></h2>
            <p>{t.pricing.intro}</p>
          </div>
          <div className="paymentMethods">
            <p>{t.pricing.paymentLabel}</p>
            <div className="paymentLogos">
              <Image src="/paypal.png" alt="PayPal" width={90} height={36} />
              <Image src="/visa.png" alt="Visa" width={70} height={36} />
              <Image src="/master.png" alt="Mastercard" width={60} height={36} />
            </div>
          </div>
        </div>

        <a href="#contact" className="promoBanner">
          <span className="promoTag">{t.pricing.promo.tag}</span>{" "}
          <span className="promoMain">
            <span className="promoPlan">{t.pricing.promo.plan}</span>{" "}
            <strong className="promoPrice">{t.pricing.promo.price}</strong>{" "}
            <s className="promoOldPrice">{t.pricing.promo.oldPrice}</s>{" "}
            <span className="promoExtra">{t.pricing.promo.extra}</span>
          </span>{" "}
          <span className="promoCta">{t.pricing.promo.cta} →</span>
        </a>

        <div className="pricingGroup">
          <p className="sectionTag">{t.pricing.webGroup.tag}</p>
          <h3>{t.pricing.webGroup.title} <span>{t.pricing.webGroup.titleAccent}</span></h3>
        </div>
        <PlanGrid plans={t.pricing.plans} prices={webPrices} />

        <Reviews />
        <ContactForm />

        <SiteFooter />
      </section>
    </main>
  );
}
