import Link from "next/link";
import { HolidayList } from "../../_components/calculators/holidays";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How many public holidays are there in Singapore in 2027?",
    a: "Eleven. Three fall on a Saturday (6 February, 1 May and 25 December) and one on a Sunday (7 February), so Monday 8 February is a holiday too for anyone whose rest day is Sunday.",
  },
  {
    q: "Is Monday 8 February 2027 a public holiday?",
    a: "Yes, if your rest day is Sunday. The second day of Chinese New Year falls on Sunday 7 February, and the next working day becomes a paid holiday.",
  },
  {
    q: "Is Monday 3 May 2027 a day off for Labour Day?",
    a: "Not by itself. Labour Day is on a Saturday. Someone who works Monday to Friday is owed another day off or a day's pay, and many companies choose the Monday. Schools are closed that day.",
  },
  {
    q: "When is Hari Raya Puasa in 2027?",
    a: "Wednesday 10 March 2027. Hari Raya Haji is on Monday 17 May.",
  },
  {
    q: "When is Deepavali in 2027?",
    a: "Thursday 28 October 2027.",
  },
  {
    q: "Are Christmas Eve and New Year's Eve public holidays?",
    a: "No, and neither is Chinese New Year's Eve. They are ordinary working days. Companies that let people go at lunch do it by choice, or because the contract says so.",
  },
  {
    q: "Do foreign and part-time employees get public holidays?",
    a: "Yes. The eleven paid holidays are for everyone covered by the Employment Act, work pass holders included. For part-timers, MOM says what they get is usually worked out from how much they work.",
  },
];

export function HolidaysPage() {
  return (
    <ToolPage
      tool="holidays"
      h1="Singapore public holidays in 2027"
      lead="There are eleven, and three of them land on a Saturday. Choose your working week to see what each one gives you."
      note="From MOM's list. Checked on 1 January 2027."
      opening={<HolidayList />}
      faqTitle="Questions about the holidays"
      faqs={FAQS}
      next={{
        title: "A calendar that already knows",
        body: "Lead Mighty has Singapore's holidays in it, leaves them out of every leave application, and shows them on the team's calendar.",
        product: "leave",
      }}
    >
      <PageSection
        title="When a holiday misses the working week"
        intro={
          <p>
            Saturday and Sunday are treated differently, because only one of them is a rest day. <Source href={OFFICIAL.holidayPay.href}>{OFFICIAL.holidayPay.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="What an employee gets when a public holiday falls on each kind of day"
          head={["The holiday falls on", "They get", "In 2027, on a five-day week"]}
          rows={[
            ["A working day", "The day off, paid", "Seven of the eleven"],
            ["Their rest day, usually Sunday", "The next working day off, paid", "7 February, so Monday 8 February"],
            ["A day they don’t work, such as Saturday", "Another day off, or a day’s gross pay", "6 February, 1 May and 25 December"],
          ]}
        />
        <p className="mt-4 max-w-2xl" style={{ color: "var(--ink-2)" }}>
          For who gets to choose between the day and the money, see{" "}
          <Link href="/blog/public-holiday-on-saturday-singapore" className="underline underline-offset-4">
            when a holiday is on a Saturday
          </Link>
          .
        </p>
      </PageSection>

      <PageSection title="If they work on the holiday" white>
        <Points
          items={[
            { name: "An extra day’s pay", body: "At the basic rate, on top of the month’s salary, which already pays for the holiday. Hours past a normal day are overtime." },
            { name: "Or another day off", body: "If you both agree to it. The holiday moves to a working day, and there is no extra pay." },
            {
              name: "Or time off, for higher earners",
              body: "For people outside Part 4 of the Employment Act, which means managers, executives and higher salaries. Without an agreement on the hours, you can give four hours off for up to four hours worked, and a full day for more.",
            },
            {
              name: "When it isn’t paid",
              body: "If someone is absent without a good reason on the working day before or after, they lose the holiday’s pay. The same goes for a holiday in the middle of their no-pay leave.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        title="School holidays in 2027"
        intro={
          <p>
            For primary and secondary schools. These are the weeks when parents on your team will ask for leave. <Source href={OFFICIAL.schoolTerms.href}>{OFFICIAL.schoolTerms.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="MOE school holidays in 2027"
          head={["Holiday", "From", "To"]}
          rows={[
            ["March", "Saturday 13 March", "Sunday 21 March"],
            ["June", "Saturday 29 May", "Sunday 27 June"],
            ["September", "Saturday 4 September", "Sunday 12 September"],
            ["Year end", "Saturday 20 November", "Friday 31 December"],
          ]}
        />
        <h3 className="lm-h3 mt-10">Single days when schools are closed and offices aren’t</h3>
        <DataTable
          className="mt-4"
          caption="School closure days in 2027 that are not public holidays"
          head={["Day", "Why"]}
          rows={[
            ["Tuesday 9 February", "For Chinese New Year"],
            ["Monday 3 May", "For Labour Day, which is on a Saturday"],
            ["Monday 5 July", "Youth Day, which is on the Sunday"],
            ["Tuesday 10 August", "After National Day"],
            ["Friday 3 September", "Teachers’ Day"],
            ["Friday 8 October", "Children’s Day, for primary schools"],
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
