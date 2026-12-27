import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale, locales, projectHref, projectsWithPages, type Locale } from "@/content";
import { HobbyProject } from "@/components/hobby/hobby-project";
import { SiteHeader } from "@/components/site-header";
import { PipelineDiagram } from "@/components/pipeline-diagram";
import { Scramble } from "@/components/scramble";
import { Section, Tags } from "@/components/ui";
import { SqlConsoleLazy } from "@/components/sql-console-lazy";

export function generateStaticParams() {
  // Every locale lists the same released projects, so the slugs come from one of them.
  return locales.flatMap((lang) => projectsWithPages(lang).map((p) => ({ lang, slug: p.slug })));
}

function find(lang: string, slug: string) {
  if (!hasLocale(lang)) return null;
  const project = projectsWithPages(lang).find((p) => p.slug === slug);
  return project?.page ? { lang, project, page: project.page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) return {};
  const title = `${found.project.name} · Rodrigo Gomes`;
  const description = `${found.page.lead} ${found.project.description}`;
  return {
    title,
    description,
    alternates: {
      canonical: projectHref(found.lang, slug),
      languages: { "pt-BR": projectHref("pt", slug), en: projectHref("en", slug) },
    },
    openGraph: { title, description, url: projectHref(found.lang, slug), type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) notFound();
  const { project, page } = found;
  if (page.howIntro === undefined) return <HobbyProject lang={found.lang} project={project} />;
  const otherLang: Locale = found.lang === "pt" ? "en" : "pt";
  const labels = getContent(found.lang).projects;
  const other = getContent(otherLang).projects;

  return (
    <>
      <SiteHeader lang={found.lang} home={false} switchHref={projectHref(otherLang, slug)} />

      <main
        className="mx-auto max-w-4xl px-5"
        style={project.accent ? ({ "--project-accent": project.accent } as React.CSSProperties) : undefined}
      >
        <section className="py-16 md:py-20">
          <Link
            href={`/${found.lang}#projects`}
            className="font-mono text-xs text-muted transition-colors hover:text-fg"
          >
            ← <Scramble to={other.page.back}>{labels.page.back}</Scramble>
          </Link>
          {project.wip && (
            <p className="mt-6 flex w-fit items-center gap-2 rounded-full border border-[#f5b942]/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5b942]">
              <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
              {labels.wip}
            </p>
          )}
          {project.kicker && (
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-(--project-accent,var(--color-muted))">{project.kicker}</p>
          )}
          <h1 className={`font-mono text-5xl font-semibold tracking-tight md:text-6xl ${project.kicker ? "mt-2" : "mt-6"}`}>
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{page.lead}</p>
          {page.facts && (
            <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 border-y border-line py-5 sm:grid-cols-4">
              {page.facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs leading-snug text-muted">{f.label}</dt>
                  <dd className="font-mono text-2xl font-semibold tracking-tight text-(--project-accent,var(--color-fg))">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-6">
            <Tags items={project.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                {project.demoLabel ?? labels.demo} ↗
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg/40"
              >
                {labels.code} ↗
              </a>
            )}
            {project.moreLinks?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg/40"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
          <div className={`relative mt-12 ${project.wip ? "aspect-[2/1]" : "aspect-[16/10]"} overflow-hidden rounded-2xl border border-line bg-surface`}>
            <Image
              src={project.image ?? `/projects/${project.slug}.jpg`}
              alt={`${project.name}: ${project.description}`}
              fill
              priority
              sizes="(min-width: 896px) 856px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </section>

        <Section id="what" title={labels.page.what} to={other.page.what}>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-soft">
            {page.what.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {page.gallery && (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {page.gallery.map((g) => (
                <li key={g.src} className="sm:first:col-span-2">
                  <figure>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-surface">
                      <Image src={g.src} alt={g.caption} fill sizes="(min-width: 896px) 856px, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-sm text-muted">{g.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {page.examples && (
          <Section id="try" title={labels.page.console.title} to={other.page.console.title}>
            <p className="-mt-4 mb-8 max-w-2xl leading-relaxed text-soft">{labels.page.console.intro}</p>
            <SqlConsoleLazy lang={found.lang} strings={labels.page.console} examples={page.examples} />
          </Section>
        )}

        <Section id="how" title={labels.page.how} to={other.page.how}>
          <p className="-mt-4 mb-8 max-w-2xl leading-relaxed text-soft">{page.howIntro}</p>
          <PipelineDiagram input={page.diagram.input} stages={page.pipeline} label={page.diagram.label} frame={page.diagram.frame} />
          <ol className="mt-10 space-y-6">
            {page.pipeline.map((stage, i) => (
              <li key={stage.name} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <p className="font-mono text-sm">
                  <span className="text-muted">{String(i + 1).padStart(2, "0")} </span>
                  {stage.name}
                  <span className="block text-[11px] text-muted">{stage.file}</span>
                </p>
                <p className="leading-relaxed text-soft">{stage.text}</p>
              </li>
            ))}
          </ol>
          {page.layout && (
            <div className="mt-12">
              <h3 className="font-medium">{page.layout.title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{page.layout.text}</p>
              <pre tabIndex={0} className="mt-5 overflow-x-auto rounded-xl border border-line bg-bg p-5 font-mono text-xs leading-relaxed text-soft [font-variant-ligatures:none]">
                {page.layout.tree}
              </pre>
            </div>
          )}
        </Section>

        <Section id="decisions" title={labels.page.decisions} to={other.page.decisions}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {page.decisions.map((d) => (
              <li key={d.title} className="rounded-xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
                <h3 className="font-medium">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{d.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="testing" title={labels.page.testing} to={other.page.testing}>
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {page.testing.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-mono text-4xl font-semibold tracking-tight">{s.value}</dd>
                <dd className="mt-1 font-mono text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 leading-relaxed text-soft">{page.testing.text}</p>
          <ul className="mt-4 space-y-2 leading-relaxed text-soft">
            {page.testing.items.map((item) => (
              <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="limitations" title={labels.page.limitations} to={other.page.limitations}>
          <ul className="space-y-2 leading-relaxed text-soft">
            {page.limitations.map((item) => (
              <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        {page.attribution && (
          <Section id="source" title={labels.page.source} to={other.page.source}>
            <p className="max-w-2xl leading-relaxed text-soft">{page.attribution.text}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              {page.attribution.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="text-soft underline underline-offset-4 hover:text-fg">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {(project.demoUrl || project.codeUrl) && (
          <Section id="links" title={labels.page.links} to={other.page.links}>
            <ul className="space-y-2 font-mono text-sm">
              {project.demoUrl && (
                <li>
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-fg underline-offset-4 hover:underline">
                    {project.demoUrl.replace(/^https:\/\//, "")} ↗
                  </a>
                </li>
              )}
              {project.codeUrl && (
                <li>
                  <a href={project.codeUrl} target="_blank" rel="noreferrer" className="text-soft underline-offset-4 hover:text-fg hover:underline">
                    {project.codeUrl.replace(/^https:\/\//, "")} ↗
                  </a>
                </li>
              )}
            </ul>
          </Section>
        )}
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">{getContent(found.lang).footer}</div>
      </footer>
    </>
  );
}
