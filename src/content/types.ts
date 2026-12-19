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

/** Long-form content for a project's own page (/[lang]/projects/[slug]). */
export type ProjectPage = {
  /** One-line summary shown under the title. */
  lead: string;
  what: string[];
  /** Sentence introducing the pipeline diagram. */
  howIntro: string;
  /** What enters the pipeline (left terminal) and an accessible description of the diagram. */
  diagram: { input: string; label: string };
  pipeline: { name: string; file: string; output: string; text: string }[];
  decisions: { title: string; text: string }[];
  testing: { stats: { value: string; label: string }[]; text: string; items: string[] };
  limitations: string[];
  /** Example queries for the embedded console (tinysql only). */
  examples?: { title: string; sql: string }[];
};

export type Project = {
  name: string;
  slug: string;
  description: string;
  stack: string[];
  demoUrl: string;
  codeUrl: string;
  page?: ProjectPage;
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
  projects: {
    title: string;
    intro: string;
    demo: string;
    code: string;
    details: string;
    items: Project[];
    page: {
      back: string;
      what: string;
      how: string;
      decisions: string;
      testing: string;
      limitations: string;
      links: string;
      console: {
        title: string;
        intro: string;
        editorLabel: string;
        run: string;
        running: string;
        load: string;
        loading: string;
        tables: string;
        row: string;
        rows: string;
        truncated: string;
        errors: { syntax: string; semantic: string; runtime: string; csv: string };
        at: string;
        empty: string;
      };
    };
  };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    items: { school: string; course: string; period: string }[];
    languagesTitle: string;
    languages: string[];
  };
  contact: { title: string; text: string };
  footer: string;
  activity: {
    title: string;
    summary: string;
    none: string;
    one: string;
    many: string;
    less: string;
    more: string;
    source: string;
  };
  cv: {
    download: string;
    summary: string;
    portfolio: string;
    stack: string;
  };
  palette: {
    open: string;
    title: string;
    placeholder: string;
    empty: string;
    groups: { navigate: string; projects: string; actions: string };
    goTo: string;
    openProject: string;
    copyEmail: string;
    copied: string;
    openLinkedin: string;
    openGithub: string;
    switchLanguage: string;
    downloadCv: string;
    keys: { move: string; run: string; close: string };
  };
};
