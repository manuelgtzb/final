import type { Metadata } from "next";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata: Metadata = {
  title: "Roma Labs | Aviso de privacidad",
  description: "Qué datos pide RomaLabs, para qué los usa y cómo pedir que se corrijan o eliminen.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
