"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AiStrip } from "./ai-strip";
import { CORE_ICONS, MODULE_ICONS } from "./module-icons";
import { Screen } from "./screen";
import { CORE, MODULES, PRODUCT_BY_SLUG, SIGN_UP, type ModuleKey, type Shot } from "./site-data";

type FnKey = ModuleKey | "people";

type HrFunction = {
  key: FnKey;
  name: string;
  line: string;
  body: string;
  entails: readonly string[];
  shot: Shot;
  appShot: Shot;
};

const PEOPLE = PRODUCT_BY_SLUG.hrms.features.find((f) => f.id === "people")!;

/**
 * Every HRMS function that has screens to show: employee management (in every
 * package) and the nine a package picks from. The pricing section is where
 * they are chosen; here each one opens to its screens.
 */
const FUNCTIONS: HrFunction[] = [
  {
    key: "people",
    name: CORE[0].name,
    line: PEOPLE.title,
    body: PEOPLE.body,
    entails: CORE[0].entails,
    shot: PEOPLE.shot!,
    appShot: PEOPLE.appShot!,
  },
  ...MODULES.map((m) => ({ key: m.key, name: m.name, line: m.line, body: m.body, entails: m.entails, shot: m.shot, appShot: m.appShot })),
];

const ICONS = { ...MODULE_ICONS, people: CORE_ICONS.employees };

/**
 * Each function's colour: its tile is a wash of it, its icon the colour
 * itself. Spread so no two neighbours, across or down the five-wide grid,
 * share one.
 */
const TONES: Record<FnKey, string> = {
  people: "#0e7490",
  leave: "#6d4aff",
  claims: "#b4570e",
  payment_requests: "#0b7a5c",
  attendance: "#1e56e8",
  payroll: "#b8235a",
  timesheets: "#1e56e8",
  projects: "#6d4aff",
  performance: "#b4570e",
  facilities: "#0b7a5c",
};

const tone = (key: FnKey) => ({ "--tone": TONES[key] }) as React.CSSProperties;

/**
 * The HRMS as a grid of its functions, each a coloured tile. A tile opens the
 * function almost full screen: its admin and employee screens, what it
 * includes, and a way to start.
 */
