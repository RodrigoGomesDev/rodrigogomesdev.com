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
