import React from "react";
import "../pages.css";
import { LandingNav } from "../_components/landing-nav";
import { Crumbs, MorePages, PageFaq } from "../_components/page-parts";
import { ProductOffer } from "../_components/product-offer";
import { JsonLd, toolJsonLd, type Faq } from "../_components/seo";
import { SiteFooter } from "../_components/site-footer";
import { RESOURCES, RESOURCES_HUB, type ResourceKey } from "../_components/site-pages";

/* The frame of every page under /resources. Each tool has its own file in
   tools/, so a page loads its own calculator and no other. English only. */

export const HUB_CRUMBS = [
  { name: "Home", path: "/" },
  { name: RESOURCES_HUB.name, path: RESOURCES_HUB.path },
];

export function Shell({
  data,
  trail,
  h1,
  lead,
  note,
  opening,
  children,
}: {
  data: object;
  trail: { name: string; path: string }[];
  h1: string;
  lead: React.ReactNode;
  /** A line under the lead: what it costs, and where the rules come from. */
  note?: string;
  opening?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="lm-pg">
      <JsonLd data={data} />
      <LandingNav />
      <main>
        <section className="lm-pg-hero lm-pg-hero-tool">
          <div className="lm-container">
            <Crumbs trail={trail} />
            <div className="lm-pg-tool-head">
              <h1 className="lm-display">{h1}</h1>
              <div className="lm-lead mt-3 max-w-2xl">{lead}</div>
              {note && <p className="lm-pg-tool-note">{note}</p>}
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
export function NextStep(props: React.ComponentProps<typeof ProductOffer>) {
  return (
    <section className="lm-rule py-16 md:py-24" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <ProductOffer {...props} />
      </div>
    </section>
  );
}

/** What someone who came for one sum is likely to need next. */
const NEXT: Record<ResourceKey, ResourceKey[]> = {
  cpf: ["salary", "sdl", "payslip", "levy"],
  salary: ["cpf", "partMonth", "overtime", "sdl"],
  overtime: ["partMonth", "holidays", "salary", "payslip"],
  partMonth: ["workingDays", "salary", "leave", "payslip"],
  sdl: ["cpf", "levy", "salary", "payslip"],
  levy: ["sdl", "cpf", "salary", "overtime"],
  holidays: ["workingDays", "leave", "overtime", "childcare"],
  workingDays: ["holidays", "partMonth", "leave", "overtime"],
  leave: ["sick", "childcare", "holidays", "partMonth"],
  childcare: ["maternity", "sick", "leave", "holidays"],
  maternity: ["childcare", "sick", "leave", "workingDays"],
  sick: ["leave", "childcare", "maternity", "partMonth"],
  payslip: ["cpf", "salary", "overtime", "partMonth"],
  ir8a: ["payslip", "cpf", "salary", "sdl"],
};

export const related = (key: ResourceKey) => NEXT[key].map((k) => RESOURCES[k]);

/** A calculator, what there is to know about it, its questions, and where to go next. */
export function ToolPage({
  tool,
  faqs,
  faqTitle,
  next,
  children,
  ...head
}: {
  tool: ResourceKey;
  h1: string;
  lead: React.ReactNode;
  note: string;
  opening: React.ReactNode;
  faqTitle: string;
  faqs: Faq[];
  next: React.ComponentProps<typeof ProductOffer>;
  children: React.ReactNode;
}) {
  const page = RESOURCES[tool];
  return (
    <Shell data={toolJsonLd(page, faqs)} trail={[...HUB_CRUMBS, page]} {...head}>
      {children}
      <PageFaq title={faqTitle} faqs={faqs} />
      <NextStep {...next} />
      <MorePages title="More free tools" pages={related(tool)} />
    </Shell>
  );
}

/** Two to a row: a term, and what to know about it. */
export function Points({ items }: { items: { name: string; body: React.ReactNode }[] }) {
  return (
    <dl className="lm-pg-four">
      {items.map((i) => (
        <div key={i.name}>
          <dt>{i.name}</dt>
          <dd>{i.body}</dd>
        </div>
      ))}
    </dl>
  );
}