export function ModuleExplorer() {
  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <section id="hrms" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal lm-hrms-head">
          <div>
            <h2 className="lm-product-name lm-product-name-xl" data-product="hrms">
              HRMS
            </h2>
          </div>
          <div className="lg:border-l lg:py-2 lg:pl-12" style={{ borderColor: "var(--line-2)" }}>
            <p className="lm-h2 text-[clamp(1.53rem,3.06vw,2.3rem)]">AI-powered HR management system</p>
          </div>
          {/* The system in someone's day. A stock photo (public/people/CREDITS.md):
              never named or captioned. */}
          <figure className="lm-hrms-hero">
            <div className="lm-hrms-photo">
              <Image
                src="/people/phone-at-work.jpg"
                alt="A smiling woman on a phone call in a bright office, holding an open folder"
                fill
                sizes="19rem"
                className="object-cover object-[30%_40%]"
              />
            </div>
            <span className="lm-hrms-chip" aria-hidden>
              <span className="lm-hrms-chip-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
                </svg>
              </span>
              Leave applied by voice
            </span>
          </figure>
        </div>

        <AiStrip />

        <ul className="lm-fn-grid lm-reveal mt-14 md:mt-20" aria-label="HRMS functions">
          {FUNCTIONS.map((f, i) => {
            const Icon = ICONS[f.key];
            return (
              <li key={f.key}>
                <button type="button" className="lm-fn" style={tone(f.key)} aria-haspopup="dialog" onClick={() => setOpen(i)}>
                  <span className="lm-fn-tile" aria-hidden>
                    <Icon />
                  </span>
                  <span className="lm-fn-name">{f.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="lm-reveal mt-8 text-center text-sm" style={{ color: "var(--muted)" }}>
          Open a function to see its screens and what it includes.
        </p>
      </div>

      <FunctionDialog index={open} onIndex={setOpen} />
    </section>
  );
}

/**
 * One function, almost full screen: a native <dialog> opened with
 * showModal(), so Esc and a click on the backdrop close it. The arrows (and
 * the arrow keys) step through the functions without closing.
 */
function FunctionDialog({ index, onIndex }: { index: number | null; onIndex: (i: number | null) => void }) {
  const dialog = React.useRef<HTMLDialogElement | null>(null);
  const body = React.useRef<HTMLDivElement | null>(null);
  const f = index === null ? null : FUNCTIONS[index];

  React.useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (f && !el.open) el.showModal();
    if (!f && el.open) el.close();
    document.documentElement.style.overflow = f ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [f]);

  // A new function starts at the top of its screens.
  React.useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [index]);

  const step = (d: number) => {
    if (index === null) return;
    onIndex((index + d + FUNCTIONS.length) % FUNCTIONS.length);
  };
  const prev = index === null ? null : FUNCTIONS[(index - 1 + FUNCTIONS.length) % FUNCTIONS.length];
  const next = index === null ? null : FUNCTIONS[(index + 1) % FUNCTIONS.length];
  const Icon = f ? ICONS[f.key] : null;

  return (
    <dialog
      ref={dialog}
      className="lm-fn-dialog"
      aria-labelledby="fn-title"
      onClose={() => onIndex(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {f && Icon && prev && next && (
        <div className="lm-fn-sheet" style={tone(f.key)}>
          <header className="lm-fn-head">
            <span className="lm-fn-tile lm-fn-tile-sm" aria-hidden>
              <Icon />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="fn-title" className="lm-h3 text-[1.2rem] md:text-[1.35rem]">
                {f.name}
              </h2>
              <p className="mt-0.5 truncate text-sm" style={{ color: "var(--ink-2)" }}>
                {f.line}
              </p>
            </div>
            <div className="flex flex-none items-center gap-1">
              <button type="button" className="lm-fn-iconbtn" aria-label={`Previous: ${prev.name}`} onClick={() => step(-1)}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="lm-num w-12 text-center text-sm max-sm:hidden" style={{ color: "var(--muted)" }}>
                {index! + 1} / {FUNCTIONS.length}
              </span>
              <button type="button" className="lm-fn-iconbtn" aria-label={`Next: ${next.name}`} onClick={() => step(1)}>
                <ChevronRight className="h-5 w-5" />
              </button>
              <button type="button" className="lm-fn-iconbtn ml-1" aria-label="Close" onClick={() => onIndex(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div ref={body} className="lm-fn-body">
            <div className="grid min-w-0 content-start gap-3">
              <p className="lm-caption">Admin</p>
              <Screen
                key={f.key}
                shot={f.shot}
                url={`hr.leadmighty.com/${f.key.replace("_", "-")}`}
                sizes="(min-width: 1024px) 52rem, 100vw"
                priority
              />
              <p className="lm-caption mt-5">Employee</p>
              <figure className="lm-fn-app">
                <Image src={f.appShot.src} alt={f.appShot.alt} width={f.appShot.w} height={f.appShot.h} sizes="(min-width: 640px) 28rem, 100vw" className="block h-auto w-full" />
              </figure>
            </div>

            <aside className="lm-fn-aside">
              <p className="text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                {f.body}
              </p>
              <h3 className="mt-6 text-sm font-semibold">What it includes</h3>
              <ul className="mt-3 grid gap-2">
                {f.entails.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--ink-2)" }}>
                    <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: "var(--tone)" }} />
                    {e}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={SIGN_UP} className="lm-btn lm-btn-primary" onClick={() => onIndex(null)}>
                  Get started <ArrowRight className="h-4 w-4" />
                </a>
                <Link href={`/products/hrms#${f.key}`} className="lm-link text-sm">
                  More on {f.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      )}
    </dialog>
  );
}
