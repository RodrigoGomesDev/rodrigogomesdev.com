import Image from "next/image";
import Link from "next/link";
import type { Content, Locale } from "@/content";
import { KovLogo } from "./kov-logo";
import { Tags } from "./ui";

export const kovRepo = "https://github.com/RodrigoGomesDev/t3code";
export const kovHref = (lang: Locale) => `/${lang}/kov`;

/** Kov as the first card of the projects carousel, in the same shape as the other project cards. */
export function KovCard({ lang, k }: { lang: Locale; k: Content["kov"] }) {
  const page = kovHref(lang);
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_-20px_rgb(0_0_0/.8)] transition-colors hover:border-[#333]"
      style={{ "--project-accent": k.accent } as React.CSSProperties}
    >
      <Link href={page} tabIndex={-1} aria-hidden className="relative block aspect-[2/1] overflow-hidden border-b border-line bg-[#0B0917]">
        <Image
          src="/kov/overview.jpg"
          alt=""
          fill
          sizes="(min-width: 640px) 464px, 78vw"
          className="object-cover object-[50%_70%] transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 transition-opacity duration-500 group-data-back/slide:opacity-0 motion-reduce:transition-none sm:p-5">
        <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-(--project-accent)">{k.kicker}</p>
        <h3>
          <Link href={page} className="inline-block">
            <KovLogo title={k.title} className="text-2xl text-[#DCD5F6]" />
          </Link>
        </h3>
        <div className="mt-2 flex-1">
          <p className="line-clamp-6 text-sm leading-relaxed text-soft sm:line-clamp-3">{k.description}</p>
        </div>
        <div className="mt-4">
          <Tags items={k.stack} />
        </div>
        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-[13px] font-medium sm:gap-x-4 sm:text-sm">
          <Link href={page} className="text-fg underline-offset-4 hover:underline">
            {k.details} →
          </Link>
          <a href={kovRepo} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
            {k.code} ↗
          </a>
        </div>
      </div>
    </article>
  );
}
