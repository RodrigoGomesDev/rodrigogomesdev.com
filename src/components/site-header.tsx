import { getContent, type Locale } from "@/content";
import { getCommands } from "@/lib/commands";
import { CommandPalette } from "./command-palette";

const sections = ["experience", "projects", "skills", "education", "contact"] as const;

/** Sticky header shared by every page. Off the home page, section links point back to it. */
export function SiteHeader({ lang, home = true }: { lang: Locale; home?: boolean }) {
  const c = getContent(lang);
  const base = home ? "" : `/${lang}`;

  return (
    <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-6 px-5">
        <a href={home ? "#top" : `/${lang}`} className="font-semibold tracking-tight">
          Rodrigo Gomes
        </a>
        <nav className="hidden gap-6 text-sm text-muted md:flex">
          {sections.map((id) => (
            <a key={id} href={`${base}#${id}`} className="transition-colors hover:text-fg">
              {c.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CommandPalette commands={getCommands(lang)} strings={c.palette} home={`/${lang}`} />
          <a
            href={c.switchLanguage.href}
            hrefLang={c.switchLanguage.href.slice(1)}
            className="rounded-full border border-line px-3 py-1 text-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
          >
            {c.switchLanguage.label}
          </a>
        </div>
      </div>
    </header>
  );
}
