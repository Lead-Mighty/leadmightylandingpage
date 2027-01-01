"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { SICK_LEAVE, sickLeave } from "../../_lib/sick-leave";
import { longDate, plural } from "./dates";
import { Count, DateInput, Field, Notes, Results } from "./parts";

export function SickLeaveCalculator() {
  const [start, setStart] = React.useState("2026-09-14");
  const [on, setOn] = React.useState("2027-01-18");
  const [mc, setMc] = React.useState("");
  const [ward, setWard] = React.useState("");
  const r = sickLeave(start, on, { outpatient: Number(mc) || 0, hospital: Number(ward) || 0 });

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Field label="First day of work">
          <DateInput value={start} max={on} onChange={setStart} />
        </Field>
        <Field label="First day of the MC">
          <DateInput value={on} min={start} onChange={setOn} />
        </Field>
        <Field label="MC days already taken" hint="Outpatient, this year">
          <Count value={mc} onChange={setMc} half />
        </Field>
        <Field label="Hospitalisation days taken" hint="This year">
          <Count value={ward} onChange={setWard} half />
        </Field>
      </form>

      <Results
        label="Paid outpatient sick leave left"
        answer={
          r ? (
            <>
              {r.outpatientLeft} <small>{r.outpatientLeft === 1 ? "day" : "days"}</small>
            </>
          ) : (
            "–"
          )
        }
        lines={
          r
            ? [
                ["Months of service completed", String(r.months)],
                ["Hospitalisation leave left", plural(r.hospitalLeft, "day")],
                ...(r.next ? ([[`From ${longDate(r.next.on)}`, `${r.next.outpatient} or ${r.next.hospital}`]] as [string, string][]) : []),
              ]
            : []
        }
        ask="Lead Mighty gives new hires their sick leave month by month, and keeps the MC with the application."
        page={SOLUTIONS.leave}
      />

      <div className="lm-pg-calc-more">
        {r ? (
          <>
            <div>
              <h2>How it builds up</h2>
              <ol className="lm-pg-ramp">
                {SICK_LEAVE.map((s) => (
                  <li key={s.months} data-on={(r.months >= s.months && (s.months === 6 || r.months < s.months + 1)) || undefined}>
                    <span>{s.months === 6 ? "6 months on" : `${s.months} months`}</span>
                    <b>{s.outpatient}</b>
                    <span>or {s.hospital} in hospital</span>
                  </li>
                ))}
              </ol>
            </div>
            <Notes
              items={[
                r.months < 3
                  ? `Paid sick leave starts after three months of service, on ${longDate(r.next!.on)}. Time off before that is sick leave without pay, unless the contract is kinder.`
                  : "Hospitalisation days include the outpatient ones, so every MC day comes out of both.",
              ]}
            />
          </>
        ) : (
          <p className="lm-lead">Enter a first day of work, and an MC on or after it.</p>
        )}
      </div>
    </div>
  );
}
