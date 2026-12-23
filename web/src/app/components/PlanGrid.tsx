"use client";

import { discountPercent, type Price } from "../pricing";
import { translations } from "../translations";
import { useLanguage } from "./LanguageProvider";

type Plan = { name: string; description: string; features: readonly string[] };

export default function PlanGrid({ plans, prices, ctaHref = "#contact" }: { plans: readonly Plan[]; prices: Price[]; ctaHref?: string | ((plan: string) => string) }) {
  const { language } = useLanguage();
  const t = translations[language].pricing;

  return (
    <div className="pricingGrid">
      {plans.map((plan, index) => {
        const price = prices[index];
        const href = typeof ctaHref === "string" ? ctaHref : ctaHref(plan.name);
        const newTab = href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
        return (
          <article className={`priceCard ${price.badge ? "popular" : ""}`} key={plan.name}>
            {price.badge && <span className="popularBadge">{price.badge === "popular" ? t.popular : t.bestValue}</span>}
            <h3>{plan.name}</h3><p className="priceDescription">{plan.description}</p>
            <div className="priceLaunch">
              <span className="launchBadge">{t.launchBadge} -{discountPercent(price.priceMx, price.oldPriceMx)}%</span>
              <s aria-label={`${t.regular}: ${price.oldPriceMx}`}>{price.oldPriceMx}</s>
            </div>
            <div className="priceRow">
              {price.from && <span className="priceFrom">{t.from}</span>}
              <strong>{price.priceMx}</strong>
              {price.monthly && <span className="pricePeriod">{t.perMonth}</span>}
            </div>
            <p className="priceUsd">{t.or} {price.priceUsd}{price.monthly ? t.perMonth : ""}</p>
            <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a href={href} {...newTab} className="priceButton">{t.quote}</a>
          </article>
        );
      })}
    </div>
  );
}
