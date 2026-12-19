import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roma Labs | Videos promocionales",
  description: "Videos promocionales para Reels, TikTok y anuncios. Planes mensuales para negocios de Tampico, Ciudad Madero y Altamira.",
  alternates: { canonical: "/videos" },
};

export default function VideosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
