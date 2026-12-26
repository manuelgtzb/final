import { Sora } from "next/font/google";
import { pageMetadata } from "../seo";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata = pageMetadata({
  title: "Términos y condiciones | RomaLabs",
  description: "Condiciones de los servicios de RomaLabs: cotizaciones, pagos, entregas, cambios y uso de los proyectos.",
  path: "/terminos",
});

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
