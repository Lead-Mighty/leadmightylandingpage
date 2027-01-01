import { OvertimeCalculator } from "../../_components/calculators/overtime";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { dollars } from "../../_lib/cpf";
import { OT_MULTIPLIER, hourlyRateCents } from "../../_lib/overtime";
import { Points, ToolPage } from "../tool-page";

const SALARIES = [1_800, 2_000, 2_200, 2_400, 2_600, 3_000, 3_500, 4_000, 4_500];

const FAQS: Faq[] = [
  {
    q: "How is overtime calculated in Singapore?",
    a: "Multiply the monthly basic salary by 12 and divide by 2,288 to get the hourly rate. Overtime is at least 1.5 times that, for each hour past the normal hours of work. On $2,400 a month the hourly rate is $12.59 and overtime is $18.88 an hour.",
  },
  {
    q: "Who must be paid overtime?",
    a: "People who do manual work and earn a basic salary of up to $4,500 a month, and everyone else on up to $2,600 a month. Managers and executives aren't covered, whatever they earn.",
  },
  {
    q: "Is overtime counted after 44 hours a week?",
    a: "It is counted past the normal hours in the contract. The law limits those to 44 hours a week, and to 9 hours a day on a week of five days or less, or 8 hours a day on a longer one.",
  },
  {
    q: "When must overtime be paid?",
    a: "Within 14 days of the end of the salary period. It has to be on the payslip, with the hours.",
  },
  {
    q: "Are allowances included in the overtime rate?",
    a: "No. The rate comes from the basic salary, without allowances, bonuses or reimbursements.",
  },
  {
    q: "Is overtime subject to CPF?",
    a: "Yes. Overtime pay is part of the month's ordinary wages, so CPF is due on it up to the $8,000 monthly ceiling.",
  },
];

export function OvertimePage() {
  return (
    <ToolPage
      tool="overtime"
      h1="Overtime pay calculator for Singapore"
      lead="Enter a basic salary and the hours to see what overtime comes to, with rest days and public holidays worked. It also says whether the law requires it."
      note="Free, with no sign-up. By MOM's formula."
      opening={<OvertimeCalculator />}
      faqTitle="Questions about overtime"
      faqs={FAQS}
      next={{
        title: "Overtime without the timesheets",
        body: "Staff clock in by phone. Lead Mighty works out the overtime, and it arrives in the pay run with the hours beside it.",
        product: "payroll",
      }}
    >
      <PageSection
        title="Overtime per hour by salary"
        intro={
          <p>
            12 months’ basic pay over 52 weeks of 44 hours, times 1.5. <Source href={OFFICIAL.hours.href}>{OFFICIAL.hours.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Hourly basic rate and overtime rate by monthly basic salary"
          head={["Monthly basic salary", "Basic rate an hour", "Overtime an hour", "Owed by law to"]}
          rows={SALARIES.map((s) => {
            const h = hourlyRateCents(s * 100);
            return [dollars(s * 100, 0), dollars(Math.round(h)), <b key="o">{dollars(Math.round(h * OT_MULTIPLIER))}</b>, s <= 2_600 ? "Everyone but managers and executives" : "People who do manual work"];
          })}
        />
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ink-2)" }}>
          At $2,600, MOM rounds the hourly rate to $13.60, so its own example is a few cents lower than ours. Paying the higher figure is always safe.
        </p>
      </PageSection>

      <PageSection
        title="Work on a rest day"
        intro={
          <p>
            It matters who asked. An employer can’t make someone work on their rest day, apart from a few emergencies. <Source href={OFFICIAL.hours.href}>{OFFICIAL.hours.name}</Source>
          </p>
        }
        white
      >
        <DataTable
          caption="Pay for work on a rest day"
          head={["How long they worked", "The employer asked", "The employee asked"]}
          rows={[
            ["Up to half a normal day", "1 day’s basic pay", "Half a day’s basic pay"],
            ["More than half a normal day", "2 days’ basic pay", "1 day’s basic pay"],
            ["Past the normal hours", "2 days’ basic pay, plus overtime", "1 day’s basic pay, plus overtime"],
          ]}
        />
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ink-2)" }}>
          The calculator counts whole rest days that the employer asked for.
        </p>
      </PageSection>

      <PageSection title="Four limits worth knowing">
        <Points
          items={[
            { name: "72 hours of overtime a month", body: "More than that needs an exemption from MOM. Rest days and public holidays count towards it only for the hours past a normal day." },
            { name: "12 hours of work a day", body: "Overtime included. Longer shifts, up to 14 hours, also need an exemption." },
            { name: "One rest day a week", body: "A whole day, and it isn’t a paid one. It doesn’t have to be Sunday, and you can’t leave more than 12 days between two of them." },
            {
              name: "Public holidays worked",
              body: (
                <>
                  An extra day’s basic pay on top of the month’s salary, or another day off if you both agree. Overtime is added for hours past a normal day.
                  <Source href={OFFICIAL.holidayPay.href}>{OFFICIAL.holidayPay.name}</Source>
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
