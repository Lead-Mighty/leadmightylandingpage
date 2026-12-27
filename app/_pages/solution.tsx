import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import "../pages.css";
import { DayStrip } from "../_components/day-strip";
import { HolidayBridge } from "../_components/holiday-bridge";
import { LandingNav } from "../_components/landing-nav";
import { MODULE_ICONS } from "../_components/module-icons";
import { Crumbs, DataTable, MorePages, PageFaq, PageSection, PriceExample, RuleTable, Source } from "../_components/page-parts";
import { PayslipLive } from "../_components/payslip-live";
import { ReceiptReader } from "../_components/receipt-reader";
import { SceneList } from "../_components/scene-list";
import { JsonLd, sitePageMetadata, solutionJsonLd } from "../_components/seo";
import { SiteFooter } from "../_components/site-footer";
import { Screen } from "../_components/screen";
import { FROM_PRICE, MODULE_BY_KEY, SIGN_UP, money } from "../_components/site-data";
import { SOLUTIONS, TONES, type SolutionKey } from "../_components/site-pages";
import { OFFICIAL, SOLUTION_CONTENT } from "../_components/solution-content";
import { BRIDGES, leaveRun } from "../_lib/leave";

/** What each page opens with: a piece of the work itself, to try. */
const OPENING: Record<SolutionKey, React.ComponentType> = {
  payroll: PayslipLive,
  attendance: DayStrip,
  leave: HolidayBridge,
  claims: ReceiptReader,
};

export function solutionMetadata(key: SolutionKey): Metadata {
  return sitePageMetadata(SOLUTIONS[key]);
}

/** One HRMS function on its own page. */
export function SolutionPage({ fn }: { fn: SolutionKey }) {
  const page = SOLUTIONS[fn];
  const c = SOLUTION_CONTENT[fn];
  const Icon = MODULE_ICONS[fn];
  const Opening = OPENING[fn];
  return (
    <div className="lm-pg" style={{ "--tone": TONES[fn] } as React.CSSProperties}>
      <JsonLd data={solutionJsonLd(page, c.faqs, c.features)} />
      <LandingNav />
      <main>
        <section className="lm-pg-hero">
          <div className="lm-container">
            <Crumbs trail={[{ name: "Home", path: "/" }, { name: "HRMS", path: "/products/hrms" }, page]} />
            <div className="lm-pg-hero-grid mt-8">
              <div className="lm-rise">
                <span className="lm-fn-tile" aria-hidden>
                  <Icon />
                </span>
                <h1 className="lm-display mt-6">{c.h1}</h1>
                <p className="lm-lead mt-5 max-w-xl">{c.lead}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a href={SIGN_UP} className="lm-btn lm-btn-primary">
                    Get started <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="flex items-baseline gap-1.5 text-sm" style={{ color: "var(--ink-2)" }}>
                    From <span className="lm-total text-[1.6rem] leading-none" style={{ color: "var(--ink)" }}>{money(FROM_PRICE)}</span> per person, per month
                  </p>
                </div>
              </div>
              <Opening />
            </div>
          </div>
        </section>

        <PageSection title={c.storyTitle} intro={c.storyIntro}>
          {fn === "payroll" && <PayRun />}
          <SceneList fn={fn} only={c.scenes} />
        </PageSection>

        {fn === "payroll" && <PayrollDates />}
        {fn === "leave" && <LongWeekends />}

        <PageSection title={c.rulesTitle} white={fn !== "payroll" && fn !== "leave"}>
          <RuleTable heads={c.rulesHeads} rules={c.rules} />
        </PageSection>

        <PageSection title={c.priceTitle}>
          <PriceExample picks={c.picks} note={c.priceNote} />
        </PageSection>

        <PageFaq title={c.faqTitle} faqs={c.faqs} />
        <MorePages title="Open next" pages={c.more} />
      </main>
      <SiteFooter />
    </div>
  );
}

/** The run itself, and what is already done when it opens. */
function PayRun() {
  const done = [
    ["No-pay leave", "Taken off the basic salary, day by day, from the leave that was approved."],
    ["CPF", "Worked out for the employee and the company beside every name."],
    ["Claims and overtime", "Picked from what managers approved, and added in one go."],
  ];
  return (
    <div className="lm-pg-run">
      <Screen shot={MODULE_BY_KEY.payroll.shot} url="hr.leadmighty.com/payroll" sizes="(min-width: 1024px) 46rem, 100vw" />
      <div>
        <h3 className="lm-h3 text-[1.5rem]">Most of the month is filled in before you open it</h3>
        <dl>
          {done.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** The dates a payroll is held to, in the order they come round. */
function PayrollDates() {
  const dates = [
    { when: "Payday", what: "Give each person an itemised payslip with the salary, or within three working days.", source: OFFICIAL.payslips },
    {
      when: "Last day of the month",
      what: "CPF for the month is due. It must reach the CPF Board by the 14th of the next month, or interest of 1.5% a month applies.",
      source: OFFICIAL.cpfDue,
    },
    { when: "1 March", what: "Last year's earnings go to IRAS, for employers in the Auto-Inclusion Scheme.", source: OFFICIAL.ais },
  ];
  return (
    <PageSection title="The dates payroll can't miss" white>
      <ol className="lm-pg-dates">
        {dates.map((d) => (
          <li key={d.when}>
            <h3 className="lm-total">{d.when}</h3>
            <p>{d.what}</p>
            <Source href={d.source.href}>{d.source.name}</Source>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}

const LONG_WEEKENDS: [string, string, string][] = [
  ["New Year's Day", "Fri 1 January", "Fri 1 to Sun 3 January"],
  ["Chinese New Year", "Sat 6 and Sun 7 February", "Sat 6 to Mon 8 February"],
  ["Good Friday", "Fri 26 March", "Fri 26 to Sun 28 March"],
  ["Hari Raya Haji", "Mon 17 May", "Sat 15 to Mon 17 May"],
  ["National Day", "Mon 9 August", "Sat 7 to Mon 9 August"],
];
/** The days to apply for beside each holiday; the counts come from the calendar. */
const BRIDGE_DAYS: Record<string, string> = {
  "Chinese New Year": "Tue 9 to Fri 12 February",
  "Hari Raya Puasa": "Thu 11 and Fri 12 March",
  "Vesak Day": "Tue 18, Wed 19 and Fri 21 May",
  Deepavali: "Fri 29 October",
};

/** 2027's long weekends, and the leave that stretches the others. */
function LongWeekends() {
  return (
    <PageSection
      white
      title="Singapore's long weekends in 2027"
      intro={
        <p>
          Five come free on a Monday to Friday week. Labour Day and Christmas Day fall on a Saturday.{" "}
          <Source href={OFFICIAL.holidays.href}>{OFFICIAL.holidays.name}</Source>
        </p>
      }
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <DataTable caption="Long weekends in Singapore in 2027" head={["Holiday", "Date", "Days off"]} rows={LONG_WEEKENDS} />
        <DataTable
          caption="Leave to take beside a public holiday in 2027"
          head={["With a little leave", "Apply for", "Days off"]}
          rows={BRIDGES.map((b) => {
            const run = leaveRun(b.from, b.to);
            return [b.name, `${BRIDGE_DAYS[b.name]} (${run.used} ${run.used === 1 ? "day" : "days"})`, `${run.off} in a row`];
          })}
        />
      </div>
    </PageSection>
  );
}
