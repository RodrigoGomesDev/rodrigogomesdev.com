import Image from "next/image";
import { notFound } from "next/navigation";
import { cvFileName, cvHref, getContent, hasLocale, hobbyHref, links, mainProjects, projectHref, type Job, type Locale, type Project } from "@/content";
import { SiteHeader } from "@/components/site-header";
import { Scramble } from "@/components/scramble";
import { Timeline } from "@/components/timeline";
import { ActivityGraph } from "@/components/activity-graph";
import { Suspense } from "react";
import { ButtonLink, DownloadCv, Section, SmartLink, Tags } from "@/components/ui";
import { CubeStage } from "@/components/cube-scroll";
import { KovCard } from "@/components/kov-section";
import { ProjectCarousel } from "@/components/project-carousel";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);
  const o = getContent(lang === "pt" ? "en" : "pt");

  return (
    <>
      <SiteHeader lang={lang} />

      <main id="top" className="mx-auto max-w-4xl px-5">
        <section className="py-20 md:py-28">
          <p className="font-mono text-xs text-muted"><Scramble to={o.hero.role}>{c.hero.role}</Scramble></p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">Rodrigo Gomes</h1>
          <p className="mt-2 text-muted"><Scramble to={o.hero.location}>{c.hero.location}</Scramble></p>
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-soft">
            {c.hero.summary.map((p, i) => (
              <p key={p}>
                <Scramble to={o.hero.summary[i] ?? ""}>{p}</Scramble>
              </p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={links.email}
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              <Scramble to={o.hero.cta.email}>{c.hero.cta.email}</Scramble>
            </a>
            <ButtonLink href={links.linkedin}>{c.hero.cta.linkedin}</ButtonLink>
            <ButtonLink href={links.github}>{c.hero.cta.github}</ButtonLink>
            <DownloadCv href={cvHref(lang)} fileName={cvFileName(lang)}>
              <Scramble to={o.cv.download}>{c.cv.download}</Scramble>
            </DownloadCv>
          </div>
        </section>

        {/* Each Suspense boundary hydrates in its own task, keeping main-thread tasks short. */}
        <Suspense>
          <Section id="experience" title={c.experience.title} to={o.experience.title}>
            {c.experience.engagement && (
              <div className="-mt-4 mb-10 max-w-2xl">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-semibold">{c.experience.engagement.role}</p>
                  <p className="shrink-0 font-mono text-xs text-muted">{c.experience.engagement.period}</p>
                </div>
                <p className="mt-2 leading-relaxed text-soft">{c.experience.engagement.text}</p>
              </div>
            )}
            <Timeline>
              {c.experience.jobs.map((job) => (
                <JobItem key={job.company} job={job} />
              ))}
            </Timeline>
          </Section>
        </Suspense>

        <Suspense>
          <Section id="projects" title={c.projects.title} to={o.projects.title}>
            <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-soft">{c.projects.intro}</p>
            <ProjectCarousel
              labels={c.projects.carousel}
              slides={[
                { id: "kov", label: c.kov.title, node: <KovCard lang={lang} k={c.kov} /> },
                ...mainProjects(lang).map((project) => ({
                  id: project.slug,
                  label: project.name,
                  node: <ProjectCard lang={lang} project={project} labels={c.projects} />,
                })),
              ]}
            />
            <p className="mt-10 text-center">
              <SmartLink href={hobbyHref(lang)} className="font-mono text-[11px] text-muted/70 transition-colors hover:text-fg focus-visible:text-fg">
                {c.projects.hobby.link} →
              </SmartLink>
            </p>
          </Section>
        </Suspense>

        <Suspense>
          <ActivitySection lang={lang} title={c.activity.title} to={o.activity.title} strings={c.activity} />
        </Suspense>

        <Suspense>
          <Section id="skills" title={c.skills.title} to={o.skills.title}>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {c.skills.groups.map((group) => (
                <div key={group.name}>
                  <dt className="text-sm font-medium text-muted">{group.name}</dt>
                  <dd className="mt-1.5 leading-relaxed">{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </Suspense>

        <Suspense>
          <Section id="education" title={c.education.title} to={o.education.title}>
            <ul className="divide-y divide-line">
              {c.education.items.map((item) => (
                <li key={item.course} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-medium">{item.course}</p>
                    <p className="text-muted">{item.school}</p>
                  </div>
                  <p className="font-mono text-xs text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-sm font-medium text-muted">{c.education.languagesTitle}</h3>
            <p className="mt-1.5">{c.education.languages.join(" · ")}</p>
          </Section>
        </Suspense>

        <Suspense>
          <Section id="contact" title={c.contact.title} to={o.contact.title}>
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
              <div>
                <p className="max-w-xl text-lg leading-relaxed text-soft">{c.contact.note}</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-soft">{c.contact.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={links.email}
                    className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
                  >
                    rodrigogomessims@gmail.com
                  </a>
                  <ButtonLink href={links.linkedin}>{c.hero.cta.linkedin}</ButtonLink>
                  <DownloadCv href={cvHref(lang)} fileName={cvFileName(lang)}>
                    {c.cv.download}
                  </DownloadCv>
                </div>
              </div>
              <CubeStage label={c.cube.label} />
            </div>
          </Section>
        </Suspense>
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">
          {c.footer}
        </div>
      </footer>
    </>
  );
}

function JobItem({ job }: { job: Job }) {
  const initials = job.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <li data-job className="group/job grid grid-cols-[2.5rem_1fr] gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
      <div
        data-node
        className="relative size-10 overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-500 group-data-active/job:border-[#3a3a3a] sm:size-14 sm:rounded-xl"
      >
        {job.logo ? (
          <Image
            src={job.logo}
            alt={`${job.company} logo`}
            fill
            sizes="56px"
            className="object-cover opacity-80 grayscale transition-[filter,opacity] duration-500 group-data-active/job:opacity-100 group-data-active/job:grayscale-0 motion-reduce:transition-none [@media(hover:none)]:opacity-100 [@media(hover:none)]:grayscale-0"
          />
        ) : (
          <span className="flex size-full items-center justify-center font-semibold text-muted transition-colors duration-500 group-data-active/job:text-fg sm:text-lg">
            {initials}
          </span>
        )}
      </div>
      <div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-semibold">
            {job.role}
            <span className="text-muted"> · </span>
            {job.url ? (
              <a href={job.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                {job.company}
              </a>
            ) : (
              job.company
            )}
          </h3>
          <p className="shrink-0 font-mono text-xs text-muted">{job.period}</p>
        </div>
        <p className="mt-1 text-sm text-muted">{job.about}</p>
        <ul className="mt-4 space-y-2 leading-relaxed text-soft">
          {job.highlights.map((h) => (
            <li key={h} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <Tags items={job.stack} />
        </div>
      </div>
    </li>
  );
}

function ProjectCard({
  lang,
  project,
  labels,
}: {
  lang: Locale;
  project: Project;
  labels: { demo: string; code: string; details: string; wip: string };
}) {
  const page = project.page ? projectHref(lang, project.slug) : null;
  // a project still being built may have nowhere to go yet
  const main = page ?? project.demoUrl ?? project.codeUrl;

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_-20px_rgb(0_0_0/.8)] transition-colors hover:border-[#333]"
      style={project.accent ? ({ "--project-accent": project.accent } as React.CSSProperties) : undefined}
    >
      <div className="relative aspect-[2/1] overflow-hidden border-b border-line">
        <Image
          src={project.image ?? `/projects/${project.slug}.jpg`}
          alt=""
          fill
          sizes="(min-width: 640px) 464px, 78vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
        {main && <SmartLink href={main} tabIndex={-1} aria-hidden className="absolute inset-0" />}
        {project.wip && (
          <p className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full border border-[#f5b942]/40 bg-bg/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5b942]">
            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
            {labels.wip}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 transition-opacity duration-500 group-data-back/slide:opacity-0 motion-reduce:transition-none sm:p-5">
        {project.kicker && (
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-(--project-accent,var(--color-muted))">{project.kicker}</p>
        )}
        <h3 className="font-mono text-lg font-semibold">
          {main ? (
            <SmartLink href={main} className="hover:underline hover:underline-offset-4">
              {project.name}
            </SmartLink>
          ) : (
            project.name
          )}
        </h3>
        <div className="mt-2 flex-1">
          <p className="line-clamp-6 text-sm leading-relaxed text-soft sm:line-clamp-3">{project.description}</p>
        </div>
        <div className="mt-4">
          <Tags items={project.stack} />
        </div>
        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-[13px] font-medium sm:gap-x-4 sm:text-sm">
          {page && (
            <SmartLink href={page} className="text-fg underline-offset-4 hover:underline">
              {labels.details} →
            </SmartLink>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className={page ? "text-muted hover:text-fg" : "text-fg underline-offset-4 hover:underline"}>
              {project.demoLabel ?? labels.demo} ↗
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
              {labels.code} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

async function ActivitySection({
  lang,
  title,
  to,
  strings,
}: {
  lang: Locale;
  title: string;
  to: string;
  strings: Parameters<typeof ActivityGraph>[0]["strings"];
}) {
  const graph = await ActivityGraph({ lang, strings });
  if (!graph) return null;
  return (
    <Section id="activity" title={title} to={to}>
      {graph}
    </Section>
  );
}
