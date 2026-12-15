"use client";

import React from "react";
import { Check } from "lucide-react";
import { MODULE_ICONS } from "./module-icons";
import { useInView } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";
import { PACKAGE_BY_KEY, PICKABLE, money, weightOf, type ModuleKey, type PackageKey } from "./site-data";

/** Three teams on three packages: the FAQ's example. Professional takes everything. */
const TEAMS: { name: string; pkg: PackageKey }[] = [
  { name: "Field staff", pkg: "essentials" },
  { name: "Office", pkg: "growth" },
  { name: "Project team", pkg: "professional" },
];

const START: ModuleKey[][] = [
  ["attendance", "leave", "claims"],
  ["leave", "claims", "payment_requests", "payroll", "performance"],
];

const NAME = Object.fromEntries(PICKABLE.map((m) => [m.key, m.name])) as Record<ModuleKey, string>;

/** What a swap may bring in. Projects & Tasks takes two picks, so it sits out. */
const SWAPPABLE = PICKABLE.filter((m) => weightOf(m) === 1).map((m) => m.key);

/**
 * The two picking rows take turns changing their mind: the oldest pick is
 * unticked and another function ticked in its place. The count stays the
 * same and so does the price, which is the point.
 */
export function MixMatch() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [rows, setRows] = React.useState(START);
  const [swap, setSwap] = React.useState<{ row: number; on: ModuleKey; off: ModuleKey; n: number } | null>(null);
  const live = React.useRef({ rows: START, n: 0 });

  React.useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => {
      const n = live.current.n++;
      const row = n % 2;
      const mine = live.current.rows[row];
      const pool = SWAPPABLE.filter((k) => !mine.includes(k));
      const on = pool[Math.floor(n / 2) % pool.length];
      const off = mine[0];
      const next = live.current.rows.map((r, k) => (k === row ? [...r.slice(1), on] : r));
      live.current.rows = next;
      setRows(next);
      setSwap({ row, on, off, n });
    }, 1700);
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  return (
    <div ref={ref} className="lm-mix">
      <div className="lm-mix-row lm-mix-head" aria-hidden>
        <span />
        <span className="lm-mix-cells">
          {PICKABLE.map((m) => {
            const Icon = MODULE_ICONS[m.key];
            return (
              <span key={m.key} title={m.name} data-hot={swap?.on === m.key}>
                <Icon className="h-4 w-4" />
              </span>
            );
          })}
        </span>
        <span className="lm-mix-price" />
      </div>
      <ul>
        {TEAMS.map((t, r) => {
          const pkg = PACKAGE_BY_KEY[t.pkg];
          const picked = PICKABLE.filter((m) => r >= rows.length || rows[r].includes(m.key));
          return (
            <li key={t.name} className="lm-mix-row">
              <span className="min-w-0">
                <span className="block text-[0.92rem] font-semibold">{t.name}</span>
                <span className="lm-mono block text-xs" style={{ color: "var(--muted)" }}>
                  {pkg.name} · {pkg.picks ? `${pkg.picks} picks` : "all"}
                </span>
                <span className="sr-only">: {picked.map((m) => m.name).join(", ")}</span>
              </span>
              <span className="lm-mix-cells" aria-hidden>
                {PICKABLE.map((m, c) => {
                  const fresh = swap?.row === r && (swap.on === m.key ? "on" : swap.off === m.key ? "off" : undefined);
                  return (
                    <span key={fresh ? `${m.key}-${swap?.n}` : m.key}>
                      <i
                        className="lm-mix-dot"
                        data-on={picked.includes(m)}
                        data-fresh={fresh}
                        style={{ ["--d" as string]: `${(r * PICKABLE.length + c) * 30}ms` }}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </i>
                    </span>
                  );
                })}
              </span>
              <span className="lm-mix-price">
                {money(pkg.price)}
                <small>/person</small>
              </span>
            </li>
          );
        })}
      </ul>
      {/* What just changed, in words: the grid's motion, said once. */}
      <p className="mt-4 border-t pt-3 text-sm" style={{ borderColor: "var(--line-2)", color: "var(--muted)" }}>
        {swap ? (
          <span key={swap.n} className="lm-mix-log">
            <b>{TEAMS[swap.row].name}</b> swapped {NAME[swap.off]} for {NAME[swap.on]}. Still{" "}
            {money(PACKAGE_BY_KEY[TEAMS[swap.row].pkg].price)} a person.
          </span>
        ) : (
          "Swap any function for any other. The price stays where it is."
        )}
      </p>
    </div>
  );
}
