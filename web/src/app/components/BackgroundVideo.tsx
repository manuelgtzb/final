"use client";

import { useEffect, useRef } from "react";

// Video decorativo: siempre sin sonido, en bucle. La imagen queda si el video no carga
// o si la persona pidió menos movimiento en su dispositivo.
export default function BackgroundVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video.play().catch(() => {
      // El navegador bloqueó la reproducción: se queda la imagen
    });
  }, []);

  return <video ref={videoRef} className="heroVideo" src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />;
}
