import Link from "next/link";
import { PartMonthCalculator } from "../../_components/calculators/part-month";
import { halves, monthName } from "../../_components/calculators/dates";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { countDays, monthEnds } from "../../_lib/workdays";
import { Points, ToolPage } from "../tool-page";

const MONTHS = Array.from({ length: 12 }, (_, i) => `2027-${String(i + 1).padStart(2, "0")}`);

const FAQS: Faq[] = [
  {
    q: "How do I calculate a pro-rated salary in Singapore?",
    a: "Divide the monthly gross salary by the working days in that month, and multiply by the days worked. Someone on $3,500 who starts on 18 January 2027, on a five-day week, works 10 of the month's 21 working days: $3,500 ÷ 21 × 10 = $1,666.67.",
  },
  {
    q: "Do public holidays count as working days?",
    a: "Yes, when they fall on a day the person would have worked. MOM counts them in the month's working days and in the days worked. Rest days and non-working days are left out.",
  },
  {
    q: "How is no-pay leave deducted?",
    a: "The same way: the monthly gross salary over the month's working days, for each day of no-pay leave. If a public holiday falls inside the no-pay leave, it isn't paid either.",
  },
  {
    q: "How is unused annual leave paid out?",
    a: "At the gross rate for a day, which is 12 times the monthly gross salary over 52 times the days worked a week. On $3,500 and a five-day week that is $161.54 a day. It is a different sum from the one for a part month.",
  },
  {
    q: "What is the gross salary for this?",
    a: "Basic pay and fixed allowances. MOM leaves out overtime, bonuses, the 13th month, reimbursements, productivity payments, and travel, food and housing allowances.",
  },
  {
    q: "How do I count a half day?",
    a: "A working day of five hours or less is half a day, such as a Saturday morning on a five-and-a-half-day week.",
  },
];

export function PartMonthPage() {
  return (
    <ToolPage
      tool="partMonth"
      h1="Pro-rated salary calculator for an incomplete month"
      lead="For someone who joined, left or took no-pay leave part-way through a month. Enter the dates to get the pay, and the value of any leave you are paying out."
      note="Free, with no sign-up. By MOM's formula, for 2026 and 2027."
      opening={<PartMonthCalculator />}
      faqTitle="Questions about part months"
      faqs={FAQS}
      next={{
        title: "Let the start date do the sum",
        body: "Lead Mighty pro-rates the first and last month from each person's dates, and takes no-pay leave off by itself.",
        product: "payroll",
      }}
    >
      <PageSection
        title="Working days in each month of 2027"
        intro={
          <p>
            This is the number to divide by. Public holidays are in it, as MOM asks. <Source href={OFFICIAL.partMonth.href}>{OFFICIAL.partMonth.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Working days a month in 2027, public holidays included"
          head={["Month", "5-day week", "5½-day week", "6-day week"]}
          rows={MONTHS.map((m) => [monthName(m), ...([5, 5.5, 6] as const).map((w) => halves(countDays(...monthEnds(m), w)!.working))])}
        />
      </PageSection>

      <PageSection title="Four ways to get it wrong" white>
        <Points
          items={[
            {
              name: "Dividing by 30, or by 26",
              body: (
                <>
                  The month’s own working days are the divisor. In 2027 that runs from 20 in February to 23 in March and December on a five-day week, so a fixed number over or underpays someone.
                  <Source href={OFFICIAL.payRates.href}>{OFFICIAL.payRates.name}</Source>
                </>
              ),
            },
            {
              name: "Taking out the public holidays",
              body: "They stay in, on both sides of the sum. Someone who joins on 8 February 2027, the Monday after Chinese New Year, is paid for that day without having worked it.",
            },
            {
              name: "Using the same rate for unused leave",
              body: "Leave is paid out at the rate for a year, 12 months over 52 weeks. It doesn’t change with the length of the last month.",
            },
            {
              name: "Forgetting the CPF",
              body: (
                <>
                  CPF is due on what you pay for the part month, unused leave included. Put the total into the{" "}
                  <Link href="/resources/cpf-calculator" className="underline underline-offset-4">
                    CPF calculator
                  </Link>
                  . For when the last salary is due, see{" "}
                  <Link href="/blog/notice-period-singapore" className="underline underline-offset-4">
                    counting a notice period
                  </Link>
                  .
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
