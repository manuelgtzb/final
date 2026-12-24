import type { LegalSection } from "../components/LegalDocument";
import type { Language } from "../translations";
import terms from "./terms.json";

type TermsText = {
  title: string; updated: string; acceptance: string;
  summary: { title: string; text: string }[];
  sections: LegalSection[];
};

// terms.json es una copia de api/Legal/terms.json: la API arma el PDF con el mismo texto.
// Al cambiarlo hay que actualizar los dos archivos y subir "version".
export const TERMS_VERSION = terms.version;
export const termsText: Record<Language, TermsText> = { es: terms.es, en: terms.en };

export const termsPage: Record<Language, {
  intro: string;
  form: {
    title: string; intro: string; name: string; namePlaceholder: string; email: string; emailPlaceholder: string; emailHint: string; privacy: string; privacyLink: string;
    submit: string; sending: string; successTitle: string; success: string; folio: string;
    nameError: string; emailError: string; verificationRequired: string; verificationError: string; outdated: string; rateLimited: string; error: string; configurationError: string;
  };
  question: string; cta: string; message: string;
}> = {
  es: {
    intro: "Así trabajamos contigo: en qué creemos, qué incluye cada proyecto y qué puedes esperar de nosotros.",
    form: {
      title: "Acepta los términos",
      intro: "Escribe tu nombre y tu correo, y marca la casilla. RomaLabs recibirá un PDF con estos términos, tus datos, la fecha y la hora.",
      name: "Nombre completo", namePlaceholder: "Tu nombre y apellidos",
      email: "Correo electrónico", emailPlaceholder: "tu@correo.com",
      emailHint: "Aquí te enviaremos el enlace de Google Drive con tus archivos en máxima calidad.",
      privacy: "Usamos tus datos solo para registrar este acuerdo y entregarte tu proyecto.", privacyLink: "Aviso de privacidad",
      submit: "Enviar", sending: "Enviando...",
      successTitle: "Listo, quedó registrado", success: "aceptó los términos y condiciones. Enviaremos los archivos a", folio: "Tu folio es",
      nameError: "Revisa tu nombre: usa solo letras, espacios y guiones.",
      emailError: "Revisa tu correo: parece que no está bien escrito.",
      verificationRequired: "Completa la verificación humana.", verificationError: "La verificación expiró o falló. Inténtalo de nuevo.",
      outdated: "Los términos cambiaron. Recarga la página y léelos de nuevo antes de aceptar.",
      rateLimited: "Hay demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.",
      error: "No pudimos registrar tu aceptación. Inténtalo de nuevo en un minuto.",
      configurationError: "El envío todavía no está configurado.",
    },
    question: "¿Tienes alguna duda?", cta: "Escríbenos por WhatsApp", message: "Hola, tengo una duda sobre los términos y condiciones de RomaLabs.",
  },
  en: {
    intro: "How we work with you: what we believe in, what each project includes and what you can expect from us.",
    form: {
      title: "Accept the terms",
      intro: "Write your name and email, and check the box. RomaLabs will receive a PDF with these terms, your details, the date and the time.",
      name: "Full name", namePlaceholder: "Your first and last name",
      email: "Email", emailPlaceholder: "you@email.com",
      emailHint: "We will send the Google Drive link with your files in maximum quality here.",
      privacy: "We use your details only to record this agreement and deliver your project.", privacyLink: "Privacy notice",
      submit: "Send", sending: "Sending...",
      successTitle: "Done, it's on record", success: "accepted the terms and conditions. We will send the files to", folio: "Your reference is",
      nameError: "Check your name: use only letters, spaces and hyphens.",
      emailError: "Check your email: it doesn't look right.",
      verificationRequired: "Please complete the human verification.", verificationError: "Verification expired or failed. Please try again.",
      outdated: "The terms have changed. Reload the page and read them again before accepting.",
      rateLimited: "Too many requests. Wait a few minutes and try again.",
      error: "We couldn't record your acceptance. Please try again in a minute.",
      configurationError: "Sending is not configured yet.",
    },
    question: "Any questions?", cta: "Message us on WhatsApp", message: "Hi, I have a question about RomaLabs' terms and conditions.",
  },
};
