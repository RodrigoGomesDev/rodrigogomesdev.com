import Image from "next/image";
import { SmartLink } from "@/components/ui";
import type { SceneProps } from "./types";

const CARDS = [1, 2, 3, 4, 5, 6, 7, 8];

/** The game's own table: a pack with its cards fanned out behind it. */
export function PonyScene({ project, href, labels }: SceneProps) {
  return (
    <section aria-labelledby="pony-tcg" className="pony-scene relative isolate overflow-hidden text-[#2b1a5e]">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 pb-12 pt-6 md:grid md:min-h-[600px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-2 md:py-10">
        <div className="order-2 md:order-1">
          <h2 id="pony-tcg" className="font-[family-name:var(--font-fredoka)] text-5xl font-semibold leading-[0.95] tracking-tight md:text-[3.5rem]">
            {project.name}
          </h2>
          <p className="mt-5 text-lg leading-snug">{project.page?.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 font-[family-name:var(--font-fredoka)] font-medium">
            <SmartLink href={project.demoUrl} className="rounded-full bg-[#c2257a] px-8 py-3 text-lg text-white shadow-[0_4px_0_#8a1455] transition-transform hover:-translate-y-0.5 active:translate-y-0.5">
              {project.demoLabel ?? labels.demo}
            </SmartLink>
            <SmartLink href={href} className="py-1 underline decoration-[#c2257a] decoration-2 underline-offset-[6px]">
              {labels.details}
            </SmartLink>
          </div>
          <p className="mt-8 max-w-sm text-xs leading-relaxed text-[#4d3d80]">{project.page?.attribution?.text}</p>
        </div>

        <div role="img" aria-label={project.coverCaption} className="pony-fan order-1 md:order-2">
          {CARDS.map((n, i) => (
            <Image key={n} src={`/hobby/pony-card-${n}.webp`} alt="" width={440} height={616} sizes="(min-width: 768px) 190px, 26vw" className="pony-card" style={{ "--i": i } as React.CSSProperties} />
          ))}
          <Image src="/hobby/pony-pack.webp" alt="" width={704} height={1232} sizes="(min-width: 768px) 240px, 34vw" className="pony-pack" />
        </div>
      </div>
    </section>
  );
}
