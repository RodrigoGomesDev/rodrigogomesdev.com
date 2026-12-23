import { PonyScene } from "./pony-scene";
import { TerrassicScene } from "./terrassic-scene";
import type { SceneProps } from "./types";

const scenes: Record<string, React.ComponentType<SceneProps>> = { terrassic: TerrassicScene, "pony-tcg": PonyScene };

/** Each hobby project gets a scene drawn from its own world, on the hobby page and on top of its own page. */
export function HobbyScene(props: SceneProps) {
  const Scene = scenes[props.project.slug];
  if (!Scene) throw new Error(`No hobby scene for ${props.project.slug}`);
  return <Scene {...props} />;
}
