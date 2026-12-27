"use client";

import React from "react";
import { CalendarMinus, Check, ChevronRight, Clock, Download, Eye, Pencil, ReceiptText, X } from "lucide-react";
import { cpfFor, dollars, sdlFor } from "../../_lib/cpf";
import { Face } from "../app-screens";
import { Btn, fresh, PageHead, Stage, Toast, useStory, Win } from "./kit";

/** The same people and figures as the pay run on the home page, in cents. */
const PEOPLE = [
  { name: "Wei Lin Tan", role: "Marketing Executive", basic: 620_000, claims: 22_220 },
  { name: "Serena Wong", role: "Finance Manager", basic: 880_000, claims: 6_450 },
  { name: "Adrian Koh", role: "Head of Sales", basic: 1_350_000, claims: 31_290 },
  { name: "Farah Osman", role: "HR Manager", basic: 820_000, claims: 0 },
  { name: "Nurul Huda", role: "Engineering Manager", basic: 950_000, claims: 0 },
  { name: "Marcus Lim", role: "Product Designer", basic: 540_000, claims: 1_860 },
  { name: "Rachel Chua", role: "Operations Lead", basic: 760_000, claims: 0 },
].map((p) => {
  const cpf = cpfFor({ salary: p.basic, age: "55" });
  const gross = p.basic + p.claims;
  return { ...p, gross, ee: cpf.employee, er: cpf.employer, net: gross - cpf.employee };
});
const CLAIMS = PEOPLE.filter((p) => p.claims).length;
const FIRST = PEOPLE[0];
const SDL = sdlFor(FIRST.basic);

const AT = {
  claims: 1300,
  added: 1650,
  rows: 2300,
  step: 330,
  next: 5700,
  pay: 6050,
  approve: 6900,
  approveStep: 230,
  view: 9600,
  slip: 9900,
};
const LENGTH = 16800;
const ROW_MS = 520;

const sgd = (cents: number) => `SGD ${dollars(cents).slice(1)}`;

