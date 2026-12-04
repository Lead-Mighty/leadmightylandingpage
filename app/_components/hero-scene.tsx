"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ImportDemo, ReceiptDemo, VoiceTaskDemo } from "./ai-demos";
import { TalkingAvatar } from "./talking-avatar";
import { PRODUCTS } from "./site-data";
import { useReducedMotion } from "./use-reduced-motion";

// What the assistant says as each piece of AI work finishes.
const BEATS = [
  { key: "receipt", title: "Receipt scanning", Demo: ReceiptDemo, says: "Your claim's filled in from the receipt. Shall I submit it?" },
  { key: "task", title: "Voice to task", Demo: VoiceTaskDemo, says: "Done. Serena has the task, due Friday." },
  { key: "import", title: "Spreadsheet import", Demo: ImportDemo, says: "112 people mapped from your spreadsheet. Want to review them?" },
];
const BEAT_MS = 6200;

/**
 * The hero's picture: the real payroll screen behind, the AI working in front
 * of it. A beat plays (receipt, voice, import), then the assistant says what
 * it did, typing the line out while her mouth moves. On a phone the screens are
 * too small to read, so only the assistant stays, full width.
 */
export function HeroScene({ className = "xl:-ml-[4%] xl:w-[114%] xl:max-w-none" }: { className?: string }) {
  const reduced = useReducedMotion();
  const [beat, setBeat] = React.useState(0);
  const [typed, setTyped] = React.useState(0);
  const b = BEATS[beat];

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setBeat((n) => (n + 1) % BEATS.length), BEAT_MS);
    return () => clearInterval(id);
  }, [reduced]);

  // Start speaking once the demo has done its work.
  React.useEffect(() => {
    if (reduced) {
      setTyped(b.says.length);
      return;
    }
    setTyped(0);
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => {
        i += 1;
        setTyped(i);
        if (i >= b.says.length) clearInterval(id);
      }, 32);
    }, 2900);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [beat, b.says, reduced]);

  const talking = typed > 0 && typed < b.says.length;
  const hr = PRODUCTS[0].hero;

  return (
    <div className={cn("lm-scene relative mx-auto w-full max-w-[40rem] md:aspect-[5/4]", className)}>
      <div className="lm-glow" aria-hidden />

      {/* The product, at rest behind the AI. */}
      <div className="lm-screen lm-float absolute top-[4%] right-0 w-[88%] max-md:hidden">
        <div className="lm-screen-bar" aria-hidden>
          <i />
          <i />
          <i />
          <span>hr.leadmighty.com/payroll</span>
        </div>
        <Image src={hr.src} alt={hr.alt} width={hr.w} height={hr.h} sizes="(min-width: 1024px) 44rem, 88vw" priority className="block h-auto w-full" />
      </div>

      {/* The AI at work. */}
      <div className="lm-float-card absolute top-[30%] right-[-2%] hidden w-[58%] md:block">
        <div className="lm-ai-card">
          <p className="lm-label mb-2.5 flex items-center gap-1.5" style={{ color: "var(--violet)" }}>
            <span className="lm-dot lm-pulse" style={{ background: "var(--violet)" }} />
            AI · {b.title}
          </p>
          <div key={b.key} className="lm-beat">
            <b.Demo />
          </div>
        </div>
      </div>

      {/* The assistant. */}
      <div className="lm-float-slow relative w-full md:absolute md:bottom-[2%] md:left-0 md:w-[52%]">
        <div className="lm-ai-card flex items-start gap-3">
          <div className="relative flex-none">
            <TalkingAvatar talking={talking} className="h-14 w-14" />
            <span className="lm-ring" data-on={talking} aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold">
              AI Assistant{" "}
              <span className="font-normal" style={{ color: "var(--muted)" }}>
                · {talking ? "speaking" : "listening"}
              </span>
            </p>
            <p className="mt-1 min-h-[2.6em] text-[14px] leading-snug md:text-[12.5px]" style={{ color: "var(--ink-2)" }} aria-live="off">
              {b.says.slice(0, typed)}
              {talking && <span className="lm-caret" aria-hidden />}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
