import { MaternityCalculator } from "../../_components/calculators/maternity";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How long is maternity leave in Singapore?",
    a: "16 weeks if the child is a Singapore citizen and the mother has been with her employer for three months before the birth. Otherwise it is 12 weeks under the Employment Act.",
  },
  {
    q: "When can maternity leave start?",
    a: "From 28 days before the baby is due, and no later than the birth. If the mother and the employer can't agree, it starts four weeks before and runs in one block.",
  },
  {
    q: "Can maternity leave be split up?",
    a: "Yes, if the employer agrees. The first eight weeks are taken together. The other eight can be taken as days, up to the day before the child turns one. On a five-day week that is 40 days.",
  },
  {
    q: "Who pays for maternity leave?",
    a: "For a first or second citizen child, the employer pays the first 8 weeks and the Government pays back the last 8, up to $20,000. From the third child it pays back all 16 weeks, up to $40,000. From 1 January 2028 it will pay back all of it for every citizen child.",
  },
  {
    q: "How much notice does a mother have to give?",
    a: "Four weeks for the 16-week leave, and one week for the 12-week leave. Without it, or a good reason, she is entitled to only half the pay.",
  },
  {
    q: "Do foreigners get maternity leave?",
    a: "Yes. If the child isn't a citizen, the mother gets 12 weeks under the Employment Act. The first 8 are paid if she has three months' service and fewer than two living children.",
  },
];

export function MaternityPage() {
  return (
    <ToolPage
      tool="maternity"
      h1="Maternity leave calculator for Singapore"
      lead="Enter the date the baby is due. You get the first and last day of the leave, the date to tell the employer, and who pays for which weeks."
      note="Free, with no sign-up. On MSF's and MOM's rules, checked on 1 January 2027."
      opening={<MaternityCalculator />}
      faqTitle="Questions about maternity leave"
      faqs={FAQS}
      next={{
        title: "Sixteen weeks, and the days after them",
        body: "Lead Mighty holds the first block and the days taken later, and the team calendar shows who is covering from when.",
        product: "leave",
      }}
    >
      <PageSection
        title="16 weeks or 12"
        intro={
          <p>
            The child’s citizenship decides it, with three months of service before the birth. <Source href={OFFICIAL.maternityMom.href}>{OFFICIAL.maternityMom.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="Government-Paid Maternity Leave and maternity leave under the Employment Act"
          head={["", "16 weeks, citizen child", "12 weeks, everyone else"]}
          rows={[
            ["Paid by right", "All 16 weeks", "The first 8, with fewer than two living children"],
            ["Government pays back", "The last 8 weeks, or all 16 from the third child", "Nothing"],
            ["The limit", "$10,000 for each 4 weeks, CPF included", "None"],
            ["Notice to the employer", "4 weeks", "1 week"],
            ["Taken later, as days", "8 weeks’ worth, up to 48 days", "4 weeks’ worth, up to 24 days"],
          ]}
        />
      </PageSection>

      <PageSection
        title="Leave for the other parent, and leave to share"
        intro={<p>These sit on top of maternity leave, for a citizen child. Both are paid back by the Government, up to $2,500 a week.</p>}
        white
      >
        <DataTable
          caption="Paternity and shared parental leave in 2027"
          head={["Leave", "How long", "Who gets it", "When to take it"]}
          rows={[
            [
              "Paternity leave",
              "4 weeks",
              "A father who is or was married to the mother, with three months’ service",
              <>
                Before the child turns one. <Source href={OFFICIAL.paternity.href}>{OFFICIAL.paternity.name}</Source>
              </>,
            ],
            [
              "Shared parental leave",
              "10 weeks between both parents",
              "Parents of a child born from 1 April 2026",
              <>
                Before the child turns one. <Source href={OFFICIAL.sharedLeave.href}>{OFFICIAL.sharedLeave.name}</Source>
              </>,
            ],
          ]}
        />
      </PageSection>

      <PageSection title="Before you agree on the dates">
        <Points
          items={[
            {
              name: "Leaving the job",
              body: (
                <>
                  Maternity leave can be used during the notice period, but it doesn’t move the last day. Weeks 9 to 16 that haven’t been taken by then are lost, and aren’t paid out.
                  <Source href={OFFICIAL.maternity.href}>{OFFICIAL.maternity.name}</Source>
                </>
              ),
            },
            { name: "A baby who comes early or late", body: "The dates here follow the due date. The real birth date decides the last day to use the leave, so put it in once you have it." },
            { name: "Twins", body: "They count as one birth: the same 16 weeks." },
            {
              name: "From 2028",
              body: (
                <>
                  The Government will pay back maternity leave in full for every citizen child, and the limit goes up to $12,000 for each 4 weeks.
                  <Source href={OFFICIAL.familyLeave2028.href}>{OFFICIAL.familyLeave2028.name}</Source>
                </>
              ),
            },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
