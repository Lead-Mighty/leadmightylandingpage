"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BRIDGES, HOLIDAYS_2027, isOff, isoDay, leaveRun, weekday } from "../_lib/leave";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LONG_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const day = (iso: string) => Number(iso.slice(8));
const month = (iso: string) => Number(iso.slice(5, 7));
const plural = (n: number, s: string) => `${n} ${s}${n === 1 ? "" : "s"}`;
/** "Sat 6 to Sun 14 February" */
function span(from: string, to: string) {
  const same = month(from) === month(to);
  const name = (iso: string, withMonth: boolean) => `${DAYS[weekday(iso)]} ${day(iso)}${withMonth ? ` ${MONTHS[month(iso) - 1]}` : ""}`;
  return from === to ? name(from, true) : `${name(from, !same)} to ${name(to, true)}`;
}

/** The leave page's opening: pick days on the calendar; weekends and public holidays cost nothing. */
export function HolidayBridge() {
  const [m, setM] = React.useState(2);
  const [range, setRange] = React.useState<[string, string]>([BRIDGES[0].from, BRIDGES[0].to]);
  /** After the first press the next one sets the last day. */
  const [picking, setPicking] = React.useState(false);
  const [from, to] = range;
  const run = leaveRun(from, to);

  const count = new Date(Date.UTC(2027, m, 0)).getUTCDate();
  const lead = weekday(isoDay(2027, m, 1));

  const press = (iso: string) => {
    if (picking && iso >= from) {
      setRange([from, iso]);
      setPicking(false);
    } else {
      setRange([iso, iso]);
      setPicking(true);
    }
  };

  return (
    <div className="lm-pg-tool lm-rise">
      <div className="flex items-center justify-between gap-3">
        <p className="lm-h3 text-[1.15rem]" aria-live="polite">
          {MONTHS[m - 1]} 2027
        </p>
        <span className="flex gap-1">
          <button type="button" className="lm-pg-nav" aria-label="Previous month" disabled={m === 1} onClick={() => setM(m - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" className="lm-pg-nav" aria-label="Next month" disabled={m === 12} onClick={() => setM(m + 1)}>
            <ChevronRight className="h-4 w-4" />
          </button>
        </span>
      </div>

      <div className="lm-pg-cal mt-4">
        {DAYS.map((d) => (
          <span key={d} className="lm-pg-cal-head" aria-hidden>
            {d}
          </span>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const iso = isoDay(2027, m, i + 1);
          const holiday = HOLIDAYS_2027[iso];
          const picked = iso >= from && iso <= to && !isOff(iso);
          const free = iso >= run.from && iso <= run.to && isOff(iso);
          return (
            <button
              key={iso}
              type="button"
              className="lm-pg-cal-day"
              style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
              data-off={isOff(iso) || undefined}
              data-holiday={holiday ? "" : undefined}
              data-picked={picked || undefined}
              data-free={free || undefined}
              aria-pressed={iso >= from && iso <= to}
              aria-label={`${LONG_DAYS[weekday(iso)]} ${i + 1} ${MONTHS[m - 1]}${holiday ? `, ${holiday}` : ""}`}
              onClick={() => press(iso)}
            >
              <span className="lm-num">{i + 1}</span>
              {holiday && <small>{holiday.replace(" (in lieu)", "")}</small>}
            </button>
          );
        })}
      </div>

      <div className="lm-pg-bridge" aria-live="polite">
        <p>
          <span className="lm-total">{run.used}</span>
          <span>{run.used === 1 ? "day" : "days"} of leave</span>
        </p>
        <p data-off>
          <span className="lm-total">{run.off}</span>
          <span>
            {run.off === 1 ? "day" : "days"} off
            <small>{picking ? "Now press the last day" : span(run.from, run.to)}</small>
          </span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {BRIDGES.map((b) => {
          const r = leaveRun(b.from, b.to);
          const on = b.from === from && b.to === to;
          return (
            <button
              key={b.name}
              type="button"
              className="lm-pg-pill"
              aria-pressed={on}
              onClick={() => {
                setRange([b.from, b.to]);
                setPicking(false);
                setM(month(b.from));
              }}
            >
              {b.name}
              <span className="sr-only">
                : {plural(r.used, "day")} of leave, {plural(r.off, "day")} off
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
