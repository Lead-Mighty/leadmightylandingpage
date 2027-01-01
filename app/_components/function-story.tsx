"use client";

import React from "react";
import Image from "next/image";
import { MousePointer2, Pointer, RotateCcw, Sparkles } from "lucide-react";
import SHOTS from "./story-shots.json";
import { useReducedMotion } from "./use-reduced-motion";
import { useT } from "../_i18n/client";

/** A box on a capture, in percent of the image (scripts/capture-function-stories.mjs). */
export type Box = { x: number; y: number; w: number; h: number };
type StoryShot = { src: string; w: number; h: number; marks: Record<string, Box> };
const CAPTURES = SHOTS as Record<string, StoryShot>;

/** A note on the last screen of a scene, pointing at one of its marks. */
export type Note = { mark: string; text: string; side?: "left" | "right" };

/**
 * One moment of a function: a screen on a phone or a laptop, optionally the
 * press that leads to a second screen, and the notes that point things out
 * once it settles.
 */
export type Scene = {
  device: "phone" | "laptop";
  /** Whose screen this is: "Employee", "Manager", "HR", "Finance". */
  who: string;
  title: string;
  /** Capture keys: the screen, or the screen before and after the press. */
  shots: [string] | [string, string];
  /** The phone's status-bar clock, when the scene isn't the 9 a.m. one. */
  time?: string;
  /**
   * AI reading a document after the press: the phone's photos slide up, the
   * document (a capture key) is picked and scanned, lighting up the parts it
   * reads, and the fields it filled on the second screen write themselves in.
   */
  ai?: { doc: string; reads: string[]; fills: string[] };
  /** What the finger (phone) or cursor (laptop) presses on the first screen. */
  tap?: { mark: string; label?: string };
  notes: Note[];
  /** The same moment on the phone, played beside a laptop scene. */
  phone?: Screen;
};

/** What one device shows: its captures, the press between them, its notes. */
type Screen = Pick<Scene, "shots" | "ai" | "tap" | "notes">;

// The press: the finger glides in, presses, and the next screen fades up;
// then the notes arrive one after another.
const FINGER_IN = 650;
const PRESS = 380;
const SWAP = 480;
const NOTE_GAP = 420;
// AI reading: the photos slide up, one is picked, it is scanned (its zoom in,
// then the line's sweep), and the fields are written one after another.
const SHEET = 500;
const CHOOSE = 950;
const ZOOM = 350;
const SCAN = 1700;
const FILL_GAP = 450;

type Phase = "idle" | "finger" | "press" | "sheet" | "choose" | "read" | "fill" | "after";

/**
 * Plays a scene once it is mostly in view of the scrolling dialog body, and
 * again each time it comes back into view (or the replay button is pressed).
 * It resets only once wholly out of view: resetting below the play threshold
 * flipped a half-visible scene back to its first screen and replayed it as the
 * reader scrolled across the line, which read as a flicker.
 */
function useScene(scene: Scene, root: React.RefObject<HTMLElement | null>) {
  const ref = React.useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = React.useState(false);
  const [round, setRound] = React.useState(0);
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [shown, setShown] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.45) setInView(true);
        else if (!e.isIntersecting) setInView(false);
      },
      { root: root.current, threshold: [0, 0.45] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [root]);

  React.useEffect(() => {
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const pressing = [scene, scene.phone].some((s) => s && s.shots.length === 2 && s.tap);
    const notes = scene.notes.length + (scene.phone?.notes.length ?? 0);
    if (!inView) {
      at(0, () => {
        setPhase("idle");
        setShown(0);
      });
      return () => timers.forEach(clearTimeout);
    }
    if (reduced) {
      at(0, () => {
        setPhase("after");
        setShown(notes);
      });
      return () => timers.forEach(clearTimeout);
    }
    let t = 350;
    at(0, () => {
      setPhase("idle");
      setShown(0);
    });
    if (pressing) {
      at(t, () => setPhase("finger"));
      t += FINGER_IN;
      at(t, () => setPhase("press"));
      t += PRESS;
      if (scene.ai) {
        // A phone picks from its photos; on a laptop the file is dropped in.
        if (scene.device === "phone") {
          at(t, () => setPhase("sheet"));
          t += SHEET;
          at(t, () => setPhase("choose"));
          t += CHOOSE;
        }
        at(t, () => setPhase("read"));
        t += ZOOM + SCAN + 250;
        at(t, () => setPhase("fill"));
        t += SWAP + scene.ai.fills.length * FILL_GAP + 300;
      }
      at(t, () => setPhase("after"));
      t += SWAP + 250;
    } else at(t, () => setPhase("after"));
    for (let i = 0; i < notes; i++) at(t + i * NOTE_GAP, () => setShown(i + 1));
    return () => timers.forEach(clearTimeout);
  }, [inView, round, reduced, scene]);

  const total = scene.notes.length + (scene.phone?.notes.length ?? 0);
  return { ref, phase, shown, replay: () => setRound((r) => r + 1), done: shown === total && phase === "after" };
}

