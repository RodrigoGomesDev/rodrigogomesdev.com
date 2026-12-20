import type { Content } from "@/content";
import { KovMark } from "./kov-logo";

type Strings = Content["notFound"];

/*
 * Kov's pterodactyl floating over its shadow, beside the 404. The page has no route of its own,
 * so it carries both languages and shows the one of the page it was served in (<html lang>).
 */
export function NotFoundView({ pt, en }: { pt: Strings; en: Strings }) {
  return (
    <main className="fixed inset-0 z-40 flex items-center justify-center overflow-auto bg-[#DCD5F6] px-6 py-12 text-[#0B0917]">
      <div className="flex flex-col items-center gap-12 sm:flex-row sm:gap-20">
        <div className="flex w-56 flex-col items-center sm:w-72" aria-hidden>
          <KovMark className="ptero-float w-full" />
          <div className="ptero-shadow mt-8 h-4 w-40 rounded-[50%] bg-[#0B0917] sm:h-5 sm:w-48" />
        </div>
        <div className="max-w-sm">
          <h1 className="font-brand text-8xl leading-none font-bold tracking-tight sm:text-9xl">404</h1>
          <Text s={pt} home="/pt" lang="pt-BR" className="[html[lang^=en]_&]:hidden" />
          <Text s={en} home="/en" lang="en" className="hidden [html[lang^=en]_&]:block" />
        </div>
      </div>
    </main>
  );
}

function Text({ s, home, lang, className }: { s: Strings; home: string; lang: string; className: string }) {
  return (
    <div lang={lang} className={className}>
      <p className="mt-8 text-2xl leading-snug font-light sm:text-3xl">
        {s.heading.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <p className="mt-6 text-base leading-relaxed font-light text-[#2A2440]">
        {s.text.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <a
        href={home}
        className="mt-8 inline-block font-mono text-xs text-[#2A2440] underline decoration-[#0B0917]/30 underline-offset-4 transition-colors hover:text-[#7E36B8] hover:decoration-current"
      >
        {"<"} {s.back}
      </a>
    </div>
  );
}
