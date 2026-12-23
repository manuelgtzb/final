"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import styles from "../videos/videos.module.css";

type Props = { before: React.ReactNode; after: React.ReactNode; beforeLabel: string; afterLabel: string; label: string; className?: string };

// Antes y después: la línea empieza a la mitad y se mueve con mouse, dedo o flechas del teclado
export default function CompareSlider({ before, after, beforeLabel, afterLabel, label, className = "" }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  function moveTo(clientX: number) {
    const box = boxRef.current?.getBoundingClientRect();
    if (box) setPosition(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  }

  function handleKey(event: React.KeyboardEvent) {
    const step = event.shiftKey ? 10 : 3;
    const next = { ArrowLeft: position - step, ArrowDown: position - step, ArrowRight: position + step, ArrowUp: position + step, Home: 0, End: 100 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setPosition(Math.min(100, Math.max(0, next)));
  }

  return (
    <div
      ref={boxRef}
      className={`${styles.compare} ${className}`}
      style={{ "--position": `${position}%` } as React.CSSProperties}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); moveTo(event.clientX); }}
      onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event.clientX); }}
    >
      <div className={styles.compareLayer}>{after}<span className={styles.labelAfter}>{afterLabel}</span></div>
      <div className={`${styles.compareLayer} ${styles.compareBefore}`}>{before}<span className={styles.labelBefore}>{beforeLabel}</span></div>
      <div
        className={styles.compareHandle}
        role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position)}
        aria-valuetext={`${beforeLabel} ${Math.round(position)}%, ${afterLabel} ${100 - Math.round(position)}%`}
        onKeyDown={handleKey}
      >
        <span><MoveHorizontal size={20} aria-hidden="true" /></span>
      </div>
    </div>
  );
}
