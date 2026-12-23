import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, hobbyHref, hobbyProjects, projectHref, type Locale } from "@/content";
import { Scramble } from "@/components/scramble";
import { SiteHeader } from "@/components/site-header";
import { SmartLink, Tags } from "@/components/ui";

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

/** Projects made for fun, kept apart from the home page. Each one is led by its own art. */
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

      <main className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <Link href={`/${lang}#projects`} className="font-mono text-xs text-muted transition-colors hover:text-fg">
          ← <Scramble to={o.back}>{h.back}</Scramble>
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          <Scramble to={o.title}>{h.title}</Scramble>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
          <Scramble to={o.intro}>{h.intro}</Scramble>
        </p>

        <ul className="mt-12 space-y-16">
          {hobbyProjects(lang).map((project) => {
            const page = project.page ? projectHref(lang, project.slug) : null;
            return (
              <li key={project.slug} style={project.accent ? ({ "--project-accent": project.accent } as React.CSSProperties) : undefined}>
                <article className="group">
                  <SmartLink
                    href={page ?? project.demoUrl}
                    tabIndex={-1}
                    aria-hidden
                    className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface"
                  >
                    <Image
                      src={`/projects/${project.slug}.jpg`}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 896px) 856px, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </SmartLink>
                  {project.kicker && (
                    <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-(--project-accent,var(--color-muted))">{project.kicker}</p>
                  )}
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    <SmartLink href={page ?? project.demoUrl} className="hover:underline hover:underline-offset-4">
                      {project.name}
                    </SmartLink>
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-soft">{project.description}</p>
                  <div className="mt-5">
                    <Tags items={project.stack} />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                    {page && (
                      <SmartLink href={page} className="text-fg underline-offset-4 hover:underline">
                        {labels.details} →
                      </SmartLink>
                    )}
                    {[{ label: project.demoLabel ?? labels.demo, href: project.demoUrl }, ...(project.moreLinks ?? []), ...(project.codeUrl ? [{ label: labels.code, href: project.codeUrl }] : [])].map((l) => (
                      <SmartLink key={l.href} href={l.href} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                        {l.label} ↗
                      </SmartLink>
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </main>

      <footer className="mt-8 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{c.footer}</div>
      </footer>
    </>
  );
}
