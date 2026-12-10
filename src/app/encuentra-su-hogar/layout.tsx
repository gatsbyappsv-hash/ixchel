import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Encuentra su Hogar: Combos de Planta y Maceta — Ixchel",
  description:
    "Combina tu planta favorita con nuestras macetas artesanales y descubre cómo lucirá tu pareja botánica antes de pedirla.",
  openGraph: {
    title: "Encuentra su Hogar: Combos de Planta y Maceta — Ixchel",
    description:
      "Arma tu combo de planta y maceta artesanal con vista previa ilustrativa y recomendación de compatibilidad.",
    url: `${SITE_URL}/encuentra-su-hogar`,
    images: [
      {
        url: "/images/hero-planter.jpg",
        width: 1200,
        height: 900,
        alt: "Combos de planta y maceta artesanal Ixchel",
      },
    ],
    locale: "es_SV",
    type: "website",
  },
};

export default function EncuentraSuHogarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
