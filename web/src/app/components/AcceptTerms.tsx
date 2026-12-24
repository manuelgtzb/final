"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { TERMS_VERSION, termsPage, termsText } from "../terminos/content";
import { useLanguage } from "./LanguageProvider";
import styles from "./LegalDocument.module.css";
import Turnstile from "./Turnstile";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const configured = Boolean(apiBaseUrl && siteKey);

// Nombre, correo, casilla y enviar. La API manda a RomaLabs el PDF con los términos y la firma.
export default function AcceptTerms() {
  const { language } = useLanguage();
  const t = termsPage[language].form;
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [accepted, setAccepted] = useState<{ name: string; email: string; folio: string } | null>(null);
  const awakeRef = useRef(false);
  const attemptRef = useRef<{ content: string; key: string } | null>(null);

  // El servidor gratuito se duerme si nadie lo usa: se despierta mientras la persona escribe
  function wakeServer() {
    if (!configured || awakeRef.current) return;
    awakeRef.current = true;
    fetch(`${apiBaseUrl}/api/health`).catch(() => { awakeRef.current = false; });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").replace(/\s+/g, " ").trim();
    const email = String(data.get("email") ?? "").trim();
    const turnstileToken = String(data.get("cf-turnstile-response") ?? "");

    if (!configured) return setError(t.configurationError);
    if (name.length < 3) return setError(t.nameError);
    if (!turnstileToken) return setError(t.verificationRequired);

    // Si se reintenta lo mismo, la API reconoce la clave y no manda dos correos
    const content = `${language}\n${name}\n${email}`;
    if (attemptRef.current?.content !== content) attemptRef.current = { content, key: crypto.randomUUID() };

    setSending(true);
    setError("");
    try {
      const response = await fetch(`${apiBaseUrl}/api/terms-acceptance`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attemptRef.current.key },
        body: JSON.stringify({ name, email, accepted: data.get("accepted") === "on", language, version: TERMS_VERSION, turnstileToken }),
      });
      const result = await response.json().catch(() => ({})) as { code?: string; folio?: string; errors?: Record<string, string[]> };

      if (response.ok && result.folio) return setAccepted({ name, email, folio: result.folio });
      if (result.code === "terms_outdated") setError(t.outdated);
      else if (result.code === "turnstile_invalid") setError(t.verificationError);
      else if (response.status === 429) setError(t.rateLimited);
      else if (result.errors?.name) setError(t.nameError);
      else if (result.errors?.email) setError(t.emailError);
      else setError(t.error);
    } catch {
      setError(t.error);
    } finally {
      setSending(false);
      window.turnstile?.reset();
    }
  }

  if (accepted) {
    return (
      <section id="aceptar" className={styles.accept} role="status">
        <h2>{t.successTitle}</h2>
        <p><strong>{accepted.name}</strong> {t.success} <strong>{accepted.email}</strong>.</p>
        <p>{t.folio} <strong>{accepted.folio}</strong>.</p>
      </section>
    );
  }

  return (
    <section id="aceptar" className={styles.accept}>
      <h2>{t.title}</h2>
      <p>{t.intro}</p>
      <form onSubmit={handleSubmit} onFocus={wakeServer} onInput={() => setError("")}>
        <label className={styles.nameField}>
          {t.name}
          <input name="name" type="text" placeholder={t.namePlaceholder} minLength={3} maxLength={100} autoComplete="name" required />
        </label>
        <label className={styles.nameField}>
          {t.email}
          <input name="email" type="email" placeholder={t.emailPlaceholder} maxLength={254} autoComplete="email" aria-describedby="email-hint" required />
          <span id="email-hint">{t.emailHint}</span>
        </label>
        <label className={styles.checkField}>
          <input name="accepted" type="checkbox" required />
          <span>{termsText[language].acceptance}</span>
        </label>
        {siteKey && <Turnstile siteKey={siteKey} />}
        {error && <p className={styles.formError} role="alert">{error}</p>}
        <button type="submit" className="btnPrimary" disabled={sending}>{sending ? t.sending : t.submit}</button>
        <small>{t.privacy} <Link href="/privacidad">{t.privacyLink}</Link></small>
      </form>
    </section>
  );
}
