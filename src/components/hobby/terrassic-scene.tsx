"use client";

import Image from "next/image";
import { useState } from "react";
import { SmartLink } from "@/components/ui";
import wordmark from "../../../public/hobby/terrassic-wordmark.webp";
import type { SceneProps } from "./types";

const SHOTS = ["cover", "herd", "nest", "beach"] as const;

/** The mod's own renders fill the screen; the small ones swap the big one. */
export function TerrassicScene({ project, href, labels }: SceneProps) {
  const [shot, setShot] = useState(0);
  const captions = [
    project.coverCaption ?? "",
    ...(project.page?.gallery ?? []).map((g) => g.caption),
  ];

  return (
    <section
      aria-labelledby="terrassic"
      className="relative isolate flex flex-col overflow-hidden bg-[#1c1d1c] md:min-h-[580px] lg:min-h-[clamp(580px,calc(100svh-14rem),900px)] md:justify-end"
    >
      <div className="relative min-h-[75vw] grow md:absolute md:inset-x-0 md:top-0 md:bottom-36 md:min-h-0">
        {SHOTS.map((name, i) => (
          <Image
            key={name}
            src={`/hobby/terrassic-${name}.jpg`}
            alt={i === shot ? captions[i] : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${i === shot ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto -mt-10 w-full max-w-4xl px-5 md:mt-0">
        <h2 id="terrassic">
          <Image
            src={wordmark}
            alt={project.name}
            sizes="(min-width: 768px) 460px, 80vw"
            className="h-auto w-[min(80vw,460px)] [image-rendering:pixelated]"
          />
        </h2>
      </div>

      <div className="terrassic-ground relative">
        <div className="relative mx-auto flex max-w-4xl flex-col gap-8 px-5 pt-10 pb-10 md:flex-row md:justify-between">
          <div className="max-w-md">
            <p className="text-lg leading-snug text-[#f1ead9]">
              {project.page?.lead}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium text-[#f1ead9]">
              <SmartLink
                href={project.demoUrl}
                className="bg-[#E0A13C] px-5 py-3 font-semibold text-[#1c1406] transition-colors hover:bg-[#f0b655]"
              >
                {project.demoLabel ?? labels.demo}
              </SmartLink>
              {[
                { label: labels.details, href },
                ...(project.moreLinks ?? []),
                ...(project.codeUrl
                  ? [{ label: labels.code, href: project.codeUrl }]
                  : []),
              ].map((l) => (
                <SmartLink
                  key={l.href}
                  href={l.href}
                  className="py-1 underline decoration-[#E0A13C] decoration-2 underline-offset-[6px] hover:text-white"
                >
                  {l.label}
                </SmartLink>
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
                  <Image
                    src={`/hobby/terrassic-${name}.jpg`}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
            <p
              aria-live="polite"
              className="mt-3 min-h-10 text-sm text-[#d5cdb9]"
            >
              {captions[shot]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
