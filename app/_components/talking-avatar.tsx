"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { AVATAR } from "./avatar-art";
import { useReducedMotion } from "./use-reduced-motion";

type Mouth = "rest" | "closed" | "mid" | "open";
const SPEECH: Mouth[] = ["mid", "open", "closed", "mid", "open", "mid", "closed"];

/**
 * The HRMS assistant's face, the same layered artwork the app uses. The eyes
 * blink on their own; while `talking`, the mouth steps through its frames the
 * way the app's lip-sync does, just without the audio.
 */
export function TalkingAvatar({ talking, className }: { talking: boolean; className?: string }) {
  const reduced = useReducedMotion();
  const [eyes, setEyes] = React.useState<"open" | "closed">("open");
  const [mouth, setMouth] = React.useState<Mouth>("rest");

  React.useEffect(() => {
    if (reduced) return;
    let t: ReturnType<typeof setTimeout>;
    const blink = () => {
      setEyes("closed");
      t = setTimeout(() => {
        setEyes("open");
        t = setTimeout(blink, 2600 + Math.random() * 2400);
      }, 140);
    };
    t = setTimeout(blink, 1800);
    return () => clearTimeout(t);
  }, [reduced]);

  React.useEffect(() => {
    if (!talking || reduced) {
      setMouth("rest");
      return;
    }
    let i = 0;
    const id = setInterval(() => setMouth(SPEECH[i++ % SPEECH.length]), 115);
    return () => clearInterval(id);
  }, [talking, reduced]);

  return (
    <div className={cn("lm-avatar", className)} data-eyes={eyes} data-mouth={mouth} aria-hidden>
      <svg viewBox={AVATAR.viewBox} dangerouslySetInnerHTML={{ __html: AVATAR.markup }} />
    </div>
  );
}
