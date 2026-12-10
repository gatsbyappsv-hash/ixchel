import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Contacto y Preguntas Frecuentes — Ixchel",
  description:
    "Comunícate con el estudio artesanal Ixchel en La Libertad, El Salvador, y resuelve tus dudas sobre envíos, pagos y cuidados.",
  openGraph: {
    title: "Contacto y Preguntas Frecuentes — Ixchel",
    description:
      "Atención directa por WhatsApp y respuestas sobre nuestras macetas artesanales en El Salvador.",
    url: `${SITE_URL}/contacto`,
    images: [
      {
        url: "/images/hero-planter.jpg",
        width: 1200,
        height: 900,
        alt: "Contacto estudio artesanal Ixchel",
      },
    ],
    locale: "es_SV",
    type: "website",
  },
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
