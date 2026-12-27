"use client";

import React from "react";
import { Calendar, ChevronDown, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "../use-in-view";
import { useReducedMotion } from "../use-reduced-motion";

/*
 * The parts the four function pages' openings are drawn from. They follow the
 * app's own controls (its buttons, inputs, selects, chips and dialog) in size,
 * colour and wording, in em, so a whole screen scales with its stage.
 */

/** How long a loop takes to fade out before it starts again. */
const TURN = 380;

/**
 * One clock for a whole story, in ms. It runs only while the stage is on
 * screen; without JavaScript or with reduced motion it stays at Infinity, which
 * every screen draws as its finished frame.
 */
export function useStory(ref: React.RefObject<HTMLElement | null>, length: number) {
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [t, setT] = React.useState(Infinity);
  // The first thing that plays is the end of the loop: the still frame fades out.
  const clock = React.useRef(length - TURN);
  React.useEffect(() => {
    if (reduced) {
      setT(Infinity);
      return;
    }
    if (!inView) return;
    let raf = 0;
    let last = 0;
    let painted = 0;
    const tick = (now: number) => {
      // A tab left in the background doesn't jump ahead.
      if (last) clock.current = (clock.current + Math.min(now - last, 100)) % length;
      last = now;
      if (now - painted >= 32) {
        painted = now;
        setT(clock.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, length]);
  const turning = Number.isFinite(t) && (t >= length - TURN || t < 60);
  // For a part with a timer of its own (the assistant's mouth), so it stops too.
  return { t, turning, playing: inView && !reduced };
}

/** The part of `text` typed by now, for a line that starts at `from`. */
export function typed(text: string, t: number, from: number, perChar = 28) {
  return text.slice(0, Math.max(0, Math.floor((t - from) / perChar)));
}

/** True for a moment after `from`: a field that has just been filled. */
export const fresh = (t: number, from: number, ms = 800) => t >= from && t < from + ms;

export function Stage({
  alt,
  kind,
  turning,
  stageRef,
  children,
}: {
  /** What the drawing shows, for someone who can't see it. */
  alt: string;
  kind: "leave" | "claims" | "attendance" | "payroll";
  turning: boolean;
  stageRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}) {
  return (
    <div ref={stageRef} className="lm-sh-stage lm-rise" data-kind={kind}>
      <p className="sr-only">{alt}</p>
      <div className="lm-sh-fit" data-turning={turning || undefined} aria-hidden>
        {children}
      </div>
    </div>
  );
}

/** The browser window a screen of the app sits in. */
export function Win({ url, className, children }: { url: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("lm-sh-win", className)}>
      <div className="lm-sh-win-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className="lm-sh-win-body">{children}</div>
    </div>
  );
}

/** The app's page heading. */
export function PageHead({ title, sub, children }: { title: string; sub: string; children?: React.ReactNode }) {
  return (
    <div className="lm-sh-head">
      <div>
        <p className="lm-sh-title">{title}</p>
        <p className="lm-sh-sub">{sub}</p>
      </div>
      {children}
    </div>
  );
}

/**
 * A button of the app. `at` is the moment it is pressed: a pointer glides in,
 * the button goes down, and the pointer leaves.
 */
export function Btn({
  t,
  at,
  tone = "outline",
  touch,
  className,
  children,
}: {
  t?: number;
  at?: number;
  tone?: "primary" | "outline" | "green" | "red" | "ghost-red";
  touch?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const down = t !== undefined && at !== undefined && fresh(t, at, 220);
  return (
    <span className={cn("lm-sh-btn", className)} data-tone={tone} data-down={down || undefined}>
      {children}
      {t !== undefined && at !== undefined && <Pointer t={t} at={at} touch={touch} />}
    </span>
  );
}

/** The pointer (or the fingertip) that presses whatever it sits in. */
export function Pointer({ t, at, touch }: { t: number; at: number; touch?: boolean }) {
  if (t < at - 700 || t >= at + 320) return null;
  return (
    <span className="lm-sh-pointer" data-touch={touch || undefined} data-down={t >= at || undefined}>
      {!touch && (
        <svg viewBox="0 0 24 24">
          <path d="M5 3.2v16.4l4.6-4.3 2.9 6.3 2.9-1.3-2.9-6.2h6.3z" fill="#0f172a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/** A label over its control. */
export function Field({ label, required, hint, className, children }: { label: string; required?: boolean; hint?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("lm-sh-field", className)}>
      <span className="lm-sh-label">
        {label}
        {required && <b> *</b>}
      </span>
      {children}
      {hint && <span className="lm-sh-hint">{hint}</span>}
    </div>
  );
}

export function Input({
  value,
  placeholder,
  hot,
  date,
  prefix,
  tall,
}: {
  value: React.ReactNode;
  placeholder?: string;
  /** Just filled: the field's ring lights up. */
  hot?: boolean;
  date?: boolean;
  prefix?: string;
  tall?: boolean;
}) {
  return (
    <span className="lm-sh-input" data-hot={hot || undefined} data-tall={tall || undefined}>
      {prefix && <em>{prefix}</em>}
      <span className="lm-sh-value" data-empty={!value || undefined}>
        {value || placeholder}
      </span>
      {date && <Calendar />}
    </span>
  );
}

/** The app's select inside a dialog: the value, and its boxed chevron. */
export function Select({ value, aside, placeholder, hot, wide }: { value?: string; aside?: string; placeholder?: string; hot?: boolean; wide?: boolean }) {
  return (
    <span className="lm-sh-select" data-hot={hot || undefined} data-wide={wide || undefined}>
      <span className="lm-sh-value" data-empty={!value || undefined}>
        {value || placeholder}
        {value && aside && <small>{aside}</small>}
      </span>
      <i>
        <ChevronDown />
      </i>
    </span>
  );
}

/** A filter above a table. */
export function Filter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("lm-sh-filter", className)}>
      {children}
      <ChevronDown />
    </span>
  );
}

export function Chip({ tone, children }: { tone: "pending" | "approved" | "draft" | "solid"; children: React.ReactNode }) {
  return (
    <span className="lm-sh-chip" data-tone={tone}>
      {children}
    </span>
  );
}

/** The app's message that something went through. */
export function Toast({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <span className="lm-sh-toast" data-on={show || undefined}>
      <CircleCheck />
      {children}
    </span>
  );
}
