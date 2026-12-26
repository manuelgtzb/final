import type { Metadata } from "next";
import { CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL } from "./pricing";

export const SITE_URL = "https://romalabs.xyz";
export const SITE_NAME = "RomaLabs";

type PageSeo = { title: string; description: string; path: string; image?: string };

// Título, descripción, canonical y Open Graph propios de cada página.
// Next no combina Open Graph entre layouts, por eso cada página lo declara completo.
export function pageMetadata({ title, description, path, image = "/og-romalabs.jpg" }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_MX",
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// Datos del negocio para buscadores. Sin dirección ni teléfono: el sitio no los publica.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/LogoRomaLabs.png`,
  image: `${SITE_URL}/og-romalabs.jpg`,
  description: "Páginas web y videos promocionales en 3D y CGI para negocios de Tampico, Ciudad Madero, Altamira y todo México.",
  email: CONTACT_EMAIL,
  areaServed: [
    { "@type": "City", name: "Tampico" },
    { "@type": "City", name: "Ciudad Madero" },
    { "@type": "City", name: "Altamira" },
    { "@type": "Country", name: "México" },
  ],
  sameAs: [INSTAGRAM_URL, TIKTOK_URL],
};
