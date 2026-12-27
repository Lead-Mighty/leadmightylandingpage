import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "../pages.css";
import { CpfCalculator } from "../_components/cpf-calculator";
import { LandingNav } from "../_components/landing-nav";
import { LeaveCalculator } from "../_components/leave-calculator";
import { Crumbs, DataTable, MorePages, PageFaq, PageSection, Source } from "../_components/page-parts";
import { PayslipMaker } from "../_components/payslip-maker";
import { JsonLd, guideJsonLd, hubJsonLd, toolJsonLd, type Faq } from "../_components/seo";
import { SiteFooter } from "../_components/site-footer";
import { FROM_PRICE, SIGN_UP, TRIAL_DAYS, money } from "../_components/site-data";
import { RESOURCES, RESOURCES_HUB, RESOURCE_LIST, SOLUTIONS, TONES, type ResourceKey, type SitePage } from "../_components/site-pages";
import { OFFICIAL } from "../_components/solution-content";
import { AGE_BANDS, CPF_RATES } from "../_lib/cpf";
import { minimumDays } from "../_lib/leave";

/* The free tools, the guide and the page that lists them. English only. */

const RESOURCE_TONES: Record<ResourceKey, string> = {
  cpf: TONES.attendance,
  leave: TONES.leave,
  payslip: TONES.payroll,
  ir8a: TONES.facilities,
};

const HUB_CRUMBS = [
  { name: "Home", path: "/" },
  { name: RESOURCES_HUB.name, path: RESOURCES_HUB.path },
];

