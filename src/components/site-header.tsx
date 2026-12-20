import { getContent, type Locale } from "@/content";
import { getCommands } from "@/lib/commands";
import { CommandPalette } from "./command-palette";
import { LanguageSwitch } from "./language-switch";
import { Scramble } from "./scramble";

const sections = ["experience", "projects", "kov", "skills", "education", "contact"] as const;

/** Sticky header shared by every page. Off the home page, section links point back to it. */
export function SiteHeader({ lang, home = true, switchHref }: { lang: Locale; home?: boolean; switchHref?: string }) {
  const c = getContent(lang);
  const otherLang: Locale = lang === "pt" ? "en" : "pt";
  const other = getContent(otherLang);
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
              <Scramble to={other.nav[id]}>{c.nav[id]}</Scramble>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CommandPalette commands={getCommands(lang)} strings={c.palette} home={`/${lang}`} />
          <LanguageSwitch href={switchHref ?? c.switchLanguage.href} lang={otherLang === "pt" ? "pt-BR" : "en"}>
            <Scramble to={other.switchLanguage.label}>{c.switchLanguage.label}</Scramble>
          </LanguageSwitch>        </div>
      </div>
    </header>
  );
}
