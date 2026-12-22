import { en } from "./en";
import { pt } from "./pt";
import type { Content, Locale } from "./types";

export * from "./types";

const content: Record<Locale, Content> = { pt, en };

export function getContent(locale: Locale): Content {
  return content[locale];
}

export const links = {
  email: "mailto:rodrigogomessims@gmail.com",
  linkedin: "https://www.linkedin.com/in/rodrigogomesdev/",
  github: "https://github.com/RodrigoGomesDev",
};

export const siteUrl = "https://rodrigogomesdev-com.vercel.app";

export function projectHref(lang: Locale, slug: string): string {
  return `/${lang}/projects/${slug}`;
}

export function hobbyHref(lang: Locale): string {
  return `/${lang}/hobby`;
}

/** The projects shown on the home page and in the command palette. */
export function mainProjects(lang: Locale) {
  return getContent(lang).projects.items.filter((p) => !p.hobby);
}

export function hobbyProjects(lang: Locale) {
  return getContent(lang).projects.items.filter((p) => p.hobby);
}

/** Released projects that have their own page. */
export function projectsWithPages(lang: Locale) {
  return getContent(lang).projects.items.filter((p) => p.page);
}

export function cvHref(lang: Locale): string {
  return `/${lang}/cv.pdf`;
}

export function cvFileName(lang: Locale): string {
  return `Rodrigo-Gomes-CV-${lang}.pdf`;
}
