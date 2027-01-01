import type React from "react";
import { LeaveCalculator } from "../../_components/calculators/annual-leave";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { minimumDays } from "../../_lib/leave";
import { ToolPage } from "../tool-page";

const LEAVE_FAQS: Faq[] = [
  {
    q: "How do I calculate pro-rated annual leave in Singapore?",
    a: "Count the completed months of service in the year, divide by 12 and multiply by the year's leave. Round down if the answer ends in less than half a day, and up if it ends in half a day or more. Four completed months of a 10-day year is 3.33 days, so 3 days.",
  },
  {
    q: "How many days of annual leave must an employer give?",
    a: "At least 7 days in the first year of service, and one more each year until 14 days from the eighth year. A contract can give more.",
  },
  {
    q: "When does annual leave start?",
    a: "After three months of service with the employer.",
  },
  {
    q: "Does a part month count?",
    a: "No. Only completed months count, starting from the date the person joined. Someone who starts on 14 March completes a month on 13 April.",
  },
  {
    q: "Does the notice period count?",
    a: "Yes. Service runs to the last day of employment, so months completed during notice are counted.",
  },
  {
    q: "What about no-pay leave?",
    a: "Leave the no-pay leave period out of the service you count. Shorten the dates in the calculator by the same length to see the result.",
  },
];

export function LeavePage() {
  return (
    <ToolPage
      tool="leave"
      faqs={LEAVE_FAQS}
      faqTitle="Questions about annual leave"
      next={{
        title: "Let the balances keep themselves",
        body: "Lead Mighty pro-rates joiners and leavers, moves people up with their years of service, and leaves public holidays out of every application.",
        product: "leave",
      }}
      h1="Annual leave calculator for Singapore"
      lead="For someone who joined or is leaving part-way through a year. Enter two dates to see the leave they have earned, counted the way MOM counts it."
      note="Free, with no sign-up. Counted by MOM's rule for completed months."
      opening={<LeaveCalculator />}
    >
      <PageSection
        title="Annual leave by year of service"
        intro={
          <p>
            The least an employer can give under the Employment Act. <Source href={OFFICIAL.annualLeave.href}>{OFFICIAL.annualLeave.name}</Source>
          </p>
        }
      >
        <ol className="lm-pg-years">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((y) => (
            <li key={y} style={{ "--d": minimumDays(y) } as React.CSSProperties}>
              <span className="lm-total">{minimumDays(y)}</span>
              <i aria-hidden />
              <span>{y === 8 ? "Year 8 on" : `Year ${y}`}</span>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="Three examples" white>
        <DataTable
          caption="Examples of pro-rated annual leave"
          head={["Who", "Completed months", "The sum", "Leave"]}
          rows={[
            ["Joined 14 March, leaving 31 July, on 10 days a year", "4", "4 ÷ 12 × 10 = 3.33", <b key="a">3 days</b>],
            ["Joined 16 March, counted to 31 December, on MOM's minimum", "9", "9 ÷ 12 × 7 = 5.25", <b key="b">5 days</b>],
            ["Seven months into a year, on 12 days a year", "7", "7 ÷ 12 × 12 = 7", <b key="c">7 days</b>],
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
