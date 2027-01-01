"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { dollars } from "../../_lib/cpf";
import { dailyRate, partMonthPay } from "../../_lib/part-month";
import { FIRST_DAY, LAST_DAY, WEEKS, countDays, monthEnds, type Week } from "../../_lib/workdays";
import { halves, longDate, monthName, plural } from "./dates";
import { Count, DateInput, Field, Lines, Money, Notes, Results, Select, cents } from "./parts";

const MONTHS = Array.from({ length: 24 }, (_, i) => `${2026 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`);
const MONTH_OPTIONS = MONTHS.map((key) => ({ key, label: monthName(key) }));

/** The pay of someone who joined, left or took no-pay leave in the month. */
export function PartMonthCalculator() {
  const [month, setMonth] = React.useState("2027-01");
  const [gross, setGross] = React.useState("3500");
  const [week, setWeek] = React.useState<Week>(5);
  const [from, setFrom] = React.useState("2027-01-18");
  const [to, setTo] = React.useState("2027-01-31");
  const [unpaid, setUnpaid] = React.useState("");
  const [encash, setEncash] = React.useState("");

  const [first, last] = monthEnds(month);
  const pick = (m: string) => {
    const [a, b] = monthEnds(m);
    setMonth(m);
    // A whole month stays whole, and a part one keeps its dates of the month.
    setFrom(from === first ? a : `${m}-${from.slice(8)}` > b ? b : `${m}-${from.slice(8)}`);
    setTo(to === last ? b : `${m}-${to.slice(8)}` > b ? b : `${m}-${to.slice(8)}`);
  };

  const g = cents(gross);
  const all = countDays(first, last, week)!;
  const here = from >= first && to <= last && from >= FIRST_DAY && to <= LAST_DAY ? countDays(from, to, week) : null;
  const off = Math.min(Number(unpaid) || 0, here?.working ?? 0);
  const paid = here ? here.working - off : 0;
  const pay = here ? partMonthPay(g, paid, all.working) : 0;
  const daily = dailyRate(g, week);
  const out = Math.round(daily * (Number(encash) || 0));

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Field label="Monthly gross salary" hint="Basic pay and fixed allowances">
          <Money value={gross} onChange={setGross} />
        </Field>
        <Field label="Working week">
          <Select value={week} onChange={setWeek} options={WEEKS} />
        </Field>
        <span className="grid gap-[1.35rem] sm:col-span-2 sm:grid-cols-3 sm:items-end sm:gap-6">
          <Field label="Month">
            <Select value={month} onChange={pick} options={MONTH_OPTIONS} />
          </Field>
          <Field label="First day employed">
            <DateInput value={from} min={first} max={last} onChange={setFrom} />
          </Field>
          <Field label="Last day employed">
            <DateInput value={to} min={first} max={last} onChange={setTo} />
          </Field>
        </span>
        <Field label="Days of no-pay leave" hint="In those dates">
          <Count value={unpaid} onChange={setUnpaid} half />
        </Field>
        <Field label="Annual leave to pay out" hint="For someone who is leaving">
          <Count value={encash} onChange={setEncash} half />
        </Field>
      </form>

      <Results
        label={out ? "Pay for the month, with leave" : "Pay for the month"}
        answer={here ? dollars(pay + out) : "–"}
        lines={
          here
            ? [
                ["Days paid", halves(paid)],
                [`Working days in ${monthName(month).split(" ")[0]}`, halves(all.working)],
                ...(out ? ([["Salary", dollars(pay)], ["Leave paid out", dollars(out)]] as [string, string][]) : [["Salary not paid", dollars(g - pay)] as [string, string]]),
              ]
            : []
        }
        ask="Lead Mighty works out part months from each person's first and last day, and takes off no-pay leave."
        page={SOLUTIONS.payroll}
      />

      <div className="lm-pg-calc-more" data-two>
        {here ? (
          <>
            <div>
              <h2>How it was worked out</h2>
              <Lines
                rows={[
                  [`Salary ÷ ${halves(all.working)} working days`, dollars(Math.round(g / all.working))],
                  ["× days paid", halves(paid)],
                  ["Salary for the month", dollars(pay)],
                ]}
              />
            </div>
            <div>
              <h2>{out ? "The leave" : "Which days count"}</h2>
              {out ? (
                <Lines
                  rows={[
                    [`12 × salary ÷ (52 × ${halves(week)})`, dollars(Math.round(daily))],
                    ["× days of leave", halves(Number(encash))],
                    ["Leave paid out", dollars(out)],
                  ]}
                />
              ) : (
                <Notes
                  items={[
                    `From ${longDate(from)} to ${longDate(to)} there ${here.working === 1 ? "is" : "are"} ${plural(here.working, "working day")}.`,
                    here.named.length > 0 && `That includes ${here.named.map(([, n]) => n.replace(" (in lieu)", "")).join(" and ")}, which is paid like any other working day.`,
                    off > 0 && `${plural(off, "day")} of no-pay leave ${off <= 1 ? "is" : "are"} taken off.`,
                  ]}
                />
              )}
            </div>
          </>
        ) : (
          <p className="lm-lead">Choose a first and a last day in {monthName(month)}.</p>
        )}
      </div>
    </div>
  );
}
