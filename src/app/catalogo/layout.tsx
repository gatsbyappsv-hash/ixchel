import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Catálogo de Macetas Artesanales — Ixchel",
  description:
    "Explora nuestra colección de macetas artesanales hechas a mano en El Salvador, con drenaje funcional para el bienestar de tus plantas.",
  openGraph: {
    title: "Catálogo de Macetas Artesanales — Ixchel",
    description:
      "Explora nuestra colección de macetas artesanales hechas a mano en El Salvador, con drenaje funcional para tus plantas.",
    url: `${SITE_URL}/catalogo`,
    images: [
      {
        url: "/images/hero-planter.jpg",
        width: 1200,
        height: 900,
        alt: "Catálogo de macetas artesanales Ixchel",
      },
    ],
    locale: "es_SV",
    type: "website",
  },
};

export default function CatalogoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
