import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, type Locale } from "@/content";
import { SiteHeader } from "@/components/site-header";
import { Scramble } from "@/components/scramble";
import { Section, Tags } from "@/components/ui";
import { KovGallery } from "@/components/kov-gallery";
import { KovLogo } from "@/components/kov-logo";
import { kovHref, kovRepo } from "@/components/kov-section";

// Kov's palette, from its identity board.
const PALETTE = ["#7E36B8", "#0B0917", "#DCD5F6", "#F36AFF"];
const ICONS = ["padrao", "escuro", "roxo", "claro"];

export async function generateMetadata({ params }: PageProps<"/[lang]/kov">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const k = getContent(lang).kov;
  const title = `Kov · Rodrigo Gomes`;
  return {
    title,
    description: k.description,
    alternates: { canonical: kovHref(lang), languages: { "pt-BR": kovHref("pt"), en: kovHref("en") } },
    openGraph: { title, description: k.description, url: kovHref(lang), type: "article" },
    twitter: { card: "summary_large_image", title, description: k.description },
  };
}

export default async function KovPage({ params }: PageProps<"/[lang]/kov">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const k = getContent(lang).kov;
  const o = getContent(otherLang).kov;
  const p = k.page;

  return (
    <>
      <SiteHeader lang={lang} home={false} switchHref={kovHref(otherLang)} />

      <main className="mx-auto max-w-4xl px-5" style={{ "--project-accent": k.accent } as React.CSSProperties}>
        <section className="py-16 md:py-20">
          <Link href={`/${lang}#kov`} className="font-mono text-xs text-muted transition-colors hover:text-fg">
            ← <Scramble to={o.page.back}>{p.back}</Scramble>
          </Link>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-(--project-accent)">{k.kicker}</p>
          <h1 className="mt-3">
            <KovLogo title={k.title} className="h-12 w-auto text-fg [--kov-mark:#8650F7] md:h-14" />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">{p.lead}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{p.origin}</p>
          <div className="mt-6">
            <Tags items={k.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={kovRepo}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              {k.code} ↗
            </a>
          </div>
          <div className="relative mt-12 aspect-[1334/635] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image src="/kov/browser.jpg" alt={p.identity.alt.browser} fill priority sizes="(min-width: 896px) 856px, 100vw" className="object-cover" />
          </div>
        </section>

        <Section id="inside" title={p.shotsTitle} to={o.page.shotsTitle}>
          <KovGallery shots={p.shots} />
        </Section>

        <Section id="built" title={p.builtTitle} to={o.page.builtTitle}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f.title} className="rounded-xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
                <h3 className="font-medium">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{f.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="identity" title={p.identity.title} to={o.page.identity.title}>
          <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-soft">{p.identity.text}</p>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-muted">{p.identity.icons}</h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {ICONS.map((name) => (
                  <li key={name}>
                    <Image src={`/kov/icons/${name}.png`} alt="" width={72} height={72} className="size-16" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-muted">{p.identity.palette}</h3>
              <ul className="mt-4 grid grid-cols-4 overflow-hidden rounded-lg border border-line">
                {PALETTE.map((hex) => (
                  <li key={hex} className="flex h-16 items-end p-2" style={{ background: hex }}>
                    <span className={`font-mono text-[10px] ${hex === "#0B0917" || hex === "#7E36B8" ? "text-white/85" : "text-black/75"}`}>{hex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
            <div className="relative aspect-[933/700] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image src="/kov/iphone.jpg" alt={p.identity.alt.phone} fill sizes="(min-width: 640px) 380px, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[933/700] overflow-hidden rounded-2xl border border-line bg-surface sm:aspect-auto">
              <Image src="/kov/keys.jpg" alt={p.identity.alt.keys} fill sizes="(min-width: 640px) 476px, 100vw" className="object-cover" />
            </div>
          </div>
        </Section>
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{getContent(lang).footer}</div>
      </footer>
    </>
  );
}
