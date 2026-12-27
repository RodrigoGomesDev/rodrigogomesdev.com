import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, hobbyHref, hobbyProjects, projectHref, type Locale } from "@/content";
import { Scramble } from "@/components/scramble";
import { SiteHeader } from "@/components/site-header";
import { HobbyLaptop } from "@/components/hobby/laptop/laptop";
import { LaptopScreens } from "@/components/hobby/laptop/screens";

export async function generateMetadata({ params }: PageProps<"/[lang]/hobby">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const h = getContent(lang).projects.hobby;
  const title = `${h.title} · Rodrigo Gomes`;
  return {
    title,
    description: h.intro,
    alternates: { canonical: hobbyHref(lang), languages: { "pt-BR": hobbyHref("pt"), en: hobbyHref("en") } },
    openGraph: { title, description: h.intro, url: hobbyHref(lang), type: "website" },
    twitter: { card: "summary_large_image", title, description: h.intro },
  };
}

/** Projects made for fun, kept apart from the home page. Scrolling opens a laptop that goes through them. */
export default async function HobbyPage({ params }: PageProps<"/[lang]/hobby">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const c = getContent(lang);
  const labels = c.projects;
  const h = labels.hobby;
  const o = getContent(otherLang).projects.hobby;
  const projects = hobbyProjects(lang);

  return (
    <>
      <SiteHeader lang={lang} home={false} switchHref={hobbyHref(otherLang)} />

      <main>
        <HobbyLaptop
          stops={projects.map((p) => ({ name: p.name, href: projectHref(lang, p.slug) }))}
          openLabel={h.open}
          arrows={{ prev: h.prev, next: h.next }}
          intro={
            <>
              <Link href={`/${lang}#projects`} className="font-mono text-xs text-muted transition-colors hover:text-fg">
                ← <Scramble to={o.back}>{h.back}</Scramble>
              </Link>
              <h1 className="mx-auto mt-4 max-w-[16ch] text-3xl font-semibold tracking-tight text-balance md:text-5xl">
                <Scramble to={o.title}>{h.title}</Scramble>
              </h1>
              <p className="mt-3 text-soft">
                <Scramble to={o.intro}>{h.intro}</Scramble>
              </p>
              <p className="mt-5 font-mono text-xs text-muted">
                <Scramble to={o.scroll}>{h.scroll}</Scramble> ↓
              </p>
            </>
          }
        >
          <LaptopScreens lang={lang} projects={projects} />
        </HobbyLaptop>
      </main>

      <footer>
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{c.footer}</div>
      </footer>
    </>
  );
}
