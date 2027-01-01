"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { CHILDCARE_CAP, CHILDCARE_YEAR, childcareLeave, type Children } from "../../_lib/childcare";
import { longDate, plural } from "./dates";
import { Choice, DateInput, Field, Notes, Results, Select } from "./parts";

const BORN = Array.from({ length: 13 }, (_, i) => CHILDCARE_YEAR - i).map((y) => ({ key: y, label: `${y}, turns ${CHILDCARE_YEAR - y} in ${CHILDCARE_YEAR}`.replace("turns 0 in 2027", "born this year") }));
const CHILDREN: { key: Children; label: string }[] = [
  { key: 1, label: "1 child" },
  { key: 2, label: "2 children" },
  { key: 3, label: "3 or more" },
];
const CITIZEN = [
  { key: "yes", label: "Singapore citizen" },
  { key: "no", label: "Not a citizen" },
] as const;

const NAMES = { six: "Childcare leave", extended: "Extended", act: "Employment Act", new: "The new days", none: "" };

/** One parent's childcare leave in 2027, by today's law or the new days. */
export function ChildcareCalculator() {
  const [scheme, setScheme] = React.useState<"law" | "new">("law");
  const [born, setBorn] = React.useState(2023);
  const [children, setChildren] = React.useState<Children>(1);
  const [citizen, setCitizen] = React.useState<"yes" | "no">("yes");
  const [start, setStart] = React.useState("2027-03-01");
  const [last, setLast] = React.useState("");

  const r = childcareLeave({ scheme, citizen: citizen === "yes", youngestBorn: born, children, start, last: last || undefined });
  const partYear = r && r.months < 12;
  const cap = CHILDCARE_CAP * (r?.days ?? 0);

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Choice
          label="Which entitlement"
          value={scheme}
          onChange={setScheme}
          options={[
            { key: "law", label: "The law in 2027" },
            { key: "new", label: "The new days" },
          ]}
        />
        <Field label="Youngest child born in">
          <Select value={born} onChange={setBorn} options={BORN} />
        </Field>
        <Field label="The child is a">
          <Select value={citizen} onChange={setCitizen} options={CITIZEN} />
        </Field>
        {scheme === "new" && (
          <span className="sm:col-span-2">
            <Field label="Citizen children aged 12 or younger" hint="Count a child until the end of the year they turn 12">
              <Select value={children} onChange={setChildren} options={CHILDREN} />
            </Field>
          </span>
        )}
        <Field label="Parent's first day at work">
          <DateInput value={start} max="2027-12-31" onChange={setStart} />
        </Field>
        <Field label="Last day, if they are leaving" hint="Leave it empty if not">
          <DateInput value={last} min={start} onChange={setLast} />
        </Field>
      </form>

      <Results
        label="Childcare leave in 2027"
        answer={
          r ? (
            <>
              {r.days} <small>{r.days === 1 ? "day" : "days"}</small>
            </>
          ) : (
            "–"
          )
        }
        lines={
          r && r.days
            ? [
                ["Which kind", NAMES[r.kind]],
                ["From", longDate(r.from)],
                ["Employer gets back", r.kind === "act" ? "Nothing" : `Up to $${cap.toLocaleString("en-SG")}`],
              ]
            : []
        }
        ask="Lead Mighty keeps each child's birthday and gives the right days to the right parents."
        page={SOLUTIONS.leave}
      />

      <div className="lm-pg-calc-more">
        {!r ? (
          <p className="lm-lead">Enter a first day at work, and a last day after it if there is one.</p>
        ) : (
          <div>
            <h2>Why {plural(r.days, "day")}</h2>
            <Notes
              items={[
                r.why === "age" && (citizen === "yes" ? "Childcare leave ends with the year the youngest child turns 12." : "Without citizenship, childcare leave stops before the year the child turns 7."),
                r.why === "service" && "It takes three months of service with the employer, and they don’t reach that in 2027.",
                r.kind === "six" && !partYear && "Each parent gets 6 days a year while the youngest citizen child is under 7. More children don’t add days.",
                r.kind === "six" && partYear && `${plural(r.months, "completed month")} in 2027, so the 6 days come down to ${r.days}. It never goes below 2.`,
                r.kind === "extended" && "Each parent gets 2 days a year when the youngest citizen child is between 7 and 12. They aren’t pro-rated.",
                r.kind === "act" && "Each parent gets 2 days a year for a child under 7 who isn’t a citizen. The employer pays for both, and they aren’t pro-rated.",
                r.kind === "new" && "An employer can give these in 2027 and must from 1 January 2028. Until then, the law still asks for 6 days or 2.",
                r.kind === "new" && partYear && "This is the full year’s figure. We haven’t seen a table for a part year of the new days, so agree it with your employer.",
                r.days > 0 && r.kind !== "act" && "In 2027 the Government pays the employer back for every day, up to $500 a day with CPF.",
              ]}
            />
          </div>
        )}
      </div>
    </div>
  );
}
