"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { translations } from "../translations";
import { useLanguage } from "./LanguageProvider";

// Se muestra una vez por visita (sessionStorage se borra al cerrar la pestaña)
const STORAGE_KEY = "roma-service-selector-seen";

export default function ServiceSelector() {
  const { language } = useLanguage();
  const t = translations[language].selector;
  const [open, setOpen] = useState(false);
  const firstOptionRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const show = window.setTimeout(() => setOpen(true), 0);
    return () => window.clearTimeout(show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstOptionRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sin almacenamiento disponible: solo se cierra
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="selectorOverlay" onClick={close}>
      <div className="selectorModal" role="dialog" aria-modal="true" aria-labelledby="selectorTitle" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="selectorClose" onClick={close} aria-label={t.close}>
          <X size={20} aria-hidden="true" />
        </button>
        <h2 id="selectorTitle">{t.title}</h2>
        <div className="selectorOptions">
          <a
            href="#"
            ref={firstOptionRef}
            className="selectorOption"
            onClick={(event) => { event.preventDefault(); close(); }}
          >
            <img src="/selector-webs.png" alt="" />
            <span>{t.webs}</span>
          </a>
          <Link href="/videos" className="selectorOption" onClick={close}>
            <img src="/selector-videos.webp" alt="" />
            <span>{t.videos}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
