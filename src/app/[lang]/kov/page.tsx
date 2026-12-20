import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, type Locale } from "@/content";
import { kovBoards } from "@/content/kov-boards";
import { SiteHeader } from "@/components/site-header";
import { Scramble } from "@/components/scramble";
import { Tags } from "@/components/ui";
import { KovGallery } from "@/components/kov-gallery";
import { KovLogo } from "@/components/kov-logo";
import { kovHref, kovRepo } from "@/components/kov-section";
import { Lightbox, LightboxThumb, type LightboxItem } from "@/components/lightbox";
import { Board, Overview, boardRegistry, overviewCrop } from "@/components/kov-boards";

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

/*
 * The page follows Kov's own identity guide: headings in Chakra Petch Bold, text in Inter, labels
 * in JetBrains Mono as "// LABEL", lavender for headings, Violet 300 for the one accented word.
 */
const LAVENDER = "text-[#DCD5F6]";
const LABEL = "font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#8F86B0]";

function KovSection({
  id,
  index,
  title,
  to,
  children,
}: {
  id: string;
  index: number;
  title: string;
  to: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line py-16">
      <p className={LABEL} aria-hidden>
        {`// ${String(index).padStart(2, "0")}`}
      </p>
      <h2 tabIndex={-1} className={`mt-3 mb-8 font-brand text-3xl font-bold outline-none md:text-4xl ${LAVENDER}`}>
        <Scramble to={to}>{title}</Scramble>
      </h2>
      {children}
    </section>
  );
}

/** Splits off the last word, the one a heading may paint in Violet 300. */
function lastWord(text: string): [string, string] {
  const i = text.trimEnd().lastIndexOf(" ");
  return [text.slice(0, i + 1), text.slice(i + 1)];
}

export default async function KovPage({ params }: PageProps<"/[lang]/kov">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const k = getContent(lang).kov;
  const o = getContent(otherLang).kov;
  const p = k.page;
  const t = kovBoards[lang];

  const board = (id: string, label?: string) => {
    const { Component, size } = boardRegistry[id];
    return (
      <Board width={size.width} height={size.height} label={label}>
        <Component t={t} />
      </Board>
    );
  };

  // The guide's boards, then the mockups: one lightbox walks through all of them.
  const boards: LightboxItem[] = [...p.identity.boards, ...p.mockups.items].map((b) => ({
    id: b.id,
    label: b.label,
    ...boardRegistry[b.id].size,
  }));
  const guide = p.identity.boards.length;
  const [tagline, accent] = lastWord(p.tagline);

  return (
    <>
      <SiteHeader lang={lang} home={false} switchHref={kovHref(otherLang)} />

      <main className="mx-auto max-w-4xl px-5" style={{ "--project-accent": k.accent } as React.CSSProperties}>
        <section className="py-16 md:py-20">
          <Link href={`/${lang}#projects`} className="font-mono text-xs text-muted transition-colors hover:text-fg">
            ← <Scramble to={o.page.back}>{p.back}</Scramble>
          </Link>
          <p className={`mt-8 ${LABEL}`}>
            {"// "}
            <Scramble to={o.kicker}>{k.kicker}</Scramble>
          </p>
          <h1 className="mt-5">
            <KovLogo title={k.title} className={`text-6xl md:text-7xl ${LAVENDER}`} />
          </h1>
          <p className={`mt-8 max-w-2xl font-brand text-2xl leading-tight font-bold md:text-3xl ${LAVENDER}`}>
            {tagline}
            <span className="text-[#A56BE0]">{accent}</span>
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{p.lead}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{p.origin}</p>
          <div className="mt-6">
            <Tags items={k.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={kovRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-[10px] bg-[#7E36B8] px-5 font-brand text-[15px] font-bold text-white transition-colors hover:bg-[#8F45CB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A56BE0]"
            >
              {k.code} ↗
            </a>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#2C2447] bg-[#0B0917]">
            <Board {...overviewCrop} label={p.heroAlt}>
              <Overview t={t} />
            </Board>
          </div>
        </section>

        <KovSection id="inside" index={1} title={p.shotsTitle} to={o.page.shotsTitle}>
          <KovGallery shots={p.shots.map((s) => ({ id: s.id, label: s.label, node: board(s.id, s.alt) }))} />
        </KovSection>

        <KovSection id="built" index={2} title={p.builtTitle} to={o.page.builtTitle}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f.title} className="rounded-[14px] border border-line bg-surface/80 p-5 backdrop-blur-sm">
                <h3 className={`font-brand text-xl font-semibold ${LAVENDER}`}>{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{f.text}</p>
              </li>
            ))}
          </ul>
          <h3 className={`mt-12 mb-4 ${LABEL}`}>{`// ${p.soonTitle}`}</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {p.soon.map((f) => (
              <li key={f.title} className="rounded-[14px] border border-dashed border-[#2C2447] p-5">
                <h4 className={`font-brand text-xl font-semibold ${LAVENDER}`}>{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-soft">{f.text}</p>
              </li>
            ))}
          </ul>
        </KovSection>

        <KovSection id="identity" index={3} title={p.identity.title} to={o.page.identity.title}>
          <p className="mb-10 max-w-2xl leading-relaxed text-soft">{p.identity.text}</p>
          <LightboxThumb group="kov" index={0} item={boards[0]} title={p.lightbox.open}>
            {board(boards[0].id)}
          </LightboxThumb>
          <div className="mt-6 gap-6 space-y-6 sm:columns-2">
            {boards.slice(1, guide).map((b, i) => (
              <LightboxThumb key={b.id} group="kov" index={i + 1} item={b} title={p.lightbox.open}>
                {board(b.id)}
              </LightboxThumb>
            ))}
          </div>
        </KovSection>

        <KovSection id="mockups" index={4} title={p.mockups.title} to={o.page.mockups.title}>
          <p className="mb-10 max-w-2xl leading-relaxed text-soft">{p.mockups.text}</p>
          <div className="space-y-6">
            {boards.slice(guide).map((m, i) => (
              <LightboxThumb key={m.id} group="kov" index={guide + i} item={m} title={p.lightbox.open}>
                {board(m.id)}
              </LightboxThumb>
            ))}
          </div>
        </KovSection>
      </main>

      <Lightbox group="kov" items={boards} strings={p.lightbox} />

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{getContent(lang).footer}</div>
      </footer>
    </>
  );
}
