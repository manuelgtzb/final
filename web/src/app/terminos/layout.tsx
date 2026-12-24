import type { Metadata } from "next";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata: Metadata = {
  title: "Roma Labs | Términos y condiciones",
  description: "Condiciones de los servicios de RomaLabs: cotizaciones, pagos, entregas, cambios y uso de los proyectos.",
  alternates: { canonical: "/terminos" },
};

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
