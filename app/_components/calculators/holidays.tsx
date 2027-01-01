"use client";

import React from "react";
import { ArrowRight, CalendarPlus } from "lucide-react";
import Link from "next/link";
import { HOLIDAYS_2027, weekday } from "../../_lib/leave";
import { shortDate } from "./dates";
import { Choice } from "./parts";

const WEEKS = [
  { key: "5", label: "Mon to Fri" },
  { key: "6", label: "Mon to Sat" },
] as const;

/** The eleven, without the Monday in lieu. */
const ELEVEN = Object.entries(HOLIDAYS_2027).filter(([, name]) => !name.includes("in lieu"));

/** 2027's public holidays, and what each one gives someone on a five or a six-day week. */
export function HolidayList() {
  const [week, setWeek] = React.useState<"5" | "6">("5");
  const owed = (iso: string): { text: string; kind?: "lieu" | "choice" } => {
    const d = weekday(iso);
    if (d === 6) return { text: "Monday 8 Feb off instead", kind: "lieu" };
    if (d === 5 && week === "5") return { text: "Another day off, or a day’s pay", kind: "choice" };
    return { text: "Day off, paid" };
  };
  const choices = ELEVEN.filter(([d]) => owed(d).kind === "choice").length;

  return (
    <div className="lm-pg-calc">
      <div className="lm-pg-calc-in !grid-cols-1">
        <Choice label="Working week" value={week} onChange={setWeek} options={WEEKS} />
        <ol className="lm-pg-hols">
          {ELEVEN.map(([d, name]) => {
            const o = owed(d);
            return (
              <li key={d} data-kind={o.kind}>
                <time dateTime={d} className="lm-num">
                  {shortDate(d)}
                </time>
                <span>{name}</span>
                <span>{o.text}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lm-pg-calc-out">
        <p>Public holidays in 2027</p>
        <div aria-live="polite">
          <span className="lm-total">11</span>
          <dl>
            <div>
              <dt>Days off in the week</dt>
              <dd>{11 - choices}</dd>
            </div>
            <div>
              <dt>Saturdays to make up for</dt>
              <dd>{choices}</dd>
            </div>
            <div>
              <dt>Sundays, with the Monday off</dt>
              <dd>1</dd>
            </div>
          </dl>
        </div>
        <div className="lm-pg-calc-ask">
          <p>Put all of them in Google Calendar, Outlook or your phone, with the Monday off in February.</p>
          <a href="/resources/public-holidays-singapore/2027.ics" className="lm-btn lm-btn-sm" download>
            <CalendarPlus className="h-4 w-4" aria-hidden /> Download the calendar
          </a>
          <Link href="/blog/long-weekends-2027-singapore" className="inline-flex items-center gap-1.5 underline underline-offset-4">
            Plan the long weekends <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
