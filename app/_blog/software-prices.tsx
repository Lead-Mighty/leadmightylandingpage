"use client";

import React from "react";
import { compare, type Extra } from "../_lib/payroll-prices";

const EXTRAS: { key: Extra; name: string }[] = [
  { key: "leave", name: "Leave" },
  { key: "claims", name: "Claims" },
  { key: "attendance", name: "Attendance" },
];

const MOST = 200;
const money = (n: number) => `$${n.toLocaleString("en-SG", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

/** How many people and which functions in; what each vendor's own price page comes to, lowest first. */
export function SoftwarePrices() {
  const [typed, setTyped] = React.useState("10");
  const [on, setOn] = React.useState<Extra[]>(["leave", "claims"]);
  const people = Math.min(MOST, Math.max(1, Math.floor(Number(typed)) || 1));
  const { priced, without } = compare(people, on);
  const flip = (key: Extra) => setOn((now) => (now.includes(key) ? now.filter((k) => k !== key) : [...now, key]));
  return (
    <div className="lm-pg-tool lm-post-prices">
      <div className="lm-post-prices-in">
        <label>
          <span className="lm-post-label">People you pay</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={MOST}
            className="lm-pg-input"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onBlur={() => setTyped(String(people))}
          />
        </label>
        <fieldset>
          <legend className="lm-post-label">Payroll, and</legend>
          <span className="flex flex-wrap gap-2">
            {EXTRAS.map((x) => (
              <button key={x.key} type="button" className="lm-pg-pill" aria-pressed={on.includes(x.key)} onClick={() => flip(x.key)}>
                {x.name}
              </button>
            ))}
          </span>
        </fieldset>
      </div>
      <ol aria-live="polite" aria-label={`A month for ${people} people, lowest first`}>
        {priced.map(({ vendor, quote }) => (
          <li key={vendor.name} data-ours={vendor.ours || undefined}>
            <span className="lm-post-prices-line">
              <b>{vendor.name}</b>
              {vendor.ours && <em>that’s us</em>}
              <span className="lm-leader" aria-hidden />
              <strong>{money(quote.monthly)}</strong>
            </span>
            <span className="lm-post-prices-note">
              {quote.plan}
              {quote.note && `. ${quote.note}`}
            </span>
          </li>
        ))}
      </ol>
      <p className="lm-pg-tool-note">
        Dollars a month, from each vendor’s price page on 28 December 2026.
        {without.length > 0 && ` ${without.map((v) => v.name).join(" and ")} ${without.length > 1 ? "have" : "has"} no price for attendance there.`}
      </p>
    </div>
  );
}
