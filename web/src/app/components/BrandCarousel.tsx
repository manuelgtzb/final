"use client";

import { videosContent } from "../videos/content";
import styles from "../videos/videos.module.css";
import { useLanguage } from "./LanguageProvider";

const brands = [
  { name: "Decans Stock", image: "/marcas/decans-stock.webp", width: 480 },
  { name: "Full Ranch", image: "/marcas/full-ranch.webp", width: 565 },
  { name: "Oh My Dot", image: "/marcas/oh-my-dot.webp", width: 572 },
];

// La fila tiene dos mitades iguales y avanza justo una mitad: por eso el bucle no se nota.
// Cada mitad repite los logos para llenar también pantallas muy anchas.
const REPEATS_PER_HALF = 4;

export default function BrandCarousel() {
  const { language } = useLanguage();

  return (
    <section id="brands" className={styles.brands}>
      <h2>{videosContent[language].brands}</h2>
      <div className={styles.brandsWindow}>
        <ul className={styles.brandsTrack}>
          {Array.from({ length: REPEATS_PER_HALF * 2 }, (_, repeat) => brands.map((brand) => (
            <li key={`${repeat}-${brand.name}`} aria-hidden={repeat > 0 || undefined}>
              <img src={brand.image} alt={repeat === 0 ? brand.name : ""} width={brand.width} height={480} draggable={false} />
            </li>
          )))}
        </ul>
      </div>
    </section>
  );
}
