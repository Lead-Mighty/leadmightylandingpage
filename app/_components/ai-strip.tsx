"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { ImportDemo, ReceiptDemo, VoiceTaskDemo } from "./ai-demos";
import { SwipeRow } from "./swipe-row";
import { TalkingAvatar } from "./talking-avatar";
import { AI_FEATURES } from "./site-data";
import { useReducedMotion } from "./use-reduced-motion";

const DEMOS = { receipt: ReceiptDemo, "voice-task": VoiceTaskDemo, import: ImportDemo } as const;
const LOOP_MS = 7000;

/** The HRMS's AI, one card per feature, each replaying while it's on screen. */
export function AiStrip() {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [round, setRound] = React.useState(0);
  const [seen, setSeen] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!seen || reduced) return;
    const id = setInterval(() => setRound((r) => r + 1), LOOP_MS);
    return () => clearInterval(id);
  }, [seen, reduced]);

  return (
    <div ref={ref} className="mt-10 md:mt-14">
      <p className="lm-eyebrow flex items-center gap-2" style={{ color: "var(--violet)" }}>
        <Sparkles className="h-3.5 w-3.5" /> AI, built into the HRMS
      </p>
      <SwipeRow as="ul" label="AI features" className="mt-5 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {AI_FEATURES.map((f, i) => {
          const Demo = f.key === "assistant" ? null : DEMOS[f.key];
          return (
            <li key={f.key} className="lm-ai-tile lm-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="lm-ai-stage">
                {Demo ? (
                  seen && (
                    <div key={round} className="lm-beat w-full">
                      <Demo />
                    </div>
                  )
                ) : (
                  <AssistantDemo on={seen} />
                )}
              </div>
              <div className="p-5 pt-4">
                <h3 className="text-[1.05rem] font-semibold">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {f.line}
                </p>
              </div>
            </li>
          );
        })}
      </SwipeRow>
    </div>
  );
}

function AssistantDemo({ on }: { on: boolean }) {
  const reduced = useReducedMotion();
  const [talking, setTalking] = React.useState(false);

  // Talk, pause, talk: a conversation rather than a loop.
  React.useEffect(() => {
    if (!on || reduced) return;
    let t: ReturnType<typeof setTimeout>;
    const cycle = (speak: boolean) => {
      setTalking(speak);
      t = setTimeout(() => cycle(!speak), speak ? 2600 : 1400);
    };
    cycle(true);
    return () => clearTimeout(t);
  }, [on, reduced]);

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative">
        <TalkingAvatar talking={talking} className="h-24 w-24" />
        <span className="lm-ring" data-on={talking} aria-hidden />
      </div>
      <p className="mt-3 rounded-full px-3 py-1 text-[11px]" style={{ background: "var(--panel)", color: "var(--ink-2)", border: "1px solid var(--line)" }}>
        {talking ? "“You have 3 claims to approve.”" : "“What needs my approval?”"}
      </p>
    </div>
  );
}
