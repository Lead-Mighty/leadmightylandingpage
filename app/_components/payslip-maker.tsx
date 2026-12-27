"use client";

import React from "react";
import { Check, Download, Plus, Printer, X } from "lucide-react";
import { AGE_BANDS, cpfFor, dollars, type AgeBand } from "../_lib/cpf";

type Row = { id: number; label: string; amount: string };
type Text = "company" | "name" | "paid" | "from" | "to" | "otHours" | "otFrom" | "otTo";
type Sum = "basic" | "ot";
type RowKey = "allowances" | "others" | "deductions";

const START: Record<Text | Sum, string> = {
  company: "Example Trading Pte Ltd",
  name: "Wei Lin Tan",
  paid: "2027-01-29",
  from: "2027-01-01",
  to: "2027-01-31",
  basic: "2400",
  otHours: "4",
  ot: "75.52",
  otFrom: "",
  otTo: "",
};
const START_ROWS: Record<RowKey, Row[]> = {
  allowances: [{ id: 1, label: "Transport", amount: "120" }],
  others: [{ id: 2, label: "", amount: "" }],
  deductions: [{ id: 3, label: "", amount: "" }],
};
const EMPTY_ROWS: Record<RowKey, Row[]> = {
  allowances: [{ id: 1, label: "", amount: "" }],
  others: [{ id: 2, label: "", amount: "" }],
  deductions: [{ id: 3, label: "", amount: "" }],
};

const cents = (s: string) => Math.round((Number(s) || 0) * 100);
const clean = (s: string) => s.replace(/[^\d.]/g, "").slice(0, 10);
const total = (rows: Row[]) => rows.reduce((n, r) => n + cents(r.amount), 0);

/**
 * A payslip typed straight onto the paper, with MOM's items ticking off beside
 * it. Printing prints the paper alone (pages.css, @media print). Everything
 * stays in the browser.
 */
