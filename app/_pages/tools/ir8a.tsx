import type React from "react";
import { DataTable, MorePages, PageFaq, PageSection, Source } from "../../_components/page-parts";
import { guideJsonLd, type Faq } from "../../_components/seo";
import { RESOURCES } from "../../_components/site-pages";
import { OFFICIAL } from "../../_components/solution-content";
import { HUB_CRUMBS, NextStep, Shell, related } from "../tool-page";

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
    a: "Yes, and IRAS encourages it. Software connected to IRAS sends the records after you sign in with Corppass. IRAS keeps a list of the software that can, and Lead Mighty is on it.",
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
            <b>Payroll software.</b> It sends the records straight to IRAS after you sign in with Corppass. IRAS encourages this one. Check that yours is on{" "}
            <Source href={OFFICIAL.irasVendors.href}>its list for 2026 income</Source>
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

export function Ir8aPage() {
  const page = RESOURCES.ir8a;
  return (
    <Shell
      data={guideJsonLd(page, IR8A_FAQS, "2026-12-28", "2026-12-28")}
      trail={[...HUB_CRUMBS, page]}
      h1="How to submit IR8A to IRAS"
      lead="IR8A tells IRAS what each employee earned in the year. For 2026 income it is due by 1 March 2027. Here is who has to send it, and how."
      note="Updated 28 December 2026"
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
        product="payroll"
      />
      <MorePages title="More free tools" pages={related("ir8a")} />
    </Shell>
  );
}
