"use client";

import React from "react";
import { AiStrip } from "./ai-strip";
import { FunctionDialog, FunctionTiles, type FnItem } from "./function-dialog";
import { STORIES } from "./function-stories";
import type { Locale } from "../_i18n/core";
import { useT } from "../_i18n/client";
import { FN_ICONS } from "./module-icons";
import { Screen } from "./screen";
import { EXTRAS, MODULES, type ExtraKey, type FnKey, type Shot } from "./site-data";
import { TONES, solutionPath } from "./site-pages";

type HrFunction = {
  key: FnKey;
  name: string;
  line: string;
  body: string;
  entails: readonly string[];
};

const extra = (key: ExtraKey): HrFunction => ({ key, ...EXTRAS[key] });

/**
 * Every HRMS function that has screens to show: the four in every package, the
 * nine a package picks from, and rostering beside the attendance it belongs
 * to. The pricing section is where they are chosen; here each one opens to its
 * screens.
 */
const FUNCTIONS: HrFunction[] = [
  extra("people"),
  ...MODULES.flatMap((m) => (m.key === "attendance" ? [m, extra("rostering")] : [m])),
  extra("inventory"),
  extra("drive"),
  extra("news"),
];

/** The header's hero: what an employee sees when they sign in. */
const HOME_SHOT: Shot = {
  src: "/leadmightyHR/shots/home-dashboard.png",
  w: 2880,
  h: 1620,
  alt: "The HRMS home page: the week's timesheet, projects, tasks, leave and claims at a glance, beside a team calendar",
};

/** Where "More on Payroll" goes: the function's own page in English, its part of the HRMS page otherwise. */
const morePath = (key: FnKey, locale: Locale) => (locale === "en" && solutionPath(key)) || `/products/hrms#${key}`;

/**
 * The HRMS as a grid of its functions, each a coloured tile. A tile opens the
 * function almost full screen: its admin and employee screens, what it
 * includes, and a way to start.
 */
export function ModuleExplorer() {
  const { t, locale } = useT();
  const [open, setOpen] = React.useState<number | null>(null);
  const items: FnItem[] = React.useMemo(
    () => FUNCTIONS.map((f) => ({ ...f, Icon: FN_ICONS[f.key], tone: TONES[f.key], scenes: STORIES[f.key], more: morePath(f.key, locale) })),
    [locale],
  );

  return (
    <section id="hrms" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal lm-hrms-head">
          <div>
            <h2 className="lm-product-name lm-product-name-xl" data-product="hrms">
              HRMS
            </h2>
            <p className="lm-hrms-sub">
              <strong>{t("AI-powered HR management system")}</strong>
              {t("Leave, claims, payroll and attendance in one place, with an AI that fills in the forms.")}
            </p>
          </div>
          {/* The product itself: an employee's home page. */}
          <Screen shot={HOME_SHOT} className="lm-hrms-hero" sizes="(min-width: 1024px) 42rem, 100vw" />
        </div>

        <AiStrip />

        <FunctionTiles items={items} label={t("HRMS functions")} onOpen={setOpen} className="lm-reveal mt-14 md:mt-20" />
        <p className="lm-reveal mt-8 text-center text-sm" style={{ color: "var(--muted)" }}>
          {t("Open a function to see its screens and what it includes.")}
        </p>
      </div>

      <FunctionDialog items={items} index={open} onIndex={setOpen} />
    </section>
  );
}
