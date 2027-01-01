"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SitePage } from "../site-pages";

/* What the calculators on /resources are made of: the fields on the left, the
   answer on navy. */

/** Digits and one dot, as typed; "" is nothing. */
const clean = (s: string) => s.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1").slice(0, 10);
export const cents = (s: string) => Math.round((Number(s) || 0) * 100);

/** The answer on navy, the figures behind it, and who can keep working it out. */
export function Results({ label, answer, lines, ask, page }: { label: string; answer: React.ReactNode; lines: [string, string][]; ask: string; page: SitePage }) {
  return (
    <div className="lm-pg-calc-out">
      <p>{label}</p>
      <div aria-live="polite">
        <span className="lm-total">{answer}</span>
        <dl>
          {lines.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="lm-pg-calc-ask">
        <p>{ask}</p>
        <Link href={page.path} className="lm-btn lm-btn-sm">
          See {page.name.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold">{label}</span>
      {hint && (
        <span className="mt-0.5 block text-[0.8rem]" style={{ color: "var(--muted)" }}>
          {hint}
        </span>
      )}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

export function Money({ value, onChange, label }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <span className="lm-pg-money">
      <span aria-hidden>$</span>
      <input
        className="lm-pg-input"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(clean(e.target.value))}
      />
    </span>
  );
}

/** A whole number, or a half where `half` allows one. Empty is nothing. */
export function Count({ value, onChange, placeholder = "0", label, half = false }: { value: string; onChange: (v: string) => void; placeholder?: string; label?: string; half?: boolean }) {
  return (
    <input
      className="lm-pg-input"
      inputMode={half ? "decimal" : "numeric"}
      autoComplete="off"
      placeholder={placeholder}
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value.replace(half ? /[^\d.]/g : /\D/g, "").slice(0, 5))}
    />
  );
}

export function DateInput({ value, onChange, min, max }: { value: string; onChange: (v: string) => void; min?: string; max?: string }) {
  return <input type="date" className="lm-pg-input" value={value} min={min} max={max} onChange={(e) => onChange(e.target.value)} />;
}

export function Select<T extends string | number>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: readonly { key: T; label: string }[] }) {
  return (
    <select className="lm-pg-select w-full" value={value} onChange={(e) => onChange(options.find((o) => String(o.key) === e.target.value)!.key)}>
      {options.map((o) => (
        <option key={o.key} value={o.key}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Two or three choices side by side, above the other fields. */
export function Choice<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: readonly { key: T; label: string }[] }) {
  return (
    <div className="lm-pg-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.key} type="button" aria-pressed={value === o.key} onClick={() => onChange(o.key)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Lines with a dotted leader between the name and the figure. */
export function Lines({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="lm-pg-lines">
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <span className="lm-leader" aria-hidden />
          <dd className="lm-num">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Notes({ items }: { items: (string | false | null | undefined)[] }) {
  return (
    <ul className="lm-pg-working">
      {items.filter(Boolean).map((l) => (
        <li key={l as string}>{l}</li>
      ))}
    </ul>
  );
}
