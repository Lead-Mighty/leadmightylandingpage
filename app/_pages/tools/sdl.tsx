import { SdlCalculator } from "../../_components/calculators/sdl";
import { DataTable, PageSection, Source } from "../../_components/page-parts";
import type { Faq } from "../../_components/seo";
import { OFFICIAL } from "../../_components/solution-content";
import { dollars } from "../../_lib/cpf";
import { FUNDS, FUNDS_READ, FUND_KEYS, type FundKey } from "../../_lib/funds";
import { Points, ToolPage } from "../tool-page";

const FAQS: Faq[] = [
  {
    q: "How is SDL calculated?",
    a: "It is 0.25% of each employee's total wages for the month, with a minimum of $2 and a maximum of $11.25 a person. Add everyone up, then drop the cents from the total.",
  },
  {
    q: "Who pays the Skills Development Levy?",
    a: "The employer. It can't be taken out of the employee's salary, and it is due for everyone who works in Singapore, including foreign, part-time and casual staff.",
  },
  {
    q: "How much is the CDAC contribution?",
    a: "50 cents a month on wages up to $2,000, $1 up to $3,500, $1.50 up to $5,000, $2 up to $7,500, and $3 above that. CDAC said in December 2026 that the rates will go up, and hasn't given a date.",
  },
  {
    q: "Is CDAC compulsory?",
    a: "The employer has to deduct it unless the employee has opted out, and the employee does that through the fund itself. The same goes for the other three.",
  },
  {
    q: "Which fund applies to someone of mixed race?",
    a: "The first race on the NRIC decides. Someone who is Chinese or Indian and also Muslim pays into MBMF and into the fund for their race.",
  },
  {
    q: "When are SDL and the funds due?",
    a: "With the month's CPF, by the last day of the month. CPF EZPay takes all of it in one submission.",
  },
];

/** "Up to $2,000", "$2,001 to $3,500", "Above $7,500" */
function bands(key: FundKey) {
  const all = FUNDS[key].bands;
  return all.map(([upTo, cents], i) => [
    i === 0 ? `Up to ${dollars(upTo * 100, 0)}` : upTo === Infinity ? `Above ${dollars(all[i - 1][0] * 100, 0)}` : `Above ${dollars(all[i - 1][0] * 100, 0)} to ${dollars(upTo * 100, 0)}`,
    dollars(cents),
  ]);
}

export function SdlPage() {
  return (
    <ToolPage
      tool="sdl"
      h1="SDL calculator, with CDAC and the other funds"
      lead="One line for each person. See the month's Skills Development Levy for the company, and what to take from each salary for CDAC, MBMF, SINDA or ECF."
      note="Free, with no sign-up. Rounded the way the CPF Board rounds it."
      opening={<SdlCalculator />}
      faqTitle="Questions about SDL and the funds"
      faqs={FAQS}
      next={{
        title: "One file for CPF, SDL and the funds",
        body: "Lead Mighty works out all three for each person and puts them in the file for CPF EZPay.",
        product: "payroll",
      }}
    >
      <PageSection
        title="SDL, worked through"
        intro={
          <p>
            The CPF Board’s own example, for five people. <Source href={OFFICIAL.sdl.href}>{OFFICIAL.sdl.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="The CPF Board's example of SDL for five employees"
          head={["Wages for the month", "0.25% of it", "SDL"]}
          rows={[
            ["$609.50", "$1.52", "$2.00, the minimum"],
            ["$2,000.00", "$5.00", "$5.00"],
            ["$4,500.00", "$11.25", "$11.25"],
            ["$4,502.03", "$11.26", "$11.25, the maximum"],
            ["$10,000.00", "$25.00", "$11.25, the maximum"],
            [<b key="t">The company pays</b>, "", <b key="s">$40.75, rounded down to $40</b>],
          ]}
        />
      </PageSection>

      <PageSection
        title="What each fund takes"
        intro={
          <p>
            By the month’s total wages, checked on {FUNDS_READ}. CDAC has said its rates will go up without naming a date, so look at the CPF Board’s page before you rely on them.{" "}
            <Source href={OFFICIAL.funds.href}>{OFFICIAL.funds.name}</Source>
          </p>
        }
        white
      >
        <div className="grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
          {FUND_KEYS.map((k) => (
            <div key={k}>
              <h3 className="lm-h3">{FUNDS[k].name}</h3>
              <p className="mt-1 text-sm" style={{ color: "var(--ink-2)" }}>
                {FUNDS[k].full}. For {FUNDS[k].who}.
              </p>
              <DataTable className="mt-4" caption={`${FUNDS[k].name} contributions by monthly wages`} head={["Total wages", "A month"]} rows={bands(k)} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title="Three things people mix up">
        <Points
          items={[
            { name: "Who pays", body: "SDL is the company’s cost. The fund is the employee’s money: you deduct it, and it shows on the payslip as a deduction." },
            { name: "What the wages include", body: "Everything for the month: basic pay, overtime, allowances and any bonus. The $8,000 CPF ceiling has nothing to do with it." },
            { name: "Foreign staff", body: "SDL is due for them. CPF isn’t. MBMF is due for Muslim foreign employees too, and SINDA for Employment Pass holders of Indian descent." },
          ]}
        />
      </PageSection>
    </ToolPage>
  );
}
