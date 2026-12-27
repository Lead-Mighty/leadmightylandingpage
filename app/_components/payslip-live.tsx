"use client";

import React from "react";
import { AGE_BANDS, cpfFor, dollars, sdlFor, type AgeBand } from "../_lib/cpf";

const MIN = 800;
const MAX = 10_000;

/** A payslip that works itself out as the salary is dragged: the payroll page's opening. */
export function PayslipLive() {
  const [salary, setSalary] = React.useState(4_200);
  const [age, setAge] = React.useState<AgeBand>("55");
  const cents = salary * 100;
  const cpf = cpfFor({ salary: cents, age });
  const sdl = sdlFor(cents);
  const net = cents - cpf.employee;
  const cost = cents + cpf.employer + sdl;
  const share = (n: number) => `${(n / cost) * 100}%`;

  return (
    <div className="lm-pg-tool lm-rise">
      <div className="lm-pg-controls">
        <label className="block">
          <span className="flex items-baseline justify-between gap-4 text-sm font-medium">
            Monthly salary
            <output className="lm-total text-[1.35rem]">{dollars(cents, 0)}</output>
          </span>
          <input
            type="range"
            className="lm-pg-range mt-3"
            min={MIN}
            max={MAX}
            step={50}
            value={salary}
            style={{ "--fill": `${((salary - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties}
            onChange={(e) => setSalary(Number(e.target.value))}
          />
        </label>
        <label className="mt-4 flex items-center justify-between gap-4 text-sm font-medium">
          Age
          <select className="lm-pg-select" value={age} onChange={(e) => setAge(e.target.value as AgeBand)}>
            {AGE_BANDS.map((b) => (
              <option key={b.key} value={b.key}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="lm-pg-slip">
        <div className="lm-pg-slip-paper">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="lm-h3 text-[1.1rem]">Payslip</p>
              <p className="mt-0.5 text-sm" style={{ color: "var(--muted)" }}>
                Wei Lin Tan · January 2027
              </p>
            </div>
            <span className="lm-pg-chip">Ready to release</span>
          </div>
          <dl className="lm-pg-lines mt-5">
            <Line label="Basic salary" value={dollars(cents)} />
            <Line label={`Employee CPF${cpf.employee ? `, ${cpf.rate.employee}%` : ""}`} value={cpf.employee ? `−${dollars(cpf.employee)}` : dollars(0)} />
            <Line label="Net pay" value={dollars(net)} strong />
          </dl>
          <p className="lm-caption mt-5">The company also pays</p>
          <dl className="lm-pg-lines mt-1.5">
            <Line label={`Employer CPF${cpf.employer ? `, ${cpf.rate.employer}%` : ""}`} value={dollars(cpf.employer)} />
            <Line label="Skills Development Levy" value={dollars(sdl)} />
            <Line label="Cost of the month" value={<b className="font-bold">{dollars(cost)}</b>} />
          </dl>
        </div>
      </div>

      <div className="lm-pg-split" role="img" aria-label={`Of ${dollars(cost)} in total, ${dollars(net)} is take-home pay, ${dollars(cpf.total)} is CPF and ${dollars(sdl)} is the levy`}>
        <span style={{ width: share(net) }} data-part="net" />
        <span style={{ width: share(cpf.employee) }} data-part="ee" />
        <span style={{ width: share(cpf.employer + sdl) }} data-part="er" />
      </div>
      <ul className="lm-pg-legend">
        <li data-part="net">Take-home</li>
        <li data-part="ee">Employee CPF</li>
        <li data-part="er">Employer CPF and levy</li>
      </ul>
      <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
        CPF rates from 1 January 2027 for citizens and PRs from their third year.
      </p>
    </div>
  );
}

export function Line({ label, value, strong }: { label: React.ReactNode; value: React.ReactNode; strong?: boolean }) {
  return (
    <div data-strong={strong || undefined}>
      <dt>{label}</dt>
      <span className="lm-leader" aria-hidden />
      <dd className="lm-num">{value}</dd>
    </div>
  );
}
