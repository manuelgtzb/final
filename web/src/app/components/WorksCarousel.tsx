"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { videosContent } from "../videos/content";
import styles from "../videos/videos.module.css";
import { useLanguage } from "./LanguageProvider";

const prefersLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// La sección mide varias pantallas y el contenido se queda fijo:
// al bajar por la página, los videos cambian de abajo hacia arriba.
export default function WorksCarousel() {
  const { language } = useLanguage();
  const t = videosContent[language].works;
  const count = t.items.length;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false); // ya casi se ve: se pueden descargar los videos
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, bottom, height } = section.getBoundingClientRect();
      const screen = window.innerHeight;
      const progress = Math.min(1, Math.max(0, -top / (height - screen)));
      setActive(Math.min(count - 1, Math.floor(progress * count)));
      setVisible(top < screen * 0.6 && bottom > screen * 0.4);
      if (top < screen * 2 && bottom > -screen) setNear(true);
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [count]);

  useEffect(() => {
    if (prefersLessMotion()) {
      const stopAutoplay = window.setTimeout(() => setPaused(true), 0);
      return () => window.clearTimeout(stopAutoplay);
    }
  }, []);

  // Cada video empieza desde el principio cuando le toca
  useEffect(() => {
    const video = videoRefs.current[active];
    if (video) video.currentTime = 0;
  }, [active]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active && visible && !paused) video.play().catch(() => { /* se queda la imagen */ });
      else video.pause();
    });
  }, [active, visible, paused, near]);

  function goTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const range = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.5) / count) * range, behavior: prefersLessMotion() ? "auto" : "smooth" });
  }

  return (
    <section id="works" ref={sectionRef} className={styles.works} style={{ height: `${count * 100}svh` }}>
      <div className={styles.worksStage}>
        <div className={styles.worksGlow} aria-hidden="true">
          {t.items.map((item, index) => <img key={item.id} src={`/videos/${item.id}.webp`} alt="" className={index === active ? styles.glowOn : ""} />)}
        </div>

        <div className={styles.worksInner}>
          <div className={styles.worksFrame}>
            <div className={styles.worksTrack} style={{ transform: `translateY(${-active * 100}%)` }}>
              {t.items.map((item, index) => (
                <video
                  key={item.id}
                  ref={(element) => { videoRefs.current[index] = element; }}
                  src={near && Math.abs(index - active) <= 1 ? `/videos/${item.id}.mp4` : undefined}
                  poster={`/videos/${item.id}.webp`}
                  aria-label={item.name}
                  muted loop playsInline preload="auto" tabIndex={-1}
                />
              ))}
            </div>
            <button type="button" className={styles.playButton} onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause}>
              {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            </button>
          </div>

          <div className={styles.worksText}>
            <h2>{t.title}</h2>
            <div className={styles.worksSlides}>
              {t.items.map((item, index) => (
                <article key={item.id} className={`${styles.workSlide} ${index === active ? styles.slideOn : index < active ? styles.slideAbove : styles.slideBelow}`}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <ul>{item.made.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.worksDots}>
            {t.items.map((item, index) => (
              <button key={item.id} type="button" onClick={() => goTo(index)} aria-label={`${t.goTo} ${item.name}`} aria-current={index === active ? "true" : undefined}><span /></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
