"use client";

import React from "react";
import { Line } from "./payslip-live";
import { OW_CEILING, cpfFor, dollars, splitFor, type AgeBand, type CpfStatus, type CpfYear, type SplitAge } from "../_lib/cpf";

const AGES: { key: SplitAge; label: string }[] = [
  { key: "35", label: "35 and below" },
  { key: "45", label: "Above 35 to 45" },
  { key: "50", label: "Above 45 to 50" },
  { key: "55", label: "Above 50 to 55" },
  { key: "60", label: "Above 55 to 60" },
  { key: "65", label: "Above 60 to 65" },
  { key: "70", label: "Above 65 to 70" },
  { key: "above", label: "Above 70" },
];
/** The split between accounts changes at 35, 45 and 50; the rates don't. */
const band = (age: SplitAge): AgeBand => (age === "35" || age === "45" || age === "50" ? "55" : age);

const STATUSES: { key: CpfStatus; label: string }[] = [
  { key: "full", label: "Citizen, or PR from year 3" },
  { key: "pr1", label: "PR in year 1" },
  { key: "pr2", label: "PR in year 2" },
];

/** Digits and one dot, as typed; "" is nothing. */
const clean = (s: string) => s.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1").slice(0, 10);
const cents = (s: string) => Math.round((Number(s) || 0) * 100);

export function CpfCalculator() {
  const [year, setYear] = React.useState<CpfYear>(2027);
  const [salary, setSalary] = React.useState("5000");
  const [bonus, setBonus] = React.useState("");
  const [age, setAge] = React.useState<SplitAge>("35");
  const [status, setStatus] = React.useState<CpfStatus>("full");

  const s = cents(salary);
  const b = cents(bonus);
  const cpf = cpfFor({ salary: s, bonus: b, age: band(age), status, year });
  const split = splitFor(cpf.total, age, year);
  const pay = s + b;
  const net = pay - cpf.employee;
  const cost = pay + cpf.employer;
  const pct = (n: number, of: number) => `${of ? (n / of) * 100 : 0}%`;
  const second = band(age) === "55" ? "Special Account" : "Retirement Account";

  return (
    <div className="lm-pg-tool lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <div className="lm-pg-seg" role="group" aria-label="Which year's rates">
          {([2027, 2026] as const).map((y) => (
            <button key={y} type="button" aria-pressed={year === y} onClick={() => setYear(y)}>
              {y} rates
            </button>
          ))}
        </div>
        <Field label="Monthly salary" hint="Basic pay, fixed allowances and overtime">
          <Money value={salary} onChange={setSalary} />
        </Field>
        <Field label="Bonus this month" hint="Leave it empty if there is none">
          <Money value={bonus} onChange={setBonus} />
        </Field>
        <Field label="Age">
          <select className="lm-pg-select w-full" value={age} onChange={(e) => setAge(e.target.value as SplitAge)}>
            {AGES.map((a) => (
              <option key={a.key} value={a.key}>
                {a.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select className="lm-pg-select w-full" value={status} onChange={(e) => setStatus(e.target.value as CpfStatus)}>
            {STATUSES.map((x) => (
              <option key={x.key} value={x.key}>
                {x.label}
              </option>
            ))}
          </select>
        </Field>
      </form>

      <div className="lm-pg-calc-out" aria-live="polite">
        <div className="lm-pg-answers">
          <p>
            Employee pays
            <span className="lm-total">{dollars(cpf.employee)}</span>
          </p>
          <p>
            Employer pays
            <span className="lm-total">{dollars(cpf.employer)}</span>
          </p>
          <p data-main>
            CPF for the month
            <span className="lm-total">{dollars(cpf.total)}</span>
          </p>
        </div>

        <div className="lm-pg-split lm-pg-split-lg" aria-hidden>
          <span style={{ width: pct(net, cost) }} data-part="net" />
          <span style={{ width: pct(cpf.employee, cost) }} data-part="ee" />
          <span style={{ width: pct(cpf.employer, cost) }} data-part="er" />
        </div>
        <ul className="lm-pg-legend">
          <li data-part="net">
            Take-home <b className="lm-num">{dollars(net)}</b>
          </li>
          <li data-part="ee">
            Employee CPF <b className="lm-num">{dollars(cpf.employee)}</b>
          </li>
          <li data-part="er">
            Employer CPF <b className="lm-num">{dollars(cpf.employer)}</b>
          </li>
        </ul>

        <div className="lm-pg-calc-more">
          <div>
            <h3 className="lm-caption">How it was worked out</h3>
            <Working s={s} b={b} cpf={cpf} />
          </div>
          <div>
            <h3 className="lm-caption">Where the {dollars(cpf.total)} goes</h3>
            <dl className="lm-pg-lines mt-2">
              <Line label="Ordinary Account" value={dollars(split.oa)} />
              <Line label={second} value={dollars(split.second)} />
              <Line label="MediSave Account" value={dollars(split.ma)} />
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The sum in words, for the row of the CPF Board's table this pay falls in. */
function Working({ s, b, cpf }: { s: number; b: number; cpf: ReturnType<typeof cpfFor> }) {
  const { rate, wage } = cpf;
  const month = s + b;
  const both = rate.employer + rate.employee;
  const lines: string[] = [];
  if (month <= 5_000) lines.push("There is no CPF on $50 a month or less.");
  else if (month <= 50_000) lines.push(`From $50 to $500 only the employer pays: ${rate.employer}% of ${dollars(wage)}.`);
  else if (month <= 75_000)
    lines.push(
      `The employer pays ${rate.employer}% of ${dollars(wage)}.`,
      `Between $500 and $750 the employee's share comes in gradually: ${(rate.employee * 3) / 100} × the ${dollars(wage - 50_000)} above $500.`,
    );
  else {
    if (s > OW_CEILING) lines.push(`Only the first ${dollars(OW_CEILING, 0)} of the monthly salary counts.`);
    if (cpf.bonusOverCeiling > 0) lines.push(`${dollars(cpf.bonusOverCeiling)} of the bonus is above the year's ceiling, with this salary all year.`);
    lines.push(
      `${both}% of ${dollars(wage)}, to the nearest dollar, is ${dollars(cpf.total)}.`,
      `The employee's ${rate.employee}%, with the cents dropped, is ${dollars(cpf.employee)}.`,
      `The employer pays the rest, ${dollars(cpf.employer)}.`,
    );
  }
  return (
    <ul className="lm-pg-working">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold">{label}</span>
      {hint && (
        <span className="mt-0.5 block text-[0.8rem]" style={{ color: "var(--muted)" }}>
          {hint}
        </span>
      )}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

export function Money({ value, onChange, label }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <span className="lm-pg-money">
      <span aria-hidden>$</span>
      <input
        className="lm-pg-input"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(clean(e.target.value))}
      />
    </span>
  );
}
