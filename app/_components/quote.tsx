"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  EXTRAS,
  PACKAGE_BY_KEY,
  PICKABLE,
  packagePrice,
  type ModuleKey,
  type PackageKey,
} from "./site-data";

// One quote for the whole page. The pricing section writes to it and reads it
// back, so the package, the headcount and the modules picked are one state.

type Quote = {
  pkg: PackageKey;
  /** The $1 modules picked, oldest first, so a smaller package keeps the first ones. */
  picks: ModuleKey[];
  /** Modules above the base rate, added on to a package that doesn't include them. */
  extras: Set<ModuleKey>;
  people: number;
  accounting: boolean;
  agents: number;
  choosePackage: (key: PackageKey) => void;
  togglePick: (key: ModuleKey) => void;
  toggleExtra: (key: ModuleKey) => void;
  setPeople: (n: number) => void;
  setAccounting: (on: boolean) => void;
  setAgents: (n: number) => void;
};

/** What fills an empty slot when a bigger package is chosen: most asked-for first. */
const FILL_ORDER: ModuleKey[] = [
  "leave",
  "claims",
  "payroll",
  "attendance",
  "performance",
  "payment_requests",
  "timesheets",
];

/** `picks` cut or topped up to exactly `size`, keeping what was already chosen. */
function fitPicks(picks: ModuleKey[], size: number): ModuleKey[] {
  const next = picks.slice(0, size);
  for (const key of FILL_ORDER) {
    if (next.length >= size) break;
    if (!next.includes(key)) next.push(key);
  }
  return next;
}

const QuoteContext = React.createContext<Quote | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [pkg, setPkg] = React.useState<PackageKey>("essentials");
  const [picks, setPicks] = React.useState<ModuleKey[]>(() => fitPicks([], 3));
  const [extras, setExtras] = React.useState<Set<ModuleKey>>(() => new Set());
  const [people, setPeople] = React.useState(25);
  const [accounting, setAccounting] = React.useState(false);
  const [agents, setAgents] = React.useState(0);

  const value = React.useMemo<Quote>(
    () => ({
      pkg,
      picks,
      extras,
      people,
      accounting,
      agents,
      choosePackage: (key) => {
        setPkg(key);
        // Mighty takes everything, so the picks are left as they were and come
        // back if the visitor steps down again.
        const size = PACKAGE_BY_KEY[key].picks;
        if (size !== null) setPicks((prev) => fitPicks(prev, size));
      },
      togglePick: (key) =>
        setPicks((prev) => {
          if (prev.includes(key)) return prev.filter((k) => k !== key);
          const size = PACKAGE_BY_KEY[pkg].picks;
          if (size === null || prev.length >= size) return prev;
          return [...prev, key];
        }),
      toggleExtra: (key) =>
        setExtras((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        }),
      setPeople: (n) => setPeople(clamp(n, 1, 2000)),
      setAccounting,
      setAgents: (n) => setAgents(clamp(n, 0, 200)),
    }),
    [pkg, picks, extras, people, accounting, agents],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const q = React.useContext(QuoteContext);
  if (!q) throw new Error("useQuote must be used inside <QuoteProvider>");
  const plan = PACKAGE_BY_KEY[q.pkg];
  const all = plan.picks === null;
  const pickedModules = PICKABLE.filter((m) => all || q.picks.includes(m.key));
  const addOns = all ? [] : EXTRAS.filter((m) => q.extras.has(m.key));
  const open = all ? 0 : Math.max(0, (plan.picks ?? 0) - q.picks.length);
  const perPerson = packagePrice(plan) + addOns.reduce((sum, m) => sum + m.price, 0);
  const seats = perPerson * q.people;
  const total = seats + (q.accounting ? ACCOUNTING_PRICE : 0) + q.agents * AGENT_PRICE;
  return { ...q, plan, all, pickedModules, addOns, open, perPerson, seats, total };
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.round(Number.isFinite(n) ? n : min)));
}

export function Stepper({
  value,
  onChange,
  label,
  min = 0,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
}) {
  return (
    <div className="lm-step">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Fewer ${label}`}>
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        inputMode="numeric"
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "")) || min)}
      />
      <button type="button" onClick={() => onChange(value + 1)} aria-label={`More ${label}`}>
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
