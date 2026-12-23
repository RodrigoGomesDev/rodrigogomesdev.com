"use client";

import Image from "next/image";
import { useState } from "react";
import { SmartLink } from "@/components/ui";
import { SceneLink } from "./transition";
import type { SceneProps } from "./types";

/** The app's three themes. Each one is a wall (scripts/toca-wall.mjs) and a set of screens taken with it. */
const WALLS = [
  { id: "dia", theme: "light" },
  { id: "noite", theme: "dark" },
  { id: "rosa", theme: "pink" },
] as const;
const PHONES = ["despensa", "hoje", "cardapio"] as const;

/** Toca's door, the app's own mark. */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path fill="currentColor" d="M12 15.4Q12 11.4 15.9 10.46L33 6.33Q34.3 6 34.3 7.4V56.6Q34.3 58 33.04 57.4L15.6 49.1Q12 47.4 12 43.4Z" />
      <path fill="currentColor" d="M38.8 12.9Q38.8 11.7 39.97 11.94L48.57 13.72Q51.9 14.4 51.9 17.8V45.9Q51.9 49.3 48.59 50.06L39.97 52.03Q38.8 52.3 38.8 51.1Z" />
    </svg>
  );
}

/** The wall the app sits on, with real glass over it: the text panel and the phones blur the window light behind them. */
export function TocaScene({ project, href, labels }: SceneProps) {
  const t = labels.hobby.walls;
  const [wall, setWall] = useState(0);
  const Title = href ? "h2" : "h1";
  const theme = WALLS[wall].theme;
  const shots = project.page?.gallery ?? [];
  const caption = (name: string) => shots.find((g) => g.src.endsWith(`/${theme}-${name}.webp`))?.caption ?? "";

  return (
    <section aria-labelledby="toca" data-wall={WALLS[wall].id} className="toca-scene relative isolate flex flex-col overflow-hidden md:min-h-[580px] lg:min-h-[clamp(580px,calc(100svh-14rem),900px)]">
      {WALLS.map((w, i) => (
        <Image
          key={w.id}
          src={`/hobby/toca-${w.id}.webp`}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`-z-10 object-cover object-[70%_50%] transition-opacity duration-700 motion-reduce:transition-none ${i === wall ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="mx-auto flex w-full max-w-5xl grow flex-col items-center justify-center gap-10 px-5 py-10 md:flex-row md:justify-between md:gap-6">
        <div className="toca-glass w-full max-w-md rounded-[2rem] p-6 md:p-8">
          <Title id="toca" className="flex items-center gap-3 text-4xl font-semibold tracking-tight">
            <Mark className="h-11 w-11" />
            {project.name}
          </Title>
          <p className="mt-4 text-lg leading-snug">{project.page?.lead}</p>

          <div role="radiogroup" aria-label={t.label} className="toca-track relative mt-6 grid h-11 grid-cols-3 rounded-full p-1">
            <span aria-hidden className="toca-thumb absolute top-1 bottom-1 rounded-full transition-[left] duration-300 motion-reduce:transition-none" style={{ left: `calc(${wall * 33.333}% + 0.25rem)`, width: "calc(33.333% - 0.5rem)" }} />
            {WALLS.map((w, i) => (
              <button key={w.id} type="button" role="radio" aria-checked={i === wall} onClick={() => setWall(i)} className="relative cursor-pointer rounded-full text-sm font-semibold">
                {t[w.id]}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
            <SmartLink href={project.demoUrl} className="toca-drop rounded-full px-5 py-3 font-semibold">
              {project.demoLabel ?? labels.demo}
            </SmartLink>
            {[...(href ? [{ label: labels.details, href }] : []), ...(project.moreLinks ?? [])].map((l) => (
              <SceneLink key={l.href} href={l.href} details={href} slug={project.slug} className="py-1 underline decoration-[#f0a12c] decoration-2 underline-offset-[6px]">
                {l.label}
              </SceneLink>
            ))}
          </div>
        </div>

        <div className="relative flex shrink-0 items-end justify-center">
          {PHONES.map((name, i) => (
            <div key={name} className={`toca-phone relative shrink-0 rounded-[2.4rem] p-[7px] ${i === 1 ? "z-10 w-[min(46vw,230px)]" : `w-[min(36vw,180px)] ${i === 0 ? "-mr-10 -rotate-6" : "-ml-10 rotate-6"} mb-6`}`}>
              <div className="relative aspect-[780/1691] overflow-hidden rounded-[2rem]">
                {WALLS.map((w) => (
                  <Image
                    key={w.id}
                    src={`/projects/toca/${w.theme}-${name}.webp`}
                    alt={w.theme === theme ? caption(name) : ""}
                    fill
                    sizes="230px"
                    className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${w.theme === theme ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
