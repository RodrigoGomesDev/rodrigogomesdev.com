import type { Content, Project } from "@/content/types";

export type SceneProps = {
  project: Project;
  /** The project's own page. */
  href: string;
  labels: Pick<Content["projects"], "demo" | "code" | "details" | "hobby">;
};
