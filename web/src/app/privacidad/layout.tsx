import { Sora } from "next/font/google";
import { pageMetadata } from "../seo";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata = pageMetadata({
  title: "Aviso de privacidad | RomaLabs",
  description: "Qué datos pide RomaLabs, para qué los usa y cómo pedir que se corrijan o eliminen.",
  path: "/privacidad",
});

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
