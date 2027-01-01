"use client";

import React from "react";
import { SOLUTIONS } from "../site-pages";
import { AGE_BANDS, dollars, type AgeBand } from "../../_lib/cpf";
import { FUNDS, FUND_KEYS, type FundKey } from "../../_lib/funds";
import { hourlyRateCents } from "../../_lib/overtime";
import { salaryFor, takeHome, type Person } from "../../_lib/salary";
import { Choice, Field, Lines, Money, Results, Select, cents } from "./parts";

const STATUSES: { key: Person["status"]; label: string }[] = [
  { key: "full", label: "Citizen, or PR from year 3" },
  { key: "pr2", label: "PR in year 2" },
  { key: "pr1", label: "PR in year 1" },
  { key: "foreigner", label: "On a work pass" },
];
const AGES = AGE_BANDS.map(({ key, label }) => ({ key, label }));
const FUND_OPTIONS: { key: FundKey | ""; label: string }[] = [{ key: "", label: "None, or opted out" }, ...FUND_KEYS.map((key) => ({ key, label: FUNDS[key].name }))];

/** A salary to what reaches the bank, or the other way round. */
export function SalaryCalculator() {
  const [from, setFrom] = React.useState<"salary" | "net">("salary");
  const [amount, setAmount] = React.useState("5000");
  const [status, setStatus] = React.useState<Person["status"]>("full");
  const [age, setAge] = React.useState<AgeBand>("55");
  const [fund, setFund] = React.useState<FundKey | "">("cdac");

  const who: Person = { age, status, fund: fund || undefined };
  const typed = cents(amount);
  const r = takeHome(from === "salary" ? typed : salaryFor(typed, who), who);

  return (
    <div className="lm-pg-calc">
      <form className="lm-pg-calc-in" onSubmit={(e) => e.preventDefault()}>
        <Choice
          label="What you know"
          value={from}
          onChange={setFrom}
          options={[
            { key: "salary", label: "From a salary" },
            { key: "net", label: "From take-home" },
          ]}
        />
        <Field label={from === "salary" ? "Monthly salary" : "Take-home pay you want"} hint={from === "salary" ? "Before CPF, with fixed allowances" : "A month, after CPF"}>
          <Money value={amount} onChange={setAmount} />
        </Field>
        <Field label="Status">
          <Select value={status} onChange={setStatus} options={STATUSES} />
        </Field>
        <Field label="Age">
          <Select value={age} onChange={setAge} options={AGES} />
        </Field>
        <Field label="Self-help group fund">
          <Select value={fund} onChange={setFund} options={FUND_OPTIONS} />
        </Field>
      </form>

      <Results
        label={from === "salary" ? "Take-home pay a month" : "Salary needed a month"}
        answer={dollars(from === "salary" ? r.net : r.salary)}
        lines={[
          from === "salary" ? ["Take-home a year", dollars(r.net * 12)] : ["Take-home a month", dollars(r.net)],
          ["Employee's CPF", dollars(r.cpf.employee)],
          ...(r.fund ? ([[FUNDS[fund as FundKey].name, dollars(r.fund)]] as [string, string][]) : []),
          ["Cost to the employer", dollars(r.cost)],
        ]}
        ask="Hiring? Lead Mighty works this out for the whole team each month and writes the payslips."
        page={SOLUTIONS.payroll}
      />

      <div className="lm-pg-calc-more" data-two>
        <div>
          <h2>From salary to bank account</h2>
          <Lines
            rows={[
              ["Monthly salary", dollars(r.salary)],
              ["Employee's CPF", `− ${dollars(r.cpf.employee)}`],
              [fund ? `${FUNDS[fund].name} fund` : "Self-help group fund", `− ${dollars(r.fund)}`],
              ["Take-home pay", dollars(r.net)],
            ]}
          />
        </div>
        <div>
          <h2>What the employer pays</h2>
          <Lines
            rows={[
              ["Monthly salary", dollars(r.salary)],
              ["Employer's CPF", dollars(r.cpf.employer)],
              ["Skills Development Levy", dollars(r.sdl)],
              ["Salary per hour", dollars(Math.round(hourlyRateCents(r.salary)))],
            ]}
          />
        </div>
      </div>
    </div>
  );
}
