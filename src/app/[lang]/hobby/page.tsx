import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, hobbyHref, hobbyProjects, projectHref, type Locale } from "@/content";
import { Scramble } from "@/components/scramble";
import { SiteHeader } from "@/components/site-header";
import { PonyScene } from "@/components/hobby/pony-scene";
import { TerrassicScene } from "@/components/hobby/terrassic-scene";
import type { SceneProps } from "@/components/hobby/types";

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

const scenes: Record<string, React.ComponentType<SceneProps>> = { terrassic: TerrassicScene, "pony-tcg": PonyScene };

/** Projects made for fun, kept apart from the home page. Each one gets a scene drawn from its own world. */
export default async function HobbyPage({ params }: PageProps<"/[lang]/hobby">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const c = getContent(lang);
  const labels = c.projects;
  const h = labels.hobby;
  const o = getContent(otherLang).projects.hobby;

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

        {/* Every scene is as tall as the tallest one */}
        <div className="grid auto-rows-fr grid-cols-[minmax(0,1fr)]">
          {hobbyProjects(lang).map((project) => {
            const Scene = scenes[project.slug];
            if (!Scene) throw new Error(`No hobby scene for ${project.slug}`);
            return <Scene key={project.slug} project={project} href={projectHref(lang, project.slug)} labels={labels} />;
          })}
        </div>
      </main>

      <footer>
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{c.footer}</div>
      </footer>
    </>
  );
}
