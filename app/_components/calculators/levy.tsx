"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { dollars } from "../../_lib/cpf";
import { LQS, SECTORS, SECTOR_KEYS, dailyLevy, levyFor, type SectorKey } from "../../_lib/levy";
import { halves, plural } from "./dates";
import { Count, Field, Notes, Results, Select } from "./parts";

const SECTOR_OPTIONS = SECTOR_KEYS.map((key) => ({ key, label: SECTORS[key].name }));
const n = (s: string) => Number(s) || 0;

/** A company's monthly levy, tier by tier, and how many more it may hire. */
export function LevyCalculator() {
  const [sector, setSector] = React.useState<SectorKey>("services");
  const [full, setFull] = React.useState("14");
  const [half, setHalf] = React.useState("2");
  const [sPass, setSPass] = React.useState("1");
  const [higher, setHigher] = React.useState("2");
  const [basic, setBasic] = React.useState("3");
  const [group, setGroup] = React.useState("near");

  const s = SECTORS[sector];
  const r = levyFor({ sector, full: n(full), half: n(half), sPass: n(sPass), higher: n(higher), basic: n(basic), group });
  const pick = (k: SectorKey) => {
    setSector(k);
    if (!SECTORS[k].groups?.some((g) => g.key === group)) setGroup(SECTORS[k].groups?.[0].key ?? "near");
  };

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <span className={s.groups && s.groups.length > 1 ? "" : "sm:col-span-2"}>
          <Field label="Sector">
            <Select value={sector} onChange={pick} options={SECTOR_OPTIONS} />
          </Field>
        </span>
        {s.groups && s.groups.length > 1 && (
          <Field label="Work Permit holders come from">
            <Select value={group} onChange={setGroup} options={s.groups} />
          </Field>
        )}
        <Field label="Citizens and PRs" hint={`On $${LQS.full.toLocaleString("en-SG")} a month or more`}>
          <Count value={full} onChange={setFull} />
        </Field>
        <Field label="Citizens and PRs, part-time" hint={`On $${LQS.half} to under $${LQS.full.toLocaleString("en-SG")}`}>
          <Count value={half} onChange={setHalf} />
        </Field>
        <span className="grid gap-[1.35rem] sm:col-span-2 sm:grid-cols-3 sm:items-end sm:gap-6">
          <Field label="S Pass holders">
            <Count value={sPass} onChange={setSPass} />
          </Field>
          <Field label="Work Permit, higher-skilled">
            <Count value={higher} onChange={setHigher} />
          </Field>
          <Field label="Work Permit, basic-skilled">
            <Count value={basic} onChange={setBasic} />
          </Field>
        </span>
      </form>

      <Results
        label="Levy for a full month"
        answer={dollars(r.total, 0)}
        lines={[
          ["Over 12 months", dollars(r.total * 12, 0)],
          ["Pass holders now", String(r.foreign)],
          ["The most you may have", String(r.limit)],
          r.room < 0 ? ["Over the quota by", String(-r.room)] : ["Room for", `${r.room} more`],
        ]}
        ask="Lead Mighty keeps each pass's levy with the employee, and counts it in what payroll costs you."
        page={SOLUTIONS.payroll}
      />

      <div className="lm-pg-calc-more">
        <div>
          <h2>Where the levy comes from</h2>
          {r.lines.length ? (
            <div className="lm-pg-levy">
              {r.lines.map((l) => (
                <p key={l.label}>
                  <span>{l.label}</span>
                  <span className="lm-num">
                    {l.count} × {dollars(l.each, 0)}
                  </span>
                  <b className="lm-num">{dollars(l.total, 0)}</b>
                  <small>{dollars(dailyLevy(l.each))} a day for a part month</small>
                </p>
              ))}
            </div>
          ) : (
            <Notes items={["Add a pass holder to see the levy."]} />
          )}
        </div>
        <Notes
          items={[
            `${halves(r.counted)} local employees count towards the quota${n(half) ? `, each part-timer as half` : ""}. In ${s.name.toLowerCase()}, pass holders can be up to ${s.share} of the workforce.`,
            r.sPassOver
              ? `S Pass holders are over their own limit of ${s.sPassShare * 100}%.`
              : r.room > 0 && (r.sPassRoom ? `One more could be an S Pass holder: their own limit is ${s.sPassShare * 100}%.` : `None of them could be an S Pass holder yet: their own limit is ${s.sPassShare * 100}%.`),
            r.room < 0 && `MOM won’t approve or renew a pass until you are under the limit. ${plural(-r.room, "person")} too many.`.replace("persons", "people"),
          ]}
        />
      </div>
    </div>
  );
}
