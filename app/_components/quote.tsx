"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  EXTRAS,
  PACKAGE_BY_KEY,
  PACKAGES,
  PICKABLE,
  packagePrice,
  type ModuleKey,
  type PackageKey,
} from "./site-data";

// One quote for the whole page. The pricing section writes to it and reads it
// back, so the package, the headcount and the modules picked are one state.
// Each package keeps its own picks, so comparing them side by side never
// loses what was chosen in another.

type Quote = {
  pkg: PackageKey;
  /** Each package's $1 modules, in the order picked. Mighty's is unused: it has them all. */
  picks: Record<PackageKey, ModuleKey[]>;
  /** Modules above the base rate, added on to a package that doesn't include them. */
  extras: Record<PackageKey, ModuleKey[]>;
  people: number;
  accounting: boolean;
  agents: number;
  choosePackage: (key: PackageKey) => void;
  /** Tick or untick a module in a package, which also chooses that package. */
  togglePick: (pkg: PackageKey, key: ModuleKey) => void;
  toggleExtra: (pkg: PackageKey, key: ModuleKey) => void;
  setPeople: (n: number) => void;
  setAccounting: (on: boolean) => void;
  setAgents: (n: number) => void;
};

/** What a package starts with: the most asked-for modules first. */
const FILL_ORDER: ModuleKey[] = [
  "leave",
  "claims",
  "payroll",
  "attendance",
  "performance",
  "payment_requests",
  "timesheets",
];

/** A package's starting picks: the most asked-for modules, as many as it holds. */
function startingPicks(pkg: PackageKey): ModuleKey[] {
  return FILL_ORDER.slice(0, PACKAGE_BY_KEY[pkg].picks ?? 0);
}

function perPackage<T>(make: (pkg: PackageKey) => T) {
  return Object.fromEntries(PACKAGES.map((p) => [p.key, make(p.key)])) as Record<PackageKey, T>;
}

/** What one person on `pkg` costs a month: the package, plus anything added on. */
export function packagePerPerson(q: Pick<Quote, "extras">, pkg: PackageKey) {
  if (PACKAGE_BY_KEY[pkg].picks === null) return packagePrice(PACKAGE_BY_KEY[pkg]);
  return (
    packagePrice(PACKAGE_BY_KEY[pkg]) +
    EXTRAS.reduce((sum, m) => sum + (q.extras[pkg].includes(m.key) ? m.price : 0), 0)
  );
}

const QuoteContext = React.createContext<Quote | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [pkg, setPkg] = React.useState<PackageKey>("essentials");
  const [picks, setPicks] = React.useState(() => perPackage(startingPicks));
  const [extras, setExtras] = React.useState(() => perPackage((): ModuleKey[] => []));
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
      choosePackage: setPkg,
      togglePick: (to, key) => {
        setPkg(to);
        const size = PACKAGE_BY_KEY[to].picks;
        if (size === null) return;
        setPicks((prev) => {
          const mine = prev[to];
          if (mine.includes(key)) return { ...prev, [to]: mine.filter((k) => k !== key) };
          if (mine.length >= size) return prev;
          return { ...prev, [to]: [...mine, key] };
        });
      },
      toggleExtra: (to, key) => {
        setPkg(to);
        if (PACKAGE_BY_KEY[to].picks === null) return;
        setExtras((prev) => {
          const mine = prev[to];
          return { ...prev, [to]: mine.includes(key) ? mine.filter((k) => k !== key) : [...mine, key] };
        });
      },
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
  const pickedModules = PICKABLE.filter((m) => all || q.picks[q.pkg].includes(m.key));
  const addOns = all ? [] : EXTRAS.filter((m) => q.extras[q.pkg].includes(m.key));
  const open = all ? 0 : Math.max(0, (plan.picks ?? 0) - q.picks[q.pkg].length);
  const perPerson = packagePerPerson(q, q.pkg);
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
