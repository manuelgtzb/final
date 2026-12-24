"use client";

import { useEffect, useRef } from "react";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<void> | null = null;

function loadScript() {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { loading = null; script.remove(); reject(new Error("Turnstile could not be loaded")); };
    document.head.append(script);
  });
  return loading;
}

// Verificación humana de Cloudflare. Se dibuja a mano para que también aparezca
// al pasar de una página a otra sin recargar. Agrega "cf-turnstile-response" al formulario.
export default function Turnstile({ siteKey }: { siteKey: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let widgetId: string | undefined;
    let active = true;
    loadScript().then(() => {
      if (active && boxRef.current) widgetId = window.turnstile?.render(boxRef.current, { sitekey: siteKey, theme: "dark", size: "flexible" });
    }).catch(() => { /* sin verificación no se puede enviar; el formulario lo avisa */ });
    return () => {
      active = false;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [siteKey]);

  return <div ref={boxRef} />;
}
