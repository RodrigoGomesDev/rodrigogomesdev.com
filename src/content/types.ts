export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Job = {
  company: string;
  url?: string;
  logo?: string;
  about: string;
  role: string;
  period: string;
  highlights: string[];
  stack: string[];
};

export type Project = {
  name: string;
  description: string;
  image: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export type Content = {
  meta: { title: string; description: string };
  nav: { experience: string; projects: string; skills: string; education: string; contact: string };
  switchLanguage: { label: string; href: string };
  hero: {
    role: string;
    location: string;
    summary: string[];
    cta: { email: string; linkedin: string; github: string };
  };
  experience: { title: string; jobs: Job[] };
  projects: { title: string; more: string; items: Project[] };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    items: { school: string; course: string; period: string }[];
    languagesTitle: string;
    languages: string[];
  };
  contact: { title: string; text: string };
  footer: string;
};
