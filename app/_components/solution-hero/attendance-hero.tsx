"use client";

import React from "react";
import { CalendarClock, ChevronDown, ChevronLeft, ChevronRight, Clock, House, LocateFixed, LogOut, MapPin, QrCode, Users, UserRoundCheck } from "lucide-react";
import { clock, hm } from "../../_lib/overtime";
import { Face } from "../app-screens";
import { Btn, fresh, PageHead, Pointer, Stage, useStory, Win } from "./kit";

const START = 9 * 60;
const END = 18 * 60;
const BREAK = 60;
const SCHEDULED = END - START - BREAK;
const IN = 9 * 60 + 10;
const OUT = 19 * 60 + 40;

/** The day on HR's side. The first is the phone in front. */
const TEAM = [
  { name: "Marcus Lim", from: IN, to: OUT },
  { name: "Serena Wong", from: 8 * 60 + 55, to: 18 * 60 + 5 },
  { name: "Rachel Chua", from: 8 * 60 + 52, to: 18 * 60 },
  { name: "Farah Osman", from: 8 * 60 + 58, to: 18 * 60 + 10 },
  { name: "Nurul Huda", from: 9 * 60, to: 18 * 60 + 2 },
];

const AT = {
  press: 1500,
  choose: 1750,
  scan: 3000,
  camera: 3200,
  read: 4900,
  in: 5300,
  run: 6900,
  evening: 10300,
  out: 11100,
  done: 11350,
  report: 12700,
};
const LENGTH = 17800;

/** The working day's clock: real minutes until the clock-in, then the hours run past. */
function minuteAt(t: number) {
  if (t < AT.in) return IN;
  if (t < AT.run) return IN;
  if (t >= AT.evening) return OUT;
  const k = (t - AT.run) / (AT.evening - AT.run);
  return Math.round(IN + (OUT - IN) * (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)));
}
/** Minutes worked by now, less the lunch break once the day covers it. */
const worked = (from: number, to: number) => to - from - (to >= 14 * 60 ? BREAK : 0);

