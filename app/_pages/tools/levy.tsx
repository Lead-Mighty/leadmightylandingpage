import { LevyCalculator } from "../../_components/calculators/levy";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { dollars } from "../../_lib/cpf";
import { SECTORS, S_PASS_LEVY, dailyLevy, type SectorKey } from "../../_lib/levy";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How much is the foreign worker levy in 2027?",
    a: "$650 a month for an S Pass holder in any sector. For a Work Permit holder it runs from $200 to $900 a month, by sector, skill and how much of your quota you have used. In services it is $300 to $800.",
  },
  {
    q: "How do I calculate my quota?",
    a: "Count the citizens and PRs you pay at least $1,800 a month as one each, and those on $900 to under $1,800 as half. Multiply by 1.5 in manufacturing, 3 in marine shipyards, or 5 in construction and process. In services, multiply by 35 and divide by 65. Drop the fraction.",
  },
  {
    q: "How many local employees do I need to hire one foreign worker?",
    a: "In services, two on the Local Qualifying Salary give room for one Work Permit holder. An S Pass holder there needs nine other people in the company, because S Passes are limited to 10% of the workforce.",
  },
  {
    q: "Do Employment Pass holders count towards the quota?",
    a: "No, on neither side. They need no quota and carry no levy, and they don't help you hire Work Permit or S Pass holders.",
  },
  {
    q: "What does a tier mean?",
    a: "Services and manufacturing charge more as foreign workers become a bigger part of the company. Only the workers who fall in the higher tier cost more, not all of them. S Pass holders fill the cheapest tier first, then higher-skilled workers, then the rest.",
  },
  {
    q: "What if a worker joins part-way through a month?",
    a: "You pay a daily rate: the monthly levy times 12, over 365, rounded up to the cent. For an S Pass holder that is $21.37 a day.",
  },
];

function tiers(key: SectorKey) {
  const s = SECTORS[key];
  return s.tiers!.map((t, i) => {
    const from = i ? s.tiers![i - 1].upTo * 100 : 0;
    return [
      i ? `Above ${from}% to ${t.upTo * 100}% of the workforce` : `Up to ${t.upTo * 100}% of the workforce`,
      `${dollars(t.higher, 0)}, or ${dollars(dailyLevy(t.higher))} a day`,
      `${dollars(t.basic, 0)}, or ${dollars(dailyLevy(t.basic))} a day`,
    ];
  });
}

export function LevyPage() {
  return (
    <ToolPage
      tool="levy"
      h1="Foreign worker levy and quota calculator"
      lead="Count your local staff and your pass holders. You get the month's levy tier by tier, and how many more people your quota allows."
      note="Free, with no sign-up. On MOM's rates for 2027, and checked against the worked examples in its guide."
      opening={<LevyCalculator />}
      faqTitle="Questions about the levy and the quota"
      faqs={FAQS}
      next={{
        title: "The levy, next to the salary it goes with",
        body: "Keep each pass and its levy with the employee, and Lead Mighty counts it in what the month's payroll costs you.",
        product: "payroll",
      }}
    >
      <PageSection
        title="Levy rates for services and manufacturing"
        intro={
          <p>
            For Work Permit holders, a month. S Pass holders are {dollars(S_PASS_LEVY, 0)} in every sector. <Source href={OFFICIAL.levyRates.href}>{OFFICIAL.levyRates.name}</Source>
          </p>
        }
      >
        <h3 className="lm-h3">Services</h3>
        <DataTable className="mt-4" caption="Work Permit levy in the services sector" head={["Where the worker falls", "Higher-skilled", "Basic-skilled"]} rows={tiers("services")} />
        <h3 className="lm-h3 mt-10">Manufacturing</h3>
        <DataTable className="mt-4" caption="Work Permit levy in the manufacturing sector" head={["Where the worker falls", "Higher-skilled", "Basic-skilled"]} rows={tiers("manufacturing")} />
      </PageSection>

      <PageSection title="Levy rates for construction, process and marine" intro={<p>These have no tiers. The rate depends on the worker’s skill, and in two of them on where the worker comes from.</p>} white>
        <DataTable
          caption="Work Permit levy in the construction, process and marine shipyard sectors"
          head={["Sector", "Worker from", "Higher-skilled", "Basic-skilled"]}
          rows={(["construction", "process", "marine"] as const).flatMap((k) =>
            SECTORS[k].groups!.map((g) => [SECTORS[k].name, g.label, dollars(g.higher, 0), dollars(g.basic, 0)]),
          )}
        />
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ink-2)" }}>
          A construction worker whose permit was issued without the required certificate is charged $900, wherever they come from. At least 10% of a construction company’s Work Permit holders must be
          higher-skilled before it can hire or renew basic-skilled ones.
        </p>
      </PageSection>

      <PageSection title="Who counts towards the quota">
        <Points
          items={[
            {
              name: "One each",
              body: (
                <>
                  Citizens and PRs who earn at least $1,800 a month, the Local Qualifying Salary. MOM averages the last three months of CPF, so a new hire doesn’t give you room straight away.
                  <Source href={OFFICIAL.levyGuide.href}>{OFFICIAL.levyGuide.name}</Source>
                </>
              ),
            },
            { name: "Half each", body: "Citizens and PRs who earn from $900 to just under $1,800 a month." },
            { name: "Not at all", body: "Anyone paid less than $900, Employment Pass holders, and the business’s own sole proprietor or partners." },
            {
              name: "S Pass holders, twice",
              body: (
                <>
                  They use up the overall quota and have one of their own: 10% of the workforce in services, and 15% in the other sectors.
                  <Source href={OFFICIAL.sPass.href}>{OFFICIAL.sPass.name}</Source>
                </>
              ),
            },
          ]}
        />
      </PageSection>

      <PageSection
        title="What MOM has said will change in 2028"
        intro={
          <p>
            MOM hasn’t given the month yet. <Source href={OFFICIAL.levyRates.href}>{OFFICIAL.levyRates.name}</Source>
          </p>
        }
        white
      >
        <DataTable
          caption="Levy changes announced for 2028"
          head={["Sector", "What changes", "New monthly rate"]}
          rows={[
            ["Services", "Tiers 1 and 2 become one", "$400 higher-skilled, $600 basic-skilled"],
            ["Manufacturing", "Tiers 1 and 2 become one", "$300 higher-skilled, $470 basic-skilled"],
            ["Process", "Basic-skilled goes up", "$600, or $800 from non-traditional sources"],
            ["Marine shipyard", "Basic-skilled goes up", "$600"],
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
