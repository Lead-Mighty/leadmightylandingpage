"use client";

import React from "react";
import { Camera, ChevronRight, ListFilter, Plus, Search, Upload, X } from "lucide-react";
import { addDays, HOLIDAYS_2027, leaveRun, weekday } from "../../_lib/leave";
import { Face } from "../app-screens";
import { TalkingAvatar } from "../talking-avatar";
import { Btn, Chip, Field, Filter, fresh, Input, PageHead, Select, Stage, Toast, typed, useStory, Win } from "./kit";

const WHO = "Wei Lin Tan";
const ASK = { from: "2027-05-18", to: "2027-05-21", reason: "Family trip" };
const PAST = [
  { type: "Annual Leave", dot: "#3b82f6", from: "2027-03-11", to: "2027-03-12" },
  { type: "Annual Leave", dot: "#3b82f6", from: "2027-02-09", to: "2027-02-11" },
];
const ENTITLED = 14;
const days = (r: { from: string; to: string }) => leaveRun(r.from, r.to).used;
const LEFT = ENTITLED - PAST.reduce((a, r) => a + days(r), 0);
const USED = days(ASK);

const SAY = {
  ask: "I'd like leave from 18 to 21 May for a family trip",
  open: "Sure. I'll open the leave form for you",
  check: `That's ${USED} days of annual leave. Thursday is Vesak Day, so it isn't counted. Shall I submit it?`,
  yes: "Yes, submit it",
  sent: "Done. It has gone to Adrian Koh for approval",
};

const AT = {
  ask: 900,
  open: 2700,
  form: 3500,
  type: 4300,
  start: 4900,
  end: 5400,
  reason: 5900,
  check: 6700,
  yes: 10000,
  press: 11000,
  closed: 11350,
  row: 11700,
  approved: 14200,
};
const LENGTH = 18400;

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const short = (iso: string) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
const slashes = (iso: string) => iso.split("-").reverse().join("/");

