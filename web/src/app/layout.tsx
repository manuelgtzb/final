import type { Metadata } from "next";
import "./globals.css";
import "./language.css";
import LanguageProvider from "./components/LanguageProvider";
import { businessJsonLd, pageMetadata, SITE_URL } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Páginas web y videos promocionales en Tampico | RomaLabs",
    description: "Páginas web y videos promocionales para negocios de Tampico, Ciudad Madero, Altamira y todo México. Conoce los precios de lanzamiento.",
    path: "/",
  }),

  icons: {
    icon: "/romaIcon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
