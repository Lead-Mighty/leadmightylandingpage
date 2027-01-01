import { ChildcareCalculator } from "../../_components/calculators/childcare";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { proRatedChildcare } from "../../_lib/childcare";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How many days of childcare leave do I get in 2027?",
    a: "Six days if your youngest child is a citizen under 7, and two if they are between 7 and 12. An employer can give the new 8, 10 or 12 days early, but doesn't have to until 1 January 2028.",
  },
  {
    q: "When does the 12 days of childcare leave start?",
    a: "On 1 January 2028 by law, for a parent of three or more citizen children aged 12 or younger. One child gives 8 days and two give 10. Employers may offer it in 2027, and the Public Service does from 1 July 2027.",
  },
  {
    q: "Do both parents get childcare leave?",
    a: "Yes, each parent has their own days from their own employer. They can't be passed from one to the other.",
  },
  {
    q: "Do I get more for a second child?",
    a: "Not under the law in 2027: it is six days however many children you have. From 2028 the number of children decides between 8, 10 and 12.",
  },
  {
    q: "Can childcare leave be carried forward or cashed in?",
    a: "No to both. It is used in its own year or it is gone.",
  },
  {
    q: "What if my child isn't a Singapore citizen?",
    a: "You get two days a year for a child under 7, after three months with the employer. The employer pays for both days.",
  },
  {
    q: "How old is my child for childcare leave?",
    a: "The age they turn in the year, whatever the month. A child born in December 2020 counts as 7 for all of 2027.",
  },
];

export function ChildcarePage() {
  return (
    <ToolPage
      tool="childcare"
      h1="Childcare leave calculator for 2027"
      lead="The law gives a parent 6 days or 2. From 2028 it will be 8, 10 or 12, and employers can start early. Enter a birth year and a start date to see what one parent gets."
      note="Free, with no sign-up. On the rules from 1 January 2027."
      opening={<ChildcareCalculator />}
      faqTitle="Questions about childcare leave"
      faqs={FAQS}
      next={{
        title: "The right days for each parent",
        body: "Lead Mighty looks at each child's birthday and citizenship, pro-rates joiners and leavers, and shows the balance on the parent's phone.",
        product: "leave",
      }}
    >
      <PageSection
        title="What changes in 2027, and what waits until 2028"
        intro={
          <p>
            The money changed first. Since 1 January 2027 the Government has paid employers back for all childcare leave, and not only the last three days.{" "}
            <Source href={OFFICIAL.familyLeave2028.href}>{OFFICIAL.familyLeave2028.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Childcare leave in 2027 and from 2028"
          head={["", "In 2027", "From 1 January 2028"]}
          rows={[
            ["Youngest citizen child under 7", "6 days", "8 days for one child, 10 for two, 12 for three or more"],
            ["Youngest citizen child 7 to 12", "2 days", "The same 8, 10 or 12"],
            ["Can an employer give the new days?", "Yes, by choice", "They must"],
            ["The Government pays back", "Every day, up to $500 a day", "Every day, up to $600 a day"],
            ["The leave year", "The calendar year, unless you agreed on another", "The calendar year for everyone"],
          ]}
        />
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ink-2)" }}>
          The daily limit includes the employer’s CPF. Employers can send in claims for 2027 from 1 May 2027.
        </p>
      </PageSection>

      <PageSection
        title="Joining or leaving during the year"
        intro={
          <p>
            For the six days. The two days for older children are never pro-rated. <Source href={OFFICIAL.childcareProRated.href}>{OFFICIAL.childcareProRated.name}</Source>
          </p>
        }
        white
      >
        <DataTable
          caption="Pro-rated childcare leave by completed months of service in the year"
          head={["Completed months in the year", "New joiner", "Leaving"]}
          rows={[
            ["0 to 2", "None yet", "2 days, with three months’ service in all"],
            ...[3, 5, 7, 9, 11].map((m) => [`${m} or ${m + 1}`, `${proRatedChildcare(m)} days`, `${proRatedChildcare(m)} days`]),
          ]}
        />
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ink-2)" }}>
          We haven’t found an official table for a part year of the new 8, 10 or 12 days. An employer who offers them in 2027 should put its own rule in writing.
        </p>
      </PageSection>

      <PageSection title="Four things parents and employers ask each other">
        <Points
          items={[
            {
              name: "Who is it for?",
              body: (
                <>
                  Each working parent, after three months with the employer. An employer may give it earlier.
                  <Source href={OFFICIAL.childcareLeave.href}>{OFFICIAL.childcareLeave.name}</Source>
                </>
              ),
            },
            { name: "Can it be used during notice?", body: "Yes, as leave. It doesn’t bring the last day forward." },
            { name: "Can the employer say no?", body: "To a date, for a good reason at work. MOM takes a serious view of employers who refuse without one, and some things can’t wait." },
            { name: "What is a day worth?", body: "A day at the gross rate of pay. The employer pays it with the salary, then claims it back up to the limit." },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
