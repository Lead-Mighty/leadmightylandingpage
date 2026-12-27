"use client";

import React from "react";
import { lastDayOfNotice, type NoticeUnit } from "../_lib/notice";

const LENGTHS: { label: string; n: number; unit: NoticeUnit }[] = [
  { label: "1 day", n: 1, unit: "day" },
  { label: "1 week", n: 1, unit: "week" },
  { label: "2 weeks", n: 2, unit: "week" },
  { label: "4 weeks", n: 4, unit: "week" },
  { label: "1 month", n: 1, unit: "month" },
  { label: "2 months", n: 2, unit: "month" },
  { label: "3 months", n: 3, unit: "month" },
];

const long = new Intl.DateTimeFormat("en-SG", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The date notice is given and its length in; the last day of employment out. */
export function NoticeCounter() {
  const [given, setGiven] = React.useState("2027-01-29");
  const [pick, setPick] = React.useState(4);
  const { n, unit } = LENGTHS[pick];
  const last = lastDayOfNotice(given, n, unit);
  return (
    <div className="lm-pg-tool lm-post-notice">
      <label>
        <span className="lm-post-label">Notice given on</span>
        <input type="date" className="lm-pg-input" value={given} min="2020-01-01" max="2099-12-31" onChange={(e) => setGiven(e.target.value)} />
      </label>
      <fieldset>
        <legend className="lm-post-label">Length of notice</legend>
        <span className="flex flex-wrap gap-2">
          {LENGTHS.map((l, i) => (
            <button key={l.label} type="button" className="lm-pg-pill" aria-pressed={i === pick} onClick={() => setPick(i)}>
              {l.label}
            </button>
          ))}
        </span>
      </fieldset>
      <p aria-live="polite">
        <span className="lm-post-label">Last day of employment</span>
        <span className="lm-total">{last ? long.format(new Date(`${last}T00:00:00Z`)) : "Choose a date"}</span>
      </p>
    </div>
  );
}
