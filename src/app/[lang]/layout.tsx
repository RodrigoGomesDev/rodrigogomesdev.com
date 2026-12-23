import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent, hasLocale, locales, siteUrl } from "@/content";
import { DotField } from "@/components/dot-field";
import { HobbyTransitions } from "@/components/hobby/transition";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${lang}`, languages: { "pt-BR": "/pt", en: "/en" } },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      siteName: "Rodrigo Gomes",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} data-scroll-behavior="smooth" className={`${fontVariables} antialiased`}>
      <body>
        <DotField />
        <HobbyTransitions>{children}</HobbyTransitions>
      </body>
    </html>
  );
}
