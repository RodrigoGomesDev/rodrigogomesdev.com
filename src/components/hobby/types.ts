import type { Content, Project } from "@/content/types";

export type SceneProps = {
  project: Project;
  labels: Pick<Content["projects"], "demo" | "code" | "hobby">;
};
