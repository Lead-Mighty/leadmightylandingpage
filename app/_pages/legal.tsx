import React from "react";
import Link from "next/link";
import "../pages.css";
import { PRIVACY } from "../_legal/privacy";
import { SECURITY } from "../_legal/security";
import { TERMS } from "../_legal/terms";
import type { LegalBlock, LegalDoc } from "../_legal/types";
import { LandingNav } from "../_components/landing-nav";
import { Crumbs } from "../_components/page-parts";
import { SiteFooter } from "../_components/site-footer";
import { LEGAL_LIST, LEGAL_PAGES, type LegalKey } from "../_components/site-pages";

/*
 * The company's legal documents, for every product. English only: the English
 * is the agreement. The HRMS and the LMS link here, and hr.leadmighty.com's
 * old /legal addresses redirect here, so the paths and the section ids stay.
 */

const DOCS: Record<LegalKey, LegalDoc> = { privacy: PRIVACY, terms: TERMS, security: SECURITY };

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return block.type === "h" ? <h3>{block.text}</h3> : <p>{block.text}</p>;
}

export function LegalPage({ page }: { page: LegalKey }) {
  const doc = DOCS[page];
  const others = LEGAL_LIST.filter((p) => p !== LEGAL_PAGES[page]);
  return (
    <div className="lm-pg">
      <LandingNav />
      <main>
        <header className="lm-pg-hero lm-pg-hero-doc">
          <div className="lm-container">
            <Crumbs trail={[{ name: "Home", path: "/" }, LEGAL_PAGES[page]]} />
            <h1 className="lm-display mt-7">{doc.title}</h1>
            <p className="lm-lead mt-4 max-w-2xl">{doc.intro}</p>
            <p className="mt-5 text-sm" style={{ color: "var(--ink-2)" }}>
              Last updated {doc.updated}
            </p>
          </div>
        </header>

        <div className="lm-rule" style={{ background: "var(--panel)" }}>
          <div className="lm-container lm-doc">
            <nav aria-label="On this page" className="lm-doc-toc">
              <p className="text-sm font-semibold">On this page</p>
              <ol>
                {doc.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>
                      <span className="lm-num">{i + 1}.</span> {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="lm-doc-body">
              {doc.sections.map((s, i) => (
                <section key={s.id} id={s.id}>
                  <h2>
                    {i + 1}. {s.title}
                  </h2>
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </section>
              ))}
              <p className="lm-doc-end">
                Questions about this document? Email <a href="mailto:legal@leadmighty.com">legal@leadmighty.com</a> and a person replies. See also{" "}
                {others.map((p, i) => (
                  <React.Fragment key={p.path}>
                    {i > 0 && " and "}
                    <Link href={p.path}>{p.name}</Link>
                  </React.Fragment>
                ))}
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
