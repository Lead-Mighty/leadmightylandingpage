"use client";

import React from "react";
import { clock, hm, overtimePayCents } from "../_lib/overtime";
import { dollars } from "../_lib/cpf";

const OPEN = 7 * 60;
const CLOSE = 22 * 60;
const START = 9 * 60;
const END = 18 * 60;
const LUNCH = [13 * 60, 14 * 60] as const;
const BASIC = 240_000;
const at = (m: number) => ((m - OPEN) / (CLOSE - OPEN)) * 100;

/** Minutes worked, with the lunch hour taken out where the day covers it. */
function worked(from: number, to: number) {
  const lunch = Math.max(0, Math.min(to, LUNCH[1]) - Math.max(from, LUNCH[0]));
  return to - from - lunch;
}

const WEEK: { day: string; from?: number; to?: number; off?: string }[] = [
  { day: "Mon", from: 536, to: 1084 },
  { day: "Tue", from: 552, to: 1111 },
  { day: "Wed", from: 538, to: 1080 },
  { day: "Thu", off: "Annual leave" },
];

/** The attendance page's opening: drag a day's clock-in and clock-out and read what the system makes of it. */
export function DayStrip() {
  const [from, setFrom] = React.useState(9 * 60 + 10);
  const [to, setTo] = React.useState(19 * 60 + 40);
  const mins = worked(from, to);
  const late = Math.max(0, from - START);
  const ot = Math.max(0, mins - 480);

  return (
    <div className="lm-pg-tool lm-rise">
      <div className="flex items-baseline justify-between gap-4">
        <p className="lm-h3 text-[1.1rem]">This week</p>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Shift 09:00 to 18:00
        </p>
      </div>

      <div className="lm-pg-week">
        {WEEK.map((d) => (
          <div key={d.day} className="lm-pg-day">
            <span className="lm-pg-day-name">{d.day}</span>
            <span className="lm-pg-track">
              <Shift />
              {d.off ? (
                <span className="lm-pg-off">{d.off}</span>
              ) : (
                <Bar from={d.from!} to={d.to!} />
              )}
            </span>
            <span className="lm-pg-day-sum lm-num">{d.off ? "" : hm(worked(d.from!, d.to!))}</span>
          </div>
        ))}
        <div className="lm-pg-day" data-live>
          <span className="lm-pg-day-name">Fri</span>
          <span className="lm-pg-track">
            <Shift />
            <Bar from={from} to={to} live />
            <span className="lm-pg-flag" style={{ left: `${at(from)}%` }}>
              {clock(from)}
            </span>
            <span className="lm-pg-flag" data-end style={{ left: `${at(to)}%` }}>
              {clock(to)}
            </span>
            <input
              type="range"
              className="lm-pg-thumb"
              aria-label="Clock-in time"
              aria-valuetext={clock(from)}
              min={OPEN}
              max={CLOSE}
              step={5}
              value={from}
              onChange={(e) => setFrom(Math.min(Number(e.target.value), to - 60))}
            />
            <input
              type="range"
              className="lm-pg-thumb"
              aria-label="Clock-out time"
              aria-valuetext={clock(to)}
              min={OPEN}
              max={CLOSE}
              step={5}
              value={to}
              onChange={(e) => setTo(Math.max(Number(e.target.value), from + 60))}
            />
          </span>
          <span className="lm-pg-day-sum lm-num">{hm(mins)}</span>
        </div>
        <div className="lm-pg-day lm-pg-axis" aria-hidden>
          <span />
          <span className="lm-pg-track">
            {[8, 10, 12, 14, 16, 18, 20].map((h) => (
              <i key={h} style={{ left: `${at(h * 60)}%` }}>
                {String(h).padStart(2, "0")}
              </i>
            ))}
          </span>
          <span />
        </div>
      </div>
      <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
        Drag Friday’s clock-in and clock-out
      </p>

      <dl className="lm-pg-reads" aria-live="polite">
        <div>
          <dt>Worked, less lunch</dt>
          <dd className="lm-total">{hm(mins)}</dd>
        </div>
        <div data-warn={late > 0 || undefined}>
          <dt>Clock-in</dt>
          <dd className="lm-total">{late ? `${hm(late)} late` : "On time"}</dd>
        </div>
        <div data-on={ot > 0 || undefined}>
          <dt>Overtime at 1.5×</dt>
          <dd className="lm-total">{ot ? dollars(overtimePayCents(BASIC, ot)) : "None"}</dd>
          {ot > 0 && <span className="lm-num text-xs">{hm(ot)} on a $2,400 basic salary</span>}
        </div>
      </dl>
    </div>
  );
}

function Shift() {
  return <span className="lm-pg-shift" style={{ left: `${at(START)}%`, width: `${at(END) - at(START)}%` }} aria-hidden />;
}

function Bar({ from, to, live }: { from: number; to: number; live?: boolean }) {
  // The day's first eight hours, then the overtime in a deeper colour.
  let normalEnd = to;
  if (worked(from, to) > 480) {
    normalEnd = from + 480;
    if (normalEnd > LUNCH[0]) normalEnd += Math.min(60, LUNCH[1] - Math.max(from, LUNCH[0]));
  }
  return (
    <>
      <span className="lm-pg-bar" data-live={live || undefined} style={{ left: `${at(from)}%`, width: `${at(normalEnd) - at(from)}%` }} aria-hidden />
      {normalEnd < to && <span className="lm-pg-bar" data-ot data-live={live || undefined} style={{ left: `${at(normalEnd)}%`, width: `${at(to) - at(normalEnd)}%` }} aria-hidden />}
      {from < LUNCH[0] && to > LUNCH[1] && (
        <span className="lm-pg-lunch" style={{ left: `${at(LUNCH[0])}%`, width: `${at(LUNCH[1]) - at(LUNCH[0])}%` }} aria-hidden />
      )}
    </>
  );
}
