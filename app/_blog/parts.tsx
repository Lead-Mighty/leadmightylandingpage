import React from "react";
import Link from "next/link";
import { Source } from "../_components/page-parts";

/* What a post is built from, besides plain paragraphs. */

export type Answer = [question: string, answer: string];

/** The post's answers before its explanation: a question, a dotted line, the answer. */
export function AnswerSlip({ lines }: { lines: Answer[] }) {
  return (
    <div className="lm-pg-tool lm-post-slip">
      <h2 className="lm-h3 text-[1.15rem]">The short answer</h2>
      <dl>
        {lines.map(([q, a]) => (
          <div key={q}>
            <dt>{q}</dt>
            <span className="lm-leader" aria-hidden />
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Something wider than the text column: a table or a tool. */
export function Wide({ children }: { children: React.ReactNode }) {
  return <div className="lm-post-wide">{children}</div>;
}

/** A sum worked line by line. */
export function Sum({ title, lines, total }: { title: string; lines: Answer[]; total: Answer }) {
  return (
    <figure className="lm-post-sum">
      <figcaption>{title}</figcaption>
      <dl className="lm-pg-lines">
        {[...lines, total].map(([k, v], i) => (
          <div key={k} data-strong={i === lines.length || undefined}>
            <dt>{k}</dt>
            <span className="lm-leader" aria-hidden />
            <dd className="lm-num">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function Sources({ items }: { items: { name: string; href: string }[] }) {
  return (
    <aside className="lm-post-sources">
      <h2>Where this comes from</h2>
      <ul>
        {items.map((s) => (
          <li key={s.href}>
            <Source href={s.href}>{s.name}</Source>
          </li>
        ))}
      </ul>
      <p>Read in December 2026. This is general information. For a dispute or an unusual contract, ask MOM or a lawyer.</p>
    </aside>
  );
}

export const A = ({ to, children }: { to: string; children: React.ReactNode }) => <Link href={to}>{children}</Link>;
