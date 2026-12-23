import Image from "next/image";
import Link from "next/link";
import { getContent, hobbyHref, projectHref, type Locale } from "@/content";
import type { Project } from "@/content/types";
import { Scramble } from "@/components/scramble";
import { SiteHeader } from "@/components/site-header";
import { HobbyScene } from "./scenes";

/** Page of a project made for fun: its scene, what it is, and its screens. No engineering write-up. */
export function HobbyProject({
  lang,
  project,
}: {
  lang: Locale;
  project: Project;
}) {
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const c = getContent(lang);
  const labels = c.projects;
  const page = project.page!;
  // Portrait captures of the app; other pictures are already in the scene.
  const screens = page.gallery?.filter((g) => g.src.endsWith(".webp")) ?? [];

  return (
    <>
      <SiteHeader
        lang={lang}
        home={false}
        switchHref={projectHref(otherLang, project.slug)}
      />

      <main className={`hobby-page hobby-${project.slug}`}>
        <div className="bg-bg">
          <div className="mx-auto max-w-4xl px-5 py-5">
            <Link
              href={hobbyHref(lang)}
              className="font-mono text-xs text-muted transition-colors hover:text-fg"
            >
              ←{" "}
              <Scramble to={getContent(otherLang).projects.hobby.all}>
                {labels.hobby.all}
              </Scramble>
            </Link>
          </div>
        </div>

        <div className="grid">
          <HobbyScene project={project} labels={labels} />
        </div>

        <div className="hobby-body relative isolate">
          <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
            {page.facts && (
              <dl className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
                {page.facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex flex-col-reverse justify-end"
                  >
                    <dt className="mt-2 text-sm leading-snug">{f.label}</dt>
                    <dd className="hobby-figure text-4xl font-semibold leading-none md:text-5xl">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-14 grid gap-x-12 gap-y-6 text-lg leading-relaxed md:grid-cols-2">
              {page.what.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {screens.length > 0 && (
            <ul className="hobby-screens mx-auto flex max-w-6xl snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:grid md:grid-cols-4 md:gap-x-7 md:gap-y-12 md:overflow-visible">
              {screens.map((g) => (
                <li
                  key={g.src}
                  className="w-[68vw] max-w-72 shrink-0 snap-center md:w-auto md:max-w-none"
                >
                  <figure>
                    <Image
                      src={g.src}
                      alt=""
                      width={780}
                      height={1691}
                      unoptimized
                      className="hobby-screen h-auto w-full rounded-[1.75rem]"
                    />
                    <figcaption className="mt-4 text-center text-sm font-medium leading-snug">
                      {g.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}

          {page.attribution && (
            <div className="mx-auto max-w-4xl px-5 pb-14 pt-10 text-sm leading-relaxed">
              <p className="max-w-2xl">{page.attribution.text}</p>
              <p className="mt-2 flex flex-wrap gap-x-5">
                {page.attribution.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1 underline underline-offset-4"
                  >
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          )}
        </div>
      </main>

      <footer>
        <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted">
          {c.footer}
        </div>
      </footer>
    </>
  );
}
