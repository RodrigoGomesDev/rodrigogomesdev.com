import Image from "next/image";
import { notFound } from "next/navigation";
import { getContent, hasLocale, links, type Job, type Project } from "@/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);

  const nav = [
    { id: "experience", label: c.nav.experience },
    { id: "projects", label: c.nav.projects },
    { id: "skills", label: c.nav.skills },
    { id: "education", label: c.nav.education },
    { id: "contact", label: c.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-6 px-5">
          <a href="#top" className="font-semibold tracking-tight">
            Rodrigo Gomes
          </a>
          <nav className="hidden gap-6 text-sm text-muted md:flex">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="transition-colors hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={c.switchLanguage.href}
            hrefLang={c.switchLanguage.href.slice(1)}
            className="rounded-full border border-line px-3 py-1 text-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
          >
            {c.switchLanguage.label}
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-5">
        <section className="py-20 md:py-28">
          <p className="font-mono text-xs text-muted">{c.hero.role}</p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">Rodrigo Gomes</h1>
          <p className="mt-2 text-muted">{c.hero.location}</p>
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-soft">
            {c.hero.summary.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={links.email}
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              {c.hero.cta.email}
            </a>
            <ButtonLink href={links.linkedin}>{c.hero.cta.linkedin}</ButtonLink>
            <ButtonLink href={links.github}>{c.hero.cta.github}</ButtonLink>
          </div>
        </section>

        <Section id="experience" title={c.experience.title}>
          <ol className="space-y-12">
            {c.experience.jobs.map((job) => (
              <JobItem key={job.company} job={job} />
            ))}
          </ol>
        </Section>

        <Section id="projects" title={c.projects.title}>
          <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-soft">{c.projects.intro}</p>
          <ul className={`grid gap-6 ${c.projects.items.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {c.projects.items.map((project) => (
              <ProjectCard key={project.slug} project={project} demo={c.projects.demo} code={c.projects.code} />
            ))}
          </ul>
        </Section>

        <Section id="skills" title={c.skills.title}>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {c.skills.groups.map((group) => (
              <div key={group.name}>
                <dt className="text-sm font-medium text-muted">{group.name}</dt>
                <dd className="mt-1.5 leading-relaxed">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title={c.education.title}>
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

        <Section id="contact" title={c.contact.title}>
          <p className="max-w-xl text-lg leading-relaxed text-soft">{c.contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={links.email}
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              rodrigogomessims@gmail.com
            </a>
            <ButtonLink href={links.linkedin}>{c.hero.cta.linkedin}</ButtonLink>
          </div>
        </Section>
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">
          {c.footer}
        </div>
      </footer>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-16">
      <h2 className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-[#333]">{"//"}</span> {title}
      </h2>
      {children}
    </section>
  );
}

function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg/40"
    >
      {children}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-soft">
          {item}
        </li>
      ))}
    </ul>
  );
}

function JobItem({ job }: { job: Job }) {
  const initials = job.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <li className="grid gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
      <div className="relative size-14 overflow-hidden rounded-xl border border-line bg-surface">
        {job.logo ? (
          <Image src={job.logo} alt={`${job.company} logo`} fill sizes="56px" className="object-cover" />
        ) : (
          <span className="flex size-full items-center justify-center text-lg font-semibold text-muted">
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

function ProjectCard({ project, demo, code }: { project: Project; demo: string; code: string }) {
  const demoUrl = `https://rodrigogomesdev.github.io/${project.slug}/`;
  const codeUrl = `${links.github}/${project.slug}`;

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm transition-colors hover:border-[#333]">
      <a href={demoUrl} target="_blank" rel="noreferrer" className="relative block aspect-[16/10] overflow-hidden border-b border-line">
        <Image
          src={`/projects/${project.slug}.jpg`}
          alt={`${project.name} screenshot`}
          fill
          sizes="(min-width: 640px) 430px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-mono text-lg font-semibold">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-soft">{project.description}</p>
        <div className="mt-4">
          <Tags items={project.stack} />
        </div>
        <div className="mt-5 flex gap-4 text-sm font-medium">
          <a href={demoUrl} target="_blank" rel="noreferrer" className="text-fg underline-offset-4 hover:underline">
            {demo} ↗
          </a>
          <a href={codeUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
            {code} ↗
          </a>
        </div>
      </div>
    </li>
  );
}
