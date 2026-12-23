"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { videosContent } from "../videos/content";
import styles from "../videos/videos.module.css";
import CompareSlider from "./CompareSlider";
import { useLanguage } from "./LanguageProvider";

const WIDTH = 720;
const HEIGHT = 1280;

// gorra-vfx.mp4 trae las dos tomas lado a lado (izquierda: antes, derecha: después).
// Al salir del mismo archivo, siempre van en el mismo cuadro.
export default function VfxCompare() {
  const { language } = useLanguage();
  const t = videosContent[language];
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const beforeRef = useRef<HTMLCanvasElement>(null);
  const afterRef = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nearObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (lessMotion) setPaused(true);
      setNear(true);
      nearObserver.disconnect();
    }, { rootMargin: "800px" });
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    nearObserver.observe(box);
    visibleObserver.observe(box);
    return () => { nearObserver.disconnect(); visibleObserver.disconnect(); };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !near) return;
    if (!visible || paused) { video.pause(); return; }

    let frame = 0;
    const draw = () => {
      if (video.readyState >= 2) {
        beforeRef.current?.getContext("2d")?.drawImage(video, 0, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
        afterRef.current?.getContext("2d")?.drawImage(video, WIDTH, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
      }
      frame = requestAnimationFrame(draw);
    };
    video.play().catch(() => { /* se quedan las imágenes */ });
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [near, visible, paused]);

  return (
    <div ref={boxRef} className={styles.vfxBox}>
      <video ref={videoRef} className={styles.vfxSource} src={near ? "/videos/gorra-vfx.mp4" : undefined} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <CompareSlider
        className={styles.compareTall}
        label={`${t.compare.slider}: ${t.compare.before} / ${t.compare.after}`}
        beforeLabel={t.compare.before}
        afterLabel={t.compare.after}
        before={<><img src="/videos/gorra-vfx-antes.webp" alt={t.compare.beforeAlt} loading="lazy" draggable={false} /><canvas ref={beforeRef} width={WIDTH} height={HEIGHT} aria-hidden="true" /></>}
        after={<><img src="/videos/gorra-vfx-despues.webp" alt={t.compare.afterAlt} loading="lazy" draggable={false} /><canvas ref={afterRef} width={WIDTH} height={HEIGHT} aria-hidden="true" /></>}
      />
      <button type="button" className={styles.playButton} onClick={() => setPaused(!paused)} aria-label={paused ? t.works.play : t.works.pause}>
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
