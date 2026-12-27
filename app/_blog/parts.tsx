import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Source } from "../_components/page-parts";

/* What a post is built from, besides plain paragraphs. */

export type Answer = [question: string, answer: string];

/** The post's answers before its explanation: a question, a dotted line, the answer. */
export function AnswerSlip({ lines }: { lines: Answer[] }) {
  return (
    <div className="lm-post-slip">
      <p className="lm-post-slip-title">The short answer</p>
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

/** A picture inside a post: a photo (public/blog/CREDITS.md), or a screen of our own software. */
export function Picture({ src, alt, w, h, caption, screen = false }: { src: string; alt: string; w: number; h: number; caption: string; screen?: boolean }) {
  return (
    <figure className="lm-post-picture" data-screen={screen || undefined}>
      <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 44rem, 100vw" className="h-auto w-full" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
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

export function Sources({ items, note }: { items: { name: string; href: string }[]; note?: string }) {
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
      <p>{note ?? "Read in December 2026. This is general information. For a dispute or an unusual contract, ask MOM or a lawyer."}</p>
    </aside>
  );
}

export const A = ({ to, children }: { to: string; children: React.ReactNode }) => <Link href={to}>{children}</Link>;