function Shell({
  tone,
  data,
  trail,
  h1,
  lead,
  opening,
  children,
}: {
  tone: string;
  data: object;
  trail: { name: string; path: string }[];
  h1: string;
  lead: React.ReactNode;
  opening?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="lm-pg" style={{ "--tone": tone } as React.CSSProperties}>
      <JsonLd data={data} />
      <LandingNav />
      <main>
        <section className="lm-pg-hero lm-pg-hero-tool">
          <div className="lm-container">
            <Crumbs trail={trail} />
            <div className="lm-pg-tool-head">
              <h1 className="lm-display">{h1}</h1>
              <div className="lm-lead mt-4 max-w-2xl">{lead}</div>
            </div>
            {opening}
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

/** The step from a tool to the product that does it every month. */
function NextStep({ title, body, page }: { title: string; body: string; page: SitePage }) {
  return (
    <section className="lm-rule py-16 md:py-20" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="lm-pg-next">
          <div>
            <h2 className="lm-h2 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
            <p className="lm-lead mt-3 max-w-xl">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={page.path} className="lm-btn lm-btn-primary">
              See {page.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SIGN_UP} className="lm-btn lm-btn-ghost">
              Get started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const others = (key: ResourceKey, ...first: SitePage[]) => [...first, ...RESOURCE_LIST.filter((p) => p !== RESOURCES[key])].slice(0, 4);

/* ── CPF calculator ──────────────────────────────────────────────────── */

const CPF_FAQS: Faq[] = [
  {
    q: "How do I calculate CPF contributions from a salary?",
    a: "Take the month's wages, up to $8,000. Multiply by the total rate for the person's age, 37% at 55 and below, and round to the nearest dollar. Work out the employee's share, 20% at 55 and below, and drop the cents. The employer pays the difference.",
  },
  {
    q: "What are the CPF rates for 2027?",
    a: "From 1 January 2027 the total is 37% at 55 and below, 35.5% above 55 to 60, 26% above 60 to 65, 16.5% above 65 to 70, and 12.5% above 70. Only the two bands from 55 to 65 went up from 2026.",
  },
  {
    q: "What is the CPF salary ceiling?",
    a: "CPF is due on the first $8,000 of ordinary wages in a month, and on $102,000 of wages in a year. Bonuses count towards the yearly ceiling only.",
  },
  {
    q: "Is CPF payable on a bonus?",
    a: "Yes, at the same rates. The part that counts is $102,000 less the ordinary wages that attracted CPF that year. Someone on $8,000 or more every month has $6,000 of room for a bonus.",
  },
  {
    q: "When does the rate change after a birthday?",
    a: "From the first day of the month after the 55th, 60th, 65th or 70th birthday.",
  },
  {
    q: "Do employers pay CPF for foreign employees?",
    a: "No. CPF is for Singapore citizens and permanent residents. The Skills Development Levy is still payable for foreign staff who work in Singapore.",
  },
  {
    q: "When is CPF due?",
    a: "On the last day of the month. The CPF Board enforces it if the money isn't in by the 14th of the next month, or the next working day. Late payments carry interest of 1.5% a month, with a minimum of $5.",
  },
];

const rate = (n: number) => `${n}%`;

function CpfPage() {
  const page = RESOURCES.cpf;
  const [y27, y26] = [CPF_RATES[2027], CPF_RATES[2026]];
  return (
    <Shell
      tone={RESOURCE_TONES.cpf}
      data={toolJsonLd(page, CPF_FAQS)}
      trail={[...HUB_CRUMBS, page]}
      h1="CPF contribution calculator for 2027"
      lead="Type in a monthly salary to see what the employee pays, what the employer pays, and how the CPF Board's rounding gets there."
      opening={<CpfCalculator />}
    >
      <PageSection
        title="CPF contribution rates from January 2027"
        intro={
          <p>
            For citizens, and PRs from their third year, earning more than $750 a month.{" "}
            <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
          </p>
        }
      >
        <DataTable
          caption="CPF contribution rates from January 2027 by age"
          head={["Age", "Employer", "Employee", "Total in 2027", "Total in 2026"]}
          rows={AGE_BANDS.map((a) => {
            const now = y27.full[a.key];
            const before = y26.full[a.key];
            const up = now.employer + now.employee - before.employer - before.employee;
            return [
              a.label,
              rate(now.employer),
              rate(now.employee),
              <span key="t" className="font-semibold">
                {rate(now.employer + now.employee)}
                {up > 0 && <span className="lm-pg-up">up {up} {up === 1 ? "point" : "points"}</span>}
              </span>,
              rate(before.employer + before.employee),
            ];
          })}
        />
        <h3 className="lm-h3 mt-12">New permanent residents pay less in their first two years</h3>
        <p className="mt-2 max-w-2xl" style={{ color: "var(--ink-2)" }}>
          These are the graduated rates, employer first. An employer and employee can agree to pay more.
        </p>
        <DataTable
          className="mt-5"
          caption="Graduated CPF rates for permanent residents"
          head={["Age", "First year", "Second year", "Third year onwards"]}
          rows={AGE_BANDS.map((a) => [
            a.label,
            ...(["pr1", "pr2", "full"] as const).map((k) => `${rate(y27[k][a.key].employer)} + ${rate(y27[k][a.key].employee)}`),
          ])}
        />
      </PageSection>

      <PageSection title="Four things that change the answer" white>
        <dl className="lm-pg-four">
          <div>
            <dt>The monthly ceiling</dt>
            <dd>
              CPF is charged on the first $8,000 of ordinary wages. A $12,000 salary pays the same CPF as an $8,000 one: $1,600 from the employee and $1,360 from the employer.
              <Source href={OFFICIAL.cpfCeiling.href}>{OFFICIAL.cpfCeiling.name}</Source>
            </dd>
          </div>
          <div>
            <dt>The yearly ceiling</dt>
            <dd>
              A bonus attracts CPF until the year’s wages reach $102,000. This calculator assumes the same salary for all twelve months.
              <Source href={OFFICIAL.cpfCeiling.href}>{OFFICIAL.cpfCeiling.name}</Source>
            </dd>
          </div>
          <div>
            <dt>Low wages</dt>
            <dd>
              There is no CPF on $50 a month or less. From $50 to $500 only the employer pays. The employee’s share comes in gradually up to $750.
              <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
            </dd>
          </div>
          <div>
            <dt>Rounding</dt>
            <dd>
              The total is rounded to the nearest dollar, and 50 cents goes up. The employee’s share always drops its cents, so the employer pays any difference.
              <Source href={OFFICIAL.cpfRates.href}>{OFFICIAL.cpfRates.name}</Source>
            </dd>
          </div>
        </dl>
      </PageSection>

      <PageFaq title="Questions about CPF" faqs={CPF_FAQS} />
      <NextStep
        title="Doing this for everyone, every month?"
        body={`Lead Mighty works out CPF for each person as you run payroll, and makes the file for CPF EZPay. From ${money(FROM_PRICE)} per person a month, free for the first ${TRIAL_DAYS} days.`}
        page={SOLUTIONS.payroll}
      />
      <MorePages title="More free tools" pages={others("cpf")} />
    </Shell>
  );
}

/* ── Annual leave calculator ─────────────────────────────────────────── */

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

function LeavePage() {
  const page = RESOURCES.leave;
  return (
    <Shell
      tone={RESOURCE_TONES.leave}
      data={toolJsonLd(page, LEAVE_FAQS)}
      trail={[...HUB_CRUMBS, page]}
      h1="Annual leave calculator for Singapore"
      lead="For someone who joined or is leaving part-way through a year. Enter two dates to see the leave they have earned, counted the way MOM counts it."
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

      <PageFaq title="Questions about annual leave" faqs={LEAVE_FAQS} />
      <NextStep
        title="Let the balances keep themselves"
        body="Lead Mighty pro-rates joiners and leavers, moves people up with their years of service, and leaves public holidays out of every application."
        page={SOLUTIONS.leave}
      />
      <MorePages title="More free tools" pages={others("leave")} />
    </Shell>
  );
}

/* ── Payslip template ────────────────────────────────────────────────── */

const PAYSLIP_FAQS: Faq[] = [
  {
    q: "What must an itemised payslip include in Singapore?",
    a: "MOM lists the employer's and employee's full names, the date of payment, basic salary, the salary period, allowances, other payments such as bonuses, deductions, overtime hours, overtime pay, the overtime period if it differs, and the net salary. Overtime items can be left out when there is none.",
  },
  {
    q: "When must I give the payslip?",
    a: "With the salary, or within three working days of paying it. If someone is dismissed or resigns, give it with the outstanding salary.",
  },
  {
    q: "Can a payslip be sent by email or WhatsApp?",
    a: "Yes. A payslip can be a soft copy or a hard copy, and handwritten ones are allowed too. What matters is that every item is there.",
  },
  {
    q: "How long do I keep payslip records?",
    a: "Keep the latest two years for current employees. For someone who has left, keep their last two years for one year after they go.",
  },
  {
    q: "Who must get one?",
    a: "Every employee covered by the Employment Act, whatever they earn.",
  },
];

const PAYSLIP_ITEMS: [string, string][] = [
  ["Full name of the employer", "As registered"],
  ["Full name of the employee", ""],
  ["Date of payment", "Every date, if the salary was paid in parts"],
  ["Basic salary", "For hourly, daily or piece-rated pay, add the rate and how many were worked"],
  ["Start and end of the salary period", ""],
  ["Allowances", "Fixed ones such as transport, and one-off ones such as a uniform allowance"],
  ["Other payments", "Bonuses, rest day pay and public holiday pay"],
  ["Deductions", "Fixed ones such as employee CPF, and one-off ones such as no-pay leave"],
  ["Overtime hours worked", "Only if there is overtime"],
  ["Overtime pay", "Only if there is overtime"],
  ["Start and end of the overtime period", "Only if it isn't the salary period"],
  ["Net salary paid", ""],
];

function PayslipPage() {
  const page = RESOURCES.payslip;
  return (
    <Shell
      tone={RESOURCE_TONES.payslip}
      data={toolJsonLd(page, PAYSLIP_FAQS)}
      trail={[...HUB_CRUMBS, page]}
      h1="Itemised payslip template for Singapore"
      lead="Type over the example, then print it or save it as a PDF. Every item MOM requires is on the page, and CPF works itself out."
      opening={<PayslipMaker />}
    >
      <PageSection
        title="The 12 items MOM asks for"
        intro={
          <p>
            Its list, in its order. The page above has a place for each one. <Source href={OFFICIAL.payslips.href}>{OFFICIAL.payslips.name}</Source>
          </p>
        }
      >
        <ol className="lm-pg-twelve">
          {PAYSLIP_ITEMS.map(([name, note], i) => (
            <li key={name}>
              <span className="lm-total">{i + 1}</span>
              <span>
                <span className="block font-semibold">{name}</span>
                {note && <span className="block text-sm" style={{ color: "var(--ink-2)" }}>{note}</span>}
              </span>
            </li>
          ))}
        </ol>
      </PageSection>
      <PageFaq title="Questions about payslips" faqs={PAYSLIP_FAQS} />
      <NextStep
        title="Stop typing payslips"
        body="Lead Mighty writes them from the pay run, in your own design, and staff open them on the phone behind a password."
        page={SOLUTIONS.payroll}
      />
      <MorePages title="More free tools" pages={others("payslip")} />
    </Shell>
  );
}

/* ── IR8A guide ──────────────────────────────────────────────────────── */

const IR8A_FAQS: Faq[] = [
  {
    q: "When is the IR8A deadline for 2026 income?",
    a: "1 March 2027. Employers in the Auto-Inclusion Scheme submit to IRAS by then. Other employers give each employee their IR8A by the same date.",
  },
  {
    q: "What is the penalty for submitting IR8A late?",
    a: "IRAS says a late or missing submission can bring a fine of up to $5,000.",
  },
  {
    q: "Do I need to submit IR8A for someone who earned very little?",
    a: "Yes. IR8A covers every employee, whatever they earned: full-time and part-time staff, directors, and people who left during the year but were paid in it.",
  },
  {
    q: "Do I still give employees a paper IR8A?",
    a: "Not if you are in the Auto-Inclusion Scheme. The income goes into their tax return by itself. If you are not in the scheme, give each employee their form.",
  },
  {
    q: "How do I correct an IR8A I have already submitted?",
    a: "Send a revision with the full, correct figures, which replaces what you sent. IRAS recommends this. The other way is an amendment, which carries only the difference.",
  },
  {
    q: "Can I submit from payroll software?",
    a: "Yes, and IRAS encourages it. Software connected to IRAS sends the records after you sign in with Corppass. Lead Mighty does this.",
  },
];

const IR8A_STEPS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Check that you have to submit",
    body: (
      <p>
        You must join the Auto-Inclusion Scheme (AIS) if you have five or more employees, or if IRAS has sent you a notice. If you registered before, you stay in it. Count part-timers and
        anyone who left during the year. <Source href={OFFICIAL.ais.href}>{OFFICIAL.ais.name}</Source>
      </p>
    ),
  },
  {
    title: "Give someone the right Corppass role",
    body: (
      <p>
        Your company’s Corppass admin assigns “Submission of Employment Income Records” to the person who will submit, with the role of Approver. Do it before the end of February, so the deadline isn’t
        when you find out it’s missing.
      </p>
    ),
  },
  {
    title: "Total up what each person earned in 2026",
    body: (
      <p>
        From 1 January to 31 December: salary, bonus, director’s fees, allowances, and the employee’s CPF. Include benefits that weren’t paid in cash, such as housing or a car.
      </p>
    ),
  },
  {
    title: "Fill in IR8A, and an appendix if one applies",
    body: <p>Everyone gets an IR8A. Most people need nothing else. The table below says who needs Appendix 8A or 8B.</p>,
  },
  {
    title: "Submit it to IRAS by 1 March",
    body: (
      <>
        <p>There are two ways:</p>
        <ul>
          <li>
            <b>Payroll software.</b> It sends the records straight to IRAS after you sign in with Corppass. IRAS encourages this one.
          </li>
          <li>
            <b>myTax Portal.</b> Choose “Submit Employment Income Records”, then type them in or upload IRAS’s Excel file. Each submission takes up to 200 records.
          </li>
        </ul>
        <Source href={OFFICIAL.submit.href}>{OFFICIAL.submit.name}</Source>
      </>
    ),
  },
  {
    title: "Keep the acknowledgement, and tell your staff",
    body: <p>Let people know their income is already in their tax return, so nobody types it in twice. They have until 18 April to file online.</p>,
  },
];

function Ir8aPage() {
  const page = RESOURCES.ir8a;
  return (
    <Shell
      tone={RESOURCE_TONES.ir8a}
      data={guideJsonLd(page, IR8A_FAQS, "2026-12-28", "2026-12-28")}
      trail={[...HUB_CRUMBS, page]}
      h1="How to submit IR8A to IRAS"
      lead="IR8A tells IRAS what each employee earned in the year. For 2026 income it is due by 1 March 2027. Here is who has to send it, and how."
      opening={
        <ol className="lm-pg-dates lm-pg-dates-hero">
          <li>
            <h2 className="lm-total">1 January 2027</h2>
            <p>The year closes. Total up what each person earned in 2026.</p>
          </li>
          <li data-main>
            <h2 className="lm-total">1 March 2027</h2>
            <p>The last day to submit to IRAS, or to hand the forms to staff if you are not in the scheme.</p>
          </li>
          <li>
            <h2 className="lm-total">18 April 2027</h2>
            <p>The last day for your employees to file their own tax online.</p>
          </li>
        </ol>
      }
    >
      <PageSection title="Six steps to submit IR8A" white>
        <ol className="lm-pg-steps">
          {IR8A_STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="lm-total" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="lm-h3">{s.title}</h3>
                <div className="lm-pg-prose">{s.body}</div>
              </div>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="Which form for whom" intro={
          <p>
            Everyone needs the first one. The others are for particular cases. <Source href={OFFICIAL.ir8a.href}>{OFFICIAL.ir8a.name}</Source>
          </p>
        }>
        <DataTable
          caption="IR8A and its appendices"
          head={["Form", "Fill it in for", "What it covers"]}
          rows={[
            ["IR8A", "Every employee, resident or not, and directors", "Salary, bonus, director's fees, allowances and CPF"],
            ["Appendix 8A", "Anyone given a benefit that isn't cash", "Housing, a car, club fees and other benefits in kind"],
            ["Appendix 8B", "Anyone who gained from share options or share plans", "The gains from those shares"],
            ["IR8S", "Records from before Year of Assessment 2026", "CPF paid in excess of what was due"],
          ]}
        />
      </PageSection>

      <PageSection title="Two cases to watch" white>
        <dl className="lm-pg-four">
          <div>
            <dt>Fewer than five employees</dt>
            <dd>
              If you are not in the Auto-Inclusion Scheme, you don’t send anything to IRAS. Give each employee a completed IR8A by 1 March, and they enter the figures themselves.
            </dd>
          </div>
          <div>
            <dt>A foreign employee who is leaving</dt>
            <dd>
              When a foreign employee stops working for you, is posted overseas, or will be out of Singapore for more than three months, IRAS wants Form IR21 instead, and you hold back
              the money you owe them for the tax. PRs can need it too. <Source href={OFFICIAL.ir21.href}>{OFFICIAL.ir21.name}</Source>
            </dd>
          </div>
        </dl>
      </PageSection>

      <PageFaq title="Questions about IR8A" faqs={IR8A_FAQS} />
      <NextStep
        title="Send it from your payroll"
        body="Lead Mighty fills in IR8A and its appendices from the year's payslips, checks them for what IRAS would refuse, and submits them when you sign in with Corppass."
        page={SOLUTIONS.payroll}
      />
      <MorePages title="More free tools" pages={others("ir8a")} />
    </Shell>
  );
}

export const RESOURCE_PAGES: Record<ResourceKey, React.ComponentType> = { cpf: CpfPage, leave: LeavePage, payslip: PayslipPage, ir8a: Ir8aPage };

/* ── The hub ─────────────────────────────────────────────────────────── */

const HUB: { key: ResourceKey; blurb: string; go: string; art: React.ReactNode }[] = [
  {
    key: "cpf",
    blurb: "Type in a salary and see both shares, the split between accounts, and the working.",
    go: "Work out CPF",
    art: (
      <span className="lm-pg-art-cpf">
        <i data-part="net">$4,000 take-home</i>
        <i data-part="ee">$1,000</i>
        <i data-part="er">$850</i>
      </span>
    ),
  },
  {
    key: "leave",
    blurb: "Two dates in, days of leave out, counted by completed months.",
    go: "Work out leave",
    art: (
      <span className="lm-pg-art-leave">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} data-done={i < 9 || undefined} />
        ))}
      </span>
    ),
  },
  {
    key: "payslip",
    blurb: "Fill it in on the page and print it, or keep the Excel file.",
    go: "Make a payslip",
    art: (
      <span className="lm-pg-art-slip">
        <i>
          Basic salary <b>$2,400.00</b>
        </i>
        <i>
          Employee CPF <b>−$480.00</b>
        </i>
        <i>
          Net salary <b>$1,920.00</b>
        </i>
      </span>
    ),
  },
  {
    key: "ir8a",
    blurb: "Who has to send it, which appendix goes with it, and the two ways to submit.",
    go: "Read the guide",
    art: (
      <span className="lm-pg-art-date">
        <b>1</b> March
      </span>
    ),
  },
];

