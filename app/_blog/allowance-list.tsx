"use client";

import React from "react";

type Row = [payment: string, cpf: boolean, alias?: string];

/*
 * From the CPF Board's "Which allowances and payments attract CPF
 * contributions?" (5 January 2026), in our words. The alias is what else
 * people call it.
 */
const ROWS: Row[] = [
  ["Overtime, night duty and public holiday pay", true, "ot shift"],
  ["Transport allowance", true, "travel fixed"],
  ["Taxi or mileage paid back for a work trip", false, "transport travelling claim car grab reimbursement"],
  ["Transport home after late work, or to work on a rest day, paid back", false, "taxi grab reimbursement"],
  ["Monthly meal allowance", true, "food lunch"],
  ["Dinner paid back when someone works late", false, "meal food overtime reimbursement"],
  ["Phone allowance", true, "handphone mobile pager"],
  ["Work calls paid back, or a phone bill you pay directly", false, "handphone mobile reimbursement"],
  ["Housing allowance paid to the employee", true, "rent"],
  ["Rent you pay to the landlord", false, "housing"],
  ["Annual Wage Supplement and bonus", true, "aws 13th month variable performance"],
  ["Commission and sales awards", true, "incentive"],
  ["Attendance allowance", true, "incentive"],
  ["Standby allowance", true, "on call"],
  ["Festive cash gift", true, "ang bao hongbao red packet cny"],
  ["Hampers and other gifts that aren't cash", false, "festive present token in kind"],
  ["Lucky draw cash at the dinner and dance", false, "prize d&d"],
  ["Cash prize for a work contest", true, "award"],
  ["Fee for referring a new hire", false, "referral bonus finder introduction"],
  ["Haircut and grooming allowance", true, "appearance clothing"],
  ["Laundry for a uniform, paid back", false, "clothing"],
  ["Course and exam fees, paid back", false, "training education"],
  ["School fees for an employee's children", true, "education"],
  ["Medical and dental bills, paid back", false, "doctor clinic insurance"],
  ["Holiday expenses, paid back", true, "vacation flexible benefits travel"],
  ["Overseas per diem, whatever was actually spent", true, "travel allowance"],
  ["Client entertainment, paid back", false, "meal reimbursement"],
  ["Service charge and tips shared with staff", true, "restaurant hotel"],
  ["Payment for unused leave", true, "encashment in lieu"],
  ["Payment in lieu of notice", false, "termination resign"],
  ["Retrenchment pay", false, "severance termination benefit"],
];

const VIEWS = [
  ["all", "All"],
  ["yes", "Needs CPF"],
  ["no", "No CPF"],
] as const;

export function AllowanceList() {
  const [view, setView] = React.useState<(typeof VIEWS)[number][0]>("all");
  const [find, setFind] = React.useState("");
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = ROWS.filter(([name, cpf, alias = ""]) => {
    if (view !== "all" && cpf !== (view === "yes")) return false;
    const text = `${name} ${alias}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
  return (
    <div className="lm-pg-tool lm-post-allow">
      <div className="lm-post-allow-bar">
        <input type="search" className="lm-pg-input" placeholder="Try transport or ang bao" aria-label="Find a payment" value={find} onChange={(e) => setFind(e.target.value)} />
        <span className="lm-pg-seg" role="group" aria-label="Show">
          {VIEWS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>
              {label}
            </button>
          ))}
        </span>
      </div>
      <ul aria-live="polite">
        {rows.map(([name, cpf]) => (
          <li key={name}>
            <span>{name}</span>
            <span className="lm-leader" aria-hidden />
            <b data-cpf={cpf || undefined}>{cpf ? "CPF" : "No CPF"}</b>
          </li>
        ))}
        {!rows.length && <li>Nothing here by that name. Try a shorter word, or ask the CPF Board.</li>}
      </ul>
    </div>
  );
}
