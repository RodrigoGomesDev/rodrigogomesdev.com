import Image from "next/image";
import Link from "next/link";
import type { Content, Locale } from "@/content";
import { KovLogo } from "./kov-logo";
import { Section, Tags } from "./ui";

export const kovRepo = "https://github.com/RodrigoGomesDev/t3code";
export const kovHref = (lang: Locale) => `/${lang}/kov`;

/** Kov on the home page: a wide banner card in the same style as the featured project. */
export function KovSection({ lang, k, to }: { lang: Locale; k: Content["kov"]; to: string }) {
  const page = kovHref(lang);
  return (
    <Section id="kov" title={k.title} to={to}>
      <article
        className="group overflow-hidden rounded-2xl border border-line bg-surface/80 backdrop-blur-sm transition-colors hover:border-[#333]"
        style={{ "--project-accent": k.accent } as React.CSSProperties}
      >
        <Link href={page} tabIndex={-1} aria-hidden className="relative block aspect-[2/1] overflow-hidden border-b border-line bg-[#0B0917]">
          <Image
            src="/kov/overview.jpg"
            alt=""
            fill
            sizes="(min-width: 896px) 856px, 100vw"
            className="object-cover object-[50%_70%] transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </Link>
        <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-10 md:p-7">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-(--project-accent)">{k.kicker}</p>
            <h3>
              <Link href={page} className="inline-block">
                <KovLogo title={k.title} className="text-3xl text-[#DCD5F6]" />
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-soft">{k.description}</p>
          </div>
          <div className="flex flex-col justify-between gap-5">
            <Tags items={k.stack} />
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link href={page} className="text-fg underline-offset-4 hover:underline">
                {k.details} →
              </Link>
              <a href={kovRepo} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
                {k.code} ↗
              </a>
            </div>
          </div>
        </div>
      </article>
    </Section>
  );
}
