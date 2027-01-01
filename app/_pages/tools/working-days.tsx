import Link from "next/link";
import { halves, monthName } from "../../_components/calculators/dates";
import { WorkingDaysCalculator } from "../../_components/calculators/working-days";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { countDays, monthEnds } from "../../_lib/workdays";
import { Points, ToolPage } from "../tool-page";

const MONTHS = Array.from({ length: 12 }, (_, i) => `2027-${String(i + 1).padStart(2, "0")}`);

const FAQS: Faq[] = [
  {
    q: "How many working days are there in 2027 in Singapore?",
    a: "253 on a five-day week, after taking out the 8 public holidays that fall from Monday to Friday. On a six-day week there are 302.",
  },
  {
    q: "Is Saturday a working day in Singapore?",
    a: "It depends on the contract. On a five-day week it is a non-working day, which isn't the same as a rest day: that is usually Sunday. Many shops, clinics and sites work a half or a full Saturday.",
  },
  {
    q: "Is New Year's Eve or Chinese New Year's Eve a working day?",
    a: "Yes, both are ordinary working days. A half day on either is the company's choice. In 2027, Chinese New Year's Eve is Friday 5 February.",
  },
  {
    q: "Do public holidays count as working days?",
    a: "For leave, no: someone who takes the whole week of a holiday uses one day less. For a part month's pay, yes: MOM leaves them in.",
  },
  {
    q: "How many working days are in a month?",
    a: "From 20 to 23 on a five-day week in 2027, before the holidays come out. February has the fewest, and March and December have the most.",
  },
  {
    q: "Which day is day one?",
    a: "Between two dates, both are counted. From a date, counting starts the day after: 10 working days from Monday 1 March 2027 is Tuesday 16 March, because of Hari Raya Puasa on the 10th.",
  },
];

const sum = (w: 5 | 5.5 | 6, of: (c: NonNullable<ReturnType<typeof countDays>>) => number) => MONTHS.reduce((n, m) => n + of(countDays(...monthEnds(m), w)!), 0);

export function WorkingDaysPage() {
  return (
    <ToolPage
      tool="workingDays"
      h1="Working days calculator for Singapore"
      lead="Count the working days between two dates, or find the date ten working days from now. Weekends and public holidays are taken out for you."
      note="Free, with no sign-up. For 2026 and 2027, with MOM's public holidays."
      opening={<WorkingDaysCalculator />}
      faqTitle="Questions about working days"
      faqs={FAQS}
      next={{
        title: "Stop counting on a calendar",
        body: "Staff pick their dates, and Lead Mighty counts the working days on their own week, with the holidays left out.",
        product: "leave",
      }}
    >
      <PageSection
        title="Working days in 2027, month by month"
        intro={
          <p>
            After the public holidays come out. <Source href={OFFICIAL.holidays.href}>{OFFICIAL.holidays.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Working days in each month of 2027 after public holidays"
          head={["Month", "5-day week", "5½-day week", "6-day week", "Holidays, Monday to Friday"]}
          rows={[
            ...MONTHS.map((m) => {
              const [a, b, c] = ([5, 5.5, 6] as const).map((w) => countDays(...monthEnds(m), w)!);
              return [monthName(m), <b key="a">{a.working - a.holidays}</b>, halves(b.working - b.holidays), c.working - c.holidays, a.holidays || "None"];
            }),
            [
              "The year",
              <b key="y">{sum(5, (c) => c.working - c.holidays)}</b>,
              halves(sum(5.5, (c) => c.working - c.holidays)),
              sum(6, (c) => c.working - c.holidays),
              sum(5, (c) => c.holidays),
            ],
          ]}
        />
      </PageSection>

      <PageSection title="Three sums that count days differently" white>
        <Points
          items={[
            { name: "Leave", body: "Only the days someone would have worked. Weekends and public holidays inside the leave don’t use any up." },
            {
              name: "A part month’s pay",
              body: (
                <>
                  Working days with the public holidays left in.{" "}
                  <Link href="/resources/pro-rated-salary-calculator" className="underline underline-offset-4">
                    The pro-rated salary calculator
                  </Link>{" "}
                  does that one.
                  <Source href={OFFICIAL.partMonth.href}>{OFFICIAL.partMonth.name}</Source>
                </>
              ),
            },
            {
              name: "A notice period",
              body: (
                <>
                  Calendar days: weekends and holidays all count.{" "}
                  <Link href="/blog/notice-period-singapore" className="underline underline-offset-4">
                    Count the last day here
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