export function SceneView({
  scene,
  index,
  total,
  root,
}: {
  scene: Scene;
  index: number;
  total: number;
  root: React.RefObject<HTMLElement | null>;
}) {
  const { t, story } = useT();
  const { ref, phase, shown, replay, done } = useScene(scene, root);
  if (!story(scene.shots[0], CAPTURES)) return null;
  const Device = scene.device === "phone" ? PhoneFrame : LaptopFrame;
  const time = scene.time ?? "9:02";
  const notes = [...scene.notes, ...(scene.phone?.notes ?? [])];

  return (
    <article ref={ref as React.RefObject<HTMLElement>} className="lm-story-scene" data-device={scene.device} data-phase={phase}>
      <header className="lm-story-scene-head">
        <span className="lm-story-scene-who">
          {total > 1 && `${index + 1}/${total} · `}
          {t(scene.who)}
        </span>
        <h3 className="lm-story-scene-title">{t(scene.title)}</h3>
      </header>

      <div className="lm-story-scene-stage" data-pair={scene.phone ? "" : undefined}>
        <Device time={time}>
          <Shot screen={scene} device={scene.device} alt={t(scene.title)} phase={phase} shown={shown} first={0} />
        </Device>
        {scene.phone && (
          <PhoneFrame time={time}>
            <Shot
              screen={scene.phone}
              device="phone"
              alt={t("{title}, on the phone", { title: t(scene.title) })}
              phase={phase}
              shown={shown}
              first={scene.notes.length}
            />
          </PhoneFrame>
        )}
      </div>

      {/* On a narrow screen the notes are numbered on the screen and listed here. */}
      <ol className="lm-story-scene-list">
        {notes.map((n, i) => (
          <li key={n.mark + i} data-on={shown > i || undefined}>
            <span className="lm-note-dot">{i + 1}</span>
            {t(n.text)}
          </li>
        ))}
      </ol>

      <button type="button" className="lm-story-scene-replay" onClick={replay} data-on={done || undefined} tabIndex={done ? 0 : -1}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden /> {t("Replay")}
      </button>
    </article>
  );
}

/**
 * One device's capture and everything drawn on it: the screen after the press,
 * the AI scan, the finger or cursor, and the notes, numbered on from `first`.
 */