export function PayslipMaker() {
  const [f, setF] = React.useState(START);
  const [rows, setRows] = React.useState(START_ROWS);
  const [age, setAge] = React.useState<AgeBand | "none">("55");
  const next = React.useRef(10);

  const text = (k: Text) => ({ value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value }) });
  const money = (k: Sum) => ({ value: f[k], onChange: (v: string) => setF({ ...f, [k]: v }) });
  const change = (k: RowKey, id: number, patch: Partial<Row>) =>
    setRows({ ...rows, [k]: rows[k].map((r) => (r.id === id ? { ...r, ...patch } : r)) });

  const allowances = total(rows.allowances);
  const others = total(rows.others);
  const ordinary = cents(f.basic) + allowances + cents(f.ot);
  // Allowances and overtime are wages like the basic salary; bonuses have their own ceiling.
  const cpf = age === "none" ? null : cpfFor({ salary: ordinary, bonus: others, age });
  const deductions = total(rows.deductions) + (cpf?.employee ?? 0);
  const net = ordinary + others - deductions;

  const hasOt = cents(f.ot) > 0 || Number(f.otHours) > 0;
  const items: { name: string; done: boolean; skip?: boolean }[] = [
    { name: "Employer's full name", done: !!f.company.trim() },
    { name: "Employee's full name", done: !!f.name.trim() },
    { name: "Date of payment", done: !!f.paid },
    { name: "Basic salary", done: cents(f.basic) > 0 },
    { name: "Salary period, start and end", done: !!f.from && !!f.to },
    { name: "Allowances", done: allowances > 0, skip: allowances === 0 },
    { name: "Other payments, such as a bonus", done: others > 0, skip: others === 0 },
    { name: "Deductions, such as CPF", done: deductions > 0, skip: deductions === 0 },
    { name: "Overtime hours", done: Number(f.otHours) > 0, skip: !hasOt },
    { name: "Overtime pay", done: cents(f.ot) > 0, skip: !hasOt },
    { name: "Overtime period, if different", done: !!f.otFrom && !!f.otTo, skip: !f.otFrom || !f.otTo },
    { name: "Net salary", done: net > 0 },
  ];
  const missing = items.filter((i) => !i.done && !i.skip).length;

  const list = (k: RowKey, noun: string, example: string) => (
    <>
      {rows[k].map((r) => (
        <div key={r.id} className="lm-pg-row" data-empty={(!r.label && !r.amount) || undefined}>
          <input
            className="lm-pg-ink"
            aria-label={`${noun} name`}
            placeholder={example}
            value={r.label}
            onChange={(e) => change(k, r.id, { label: e.target.value })}
          />
          <Amount label={`${noun} amount`} value={r.amount} onChange={(v) => change(k, r.id, { amount: v })} />
          {rows[k].length > 1 && (
            <button
              type="button"
              className="lm-pg-remove"
              aria-label={`Remove this ${noun.toLowerCase()}`}
              onClick={() => setRows({ ...rows, [k]: rows[k].filter((x) => x.id !== r.id) })}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        className="lm-pg-add"
        onClick={() => setRows({ ...rows, [k]: [...rows[k], { id: next.current++, label: "", amount: "" }] })}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden /> Add a line
      </button>
    </>
  );

  return (
    <div className="lm-pg-maker">
      <div className="lm-pg-print lm-pg-sheet">
        <div className="lm-pg-sheet-head">
          <input className="lm-pg-ink lm-pg-ink-title" aria-label="Employer's full name" placeholder="Employer's full name" {...text("company")} />
          <p className="lm-h3 text-[1.1rem]">Payslip</p>
        </div>
        <div className="lm-pg-sheet-facts">
          <label>
            Employee
            <input className="lm-pg-ink" placeholder="Full name" {...text("name")} />
          </label>
          <label>
            Date of payment
            <input type="date" className="lm-pg-ink" {...text("paid")} />
          </label>
          <label>
            Salary period from
            <input type="date" className="lm-pg-ink" {...text("from")} />
          </label>
          <label>
            to
            <input type="date" className="lm-pg-ink" {...text("to")} />
          </label>
        </div>

        <div className="lm-pg-sheet-cols">
          <section>
            <h3>Pay</h3>
            <div className="lm-pg-row">
              <span>Basic salary</span>
              <Amount label="Basic salary" {...money("basic")} />
            </div>
            <h4>Allowances</h4>
            {list("allowances", "Allowance", "Meals")}
            <h4>Other payments</h4>
            {list("others", "Payment", "Bonus")}
          </section>
          <section>
            <h3>Deductions</h3>
            {cpf && (
              <div className="lm-pg-row">
                <span>Employee CPF</span>
                <span className="lm-num font-medium">{dollars(cpf.employee)}</span>
              </div>
            )}
            {list("deductions", "Deduction", cpf ? "No-pay leave" : "Employee CPF")}
            <h3 className="mt-6">Overtime</h3>
            <div className="lm-pg-row">
              <span>Hours worked</span>
              <input
                className="lm-pg-ink lm-num w-20 text-right"
                inputMode="decimal"
                aria-label="Overtime hours"
                placeholder="0"
                value={f.otHours}
                onChange={(e) => setF({ ...f, otHours: clean(e.target.value) })}
              />
            </div>
            <div className="lm-pg-row">
              <span>Overtime pay</span>
              <Amount label="Overtime pay" {...money("ot")} />
            </div>
            <div className="lm-pg-row" data-empty={(!f.otFrom && !f.otTo) || undefined}>
              <span>Period, if different</span>
              <span className="flex flex-wrap justify-end gap-x-2">
                <input type="date" className="lm-pg-ink" aria-label="Overtime period from" {...text("otFrom")} />
                <input type="date" className="lm-pg-ink" aria-label="Overtime period to" {...text("otTo")} />
              </span>
            </div>
          </section>
        </div>

        <div className="lm-pg-sheet-net">
          <dl className="lm-pg-lines">
            <div>
              <dt>Total pay</dt>
              <span className="lm-leader" aria-hidden />
              <dd className="lm-num">{dollars(ordinary + others)}</dd>
            </div>
            <div>
              <dt>Total deductions</dt>
              <span className="lm-leader" aria-hidden />
              <dd className="lm-num">{deductions ? `−${dollars(deductions)}` : dollars(0)}</dd>
            </div>
            <div data-strong>
              <dt>Net salary</dt>
              <span className="lm-leader" aria-hidden />
              <dd className="lm-num">{dollars(net)}</dd>
            </div>
          </dl>
          {cpf && (
            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              Employer’s CPF, paid on top: {dollars(cpf.employer)}
            </p>
          )}
        </div>
      </div>

      <aside className="lm-pg-maker-side">
        <label className="block text-sm font-semibold">
          Employee CPF
          <select className="lm-pg-select mt-1.5 w-full" value={age} onChange={(e) => setAge(e.target.value as AgeBand | "none")}>
            {AGE_BANDS.map((b) => (
              <option key={b.key} value={b.key}>
                Work it out: {b.label}
              </option>
            ))}
            <option value="none">Don’t work it out</option>
          </select>
        </label>

        <div className="mt-6" aria-live="polite">
          <h3 className="font-semibold">{missing ? `${missing} of MOM's items still to fill in` : "Every item MOM asks for is there"}</h3>
          <ol className="lm-pg-items">
            {items.map((i) => (
              <li key={i.name} data-done={i.done || undefined} data-skip={(!i.done && i.skip) || undefined}>
                <span aria-hidden>{i.done && <Check className="h-3 w-3" strokeWidth={3} />}</span>
                {i.name}
                <span className="sr-only">{i.done ? ", filled in" : i.skip ? ", not needed" : ", missing"}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 grid gap-2.5">
          <button type="button" className="lm-btn lm-btn-primary" onClick={() => window.print()}>
            <Printer className="h-4 w-4" aria-hidden /> Print or save as PDF
          </button>
          <a href="/downloads/itemised-payslip-template-singapore.xlsx" download className="lm-btn lm-btn-ghost">
            <Download className="h-4 w-4" aria-hidden /> Download the Excel file
          </a>
          <button
            type="button"
            className="lm-link justify-center py-1.5 text-sm"
            onClick={() => {
              setF({ company: "", name: "", paid: "", from: "", to: "", basic: "", otHours: "", ot: "", otFrom: "", otTo: "" });
              setRows(EMPTY_ROWS);
            }}
          >
            Clear the example
          </button>
        </div>
        <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
          What you type stays in your browser. Nothing is sent to us.
        </p>
      </aside>
    </div>
  );
}

/** An amount as typed while it is being typed, and as money ("2,400.00") the rest of the time. */
function Amount({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [typing, setTyping] = React.useState(false);
  return (
    <span className="lm-pg-amount">
      <span aria-hidden>$</span>
      <input
        className="lm-pg-ink lm-num"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0.00"
        aria-label={label}
        value={typing || value === "" ? value : dollars(cents(value)).slice(1)}
        onFocus={() => setTyping(true)}
        onBlur={() => setTyping(false)}
        onChange={(e) => onChange(clean(e.target.value))}
      />
    </span>
  );
}
