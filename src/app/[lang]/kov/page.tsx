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

// Pixel sizes of the boards exported from Kov's identity guide (public/kov/guide, public/kov/mockups).
const SIZE: Record<string, [number, number]> = {
  capa: [1800, 1125],
  cores: [1800, 1125],
  tipografia: [1800, 1550],
  logo: [1800, 1550],
  construcao: [1800, 1400],
  ui: [1832, 2800],
  prints: [1800, 1450],
  aplicacoes: [1800, 1575],
  "dia-a-dia": [1800, 1575],
  compartilhar: [1800, 1575],
};

/** One board of the guide: the image, linking to its full size, and its name under it. */
function Board({ src, id, alt, label, open, sizes }: { src: string; id: string; alt: string; label?: string; open: string; sizes: string }) {
  const [width, height] = SIZE[id];
  return (
    <figure className="break-inside-avoid">
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        title={open}
        className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-fg/30"
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
      </a>
      {label && <figcaption className="mt-2.5 font-mono text-[11px] text-muted">{label}</figcaption>}
    </figure>
  );
}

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
          <div className="relative mt-12 aspect-[1800/1075] overflow-hidden rounded-2xl border border-line bg-[#0B0917]">
            <Image src="/kov/overview.jpg" alt={p.heroAlt} fill priority sizes="(min-width: 896px) 856px, 100vw" className="object-cover" />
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
          <Board
            src={`/kov/guide/${p.identity.boards[0].id}.jpg`}
            {...p.identity.boards[0]}
            open={p.identity.open}
            sizes="(min-width: 896px) 856px, 100vw"
          />
          <div className="mt-6 gap-6 space-y-6 sm:columns-2">
            {p.identity.boards.slice(1).map((b) => (
              <Board key={b.id} src={`/kov/guide/${b.id}.jpg`} {...b} open={p.identity.open} sizes="(min-width: 896px) 416px, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </Section>

        <Section id="mockups" title={p.mockups.title} to={o.page.mockups.title}>
          <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-soft">{p.mockups.text}</p>
          <div className="space-y-6">
            {p.mockups.items.map((m) => (
              <Board key={m.id} src={`/kov/mockups/${m.id}.jpg`} {...m} open={p.identity.open} sizes="(min-width: 896px) 856px, 100vw" />
            ))}
          </div>
        </Section>
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{getContent(lang).footer}</div>
      </footer>
    </>
  );
}
