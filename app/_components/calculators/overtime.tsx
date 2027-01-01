"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { dollars } from "../../_lib/cpf";
import { dailyRate } from "../../_lib/part-month";
import { OT_LIMIT, OT_MAX_HOURS, OT_MULTIPLIER, holidayPayCents, hourlyRateCents, overtimePayCents, restDayPayCents, type Work } from "../../_lib/overtime";
import { Choice, Count, Field, Lines, Money, Notes, Results, Select, cents } from "./parts";

const WORK: { key: Work; label: string }[] = [
  { key: "other", label: "Office or service" },
  { key: "manual", label: "Manual work" },
];
const DAYS = [5, 5.5, 6].map((key) => ({ key, label: key === 5.5 ? "5½ days" : `${key} days` }));

export function OvertimeCalculator() {
  const [work, setWork] = React.useState<Work>("other");
  const [basic, setBasic] = React.useState("2400");
  const [hours, setHours] = React.useState("10");
  const [week, setWeek] = React.useState(5);
  const [rest, setRest] = React.useState("");
  const [holiday, setHoliday] = React.useState("");

  const b = cents(basic);
  const h = Number(hours) || 0;
  const covered = b <= OT_LIMIT[work];
  const ot = overtimePayCents(b, h * 60);
  const restPay = restDayPayCents(b, week, Number(rest) || 0);
  const holidayPay = holidayPayCents(b, week, Number(holiday) || 0);
  const hourly = hourlyRateCents(b);

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Choice label="Kind of work" value={work} onChange={setWork} options={WORK} />
        <Field label="Monthly basic salary" hint="Without allowances, bonus or overtime">
          <Money value={basic} onChange={setBasic} />
        </Field>
        <Field label="Overtime hours" hint="In the month, past the normal hours">
          <Count value={hours} onChange={setHours} half />
        </Field>
        <Field label="Working week">
          <Select value={week} onChange={setWeek} options={DAYS} />
        </Field>
        <span className="grid grid-cols-2 items-end gap-4">
          <Field label="Rest days worked">
            <Count value={rest} onChange={setRest} />
          </Field>
          <Field label="Holidays worked">
            <Count value={holiday} onChange={setHoliday} />
          </Field>
        </span>
      </form>

      <Results
        label="Extra pay for the month"
        answer={dollars(ot + restPay + holidayPay)}
        lines={[
          ["Overtime, per hour", dollars(Math.round(hourly * OT_MULTIPLIER))],
          ["Overtime pay", dollars(ot)],
          ...(restPay ? ([["Rest days", dollars(restPay)]] as [string, string][]) : []),
          ...(holidayPay ? ([["Public holidays", dollars(holidayPay)]] as [string, string][]) : []),
          ["Salary with the extra pay", dollars(b + ot + restPay + holidayPay)],
        ]}
        ask="Lead Mighty counts the hours from clock-in and puts the overtime in the pay run."
        page={SOLUTIONS.attendance}
      />

      <div className="lm-pg-calc-more" data-two>
        <div>
          <h2>{covered ? "Overtime is owed by law at this salary" : "Overtime isn’t owed by law at this salary"}</h2>
          <Notes
            items={[
              covered
                ? `For ${work === "manual" ? "manual work" : "this kind of work"} the law covers a basic salary of up to ${dollars(OT_LIMIT[work], 0)} a month.`
                : `The law stops at ${dollars(OT_LIMIT[work], 0)} a month for ${work === "manual" ? "manual work" : "this kind of work"}. Above it, the contract decides. The sum here is what the same formula would give.`,
              "Managers and executives aren’t covered, whatever they earn.",
              h > OT_MAX_HOURS && `${h} hours is more than the ${OT_MAX_HOURS} hours of overtime a person may work in a month.`,
            ]}
          />
        </div>
        <div>
          <h2>How it was worked out</h2>
          <Lines
            rows={[
              ["12 × salary ÷ (52 × 44)", dollars(Math.round(hourly))],
              [`× ${OT_MULTIPLIER} for overtime`, dollars(Math.round(hourly * OT_MULTIPLIER))],
              ["A day’s basic pay", dollars(Math.round(dailyRate(b, week)))],
            ]}
          />
        </div>
      </div>
    </div>
  );
}
