import { cvFileName, cvHref, getContent, links, mainProjects, projectHref, type Locale } from "@/content";

export type CommandGroup = "navigate" | "projects" | "actions";

export type CommandAction =
  | { type: "section"; id: string }
  | { type: "link"; href: string; external?: boolean }
  | { type: "copy"; text: string }
  | { type: "download"; href: string; fileName: string };

export type Command = {
  id: string;
  group: CommandGroup;
  label: string;
  /** Extra words the filter matches on but that are not shown. */
  keywords?: string;
  action: CommandAction;
};

/** Every command of the ⌘K palette for one locale. Plain data, so it can cross the server/client boundary. */
export function getCommands(lang: Locale): Command[] {
  const c = getContent(lang);
  const p = c.palette;
  const sections = ["experience", "projects", "skills", "education", "contact"] as const;
  const email = links.email.replace(/^mailto:/, "");

  return [
    ...sections.map((id): Command => ({
      id: `go-${id}`,
      group: "navigate",
      label: `${p.goTo} ${c.nav[id]}`,
      action: { type: "section", id },
    })),
    {
      id: "project-kov",
      group: "projects",
      label: `${p.openProject} ${c.kov.title}`,
      keywords: c.kov.stack.join(" "),
      action: { type: "link", href: `/${lang}/kov` },
    },
    ...mainProjects(lang).map((project): Command => ({
      id: `project-${project.slug}`,
      group: "projects",
      label: `${p.openProject} ${project.name}`,
      keywords: project.stack.join(" "),
      action: project.page
        ? { type: "link", href: projectHref(lang, project.slug) }
        : project.demoUrl || project.codeUrl
          ? { type: "link", href: (project.demoUrl ?? project.codeUrl)!, external: true }
          : { type: "section", id: "projects" },
    })),
    { id: "copy-email", group: "actions", label: p.copyEmail, keywords: email, action: { type: "copy", text: email } },
    {
      id: "cv",
      group: "actions",
      label: p.downloadCv,
      keywords: "cv resume currículo pdf",
      action: { type: "download", href: cvHref(lang), fileName: cvFileName(lang) },
    },
    { id: "linkedin", group: "actions", label: p.openLinkedin, action: { type: "link", href: links.linkedin, external: true } },
    { id: "github", group: "actions", label: p.openGithub, action: { type: "link", href: links.github, external: true } },
    {
      id: "language",
      group: "actions",
      label: p.switchLanguage,
      keywords: "language idioma english português pt en",
      action: { type: "link", href: c.switchLanguage.href },
    },
  ];
}
