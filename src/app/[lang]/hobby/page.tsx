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

const MOCKUP = "https://www.figma.com/community/file/1241073564943997468/edefers-macbook-mockups";
const CC_BY = "https://creativecommons.org/licenses/by/4.0/";

/** Projects made for fun, kept apart from the home page. A laptop goes through them, each drawn from its own world. */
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
        <div className="mx-auto max-w-4xl px-5 pb-8 pt-10">
          <Link href={`/${lang}#projects`} className="font-mono text-xs text-muted transition-colors hover:text-fg">
            ← <Scramble to={o.back}>{h.back}</Scramble>
          </Link>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            <Scramble to={o.title}>{h.title}</Scramble>
          </h1>
          <p className="mt-2 text-soft">
            <Scramble to={o.intro}>{h.intro}</Scramble>
          </p>
        </div>

        <div className="mx-auto max-w-6xl px-3 pb-6">
          <HobbyLaptop stops={projects.map((p) => ({ name: p.name, href: projectHref(lang, p.slug) }))} openLabel={h.open}>
            <LaptopScreens lang={lang} projects={projects} />
          </HobbyLaptop>
          <p className="mx-auto mt-6 max-w-4xl px-2 text-center text-xs leading-relaxed text-muted">
            <a href={MOCKUP} target="_blank" rel="noreferrer" className="underline underline-offset-4">
              {h.credit.mockup}
            </a>{" "}
            (
            <a href={CC_BY} target="_blank" rel="noreferrer" className="underline underline-offset-4">
              CC BY 4.0
            </a>
            ). {h.credit.cards}.
          </p>
        </div>
      </main>

      <footer>
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{c.footer}</div>
      </footer>
    </>
  );
}
