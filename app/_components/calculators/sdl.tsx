"use client";

import React from "react";
import { Plus, X } from "lucide-react";
import { SOLUTIONS } from "../site-pages";
import { dollars, sdlFor } from "../../_lib/cpf";
import { FUNDS, FUND_KEYS, fundFor, type FundKey } from "../../_lib/funds";
import { Money, Notes, Results, Select, cents } from "./parts";

type Row = { id: number; wages: string; fund: FundKey | "" };
const FUND_OPTIONS: { key: FundKey | ""; label: string }[] = [{ key: "", label: "No fund" }, ...FUND_KEYS.map((key) => ({ key, label: FUNDS[key].name }))];
const MOST = 30;

/** A month's SDL and self-help group money for a team, one line a person. */
export function SdlCalculator() {
  const [rows, setRows] = React.useState<Row[]>([
    { id: 1, wages: "4200", fund: "cdac" },
    { id: 2, wages: "2800", fund: "mbmf" },
    { id: 3, wages: "6500", fund: "sinda" },
  ]);
  const next = React.useRef(4);
  const set = (id: number, change: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...change } : r)));

  const exact = rows.reduce((sum, r) => sum + sdlFor(cents(r.wages)), 0);
  // The CPF Board rounds the company's total down to the dollar, not each person's.
  const sdl = Math.floor(exact / 100) * 100;
  const funds = FUND_KEYS.map((key) => ({ key, sum: rows.reduce((n, r) => n + (r.fund === key ? fundFor(key, cents(r.wages)) : 0), 0) })).filter((f) => f.sum > 0);

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <div className="lm-pg-people sm:col-span-2">
          <p aria-hidden>
            <span>Wages for the month</span>
            <span>Self-help group fund</span>
            <span>SDL</span>
            <span />
          </p>
          {rows.map((r, i) => (
            <div key={r.id} role="group" aria-label={`Person ${i + 1}`}>
              <Money value={r.wages} onChange={(wages) => set(r.id, { wages })} label={`Person ${i + 1}, wages`} />
              <Select value={r.fund} onChange={(fund) => set(r.id, { fund })} options={FUND_OPTIONS} />
              <span className="lm-num">{dollars(sdlFor(cents(r.wages)))}</span>
              <button type="button" onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))} disabled={rows.length === 1} aria-label={`Remove person ${i + 1}`}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ))}
          {rows.length < MOST && (
            <button type="button" className="lm-link text-[0.95rem]" onClick={() => setRows((all) => [...all, { id: next.current++, wages: "", fund: "" }])}>
              <Plus className="h-4 w-4" aria-hidden /> Add a person
            </button>
          )}
        </div>
      </form>

      <Results
        label="SDL for the month"
        answer={dollars(sdl, 0)}
        lines={[
          ["Before rounding down", dollars(exact)],
          ...funds.map((f) => [`${FUNDS[f.key].name}, from their pay`, dollars(f.sum)] as [string, string]),
          ["To send with the CPF", dollars(sdl + funds.reduce((n, f) => n + f.sum, 0))],
        ]}
        ask="Lead Mighty adds SDL and the funds to the CPF file, with everyone's own rate."
        page={SOLUTIONS.payroll}
      />

      <div className="lm-pg-calc-more">
        <div>
          <h2>Who pays which</h2>
          <Notes
            items={[
              "You pay SDL, for everyone who works in Singapore, foreign and part-time staff included.",
              "The employee pays the fund. You take it out of their salary and send it in with the CPF.",
            ]}
          />
        </div>
      </div>
    </div>
  );
}