/** The month's pay run: each row works itself out, the payslips are approved, and one opens. */
export function PayrollHero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { t, turning } = useStory(ref, LENGTH);
  const still = !Number.isFinite(t);
  const live = still ? undefined : t;
  const added = t >= AT.added;
  const paying = t >= AT.pay;
  const slip = t >= AT.slip;

  return (
    <Stage
      kind="payroll"
      stageRef={ref}
      turning={turning}
      alt={`Drawn from the app: the January 2027 pay run adds the approved claims and works out gross pay, CPF and net pay for each person. The payslips are approved, and one opens: ${dollars(FIRST.basic)} base pay and ${dollars(FIRST.claims)} in claims, less ${dollars(FIRST.ee)} CPF, comes to ${dollars(FIRST.net)}.`}
    >
      <Win url="hr.leadmighty.com/payroll/run">
        <div className="lm-sh-page">
          <PageHead title="Run payroll — January 2027" sub="Period 2027-01">
            <span className="lm-sh-template lm-sh-wide">
              <Btn>
                <Pencil />
                Edit template
              </Btn>
            </span>
          </PageHead>

          <div className="lm-sh-steps">
            <span data-state={paying ? "done" : "now"}>
              <i>{paying ? <Check /> : 1}</i>
              Adjust payroll
            </span>
            <hr />
            <span data-state={paying ? "now" : "next"}>
              <i>2</i>
              Payment &amp; submission
            </span>
          </div>

          {paying ? (
            <Payments t={t} live={live} />
          ) : (
            <>
              <div className="lm-sh-validate">
                <span>
                  <b>Validate payroll items</b>
                  <small>Review items before you continue.</small>
                </span>
                <span className="lm-sh-wide">
                  <CalendarMinus />
                  No-pay leave
                </span>
                <span>
                  <ReceiptText />
                  Claims
                  <Btn t={live} at={AT.claims}>
                    {added ? `${CLAIMS} added` : "Select claims"}
                  </Btn>
                </span>
                <span className="lm-sh-wide">
                  <Clock />
                  Overtime
                </span>
              </div>
              <div className="lm-sh-table lm-sh-pr">
                <div className="lm-sh-tr lm-sh-th">
                  <span>Employee</span>
                  <span>Basic pay</span>
                  <span>Gross pay</span>
                  <span>CPF (emp.)</span>
                  <span>Employer CPF</span>
                  <span>Net pay</span>
                </div>
                {PEOPLE.map((p, i) => {
                  const from = AT.rows + i * AT.step;
                  const k = Math.min(1, Math.max(0, (t - from) / ROW_MS));
                  return (
                    <div key={p.name} className="lm-sh-tr" data-working={(k > 0 && k < 1) || undefined}>
                      <span className="lm-sh-who">
                        <ChevronRight />
                        <Face name={p.name} />
                        <span>
                          {p.name}
                          <small>{p.role}</small>
                        </span>
                      </span>
                      <span>{dollars(p.basic)}</span>
                      <Sum k={k} cents={p.gross} />
                      <Sum k={k} cents={p.ee} />
                      <Sum k={k} cents={p.er} />
                      <Sum k={k} cents={p.net} strong />
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
        <div className="lm-sh-dock">
          <Btn>{paying ? "Back" : "Save as draft"}</Btn>
          {paying ? <Btn tone="primary">Release to employees</Btn> : <Btn tone="primary" t={live} at={AT.next}>Continue</Btn>}
        </div>

        <div className="lm-sh-veil" data-on={slip || undefined} />
        <Payslip shown={slip} t={t} />
        <Toast show={!still && t >= AT.added && t < AT.added + 1900}>{CLAIMS} approved claims added</Toast>
      </Win>
    </Stage>
  );
}

/** A figure counting up to its amount; until its turn, a grey bar holds the place. */
function Sum({ k, cents, strong }: { k: number; cents: number; strong?: boolean }) {
  const eased = 1 - (1 - k) ** 3;
  return (
    <span data-strong={strong || undefined}>
      {k > 0 ? dollars(k === 1 ? cents : Math.round((cents * eased) / 100) * 100) : <i className="lm-sh-blank" />}
    </span>
  );
}

function Payments({ t, live }: { t: number; live?: number }) {
  const approvedAt = (i: number) => AT.approve + i * AT.approveStep;
  const all = t >= approvedAt(PEOPLE.length - 1);
  return (
    <div className="lm-sh-payments">
      <p>{all ? "All payslips approved — ready to release." : "Each payslip must be approved and signed before release."}</p>
      <div>
        <b>Payments ({PEOPLE.length})</b>
        <p>Approve, preview and download per person — or tick rows to act on a batch.</p>
        <div className="lm-sh-table lm-sh-pm">
          <div className="lm-sh-tr lm-sh-th">
            <span />
            <span>Employee</span>
            <span>Net pay</span>
            <span>Approval progress</span>
            <span>Payslip</span>
          </div>
          {PEOPLE.map((p, i) => (
            <div key={p.name} className="lm-sh-tr" data-hot={(i === 0 && t >= AT.view - 500 && t < AT.slip) || undefined}>
              <i className="lm-sh-box" />
              <span className="lm-sh-who">
                <Face name={p.name} />
                {p.name}
              </span>
              <span>{dollars(p.net)}</span>
              <span>
                {t >= approvedAt(i) ? (
                  <span className="lm-sh-chip" data-tone="solid" data-pop={fresh(t, approvedAt(i), 400) || undefined}>
                    <Check />
                    Approved
                  </span>
                ) : (
                  <span className="lm-sh-chip" data-tone="draft">
                    Pending
                  </span>
                )}
              </span>
              <span className="lm-sh-slip-btns">
                <Btn t={i === 0 ? live : undefined} at={AT.view}>
                  <Eye />
                  View
                </Btn>
                <Btn className="lm-sh-wide">
                  <Download />
                  Download
                </Btn>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The payslip as each person receives it. */
function Payslip({ shown, t }: { shown: boolean; t: number }) {
  const lines = [
    { head: "Earnings" },
    { label: "Base pay", cents: FIRST.basic },
    { label: "Claim — Travel", cents: FIRST.claims },
    { label: "Total", cents: FIRST.gross, total: true },
    { head: "Deductions" },
    { label: "CPF (employee)", cents: -FIRST.ee },
    { label: "Total", cents: FIRST.ee, total: true },
    { head: "Employer contributions" },
    { label: "CPF (employer)", cents: FIRST.er },
    { label: "SDL", cents: SDL },
  ];
  return (
    <div className="lm-sh-dialog lm-sh-slip" data-on={shown || undefined}>
      <X className="lm-sh-x" />
      <p className="lm-sh-slip-bar">
        <b>{FIRST.name} — Jan 2027</b>
        <Btn tone="primary">
          <Download />
          Download payslip
        </Btn>
      </p>
      <div className="lm-sh-slip-paper">
        <div className="lm-sh-slip-top">
          <b>Payslip</b>
          <span>
            <small>Payment Period:</small> 1 Jan 2027 – 31 Jan 2027
            <br />
            <small>Date of Payment:</small> 29 Jan 2027
          </span>
        </div>
        <div className="lm-sh-slip-who">
          <span>
            <small>Name:</small> {FIRST.name}
          </span>
          <span>
            <small>Occupation:</small> {FIRST.role}
          </span>
          <span>
            <small>CPF status:</small> Citizen
          </span>
        </div>
        {lines.map((l, i) => (
          <p key={i} data-head={l.head ? "" : undefined} data-total={l.total || undefined} data-shown={t >= AT.slip + 250 + i * 110 || undefined}>
            <span>{l.head ?? l.label}</span>
            <span data-minus={(l.cents ?? 0) < 0 || undefined}>{l.head ? "Amount" : l.cents! < 0 ? `−${sgd(-l.cents!)}` : sgd(l.cents!)}</span>
          </p>
        ))}
        <p className="lm-sh-slip-net" data-shown={t >= AT.slip + 1500 || undefined}>
          <span>Net pay</span>
          <span>{sgd(FIRST.net)}</span>
        </p>
      </div>
    </div>
  );
}
