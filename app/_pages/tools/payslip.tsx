import { PageSection, Source } from "../../_components/page-parts";
import { PayslipMaker } from "../../_components/payslip-maker";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { ToolPage } from "../tool-page";

const PAYSLIP_FAQS: Faq[] = [
  {
    q: "What must an itemised payslip include in Singapore?",
    a: "MOM lists the employer's and employee's full names, the date of payment, basic salary, the salary period, allowances, other payments such as bonuses, deductions, overtime hours, overtime pay, the overtime period if it differs, and the net salary. Overtime items can be left out when there is none.",
  },
  {
    q: "When must I give the payslip?",
    a: "With the salary, or within three working days of paying it. If someone is dismissed or resigns, give it with the outstanding salary.",
  },
  {
    q: "Can a payslip be sent by email or WhatsApp?",
    a: "Yes. A payslip can be a soft copy or a hard copy, and handwritten ones are allowed too. What matters is that every item is there.",
  },
  {
    q: "How long do I keep payslip records?",
    a: "Keep the latest two years for current employees. For someone who has left, keep their last two years for one year after they go.",
  },
  {
    q: "Who must get one?",
    a: "Every employee covered by the Employment Act, whatever they earn.",
  },
];

const PAYSLIP_ITEMS: [string, string][] = [
  ["Full name of the employer", "As registered"],
  ["Full name of the employee", ""],
  ["Date of payment", "Every date, if the salary was paid in parts"],
  ["Basic salary", "For hourly, daily or piece-rated pay, add the rate and how many were worked"],
  ["Start and end of the salary period", ""],
  ["Allowances", "Fixed ones such as transport, and one-off ones such as a uniform allowance"],
  ["Other payments", "Bonuses, rest day pay and public holiday pay"],
  ["Deductions", "Fixed ones such as employee CPF, and one-off ones such as no-pay leave"],
  ["Overtime hours worked", "Only if there is overtime"],
  ["Overtime pay", "Only if there is overtime"],
  ["Start and end of the overtime period", "Only if it isn't the salary period"],
  ["Net salary paid", ""],
];

export function PayslipPage() {
  return (
    <ToolPage
      tool="payslip"
      faqs={PAYSLIP_FAQS}
      faqTitle="Questions about payslips"
      next={{
        title: "Stop typing payslips",
        body: "Lead Mighty writes them from the pay run, in your own design, and staff open them on the phone behind a password.",
        product: "payroll",
      }}
      h1="Itemised payslip template for Singapore"
      lead="Type over the example, then print it or save it as a PDF. Every item MOM requires is on the page, and CPF works itself out."
      note="Free, with no sign-up. What you type stays in your browser."
      opening={<PayslipMaker />}
    >
      <PageSection
        title="The 12 items MOM asks for"
        intro={
          <p>
            Its list, in its order. The page above has a place for each one. <Source href={OFFICIAL.payslips.href}>{OFFICIAL.payslips.name}</Source>
          </p>
        }
      >
        <ol className="lm-pg-twelve">
          {PAYSLIP_ITEMS.map(([name, note], i) => (
            <li key={name}>
              <span className="lm-total">{i + 1}</span>
              <span>
                <span className="block font-semibold">{name}</span>
                {note && <span className="block text-sm" style={{ color: "var(--ink-2)" }}>{note}</span>}
              </span>
            </li>
          ))}
        </ol>
      </PageSection>
    </ToolPage>
  );
}
