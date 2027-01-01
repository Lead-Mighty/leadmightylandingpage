"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { FIRST_DAY, LAST_DAY, WEEKS, addWorkingDays, countDays, type Week } from "../../_lib/workdays";
import { halves, longDate, plural, shortDate, weekdayName } from "./dates";
import { Choice, Count, DateInput, Field, Lines, Notes, Results, Select } from "./parts";

/** Working days between two dates, or the date a number of working days away. */
export function WorkingDaysCalculator() {
  const [mode, setMode] = React.useState<"between" | "after">("between");
  const [from, setFrom] = React.useState("2027-01-01");
  const [to, setTo] = React.useState("2027-12-31");
  const [n, setN] = React.useState("10");
  const [week, setWeek] = React.useState<Week>(5);

  const count = countDays(from, to, week);
  const lands = mode === "after" ? addWorkingDays(from, Number(n) || 0, week) : null;
  const way = lands ? countDays(from, lands, week) : null;
  const shown = mode === "between" ? count : way;
  const holidays = (shown?.named ?? []).map(([d, name]): [string, string] => [name, shortDate(d)]);
  const half = Math.ceil(holidays.length / 2);

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Choice
          label="What to work out"
          value={mode}
          onChange={setMode}
          options={[
            { key: "between", label: "Days between" },
            { key: "after", label: "Days from a date" },
          ]}
        />
        <Field label={mode === "between" ? "From" : "Starting from"} hint={mode === "between" ? undefined : "The day after is day one"}>
          <DateInput value={from} min={FIRST_DAY} max={LAST_DAY} onChange={setFrom} />
        </Field>
        {mode === "between" ? (
          <Field label="To" hint="Both days are counted">
            <DateInput value={to} min={from} max={LAST_DAY} onChange={setTo} />
          </Field>
        ) : (
          <Field label="Working days" hint="How many to count">
            <Count value={n} onChange={setN} placeholder="10" />
          </Field>
        )}
        <span className="sm:col-span-2">
          <Field label="Working week">
            <Select value={week} onChange={setWeek} options={WEEKS} />
          </Field>
        </span>
      </form>

      {mode === "between" ? (
        <Results
          label="Working days"
          answer={count ? halves(count.working - count.holidays) : "–"}
          lines={
            count
              ? [
                  ["Calendar days", String(count.calendar)],
                  ["Weekends and days off", halves(count.calendar - count.working)],
                  ["Public holidays on a working day", halves(count.holidays)],
                ]
              : []
          }
          ask="Counting these for leave? Lead Mighty leaves public holidays out of every application."
          page={SOLUTIONS.leave}
        />
      ) : (
        <Results
          label={`${plural(Number(n) || 0, "working day")} later`}
          answer={lands ? <span className="text-[0.62em]">{longDate(lands)}</span> : "–"}
          lines={
            lands && way
              ? [
                  ["Day of the week", weekdayName(lands)],
                  ["Calendar days away", String(way.calendar - 1)],
                ]
              : []
          }
          ask="Counting these for leave? Lead Mighty leaves public holidays out of every application."
          page={SOLUTIONS.leave}
        />
      )}

      <div className="lm-pg-calc-more">
        {shown ? (
          <div>
            <h2>Public holidays taken out</h2>
            {holidays.length ? (
              <div className="grid items-start sm:grid-cols-2 sm:gap-x-12">
                <Lines rows={holidays.slice(0, half)} />
                <Lines rows={holidays.slice(half)} />
              </div>
            ) : (
              <Notes items={["None falls on a working day in these dates."]} />
            )}
          </div>
        ) : (
          <p className="lm-lead">Choose dates in 2026 or 2027. The holidays for 2028 haven’t been announced.</p>
        )}
      </div>
    </div>
  );
}
