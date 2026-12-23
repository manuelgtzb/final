import type { Metadata } from "next";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata: Metadata = {
  title: "Roma Labs | Videos promocionales, CGI y VFX",
  description: "Videos promocionales con CGI y VFX para Reels, TikTok y anuncios. Planes mensuales para negocios de Tampico, Ciudad Madero y Altamira.",
  alternates: { canonical: "/videos" },
};

export default function VideosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
