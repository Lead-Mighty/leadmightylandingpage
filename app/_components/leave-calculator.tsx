"use client";

import React from "react";
import { Field, Results } from "./cpf-calculator";
import { SOLUTIONS } from "./site-pages";
import { annualLeave, minimumDays } from "../_lib/leave";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ordinal = (n: number) => `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10 < 4 ? n % 10 : 0]}`;
const trim = (n: number) => String(Math.round(n * 100) / 100);
const plural = (n: number, s: string) => `${n} ${s}${n === 1 ? "" : "s"}`;

/** Pro-rated annual leave from two dates, drawn as the twelve months of the service year. */
export function LeaveCalculator() {
  const [start, setStart] = React.useState("2026-03-16");
  const [end, setEnd] = React.useState("2026-12-31");
  const [own, setOwn] = React.useState("");
  const [taken, setTaken] = React.useState("");
  const companyDays = own === "" ? undefined : Number(own);
  const r = annualLeave(start, end, companyDays);
  const used = Number(taken) || 0;

  // The first month of the service year the date falls in.
  const first = start ? Number(start.slice(5, 7)) - 1 : 0;

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Field label="First day of work">
          <input type="date" className="lm-pg-input" value={start} max={end} onChange={(e) => setStart(e.target.value)} />
        </Field>
        <Field label="Count up to" hint="The last day of work, or the end of the year">
          <input type="date" className="lm-pg-input" value={end} min={start} onChange={(e) => setEnd(e.target.value)} />
        </Field>
        <Field label="Your company's days a year" hint="Leave it empty to use MOM's minimum">
          <Days value={own} onChange={setOwn} placeholder={r ? String(minimumDays(r.serviceYear)) : "7"} />
        </Field>
        <Field label="Days already taken">
          <Days value={taken} onChange={setTaken} placeholder="0" />
        </Field>
      </form>

      <Results
        label="Annual leave earned"
        answer={
          r ? (
            <>
              {r.days} <small>{r.days === 1 ? "day" : "days"}</small>
            </>
          ) : (
            "–"
          )
        }
        lines={
          r
            ? [
                ["Year of service", ordinal(r.serviceYear)],
                ["Completed months", String(r.months)],
                ["Leave for a full year", plural(r.entitlement, "day")],
                ...(used > 0
                  ? ([[used > r.days ? "Taken but not yet earned" : "Left after leave taken", plural(Number(trim(Math.abs(r.days - used))), "day")]] as [string, string][])
                  : []),
              ]
            : []
        }
        ask="Counting this for a team? Lead Mighty keeps every balance up to date, joiners and leavers included."
        page={SOLUTIONS.leave}
      />

      <div className="lm-pg-calc-more">
        {!r ? (
          <p className="lm-lead">Enter a first day, and a date after it to count up to.</p>
        ) : (
          <>
            <div>
              <h2>{plural(r.months, "completed month")} of twelve</h2>
              <ol className="lm-pg-months" aria-label={`${plural(r.months, "completed month")} of twelve`}>
                {Array.from({ length: 12 }, (_, i) => (
                  <li key={i} data-done={i < r.months || undefined} style={{ "--i": i } as React.CSSProperties}>
                    <span>{MONTHS[(first + i) % 12]}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-2.5 text-sm" style={{ color: "var(--ink-2)" }}>
                A month that isn’t complete doesn’t count.
              </p>
            </div>
            <div>
              <h2>How it was worked out</h2>
              <div className="lm-pg-sum">
                {r.eligible ? (
                  <>
                    <span>
                      <b>{r.months}</b> ÷ 12 months
                    </span>
                    <i>×</i>
                    <span>
                      <b>{trim(r.entitlement)}</b> days a year
                    </span>
                    <i>=</i>
                    <span>
                      <b>{trim(r.exact)}</b>
                      {Number.isInteger(Math.round(r.exact * 100) / 100) ? "" : `, rounded to ${r.days}`}
                    </span>
                  </>
                ) : (
                  <span>Annual leave under the Employment Act starts after three months of service. This is {plural(r.totalMonths, "completed month")}.</span>
                )}
              </div>
              {companyDays !== undefined && companyDays < r.entitlement && (
                <p className="mt-3 text-sm font-medium" style={{ color: "var(--rose)" }}>
                  {companyDays} {companyDays === 1 ? "day" : "days"} is below MOM’s minimum for this year of service, so the minimum of {r.entitlement} is used.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Days({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      className="lm-pg-input"
      inputMode="decimal"
      autoComplete="off"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))}
    />
  );
}
