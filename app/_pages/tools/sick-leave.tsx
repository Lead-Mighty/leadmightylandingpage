import Link from "next/link";
import { SickLeaveCalculator } from "../../_components/calculators/sick-leave";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { SICK_LEAVE } from "../../_lib/sick-leave";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How many days of MC can I take in Singapore?",
    a: "14 days of paid outpatient sick leave a year after six months with the employer, and 60 days if you need hospital care. The 60 includes the 14.",
  },
  {
    q: "How much sick leave do I get during probation?",
    a: "Probation makes no difference. Months of service do: none before three months, then 5 days after three, 8 after four, 11 after five, and the full 14 after six.",
  },
  {
    q: "Is sick leave pro-rated?",
    a: "Only between three and six months of service. After six months it is the full 14 and 60 days, even for someone who is leaving.",
  },
  {
    q: "What counts as hospitalisation leave?",
    a: "Being warded, day surgery, a quarantine order, or rest after leaving hospital, certified by a doctor who can admit patients. It isn't extra MC for an ordinary illness.",
  },
  {
    q: "When must I tell my employer that I'm sick?",
    a: "As soon as you can, and within 48 hours. MOM makes that a condition of paid sick leave. Hand in the MC when you are back at work.",
  },
  {
    q: "Does my employer have to accept an MC from any clinic?",
    a: "An MC from a doctor or dentist registered in Singapore is enough for the leave to be paid. The clinic's bill is a separate question: the company only has to pay the consultation fee if the MC came from a public clinic or hospital, or from a doctor it appointed.",
  },
];

export function SickLeavePage() {
  return (
    <ToolPage
      tool="sick"
      h1="Sick leave calculator for Singapore"
      lead="Paid sick leave grows with the first six months of a job. Enter the day someone started and the day of their MC to see how many paid days they have."
      note="Free, with no sign-up. On MOM's table."
      opening={<SickLeaveCalculator />}
      faqTitle="Questions about sick leave"
      faqs={FAQS}
      next={{
        title: "The MC and the balance in one place",
        body: "Staff photograph the MC and apply on their phone. Lead Mighty knows how many paid days they have by then.",
        product: "leave",
      }}
    >
      <PageSection
        title="Paid sick leave by months of service"
        intro={
          <p>
            For everyone covered by the Employment Act. <Source href={OFFICIAL.sickLeave.href}>{OFFICIAL.sickLeave.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Paid outpatient and hospitalisation leave by completed months of service"
          head={["Months completed", "Outpatient, with an MC", "Hospitalisation, with the MC days in it"]}
          rows={[
            ["Less than 3", "None", "None"],
            ...SICK_LEAVE.map((s) => [s.months === 6 ? "6 and after" : String(s.months), <b key="o">{s.outpatient} days</b>, `${s.hospital} days`]),
          ]}
        />
      </PageSection>

      <PageSection title="What trips people up" white>
        <Points
          items={[
            { name: "The two don’t add up to 74", body: "Someone who has used all 14 MC days has 46 days of hospitalisation leave left, because 60 is the total for both." },
            { name: "The month starts on the joining date", body: "Someone who started on 13 February has their first paid sick leave on 13 May. Calendar months don’t come into it." },
            { name: "Cosmetic treatment", body: "An employer doesn’t have to pay for the leave or the bill. The doctor decides whether that is what it was." },
            {
              name: "Refusing an MC",
              body: (
                <>
                  An employer can’t reject one from a registered doctor.{" "}
                  <Link href="/blog/can-employer-reject-leave-mc-resignation" className="underline underline-offset-4">
                    Eight things a boss can and can’t refuse
                  </Link>
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
