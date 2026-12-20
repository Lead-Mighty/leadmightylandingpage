"use client";

import React from "react";
import Image from "next/image";
import { CalendarDays, Landmark, ListTodo, type LucideIcon, Receipt, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { LeaveVoiceDemo, PayrollDemo, ReceiptDemo, StatementDemo, VoiceTaskDemo } from "./ai-demos";
import { BankRecScreen, TaskBoardScreen } from "./app-screens";
import { TalkingAvatar } from "./talking-avatar";
import { HERO_SHOTS, type Shot } from "./site-data";
import { useInView } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

type Flash = {
  key: "payroll" | "leave" | "claims" | "projects" | "accounting";
  label: string;
  Icon: LucideIcon;
  /** The address in the window bar. */
  url: string;
  /** The real screen behind, or a drawn one whose AI work lands inside it. */
  screen: Shot | React.ComponentType<{ t: number }>;
  /** What the card in front says it is; `ai` gives it the violet AI dot. */
  title: string;
  ai: boolean;
  Demo: React.ComponentType<{ t: number }>;
  /** What the assistant says, and when (ms into the flash). None: she sits this one out. */
  says?: { at: number; text: string }[];
  /** Where the card sits over the screen, to keep the page's best part in view. */
  card: "right" | "left" | "corner";
  /** How long the flash holds before the next one. */
  ms: number;
  accent: string;
};

const HR = "var(--blue)";

const FLASHES: Flash[] = [
  {
    key: "payroll",
    label: "Payroll",
    Icon: Wallet,
    url: "hr.leadmighty.com/payroll",
    screen: HERO_SHOTS.payroll,
    title: "Payroll · November 2026",
    ai: false,
    Demo: PayrollDemo,
    says: [{ at: 2500, text: "Good morning. November's payroll is ready for you to approve." }],
    card: "right",
    ms: 6200,
    accent: HR,
  },
  {
    key: "leave",
    label: "Leave",
    Icon: CalendarDays,
    url: "hr.leadmighty.com/hr-space/leave",
    screen: HERO_SHOTS.leave,
    title: "Leave by voice",
    ai: true,
    Demo: LeaveVoiceDemo,
    says: [
      { at: 3200, text: "Annual leave on Friday, 11 December. One day. Shall I submit it?" },
      { at: 6000, text: "Submitted. Adrian Koh will approve it." },
    ],
    card: "left",
    ms: 8600,
    accent: HR,
  },
  {
    key: "claims",
    label: "Claims",
    Icon: Receipt,
    url: "hr.leadmighty.com/hr-space/claims",
    screen: HERO_SHOTS.claims,
    title: "Receipt scanning",
    ai: true,
    Demo: ReceiptDemo,
    says: [{ at: 3000, text: "Your claim's filled in from the receipt. Shall I submit it?" }],
    card: "right",
    ms: 6800,
    accent: HR,
  },
  {
    key: "projects",
    label: "Projects",
    Icon: ListTodo,
    url: "hr.leadmighty.com/projects",
    screen: TaskBoardScreen,
    title: "Voice to task",
    ai: true,
    Demo: VoiceTaskDemo,
    says: [{ at: 3500, text: "Done. Serena has the task, due Friday." }],
    card: "right",
    ms: 7400,
    accent: HR,
  },
  {
    key: "accounting",
    label: "Accounting",
    Icon: Landmark,
    url: "hr.leadmighty.com/accounting/banking",
    screen: BankRecScreen,
    title: "Bank statement",
    ai: true,
    Demo: StatementDemo,
    card: "corner",
    ms: 8000,
    accent: "var(--green)",
  },
];

/** Typing speed of the assistant's line, ms a character. */
const CHAR_MS = 28;

/**
 * The hero's picture: one part of the suite at a time, the real screen behind
 * and the AI at work in front, then the next. Payroll, leave, claims, a task
 * made by voice and a bank statement matched; a rail under it says which is
 * playing and jumps to any of them. One clock drives it all, and it only runs
 * while the scene is on screen. On a phone the screens are too small to read,
 * so the cards and the assistant stand alone.
 */
export function HeroScene({
  className = "xl:-ml-[4%] xl:w-[114%] xl:max-w-none",
  only,
}: {
  className?: string;
  /** A subset of the flashes, in order (the HRMS page leaves out Accounting). */
  only?: Flash["key"][];
}) {
  const flashes = React.useMemo(() => (only ? FLASHES.filter((f) => only.includes(f.key)) : FLASHES), [only]);
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [at, setAt] = React.useState(0);
  // Bumped whenever a flash starts over: the next one, one picked on the rail,
  // or the same one when the scene comes back on screen. Keys the parts whose
  // CSS animations must replay from the top.
  const [epoch, setEpoch] = React.useState(0);
  const [t, setT] = React.useState(0);
  const live = inView && !reduced;

  React.useEffect(() => {
    if (live) setEpoch((n) => n + 1);
  }, [live]);

  React.useEffect(() => {
    if (!live) return;
    const ms = flashes[at].ms;
    const start = performance.now();
    let last = -Infinity;
    let raf = 0;
    setT(0);
    const tick = (now: number) => {
      const el = now - start;
      if (el >= ms) {
        setAt((n) => (n + 1) % flashes.length);
        setEpoch((n) => n + 1);
        return;
      }
      // ~30 frames a second is plenty for typing and the rail.
      if (el - last >= 32) {
        last = el;
        setT(el);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, at, epoch, flashes]);

  const f = flashes[at];
  const now = reduced ? Infinity : t;

  const line = f.says?.filter((s) => now >= s.at).pop();
  const typed = line ? Math.min(line.text.length, Math.floor((now - line.at) / CHAR_MS)) : 0;
  const talking = !!line && typed < line.text.length;

  const pick = (i: number) => {
    setAt(i);
    setEpoch((n) => n + 1);
  };

  return (
    <div ref={ref} className={cn("lm-scene relative mx-auto w-full max-w-[40rem]", className)}>
      {/* A phone gets a fixed height (the tallest card and the assistant), so
          the page below doesn't jump as the cards change. */}
      <div className="relative max-md:h-[26rem] md:aspect-[5/4]">
        {/* The product, one screen per flash, crossfading. */}
        <div className="lm-screen lm-float absolute top-[3%] right-0 w-[88%] max-md:hidden">
          <div className="lm-screen-bar" aria-hidden>
            <i />
            <i />
            <i />
            <span key={f.key} className="lm-url">
              {f.url}
            </span>
          </div>
          <div className="lm-stage">
            {flashes.map((x, i) => {
              const on = i === at;
              return (
                <div key={x.key} className="lm-stage-layer" data-on={on} aria-hidden={!on}>
                  {typeof x.screen === "function" ? (
                    // Fresh for each showing; once it fades out, drawn finished.
                    <x.screen key={on ? epoch : "rest"} t={on ? now : Infinity} />
                  ) : (
                    <Image
                      src={x.screen.src}
                      alt={x.screen.alt}
                      fill
                      sizes="(min-width: 1280px) 40rem, (min-width: 768px) 50vw, 1px"
                      priority={i === 0}
                      className="object-cover object-left-top"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* The AI at work. Leave's card sits left, clear of the faces on the
            calendar's right; Accounting's takes the assistant's corner, clear
            of the matches. */}
        <div
          className={cn(
            "lm-float-card absolute max-md:inset-x-0 max-md:top-0",
            f.card === "right" && "md:top-[27%] md:right-[-2%] md:w-[58%]",
            f.card === "left" && "md:top-[17%] md:left-[-3%] md:w-[54%]",
            f.card === "corner" && "md:bottom-[1%] md:left-0 md:w-[52%]",
          )}
        >
          <div className="lm-ai-card" style={{ ["--badge" as string]: f.ai ? undefined : f.accent }}>
            <p className="lm-caption mb-2.5 flex items-center gap-1.5" style={{ color: f.ai ? "var(--violet)" : f.accent }}>
              <span className="lm-dot lm-pulse" style={{ background: f.ai ? "var(--violet)" : f.accent }} />
              {f.ai ? `AI · ${f.title}` : f.title}
            </p>
            <div key={`${f.key}-${epoch}`} className="lm-beat">
              <f.Demo t={now} />
            </div>
          </div>
        </div>

        {/* The assistant, for the flashes she takes part in. */}
        <div
          className="lm-float-slow lm-assistant absolute bottom-0 max-md:inset-x-0 md:bottom-[1%] md:left-0 md:w-[52%]"
          data-away={!f.says}
        >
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
                {line?.text.slice(0, typed)}
                {talking && <span className="lm-caret" aria-hidden />}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Which part is playing; any of them, on a click. */}
      <div role="group" className="lm-rail mt-5 md:mt-3" style={{ ["--n" as string]: flashes.length }} aria-label="Parts of the suite">
        {flashes.map((x, i) => {
          const on = i === at;
          return (
            <button
              key={x.key}
              type="button"
              className="lm-rail-item"
              aria-pressed={on}
              onClick={() => pick(i)}
              style={{ ["--rc" as string]: x.accent }}
            >
              <span className="lm-rail-bar">
                <i style={{ width: on ? `${Math.min(1, now / x.ms) * 100}%` : "0%" }} />
              </span>
              <span className="lm-rail-label">
                <x.Icon className="h-3.5 w-3.5 flex-none max-sm:hidden" aria-hidden />
                {x.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
