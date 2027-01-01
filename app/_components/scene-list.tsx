"use client";

import React from "react";
import { SceneView } from "./function-story";
import { STORIES } from "./function-stories";
import { SUITE_STORIES } from "./suite-stories";

const ALL = { ...STORIES, ...SUITE_STORIES } as Record<string, (typeof SUITE_STORIES)[string]>;

/** A function's screens, played down the page instead of in the home page's pop-up. */
export function SceneList({ fn, only }: { fn: string; only?: number[] }) {
  // No scroll container: the scenes play as they come into the window.
  const root = React.useRef<HTMLElement | null>(null);
  const all = ALL[fn] ?? [];
  const scenes = only ? only.map((i) => all[i]).filter(Boolean) : all;
  return (
    <div className="lm-story lm-pg-scenes">
      {scenes.map((scene, i) => (
        <SceneView key={scene.title} scene={scene} index={i} total={scenes.length} root={root} />
      ))}
    </div>
  );
}