/** The assistant takes a spoken request, opens the app's own leave form, fills it and submits it. */
export function LeaveHero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { t, turning, playing } = useStory(ref, LENGTH);
  const still = !Number.isFinite(t);
  const open = !still && t >= AT.form && t < AT.closed;
  const sent = t >= AT.row;
  const approved = t >= AT.approved;

  // Who has the floor, and how much of the line has been said.
  const yours = t < AT.ask ? "" : t < AT.check ? SAY.ask : t >= AT.yes && t < AT.row ? SAY.yes : "";
  const theirs = t < AT.open ? "" : t < AT.check ? SAY.open : t < AT.yes ? SAY.check : t >= AT.row && t < AT.approved ? SAY.sent : "";
  const youSaid = typed(yours, t, t < AT.yes ? AT.ask : AT.yes);
  const reply = typed(theirs, t, t < AT.check ? AT.open : t < AT.yes ? AT.check : AT.row, 24);
  const talking = !still && reply.length < theirs.length;
  const awake = !still && t >= 300 && t < AT.approved;

  return (
    <Stage
      kind="leave"
      stageRef={ref}
      turning={turning}
      alt={`Drawn from the app: an employee asks the AI assistant for leave from 18 to 21 May. The assistant opens the leave form, fills in the type, the dates and the reason, and counts ${USED} days because Vesak Day falls on the Thursday. The request goes to the manager and comes back approved.`}
    >
      <Win url="hr.leadmighty.com/leave">
        <div className="lm-sh-page">
          <PageHead title="My leave" sub="Your requests, the team's calendar, and your balances." />
          <div className="lm-sh-balances">
            <span>
              <i style={{ background: "#3b82f6" }} />
              Annual Leave <b>{approved ? LEFT - USED : LEFT}</b>
              <small>/{ENTITLED}</small>
            </span>
            <span>
              <i style={{ background: "#ef4444" }} />
              Sick Leave <b>14</b>
              <small>/14</small>
            </span>
            <span className="lm-sh-wide">
              <i style={{ background: "#22c55e" }} />
              Childcare Leave <b>6</b>
              <small>/6</small>
            </span>
          </div>
          <div className="lm-sh-bar">
            <span className="lm-sh-search">
              <Search />
              Search comment / type
            </span>
            <Filter className="lm-sh-wide">All leave types</Filter>
            <Btn className="lm-sh-narrow">
              <ListFilter />
              Filters
            </Btn>
            <Btn tone="primary" className="lm-sh-bar-main">
              <Plus />
              Apply for leave
            </Btn>
          </div>

          <div className="lm-sh-table lm-sh-lv">
            <div className="lm-sh-tr lm-sh-th">
              <span>Leave type</span>
              <span>Date</span>
              <span>Count</span>
              <span>Status</span>
              <span />
            </div>
            <div className="lm-sh-grow" data-on={sent || undefined}>
              <div>
                <LeaveRow type="Annual Leave" dot="#3b82f6" {...ASK} fresh={fresh(t, AT.row, 1200)}>
                  {approved ? <Chip tone="approved">Approved</Chip> : <Chip tone="pending">Pending</Chip>}
                </LeaveRow>
              </div>
            </div>
            {PAST.map((r) => (
              <LeaveRow key={r.from} {...r}>
                <Chip tone="approved">Approved</Chip>
              </LeaveRow>
            ))}
          </div>

          <TeamCalendar shown={approved} />
        </div>

        <div className="lm-sh-veil" data-on={open || undefined} />
        <div className="lm-sh-dialog lm-sh-lv-dialog" data-on={open || undefined}>
          <X className="lm-sh-x" />
          <p className="lm-sh-dialog-title">Apply for leave</p>
          <p className="lm-sh-dialog-sub">Weekends and public holidays are excluded automatically.</p>
          <Field label="Leave type" hint={t >= AT.type ? `${LEFT} days available this year` : " "}>
            <Select value={t >= AT.type ? "Annual Leave" : ""} placeholder="Select leave type" hot={fresh(t, AT.type)} />
          </Field>
          <div className="lm-sh-two">
            <Field label="Start date">
              <Input date value={slashes(t >= AT.start ? ASK.from : "2027-05-04")} hot={fresh(t, AT.start)} />
            </Field>
            <Field label="End date">
              <Input date value={slashes(t >= AT.end ? ASK.to : t >= AT.start ? ASK.from : "2027-05-04")} hot={fresh(t, AT.end)} />
            </Field>
          </div>
          <Field label="Reason">
            <Input tall value={typed(ASK.reason, t, AT.reason, 45)} placeholder="Optional" hot={fresh(t, AT.reason, 1000)} />
          </Field>
          <div className="lm-sh-attach">
            <Btn>
              <Upload />
              Attach document (optional)
            </Btn>
            <Btn>
              <Camera />
              Take photo
            </Btn>
          </div>
          <div className="lm-sh-foot">
            <Btn>Cancel</Btn>
            <Btn tone="primary" className="lm-sh-foot-main" t={t} at={AT.press}>
              Submit
            </Btn>
          </div>
        </div>

        <Toast show={!still && t >= AT.closed + 100 && t < AT.closed + 2300}>Leave request submitted</Toast>
        <Toast show={!still && t >= AT.approved + 100 && t < LENGTH - 700}>Adrian Koh approved your leave</Toast>

        <div className="lm-sh-talk" data-awake={awake || undefined}>
          {youSaid && (
            <div key={yours} className="lm-sh-you" data-behind={!!theirs || undefined}>
              <Face name={WHO} />
              <Said said={youSaid} line={yours} />
            </div>
          )}
          {reply && (
            <div key={theirs} className="lm-sh-say">
              <Said said={reply} line={theirs} />
            </div>
          )}
          <div className="lm-sh-mode">
            <i data-ping={(awake && !talking) || undefined} />
            {talking ? "Talking" : "Listening"}
          </div>
          <span className="lm-sh-avatar">
            <TalkingAvatar talking={talking && playing} />
            <i />
          </span>
        </div>
      </Win>
    </Stage>
  );
}

/** A line as it is being said: the rest of it holds the bubble's size. */
function Said({ said, line }: { said: string; line: string }) {
  return (
    <p>
      {said}
      <span>{line.slice(said.length)}</span>
    </p>
  );
}

function LeaveRow({ type, dot, from, to, fresh: hot, children }: { type: string; dot: string; from: string; to: string; fresh?: boolean; children: React.ReactNode }) {
  return (
    <div className="lm-sh-tr" data-hot={hot || undefined}>
      <span className="lm-sh-type">
        <i style={{ background: dot }} />
        {type}
      </span>
      <span className="lm-sh-date">
        {short(from)} – {short(to)}
        <small>
          {DAYS[weekday(from)]} – {DAYS[weekday(to)]}
        </small>
      </span>
      <span className="lm-sh-count">{days({ from, to })} days</span>
      <span>{children}</span>
      <ChevronRight />
    </div>
  );
}

/** The week of the leave on the team's calendar: the holiday, and the days taken around it. */
function TeamCalendar({ shown }: { shown: boolean }) {
  const cells = Array.from({ length: 14 }, (_, i) => addDays("2027-05-17", i));
  return (
    <div className="lm-sh-cal">
      <p>
        <b>Team calendar</b>
        <span>May 2027</span>
      </p>
      <div>
        {DAYS.map((d) => (
          <em key={d}>{d}</em>
        ))}
        {cells.map((iso) => {
          const off = HOLIDAYS_2027[iso];
          const taken = iso >= ASK.from && iso <= ASK.to && !off;
          return (
            <span key={iso}>
              {Number(iso.slice(8))}
              {off && <small data-holiday>{off}</small>}
              {taken && (
                <small data-on={shown || undefined}>
                  <i />
                  Wei Lin<span className="lm-sh-wide">&nbsp;Tan</span>
                </small>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
