import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Caveat, Nunito } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CartAnimationOverlay from "@/components/cart/CartAnimationOverlay";
import { SITE_URL } from "@/config/site";
import { LOCALES, isValidLocale, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { I18nProvider } from "@/i18n/I18nContext";
import { buildPageMetadata } from "@/i18n/metadata";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "es";
  const dict = await getDictionary(lang);

  const base = buildPageMetadata({
    lang,
    path: "/",
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    ogImageAlt: dict.meta.home.ogAlt,
  });

  return {
    ...base,
    metadataBase: new URL(SITE_URL),
    keywords:
      lang === "en"
        ? [
            "handmade planters",
            "planters el salvador",
            "artisan planters",
            "family planter studio",
            "planters with drainage",
            "ixchel",
            "botanical decor",
          ]
        : [
            "macetas artesanales",
            "macetas el salvador",
            "macetas la libertad",
            "estudio familiar macetas",
            "macetas con drenaje",
            "ixchel",
            "decoracion botanica",
          ],
    authors: [{ name: "Estudio Ixchel" }],
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/images/logo principal-solo-icono.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#bf692e",
};

export default async function LangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isValidLocale(rawLang)) {
    notFound();
  }
  const lang: Locale = rawLang;
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${caveat.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-crema text-tierra font-sans selection:bg-terracotta/20 selection:text-tierra">
        <I18nProvider lang={lang} dict={dict}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer lang={lang} dict={dict} />
          <CartDrawer />
          <CartAnimationOverlay />
        </I18nProvider>
      </body>
    </html>
  );
}
