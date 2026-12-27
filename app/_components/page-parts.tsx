import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { FaqList } from "./faq-section";
import { FROM_PRICE, SIGN_UP, TRIAL_DAYS, TRIAL_SEATS, money } from "./site-data";
import type { SitePage } from "./site-pages";
import type { Faq } from "./seo";
import { cn } from "@/lib/utils";

/* The parts shared by the English-only pages (site-pages.ts): function pages, tools and the guide. */

/** Where the page sits, as links; the last one is the page itself. */
export function Crumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="lm-pg-crumbs">
        {trail.map((c, i) => (
          <li key={c.path}>
            {i === trail.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : (
              <>
                <Link href={c.path}>{c.name}</Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A link to the official page a figure or rule comes from. */
export function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="lm-pg-source">
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </a>
  );
}

/** A section with its heading on the left and the content beside or under it. */
export function PageSection({
  id,
  title,
  intro,
  children,
  white = false,
  className,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  white?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={cn("lm-section lm-rule", className)} style={white ? { background: "var(--panel)" } : undefined}>
      <div className="lm-container">
        <h2 className="lm-h2 max-w-3xl">{title}</h2>
        {intro && <div className="lm-lead mt-4 max-w-2xl">{intro}</div>}
        <div className="mt-9 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

export type Rule = { rule: string; does: string; source?: { name: string; href: string } };

/** A rule in Singapore beside what the software does about it. */
export function RuleTable({ heads, rules }: { heads: [string, string]; rules: Rule[] }) {
  return (
    <div className="lm-pg-rules">
      <div className="lm-pg-rules-head" aria-hidden>
        <span>{heads[0]}</span>
        <span>{heads[1]}</span>
      </div>
      <ul>
        {rules.map((r) => (
          <li key={r.rule}>
            <div>
              <p className="font-medium">{r.rule}</p>
              {r.source && <Source href={r.source.href}>{r.source.name}</Source>}
            </div>
            <p className="lm-pg-rules-does">
              <span className="sr-only">{heads[1]}: </span>
              {r.does}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A table that scrolls sideways inside itself on a phone. */
export function DataTable({
  caption,
  head,
  rows,
  className,
}: {
  caption: string;
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cn("lm-pg-tablewrap", className)} tabIndex={0} role="region" aria-label={caption}>
      <table className="lm-pg-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** What a small team pays, line by line, with the site's dotted leaders. */
export function PriceExample({ people = 10, picks, note }: { people?: number; picks: string; note: React.ReactNode }) {
  const lines: [string, string][] = [
    ["Essentials, per person a month", money(FROM_PRICE)],
    ["People", `× ${people}`],
    [`Functions included: ${picks}`, "$0 extra"],
    ["Setup, done by us", "$0"],
  ];
  return (
    <div className="lm-pg-price">
      <div className="lm-rate lm-pg-quote">
        <ul>
          {lines.map(([k, v]) => (
            <li key={k}>
              <span>{k}</span>
              <span className="lm-leader" aria-hidden />
              <span className="lm-num font-medium">{v}</span>
            </li>
          ))}
        </ul>
        <p className="lm-pg-quote-total">
          <span>Per month</span>
          <span className="lm-total">{money(FROM_PRICE * people)}</span>
        </p>
      </div>
      <div>
        <div className="lm-lead max-w-md">{note}</div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={SIGN_UP} className="lm-btn lm-btn-primary">
            Get started <ArrowRight className="h-4 w-4" />
          </a>
          <Link href="/#pricing" className="lm-link text-[0.95rem]">
            Compare the packages <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>
          {TRIAL_DAYS} days free, for up to {TRIAL_SEATS} people. Prices in Singapore dollars, billed yearly.
        </p>
      </div>
    </div>
  );
}

export function PageFaq({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section id="faq" className="lm-section lm-rule">
      <div className="lm-container grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
        <h2 className="lm-h2 lg:text-[2.4rem]">{title}</h2>
        <FaqList items={faqs} />
      </div>
    </section>
  );
}

/** Other pages worth opening next. */
export function MorePages({ title, pages }: { title: string; pages: SitePage[] }) {
  return (
    <section className="lm-rule py-16 md:py-20" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <h2 className="lm-h3">{title}</h2>
        <ul className="lm-pg-more">
          {pages.map((p) => (
            <li key={p.path}>
              <Link href={p.path}>
                <span className="min-w-0">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="mt-0.5 block text-sm" style={{ color: "var(--muted)" }}>
                    {p.line}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 flex-none" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
