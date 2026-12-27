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
export type ProjectPage = PageBase & (WriteUp | { [K in keyof WriteUp]?: undefined });

type PageBase = {
  /** One-line summary shown under the title. */
  lead: string;
  /** Optional headline figures shown under the lead. */
  facts?: { value: string; label: string }[];
  what: string[];
  /** Optional pictures shown after the description: 16:9, or portrait screens on a hobby project. */
  gallery?: { src: string; caption: string }[];
  /** Credit for third-party data, shown in its own section. */
  attribution?: { text: string; links: { label: string; href: string }[] };
  /** Example queries for the embedded console (tinysql only). */
  examples?: { title: string; sql: string }[];
};

/** The engineering half of the page. Hobby projects leave it out. */
type WriteUp = {
  /** Sentence introducing the pipeline diagram. */
  howIntro: string;
  /** What enters the pipeline (left terminal) and an accessible description of the diagram. */
  diagram: {
    input: string;
    label: string;
    /** When set, the stages are drawn inside a dashed frame with this caption (e.g. a scheduled job). */
    frame?: string;
  };
  pipeline: { name: string; file: string; output: string; text: string }[];
  /** Optional file tree shown after the stages (e.g. the layout of a data lake). */
  layout?: { title: string; text: string; tree: string };
  decisions: { title: string; text: string }[];
  testing: { stats: { value: string; label: string }[]; text: string; items: string[] };
  limitations: string[];
};

export type Project = {
  name: string;
  slug: string;
  description: string;
  stack: string[];
  /** Left out while there is nothing to open yet. */
  demoUrl?: string;
  /** Replaces the default "Open demo" label, e.g. when the link is the project's own site. */
  demoLabel?: string;
  /** Other places the project lives, e.g. a mod's store page. */
  moreLinks?: { label: string; href: string }[];
  /** Left out when the repository is private. */
  codeUrl?: string;
  /** Short category label shown above the name on the card and the project page. */
  kicker?: string;
  /** Accent color for the kicker and project-page highlights; must keep 4.5:1 contrast on the dark background. */
  accent?: string;
  /** Drawn as a wide card spanning the whole Projects grid. */
  featured?: boolean;
  /** Card picture, when this language has its own; /projects/<slug>.jpg otherwise. */
  image?: string;
  /** Still being built: the card says so. */
  wip?: boolean;
  /** Made for fun: listed on /[lang]/hobby instead of the home page. */
  hobby?: boolean;
  /** Describes the lead picture on the hobby page. */
  coverCaption?: string;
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
  experience: {
    title: string;
    /** Umbrella engagement shown above the timeline (e.g. contract work). */
    engagement?: { role: string; period: string; text: string };
    jobs: Job[];
  };
  projects: {
    title: string;
    intro: string;
    demo: string;
    code: string;
    details: string;
    /** The mark on a project that is not finished. */
    wip: string;
    /** Carousel controls. */
    carousel: { label: string; prev: string; next: string; show: string };
    /** The page for projects made for fun, and the quiet link to it under the carousel. */
    hobby: {
      link: string;
      title: string;
      intro: string;
      back: string;
      all: string;
      /** Read out on the laptop screen, before the project's name. */
      open: string;
      /** Under the title, while the laptop is still shut. */
      scroll: string;
      /** The arrows beside the laptop. */
      prev: string;
      next: string;
      /** The card game's pack picker. */
      packs: { label: string; prev: string; next: string; play: string; pause: string; series: string; cards: string };
      /** The home app's theme picker: the same wall by day, by night and in pink. */
      walls: { label: string; dia: string; noite: string; rosa: string };
    };
    items: Project[];
    page: {
      back: string;
      what: string;
      how: string;
      decisions: string;
      testing: string;
      limitations: string;
      source: string;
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
  /** Screen reader text for the ASCII Rubik's cube beside the contact text. */
  cube: { label: string };
  kov: {
    title: string;
    kicker: string;
    /** Short text for the card on the home page. */
    description: string;
    stack: string[];
    /** Accent color; keeps 4.5:1 contrast on the dark background. */
    accent: string;
    details: string;
    code: string;
    page: {
      back: string;
      /** Headline under the logo, in Chakra Petch; its last word takes the accent. */
      tagline: string;
      lead: string;
      origin: string;
      shotsTitle: string;
      /** Description of the hero: the overview board's screens in perspective. */
      heroAlt: string;
      /** The app's screens (src/components/kov-boards), shown as tabs. */
      shots: { id: string; label: string; alt: string }[];
      builtTitle: string;
      features: { title: string; text: string }[];
      soonTitle: string;
      soon: { title: string; text: string }[];
      /** Boards of the identity guide (src/components/kov-boards). */
      identity: { title: string; text: string; boards: { id: string; label: string }[] };
      /** Labels of the lightbox the boards open in. */
      lightbox: { open: string; close: string; prev: string; next: string; zoom: string; hint: string; touchHint: string };
      /** Brand mockups (src/components/kov-boards). */
      mockups: { title: string; text: string; items: { id: string; label: string }[] };
    };
  };
  /** The 404 page. */
  notFound: { title: string; heading: string[]; text: string[]; back: string };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    items: { school: string; course: string; period: string }[];
    languagesTitle: string;
    languages: string[];
  };
  contact: {
    title: string;
    /** A personal note about the work, before the invitation. */
    note: string;
    text: string;
  };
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
    /** Section name for skills in the CV; ATS parsers look for "Habilidades" / "Skills". */
    skills: string;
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
