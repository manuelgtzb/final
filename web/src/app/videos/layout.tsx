import { Sora } from "next/font/google";
import { pageMetadata } from "../seo";

const sora = Sora({ subsets: ["latin"], variable: "--font-videos", display: "swap" });

export const metadata = pageMetadata({
  title: "Videos 3D y CGI para negocios en Tampico | RomaLabs",
  description: "Videos promocionales en 3D para tiendas y marcas. Mira ejemplos y cotiza el tuyo.",
  path: "/videos",
  image: "/og-videos.jpg",
});

export default function VideosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={sora.variable}>{children}</div>;
}
