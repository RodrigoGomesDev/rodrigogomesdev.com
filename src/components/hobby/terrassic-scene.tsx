"use client";

import Image from "next/image";
import { useState } from "react";
import { SmartLink } from "@/components/ui";
import { SceneLink } from "./transition";
import wordmark from "../../../public/hobby/terrassic-wordmark.webp";
import type { SceneProps } from "./types";

const SHOTS = ["cover", "herd", "nest", "beach"] as const;

/** The mod's own renders fill the screen; the small ones swap the big one. */
export function TerrassicScene({ project, href, labels }: SceneProps) {
  const [shot, setShot] = useState(0);
  const Title = href ? "h2" : "h1";
  const captions = [project.coverCaption ?? "", ...(project.page?.gallery ?? []).map((g) => g.caption)];

  return (
    <section aria-labelledby="terrassic" className="relative isolate overflow-hidden bg-[#10150c] flex flex-col md:min-h-[580px] lg:min-h-[clamp(580px,calc(100svh-14rem),900px)]">
      <div className="relative min-h-[75vw] grow md:absolute md:inset-0 md:min-h-0">
        {SHOTS.map((name, i) => (
          <Image
            key={name}
            src={`/hobby/terrassic-${name}.jpg`}
            alt={i === shot ? captions[i] : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-[68%_50%] transition-opacity md:object-center duration-500 motion-reduce:transition-none ${i === shot ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div aria-hidden className="terrassic-print absolute inset-0" />
      </div>
      <div aria-hidden className="terrassic-paper absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 pb-10 md:grow md:flex-row md:items-end md:justify-between md:pb-10">
        <div className="-mt-10 max-w-md md:mt-0">
          <Title id="terrassic">
            <Image src={wordmark} alt={project.name} sizes="(min-width: 768px) 460px, 80vw" className="h-auto w-[min(80vw,460px)] [image-rendering:pixelated]" />
          </Title>
          <p className="mt-5 text-lg leading-snug text-[#f1ead9]">{project.page?.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium text-[#f1ead9]">
            <SmartLink href={project.demoUrl} className="bg-[#E0A13C] px-5 py-3 font-semibold text-[#1c1406] transition-colors hover:bg-[#f0b655]">
              {project.demoLabel ?? labels.demo}
            </SmartLink>
            {[...(href ? [{ label: labels.details, href }] : []), ...(project.moreLinks ?? []), ...(project.codeUrl ? [{ label: labels.code, href: project.codeUrl }] : [])].map((l) => (
              <SceneLink key={l.href} href={l.href} details={href} slug={project.slug} className="py-1 underline decoration-[#E0A13C] decoration-2 underline-offset-[6px] hover:text-white">
                {l.label}
              </SceneLink>
            ))}
          </div>
        </div>

        <div className="md:w-[340px] md:shrink-0">
          <div className="grid grid-cols-4 gap-2">
            {SHOTS.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-label={captions[i]}
                aria-pressed={i === shot}
                onClick={() => setShot(i)}
                className={`relative aspect-[4/3] cursor-pointer overflow-hidden outline-2 outline-offset-2 transition-opacity focus-visible:outline-white ${i === shot ? "outline-[#E0A13C]" : "opacity-70 outline-transparent hover:opacity-100"}`}
              >
                <Image src={`/hobby/terrassic-${name}.jpg`} alt="" fill sizes="100px" className="object-cover" />
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 min-h-10 text-sm text-[#d5cdb9]">
            {captions[shot]}
          </p>
        </div>
      </div>
    </section>
  );
}
