"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { addDays } from "../../_lib/leave";
import { maternityLeave, type Plan } from "../../_lib/maternity";
import { longDate } from "./dates";
import { Choice, DateInput, Field, Notes, Results, Select } from "./parts";

const CHILD = [
  { key: "yes", label: "A Singapore citizen" },
  { key: "no", label: "Not a citizen" },
] as const;
const ORDER = [
  { key: 1, label: "1st or 2nd" },
  { key: 3, label: "3rd or later" },
] as const;
const SERVED = [
  { key: "yes", label: "3 months or more" },
  { key: "no", label: "Less than 3 months" },
] as const;
const DAYS = [5, 5.5, 6, 4, 3].map((key) => ({ key, label: key === 5.5 ? "5½ days" : `${key} days` }));

export function MaternityCalculator() {
  const [plan, setPlan] = React.useState<Plan>("block");
  const [due, setDue] = React.useState("2027-07-07");
  const [start, setStart] = React.useState("");
  const [child, setChild] = React.useState<"yes" | "no">("yes");
  const [order, setOrder] = React.useState<1 | 3>(1);
  const [served, setServed] = React.useState<"yes" | "no">("yes");
  const [week, setWeek] = React.useState(5);

  const begins = start || (/^\d{4}-\d{2}-\d{2}$/.test(due) ? addDays(due, -28) : "");
  const m = maternityLeave({ due, start: begins, citizen: child === "yes", served: served === "yes", order, plan, daysAWeek: week });

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Choice
          label="How to take it"
          value={plan}
          onChange={setPlan}
          options={[
            { key: "block", label: "All at once" },
            { key: "split", label: "8 weeks, then days" },
          ]}
        />
        <Field label="Baby due on">
          <DateInput value={due} onChange={setDue} />
        </Field>
        <Field label="Leave starts on" hint="Empty for four weeks before">
          <DateInput value={start} min={m?.earliest} max={due} onChange={setStart} />
        </Field>
        <Field label="The child will be">
          <Select value={child} onChange={setChild} options={CHILD} />
        </Field>
        <Field label="Which child is it?">
          <Select value={order} onChange={setOrder} options={ORDER} />
        </Field>
        <Field label="With the employer, by the birth">
          <Select value={served} onChange={setServed} options={SERVED} />
        </Field>
        <Field label="Days worked a week">
          <Select value={week} onChange={setWeek} options={DAYS} />
        </Field>
      </form>

      <Results
        label="Maternity leave"
        answer={
          m ? (
            <>
              {m.weeks} <small>weeks</small>
            </>
          ) : (
            "–"
          )
        }
        lines={
          m
            ? [
                ["First day", longDate(m.from)],
                [plan === "block" ? "Last day" : "First 8 weeks end", longDate(m.blockEnds)],
                ...(m.days ? ([["Days left to use", String(m.days)], ["Use them by", longDate(m.useBy)]] as [string, string][]) : []),
                ["Paid by right", m.paidWeeks ? `${m.paidWeeks} weeks` : "No"],
                ["Tell the employer by", longDate(m.tellBy)],
              ]
            : []
        }
        ask="Lead Mighty holds the block and the days after it, and shows the team who is away."
        page={SOLUTIONS.leave}
      />

      <div className="lm-pg-calc-more">
        {m ? (
          <div>
            <h2>Who pays</h2>
            <Notes
              items={[
                m.scheme === "gpml" && order === 1 && "The employer pays the first 8 weeks. The Government pays back the last 8, up to $10,000 for each 4 weeks, $20,000 in all.",
                m.scheme === "gpml" && order === 3 && "The employer pays the salary and the Government pays back all 16 weeks, up to $10,000 for each 4 weeks, $40,000 in all.",
                m.scheme === "act" && m.paidWeeks > 0 && "The employer pays the first 8 weeks and gets nothing back. The last 4 are unpaid unless the contract says otherwise.",
                m.scheme === "act" && served === "yes" && !m.paidWeeks && "With two or more living children already, the 12 weeks are unpaid unless the contract says otherwise.",
                served === "no" && "Without three months of service before the birth, the 12 weeks are unpaid unless the contract says otherwise.",
                served === "no" && child === "yes" && "An employer can still agree to give the 16 weeks, and the Government pays back its part.",
                plan === "split" && "Taking part of it as days needs the employer’s agreement.",
                m.moved && "Leave can start 28 days before the due date at the earliest, and on it at the latest, so the start was moved.",
              ]}
            />
          </div>
        ) : (
          <p className="lm-lead">Enter the date the baby is due.</p>
        )}
      </div>
    </div>
  );
}
