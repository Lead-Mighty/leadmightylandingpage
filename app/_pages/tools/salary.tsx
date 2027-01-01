import Link from "next/link";
import { SalaryCalculator } from "../../_components/calculators/salary";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { RESOURCES } from "../../_components/site-pages";
import { OFFICIAL } from "../../_components/solution-content";
import { dollars } from "../../_lib/cpf";
import { takeHome } from "../../_lib/salary";
import { Points, ToolPage } from "../tool-page";

const SALARIES = [2_000, 2_500, 3_000, 3_500, 4_000, 4_500, 5_000, 6_000, 7_000, 8_000, 10_000, 12_000];

const FAQS: Faq[] = [
  {
    q: "How much is take-home pay on a $5,000 salary in Singapore?",
    a: "$4,000 for a citizen aged 55 or below: 20% of the salary, $1,000, goes to CPF. A self-help group fund takes a little more, $1.50 for CDAC at this salary. Someone on a work pass pays no CPF and takes home the whole $5,000.",
  },
  {
    q: "How do I work out take-home pay from a salary?",
    a: "Take the employee's share of CPF off the monthly salary, on no more than $8,000 of it. Then take off the self-help group fund, if they pay one. What is left is paid into the bank.",
  },
  {
    q: "Is income tax taken out of a salary in Singapore?",
    a: "No. The employer reports the year's income to IRAS, and the employee pays the tax themselves. This calculator leaves it out for that reason.",
  },
  {
    q: "How do I turn a monthly salary into an hourly rate?",
    a: "Multiply the monthly basic salary by 12 and divide by 2,288, which is 52 weeks of 44 hours. That is MOM's formula for the hourly basic rate. $3,000 a month comes to $15.73 an hour.",
  },
  {
    q: "What is the difference between basic, gross and net salary?",
    a: "Basic is the salary before anything is added. Gross adds the allowances. Net, or take-home pay, is what is left after CPF and other deductions.",
  },
  {
    q: "How much does an employee cost the employer?",
    a: "The salary, the employer's CPF of up to 17%, and the Skills Development Levy of $2 to $11.25. A $5,000 salary for someone aged 55 or below costs $5,861.25 a month.",
  },
];

export function SalaryPage() {
  return (
    <ToolPage
      tool="salary"
      h1="Salary calculator for Singapore, after CPF"
      lead="Type in a monthly salary to see what reaches the bank. Or type in the take-home pay you have in mind, and see the salary it takes."
      note="Free, with no sign-up. On the CPF rates from 1 January 2027."
      opening={<SalaryCalculator />}
      faqTitle="Questions about take-home pay"
      faqs={FAQS}
      next={{
        title: "Doing this for a whole team?",
        body: "Lead Mighty works out everyone's CPF, funds and SDL each month, writes the payslips, and makes the bank file.",
        product: "payroll",
      }}
    >
      <PageSection
        title="Take-home pay at common salaries"
        intro={
          <p>
            For a citizen, or a PR from the third year, aged 55 or below, before any self-help group fund. <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Take-home pay after CPF in 2027 by monthly salary"
          head={["Monthly salary", "Employee's CPF", "Take-home pay", "Cost to the employer"]}
          rows={SALARIES.map((s) => {
            const r = takeHome(s * 100, { age: "55", status: "full" });
            return [dollars(r.salary, 0), dollars(r.cpf.employee, 0), <b key="n">{dollars(r.net, 0)}</b>, dollars(r.cost)];
          })}
        />
      </PageSection>

      <PageSection title="Why two people on the same salary take home different amounts" white>
        <Points
          items={[
            {
              name: "Age",
              body: (
                <>
                  The employee’s share of CPF is 20% up to the age of 55. It drops to 19% above 55, 13% above 60, 7.5% above 65, and 5% above 70.{" "}
                  <Link href={RESOURCES.cpf.path} className="underline underline-offset-4">
                    See every rate
                  </Link>
                </>
              ),
            },
            {
              name: "A new PR",
              body: "In the first year as a PR the employee’s share is 5%, and in the second up to 15%. Take-home pay falls when the third year starts, which surprises people who weren’t told.",
            },
            {
              name: "A salary above $8,000",
              body: (
                <>
                  CPF stops at the first $8,000 a month, so $1,600 is the most an employee pays on a monthly salary. Every dollar above that is taken home.
                  <Source href={OFFICIAL.cpfCeiling.href}>{OFFICIAL.cpfCeiling.name}</Source>
                </>
              ),
            },
            {
              name: "The self-help group funds",
              body: (
                <>
                  CDAC, MBMF, SINDA or ECF comes out of the employee’s pay by race or religion, from 50 cents to $30 a month. Anyone can opt out through the fund itself.
                  <Source href={OFFICIAL.funds.href}>{OFFICIAL.funds.name}</Source>
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
