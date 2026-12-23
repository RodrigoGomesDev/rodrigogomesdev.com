import type { Content, Project } from "@/content/types";

export type SceneProps = {
  project: Project;
  /** Link to the project's own page; left out when the scene is already on it. */
  href?: string;
  labels: Pick<Content["projects"], "demo" | "code" | "details" | "hobby">;
};
