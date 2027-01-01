import { CpfCalculator } from "../../_components/calculators/cpf";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { AGE_BANDS, CPF_RATES } from "../../_lib/cpf";
import { ToolPage } from "../tool-page";

const CPF_FAQS: Faq[] = [
  {
    q: "How do I calculate CPF contributions from a salary?",
    a: "Take the month's wages, up to $8,000. Multiply by the total rate for the person's age, 37% at 55 and below, and round to the nearest dollar. Work out the employee's share, 20% at 55 and below, and drop the cents. The employer pays the difference.",
  },
  {
    q: "What are the CPF rates for 2027?",
    a: "From 1 January 2027 the total is 37% at 55 and below, 35.5% above 55 to 60, 26% above 60 to 65, 16.5% above 65 to 70, and 12.5% above 70. Only the two bands from 55 to 65 went up from 2026.",
  },
  {
    q: "What is the CPF salary ceiling?",
    a: "CPF is due on the first $8,000 of ordinary wages in a month, and on $102,000 of wages in a year. Bonuses count towards the yearly ceiling only.",
  },
  {
    q: "Is CPF payable on a bonus?",
    a: "Yes, at the same rates. The part that counts is $102,000 less the ordinary wages that attracted CPF that year. Someone on $8,000 or more every month has $6,000 of room for a bonus.",
  },
  {
    q: "When does the rate change after a birthday?",
    a: "From the first day of the month after the 55th, 60th, 65th or 70th birthday.",
  },
  {
    q: "Do employers pay CPF for foreign employees?",
    a: "No. CPF is for Singapore citizens and permanent residents. The Skills Development Levy is still payable for foreign staff who work in Singapore.",
  },
  {
    q: "When is CPF due?",
    a: "On the last day of the month. The CPF Board enforces it if the money isn't in by the 14th of the next month, or the next working day. Late payments carry interest of 1.5% a month, with a minimum of $5.",
  },
];

const rate = (n: number) => `${n}%`;

export function CpfPage() {
  const [y27, y26] = [CPF_RATES[2027], CPF_RATES[2026]];
  return (
    <ToolPage
      tool="cpf"
      faqs={CPF_FAQS}
      faqTitle="Questions about CPF"
      next={{
        title: "Doing this for everyone, every month?",
        body: "Lead Mighty works out CPF for each person as you run payroll, and makes the file for CPF EZPay.",
        product: "payroll",
      }}
      h1="CPF calculator for 2027"
      lead="Type in a monthly salary to see what the employee pays, what the employer pays, and how the CPF Board's rounding gets there."
      note="Free, with no sign-up. On the CPF Board's rates for 2026 and 2027."
      opening={<CpfCalculator />}
    >
      <PageSection
        title="CPF contribution rates from January 2027"
        intro={
          <p>
            For citizens, and PRs from their third year, earning more than $750 a month.{" "}
            <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="CPF contribution rates from January 2027 by age"
          head={["Age", "Employer", "Employee", "Total in 2027", "Total in 2026"]}
          rows={AGE_BANDS.map((a) => {
            const now = y27.full[a.key];
            const before = y26.full[a.key];
            const up = now.employer + now.employee - before.employer - before.employee;
            return [
              a.label,
              rate(now.employer),
              rate(now.employee),
              <span key="t" className="font-semibold">
                {rate(now.employer + now.employee)}
                {up > 0 && <span className="lm-pg-up">up {up} {up === 1 ? "point" : "points"}</span>}
              </span>,
              rate(before.employer + before.employee),
            ];
          })}
        />
        <h3 className="lm-h3 mt-12">New permanent residents pay less in their first two years</h3>
        <p className="mt-2 max-w-2xl" style={{ color: "var(--ink-2)" }}>
          These are the graduated rates, employer first. An employer and employee can agree to pay more.
        </p>
        <DataTable
          className="mt-5"
          caption="Graduated CPF rates for permanent residents"
          head={["Age", "First year", "Second year", "Third year onwards"]}
          rows={AGE_BANDS.map((a) => [
            a.label,
            ...(["pr1", "pr2", "full"] as const).map((k) => `${rate(y27[k][a.key].employer)} + ${rate(y27[k][a.key].employee)}`),
          ])}
        />
      </PageSection>

      <PageSection title="Four things that change the answer" white>
        <dl className="lm-pg-four">
          <div>
            <dt>The monthly ceiling</dt>
            <dd>
              CPF is charged on the first $8,000 of ordinary wages. A $12,000 salary pays the same CPF as an $8,000 one: $1,600 from the employee and $1,360 from the employer.
              <Source href={OFFICIAL.cpfCeiling.href}>{OFFICIAL.cpfCeiling.name}</Source>
            </dd>
          </div>
          <div>
            <dt>The yearly ceiling</dt>
            <dd>
              A bonus attracts CPF until the year’s wages reach $102,000. This calculator assumes the same salary for all twelve months.
              <Source href={OFFICIAL.cpfCeiling.href}>{OFFICIAL.cpfCeiling.name}</Source>
            </dd>
          </div>
          <div>
            <dt>Low wages</dt>
            <dd>
              There is no CPF on $50 a month or less. From $50 to $500 only the employer pays. The employee’s share comes in gradually up to $750.
              <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
            </dd>
          </div>
          <div>
            <dt>Rounding</dt>
            <dd>
              The total is rounded to the nearest dollar, and 50 cents goes up. The employee’s share always drops its cents, so the employer pays any difference.
              <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
            </dd>
          </div>
        </dl>
      </PageSection>
    </ToolPage>
  );
}