/** Clocking in on the phone with the office's QR code, and the same day on HR's screen. */
export function AttendanceHero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { t, turning } = useStory(ref, LENGTH);
  const still = !Number.isFinite(t);
  const now = minuteAt(t);
  const isIn = t >= AT.in && t < AT.done;
  const finished = t >= AT.done;
  const report = t >= AT.report;

  return (
    <Stage
      kind="attendance"
      stageRef={ref}
      turning={turning}
      alt={`Drawn from the app: an employee presses Clock In on a phone and scans the office's QR code at ${clock(IN)}, ${IN - START} minutes late. The day appears on HR's screen as it happens. After clocking out at ${clock(OUT)} the report shows ${hm(worked(IN, OUT))} worked against ${hm(SCHEDULED)} scheduled, ${hm(worked(IN, OUT) - SCHEDULED)} more.`}
    >
      <Win url="hr.leadmighty.com/hr/attendance" className="lm-sh-at-win">
        <div className="lm-sh-page">
          <PageHead title="Attendance" sub="Clock-ins across the organisation, and correction requests." />
          <div className="lm-sh-tabs">
            <span data-on={!report || undefined}>Clock-ins</span>
            <span data-on={report || undefined}>Report</span>
            <span className="lm-sh-wide">Configuration</span>
            <span className="lm-sh-wide">QR &amp; location</span>
          </div>
          {report ? <Report t={t} /> : <DayBoard now={now} t={t} />}
        </div>
      </Win>

      <div className="lm-sh-phone">
        <div className="lm-sh-phone-screen">
          <div className="lm-sh-phone-status">
            <span>{clock(now)}</span>
            <i />
            <svg viewBox="0 0 44 12">
              <path d="M1 8h2v3H1zM5 6h2v5H5zM9 4h2v7H9zM13 1h2v10h-2z" fill="currentColor" />
              <rect x="22" y="1.5" width="18" height="9" rx="2.6" fill="none" stroke="currentColor" strokeOpacity=".5" />
              <rect x="23.6" y="3.1" width="12.4" height="5.8" rx="1.5" fill="currentColor" />
              <path d="M41.6 4.4v3.2c.8-.2 1.3-.8 1.3-1.6s-.5-1.4-1.3-1.6z" fill="currentColor" fillOpacity=".5" />
            </svg>
          </div>
          <div className="lm-sh-phone-page">
            <p className="lm-sh-title">Attendance</p>
            <ClockCard t={t} now={now} isIn={isIn} finished={finished} />
            <WhereCard now={now} isIn={t >= AT.in} finished={finished} />
          </div>

          <div className="lm-sh-veil" data-on={(!still && t >= AT.choose && t < AT.in) || undefined} />
          <div className="lm-sh-dialog lm-sh-at-dialog" data-on={(!still && t >= AT.choose && t < AT.in) || undefined}>
            {t < AT.camera || still ? (
              <>
                <p className="lm-sh-dialog-title">Clock In</p>
                <p className="lm-sh-dialog-sub">Choose how you’re starting your day.</p>
                <div className="lm-sh-way" data-down={fresh(t, AT.scan, 220) || undefined}>
                  <i>
                    <QrCode />
                  </i>
                  <span>
                    <b>Scan office QR</b>
                    Clocks you in to the Office.
                  </span>
                  <small>Your camera opens next</small>
                  {!still && <Pointer touch t={t} at={AT.scan} />}
                </div>
                <div className="lm-sh-way" data-amber>
                  <i>
                    <House />
                  </i>
                  <span>
                    <b>Clock In Remotely</b>
                    Records your clock in remotely, not in office.
                  </span>
                </div>
              </>
            ) : (
              <>
                <p className="lm-sh-dialog-title">Scan office QR code</p>
                <p className="lm-sh-dialog-sub">Point your camera at the QR code on display.</p>
                <div className="lm-sh-camera" data-read={t >= AT.read || undefined}>
                  <div className="lm-sh-poster">
                    <Qr />
                    <b>Singapore office</b>
                  </div>
                  <i />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Stage>
  );
}

function ClockCard({ t, now, isIn, finished }: { t: number; now: number; isIn: boolean; finished: boolean }) {
  const still = !Number.isFinite(t);
  const late = t >= AT.in;
  return (
    <div className="lm-sh-clock" data-in={isIn || undefined}>
      <span className="lm-sh-pill" data-in={isIn || undefined}>
        <i />
        {isIn ? "Clocked in" : "Not clocked in"}
      </span>
      <div>
        <p className="lm-sh-time">{isIn ? hm(now - IN) || "0m" : clock(now)}</p>
        <p className="lm-sh-since">{isIn ? `Since ${clock(IN)} · Singapore` : "Fri, 15-01-2027"}</p>
      </div>
      <p className="lm-sh-hours">
        <CalendarClock />
        <b>
          {clock(START)} – {clock(END)}
        </b>
        {late ? <em>Late by {IN - START}m</em> : <span>{hm(SCHEDULED)} · 60m break</span>}
      </p>
      <div className="lm-sh-cells">
        <span>
          Worked today <b>{finished ? hm(worked(IN, OUT)) : "0m"}</b>
        </span>
        <span>
          Sessions <b>{t >= AT.in ? 1 : "–"}</b>
        </span>
      </div>
      {isIn ? (
        <Btn tone="red" touch t={t} at={AT.out}>
          <LogOut />
          Clock Out
        </Btn>
      ) : (
        <Btn tone="green" touch t={still ? undefined : t} at={AT.press}>
          <ClockPlay />
          Clock In
        </Btn>
      )}
      <p className="lm-sh-locate">
        <LocateFixed />
        Location looks wrong?
        <ChevronDown />
      </p>
    </div>
  );
}

/** The second card on the page: the place each press was recorded at. */
function WhereCard({ isIn, finished }: { now: number; isIn: boolean; finished: boolean }) {
  return (
    <div className="lm-sh-where">
      <p>
        <b>Where you clocked</b>
      </p>
      <div>
        <p>
          {isIn ? clock(IN) : "Nothing clocked yet today"}
          {isIn && (
            <>
              <span>→</span>
              <b data-in={!finished || undefined}>{finished ? clock(OUT) : "now"}</b>
            </>
          )}
        </p>
        <svg viewBox="0 0 220 96" preserveAspectRatio="xMidYMid slice">
          <rect width="220" height="96" fill="#eef2f0" />
          <path d="M0 70c40-14 70 8 110-6s70-20 110-14v46H0z" fill="#d6e7f5" />
          <path d="M-4 34 224 14M30-4 58 100M104-4l10 104M168-4l22 104M-4 62 224 44" stroke="#fff" strokeWidth="6" fill="none" />
          <path d="M66 28h26v18H68zM124 22h28v16h-26zM126 50l28-3 2 12-29 3z" fill="#dfe5e2" />
        </svg>
        <MapPin data-on={isIn || undefined} />
      </div>
    </div>
  );
}

/** HR's day: a column for each person, filling down as the hours pass. */
function DayBoard({ now, t }: { now: number; t: number }) {
  const FROM = 8 * 60;
  const SPAN = 13 * 60;
  const y = (m: number) => `${((m - FROM) / SPAN) * 100}%`;
  const here = TEAM.filter((p, i) => (i === 0 ? t >= AT.in : true));
  const total = here.reduce((a, p) => a + Math.max(0, worked(p.from, Math.min(now, p.to))), 0);
  const current = here.filter((p, i) => (i === 0 ? t < AT.done : now < p.to)).length;
  return (
    <>
      <p className="lm-sh-day">
        <span className="lm-sh-month">
          <Btn>
            <ChevronLeft />
          </Btn>
          <Btn>
            <ChevronRight />
          </Btn>
        </span>
        <Btn>Today</Btn>
        <b>Fri 15 Jan</b>
      </p>
      <div className="lm-sh-stats">
        <span>
          <small>
            <Users />
            Clocked in
          </small>
          <b>
            {here.length}/{TEAM.length}
          </b>
        </span>
        <span>
          <small>
            <UserRoundCheck />
            Currently in
          </small>
          <b>{current}</b>
        </span>
        <span>
          <small>
            <Clock />
            Total hours
          </small>
          <b>{hm(total)}</b>
        </span>
      </div>
      <div className="lm-sh-board">
        <div className="lm-sh-board-head">
          <span />
          {TEAM.map((p, i) => {
            const on = i > 0 || t >= AT.in;
            const live = i === 0 ? t < AT.done : now < p.to;
            return (
              <span key={p.name}>
                <Face name={p.name} />
                <span>
                  <b>{p.name.split(" ")[0]}</b>
                  <small>
                    {on ? hm(Math.max(0, worked(p.from, Math.min(now, p.to)))) : "Not in"}
                    {on && live && <i />}
                  </small>
                </span>
              </span>
            );
          })}
        </div>
        <div className="lm-sh-board-body">
          <span className="lm-sh-axis">
            {[9, 11, 13, 15, 17, 19].map((h) => (
              <i key={h} style={{ top: y(h * 60) }}>
                {clock(h * 60)}
              </i>
            ))}
          </span>
          {TEAM.map((p, i) => {
            const on = i > 0 || t >= AT.in;
            const live = i === 0 ? t < AT.done : now < p.to;
            const to = Math.min(now, p.to);
            return (
              <span key={p.name}>
                {on && (
                  <span
                    className="lm-sh-block"
                    data-live={live || undefined}
                    data-first={i === 0 || undefined}
                    style={{ top: y(p.from), height: `max(2.7em, ${((to - p.from) / SPAN) * 100}%)` }}
                  >
                    <span>
                      <b>{clock(p.from)}</b>
                      In office (QR)
                    </span>
                    {to - p.from > 120 && <b>{live ? "now" : clock(p.to)}</b>}
                  </span>
                )}
              </span>
            );
          })}
          <span className="lm-sh-now" style={{ top: y(now) }} />
        </div>
      </div>
    </>
  );
}

/** The report the same presses add up to. */
function Report({ t }: { t: number }) {
  const rows = TEAM.map((p) => ({ ...p, mins: worked(p.from, p.to) }));
  const total = rows.reduce((a, r) => a + r.mins, 0);
  const planned = SCHEDULED * rows.length;
  return (
    <div className="lm-sh-report">
      <p className="lm-sh-day">
        <Btn>Today</Btn>
        <b>Fri 15 Jan</b>
      </p>
      <div className="lm-sh-stats">
        <span>
          <small>Hours clocked</small>
          <b>{hm(total)}</b>
        </span>
        <span>
          <small>Scheduled</small>
          <b>{hm(planned)}</b>
        </span>
        <span>
          <small>Additional</small>
          <b data-up>+{hm(total - planned)}</b>
        </span>
      </div>
      <div className="lm-sh-table lm-sh-rp">
        <div className="lm-sh-tr lm-sh-th">
          <span>Employee</span>
          <span>Fri 15</span>
          <span>Clocked</span>
          <span>Additional</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.name} className="lm-sh-tr" data-hot={(i === 0 && t < LENGTH) || undefined} style={{ animationDelay: `${i * 70}ms` }}>
            <span className="lm-sh-who">
              <Face name={r.name} />
              {r.name}
            </span>
            <span className="lm-sh-date">
              {clock(r.from)} → {clock(r.to)}
            </span>
            <span>
              <b>{hm(r.mins)}</b>
              <small> / {hm(SCHEDULED)}</small>
            </span>
            <span data-up={r.mins > SCHEDULED || undefined}>{r.mins > SCHEDULED ? `+${hm(r.mins - SCHEDULED)}` : "–"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The app's clock-in glyph: a clock face with a play mark. */
function ClockPlay() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 7v5l2 2M17 22l5-3-5-3zM13 21a9 9 0 1 1 7.9-7" />
    </svg>
  );
}

/** A made-up pattern in the shape of a QR code; it holds nothing. */
function Qr() {
  const N = 21;
  const corner = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  const cells: string[] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!corner(x, y) && (x * 7 + y * 13 + x * y * 3 + ((x * x + y) % 5)) % 5 < 2) cells.push(`M${x} ${y}h1v1h-1z`);
  return (
    <svg viewBox="-1 -1 23 23" shapeRendering="crispEdges">
      <path d={cells.join("")} fill="#0f172a" />
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([x, y]) => (
        <g key={`${x}${y}`} fill="#0f172a">
          <path d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z`} fillRule="evenodd" />
          <path d={`M${x + 2} ${y + 2}h3v3h-3z`} />
        </g>
      ))}
    </svg>
  );
}