export function ResourcesHub() {
  return (
    <Shell
      tone={TONES.attendance}
      data={hubJsonLd(RESOURCE_LIST)}
      trail={HUB_CRUMBS}
      h1="Free HR and payroll tools for Singapore employers"
      lead="For the sums and forms that come round every month and every March. There's nothing to sign up for, and what you type stays in your browser."
      opening={
        <ul className="lm-pg-hub">
          {HUB.map(({ key, blurb, go, art }) => (
            <li key={key} style={{ "--tone": RESOURCE_TONES[key] } as React.CSSProperties}>
              <Link href={RESOURCES[key].path}>
                <span className="lm-pg-art" aria-hidden>
                  {art}
                </span>
                <span className="lm-pg-hub-text">
                  <span className="lm-h3 block text-[1.35rem]">{RESOURCES[key].name}</span>
                  <span className="mt-1.5 block text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
                    {blurb}
                  </span>
                  <span className="lm-link mt-4 text-[0.95rem]">
                    {go} <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      }
    >
      <NextStep
        title="Or let the software do it"
        body={`Payroll, leave, attendance and claims in one place, from ${money(FROM_PRICE)} per person a month. We set it up for you, and the first ${TRIAL_DAYS} days are free.`}
        page={SOLUTIONS.payroll}
      />
    </Shell>
  );
}
