"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { useT } from "../_i18n/client";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  BUSINESS_PRICE,
  PACKAGE_BY_KEY,
  PACKAGES,
  PICKABLE,
  packagePrice,
  weightOf,
  type ModuleKey,
  type PackageKey,
} from "./site-data";

// One quote for the whole page. The pricing section writes to it and reads it
// back, so the package, the headcount and the modules picked are one state.
// Each package keeps its own picks, so comparing them side by side never
// loses what was chosen in another.

type Quote = {
  pkg: PackageKey;
  /** Each package's picked functions, in the order picked. Professional's is unused: it has them all. */
  picks: Record<PackageKey, ModuleKey[]>;
  people: number;
  accounting: boolean;
  agents: number;
  sellers: number;
  choosePackage: (key: PackageKey) => void;
  /** Tick or untick a module in a package, which also chooses that package. */
  togglePick: (pkg: PackageKey, key: ModuleKey) => void;
  setPeople: (n: number) => void;
  setAccounting: (on: boolean) => void;
  setAgents: (n: number) => void;
  setSellers: (n: number) => void;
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
  "facilities",
];

/** The picks a set of modules takes — Projects & Tasks counts as two. */
export function picksUsed(keys: readonly ModuleKey[]): number {
  return keys.reduce((sum, k) => sum + weightOf(PICKABLE.find((m) => m.key === k) ?? {}), 0);
}

/** A package's starting picks: the most asked-for modules, as many as it holds. */
function startingPicks(pkg: PackageKey): ModuleKey[] {
  const size = PACKAGE_BY_KEY[pkg].picks ?? 0;
  const out: ModuleKey[] = [];
  for (const key of FILL_ORDER) {
    if (picksUsed([...out, key]) <= size) out.push(key);
  }
  return out;
}

function perPackage<T>(make: (pkg: PackageKey) => T) {
  return Object.fromEntries(PACKAGES.map((p) => [p.key, make(p.key)])) as Record<PackageKey, T>;
}

/**
 * What one person on `pkg` costs a month: the package's price, whichever
 * functions are picked. A function is a slot in the package, not a line on the
 * bill, so there is nothing to add on.
 */
export function packagePerPerson(pkg: PackageKey) {
  return packagePrice(PACKAGE_BY_KEY[pkg]);
}

const QuoteContext = React.createContext<Quote | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [pkg, setPkg] = React.useState<PackageKey>("essentials");
  const [picks, setPicks] = React.useState(() => perPackage(startingPicks));
  const [people, setPeople] = React.useState(25);
  const [accounting, setAccounting] = React.useState(false);
  const [agents, setAgents] = React.useState(0);
  const [sellers, setSellers] = React.useState(0);

  const value = React.useMemo<Quote>(
    () => ({
      pkg,
      picks,
      people,
      accounting,
      agents,
      sellers,
      choosePackage: setPkg,
      togglePick: (to, key) => {
        setPkg(to);
        const size = PACKAGE_BY_KEY[to].picks;
        if (size === null) return;
        setPicks((prev) => {
          const mine = prev[to];
          if (mine.includes(key)) return { ...prev, [to]: mine.filter((k) => k !== key) };
          // Refused when it doesn't fit — Projects & Tasks needs two free picks.
          if (picksUsed([...mine, key]) > size) return prev;
          return { ...prev, [to]: [...mine, key] };
        });
      },
      setPeople: (n) => setPeople(clamp(n, 1, 2000)),
      setAccounting,
      setAgents: (n) => setAgents(clamp(n, 0, 200)),
      setSellers: (n) => setSellers(clamp(n, 0, 200)),
    }),
    [pkg, picks, people, accounting, agents, sellers],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const q = React.useContext(QuoteContext);
  const { amount, deskSystem } = useT();
  if (!q) throw new Error("useQuote must be used inside <QuoteProvider>");
  const plan = PACKAGE_BY_KEY[q.pkg];
  const all = plan.picks === null;
  const pickedModules = PICKABLE.filter((m) => all || q.picks[q.pkg].includes(m.key));
  const open = all ? 0 : Math.max(0, (plan.picks ?? 0) - picksUsed(q.picks[q.pkg]));
  // In the page's own money from here on: print these with `cash`.
  const perPerson = amount(packagePerPerson(q.pkg));
  const seats = perPerson * q.people;
  const desk = q.agents > 0 ? deskSystem + q.agents * amount(AGENT_PRICE) : 0;
  const total = seats + (q.accounting ? amount(ACCOUNTING_PRICE) : 0) + desk + q.sellers * amount(BUSINESS_PRICE);
  return { ...q, plan, all, pickedModules, open, perPerson, seats, total };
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
  // `label` comes already in the page's language (pricing-section passes t("employees")).
  const { t } = useT();
  return (
    <div className="lm-step">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label={t("Fewer {label}", { label })}>
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        inputMode="numeric"
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "")) || min)}
      />
      <button type="button" onClick={() => onChange(value + 1)} aria-label={t("More {label}", { label })}>
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