function Shot({
  screen,
  device,
  alt,
  phase,
  shown,
  first,
}: {
  screen: Screen;
  device: Scene["device"];
  alt: string;
  phase: Phase;
  shown: number;
  first: number;
}) {
  const { t, story } = useT();
  const before = story(screen.shots[0], CAPTURES);
  const after = screen.shots[1] ? story(screen.shots[1], CAPTURES) : undefined;
  if (!before) return null;
  const last = after ?? before;
  const tapBox = screen.tap ? before.marks[screen.tap.mark] : undefined;
  const doc = screen.ai ? story(screen.ai.doc, CAPTURES) : undefined;
  const sizes = device === "phone" ? "18rem" : "(min-width: 1024px) 56rem, 100vw";
  const pct = (b: Box) => ({ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` });

  return (
    <div className="lm-shot" style={{ aspectRatio: `${before.w} / ${before.h}` }}>
      <Image src={before.src} alt={alt} width={before.w} height={before.h} sizes={sizes} className="lm-shot-img" />
      {after && (
        <Image
          src={after.src}
          alt=""
          width={after.w}
          height={after.h}
          sizes={sizes}
          className="lm-shot-img lm-shot-after"
          data-on={phase === "after" || phase === "fill" || undefined}
        />
      )}
      {after &&
        screen.ai?.fills.map((m, i) => {
          const b = after.marks[m];
          return (
            b && (
              <span key={m} className="lm-story-fill" style={{ ...pct(b), "--i": i } as React.CSSProperties} aria-hidden>
                <i />
              </span>
            )
          );
        })}
      {after && screen.ai && doc && (
        <span className="lm-story-ai" aria-hidden>
          {device === "phone" && (
            <span className="lm-story-sheet">
              <span className="lm-story-sheet-head">{t("Recents")}</span>
              <span className="lm-story-sheet-grid">
                <span className="lm-story-sheet-tile" data-doc>
                  <Image src={doc.src} alt="" width={doc.w} height={doc.h} sizes="5rem" />
                  <Pointer className="lm-story-sheet-finger" />
                </span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className="lm-story-sheet-tile" data-tint={n} />
                ))}
              </span>
            </span>
          )}
          <span className="lm-story-doc">
            <span className="lm-story-doc-chip">
              <Sparkles className="h-3 w-3" /> {t("AI reading")}
            </span>
            <span className="lm-story-doc-page" style={{ aspectRatio: `${doc.w} / ${doc.h}` }}>
              <Image src={doc.src} alt="" width={doc.w} height={doc.h} sizes="16rem" />
              {screen.ai.reads.map((m) => {
                const b = doc.marks[m];
                return (
                  b && (
                    <span
                      key={m}
                      className="lm-story-read"
                      style={{ ...pct(b), "--d": `${Math.round(ZOOM + (b.y / 100) * SCAN * 0.92)}ms` } as React.CSSProperties}
                    />
                  )
                );
              })}
              <span className="lm-story-scan" />
            </span>
          </span>
        </span>
      )}
      {tapBox && after && (
        <span
          className="lm-tap"
          // Pressed near the right edge: on a narrow page its label sits to the left, where there is room.
          data-edge={tapBox.x + tapBox.w / 2 > 62 ? "right" : undefined}
          style={{ left: `${tapBox.x + tapBox.w / 2}%`, top: `${tapBox.y + tapBox.h / 2}%` }}
          aria-hidden
        >
          <span className="lm-tap-ripple" />
          {device === "phone" ? <Pointer className="lm-tap-finger" /> : <MousePointer2 className="lm-tap-cursor" />}
          {screen.tap?.label && <span className="lm-tap-label">{t(screen.tap.label)}</span>}
        </span>
      )}
      {screen.notes.map((n, i) => {
        const box = last.marks[n.mark];
        if (!box) return null;
        const side = n.side ?? (box.x + box.w / 2 < 50 ? "left" : "right");
        const ax = side === "right" ? box.x + box.w : box.x;
        const ay = box.y + box.h / 2;
        return (
          <span
            key={n.mark + i}
            className="lm-note"
            data-side={side}
            data-on={shown > first + i || undefined}
            style={{ left: `${ax}%`, top: `${ay}%`, "--ax": ax } as React.CSSProperties}
          >
            <span className="lm-note-dot">{first + i + 1}</span>
            <span className="lm-note-line" />
            <span className="lm-note-label">{t(n.text)}</span>
          </span>
        );
      })}
    </div>
  );
}

/** An iPhone: black bezel, the island, and a status bar drawn above the capture. */
function PhoneFrame({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div className="lm-story-phone">
      <div className="lm-story-phone-screen">
        <div className="lm-story-phone-status" aria-hidden>
          <span>{time}</span>
          <span className="lm-story-phone-island" />
          <span className="lm-story-phone-icons">
            <i />
            <i />
            <i />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** A laptop: the lid with its camera around the screen, and the base under it. */
function LaptopFrame({ children }: { children: React.ReactNode; time?: string }) {
  return (
    <div className="lm-story-laptop">
      <div className="lm-story-laptop-lid">
        <span className="lm-story-laptop-cam" aria-hidden />
        {children}
      </div>
      <div className="lm-story-laptop-base" aria-hidden />
    </div>
  );
}
