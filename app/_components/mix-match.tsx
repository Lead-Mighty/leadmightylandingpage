"use client";

import React from "react";
import { Check } from "lucide-react";
import { CORE_ICONS, MODULE_ICONS } from "./module-icons";
import { useInView } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";
import { CORE, PACKAGE_BY_KEY, PICKABLE, money, weightOf, type ModuleKey } from "./site-data";

/** Growth: five picks on top of the four every package includes. */
const PKG = PACKAGE_BY_KEY.growth;
const START: ModuleKey[] = ["attendance", "leave", "claims", "payroll", "performance"];
const NAME = Object.fromEntries(PICKABLE.map((m) => [m.key, m.name])) as Record<ModuleKey, string>;
/** What the pointer may tick in. Projects & Tasks takes two picks, so it sits out. */
const SWAPPABLE = PICKABLE.filter((m) => weightOf(m) === 1).map((m) => m.key);

const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

/**
 * One Growth seat's functions in two columns, the four it always includes
 * ticked and locked above its picks, and a pointer changing its mind: it
 * unticks the oldest pick, then ticks another function. The count dips and
 * refills, the price never moves. Runs only
 * while on screen; under reduced motion the list just sits there, ticked.
 */
export function MixMatch() {
  const ref = React.useRef<HTMLDivElement>(null);
  const boxes = React.useRef<Partial<Record<ModuleKey, HTMLElement | null>>>({});
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [picks, setPicks] = React.useState(START);
  const [cursor, setCursor] = React.useState<{ x: number; y: number } | null>(null);
  const [press, setPress] = React.useState<{ x: number; y: number; n: number } | null>(null);
  const [log, setLog] = React.useState<{ off: ModuleKey; on: ModuleKey; n: number } | null>(null);
  const live = React.useRef({ picks: START, n: 0 });

  React.useEffect(() => {
    if (!inView || reduced) return;
    let alive = true;

    const at = (key: ModuleKey) => {
      const box = boxes.current[key];
      const root = ref.current;
      if (!box || !root) return null;
      const b = box.getBoundingClientRect();
      const c = root.getBoundingClientRect();
      return { x: b.left - c.left + b.width / 2, y: b.top - c.top + b.height / 2 };
    };
    const click = async (key: ModuleKey, next: ModuleKey[]) => {
      const p = at(key);
      if (!p) return;
      setCursor(p);
      await wait(800);
      if (!alive) return;
      setPress({ ...p, n: live.current.n++ });
      live.current.picks = next;
      setPicks(next);
      await wait(180);
      if (alive) setPress(null);
    };

    (async () => {
      await wait(500);
      while (alive) {
        const mine = live.current.picks;
        const pool = SWAPPABLE.filter((k) => !mine.includes(k));
        const on = pool[live.current.n % pool.length];
        const off = mine[0];
        await click(off, mine.slice(1));
        if (!alive) return;
        await wait(500);
        if (!alive) return;
        await click(on, [...live.current.picks, on]);
        if (!alive) return;
        setLog({ off, on, n: live.current.n });
        await wait(1400);
      }
    })();
    return () => {
      alive = false;
    };
  }, [inView, reduced]);

  return (
    <div ref={ref} className="lm-mm">
      <div className="flex items-end justify-between gap-3">
        <p>
          <span className="block text-[0.95rem] font-semibold">{PKG.name}</span>
          <span className="lm-mono text-xs" style={{ color: "var(--muted)" }}>
            <span key={picks.length} className="lm-tally">
              {picks.length}
            </span>{" "}
            of {PKG.picks} picked
          </span>
        </p>
        <p className="lm-mix-price">
          {money(PKG.price)}
          <small>/person</small>
        </p>
      </div>

      <p className="lm-plabel mt-4 mb-1.5">Always included</p>
      <ul className="lm-mm-list">
        {CORE.map((c) => {
          const Icon = CORE_ICONS[c.key];
          return (
            <li key={c.key} data-on data-core>
              <span className="lm-mm-box" aria-hidden>
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <Icon className="h-4 w-4 flex-none" aria-hidden />
              <span className="min-w-0">{c.name}</span>
            </li>
          );
        })}
      </ul>

      <p className="lm-plabel mt-4 mb-1.5">Pick {PKG.picks}</p>
      <ul className="lm-mm-list">
        {PICKABLE.map((m) => {
          const Icon = MODULE_ICONS[m.key];
          const on = picks.includes(m.key);
          return (
            <li key={m.key} data-on={on}>
              <span
                className="lm-mm-box"
                ref={(el) => {
                  boxes.current[m.key] = el;
                }}
                aria-hidden
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <Icon className="h-4 w-4 flex-none" aria-hidden />
              <span className="min-w-0">
                {m.name}
                {weightOf(m) > 1 && <small> · 2 picks</small>}
              </span>
              <span className="sr-only">{on ? " (picked)" : ""}</span>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 border-t pt-3 text-sm" style={{ borderColor: "var(--line-2)", color: "var(--muted)" }}>
        {log ? (
          <span key={log.n} className="lm-mix-log">
            Swapped <b>{NAME[log.off]}</b> for <b>{NAME[log.on]}</b>. Still {money(PKG.price)} a person.
          </span>
        ) : (
          "Swap any function for any other. The price stays where it is."
        )}
      </p>

      {press && <span key={press.n} className="lm-mm-ripple" style={{ left: press.x, top: press.y }} aria-hidden />}
      <svg
        className="lm-mm-cursor"
        viewBox="0 0 24 24"
        aria-hidden
        data-show={cursor !== null}
        data-press={press !== null}
        style={cursor ? { translate: `${cursor.x - 3}px ${cursor.y - 2}px` } : undefined}
      >
        <path d="M3 2 L3 19 L7.5 14.8 L10.6 21.5 L13.6 20.2 L10.5 13.6 L16.5 13.6 Z" />
      </svg>
    </div>
  );
}
