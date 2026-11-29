"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { ACCOUNTING_PRICE, AGENT_PRICE, MODULES, type ModuleKey } from "./site-data";

// One quote for the whole page. The rate card in the hero writes to it and the
// pricing section reads the same state, so what a visitor ticks at the top is
// already on their quote when they scroll down to finish it.

type Quote = {
  modules: Set<ModuleKey>;
  people: number;
  accounting: boolean;
  agents: number;
  toggle: (key: ModuleKey) => void;
  setPeople: (n: number) => void;
  setAccounting: (on: boolean) => void;
  setAgents: (n: number) => void;
};

const QuoteContext = React.createContext<Quote | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [modules, setModules] = React.useState<Set<ModuleKey>>(
    () => new Set<ModuleKey>(["leave", "claims", "payroll"]),
  );
  const [people, setPeople] = React.useState(25);
  const [accounting, setAccounting] = React.useState(false);
  const [agents, setAgents] = React.useState(0);

  const value = React.useMemo<Quote>(
    () => ({
      modules,
      people,
      accounting,
      agents,
      toggle: (key) =>
        setModules((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        }),
      setPeople: (n) => setPeople(clamp(n, 1, 2000)),
      setAccounting,
      setAgents: (n) => setAgents(clamp(n, 0, 200)),
    }),
    [modules, people, accounting, agents],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const q = React.useContext(QuoteContext);
  if (!q) throw new Error("useQuote must be used inside <QuoteProvider>");
  const perPerson = MODULES.reduce((sum, m) => sum + (q.modules.has(m.key) ? m.price : 0), 0);
  const seats = perPerson * q.people;
  const total = seats + (q.accounting ? ACCOUNTING_PRICE : 0) + q.agents * AGENT_PRICE;
  return { ...q, perPerson, seats, total };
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
