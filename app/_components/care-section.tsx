"use client";

import React from "react";
import Image from "next/image";
import { ChevronDown, CircleCheck, Heart } from "lucide-react";
import { SETUP_DAYS, TRIAL_DAYS, TRIAL_SEATS } from "./site-data";
import { useT } from "../_i18n/client";

/** The figures the points below name, filled in by `t`. */
const FIGURES = { setupDays: SETUP_DAYS, trialDays: TRIAL_DAYS, seats: TRIAL_SEATS };

/** What we do for a company, in three parts: before, during and later. */
const PANELS = [
  {
    title: "Setting up",
    points: [
      "Ready within {setupDays} working days: your offices, leave policies and pay items, set up by us",
      "Send us your staff spreadsheet, and AI maps it to employees, leave and payroll history",
      "Free for the first {trialDays} days, for up to {seats} people",
    ],
  },
  {
    title: "Help when you need it",
    points: [
      "We reply within one working day, on WhatsApp",
      "Step-by-step guides for every function, whenever you want them",
      "We only open your data when a support request needs it",
    ],
  },
  {
    title: "Growing with you",
    points: [
      "Move up a package when you need more functions",
      "Accounting, Help Desk and Business join the same company when you're ready",
      "On Enterprise, your own deployment, data migration and a named account manager",
    ],
  },
];

/**
 * Who sets a company up and who helps afterwards, beside a photo of two
 * colleagues talking it through (a stock photo: see public/people/CREDITS.md).
 * One panel open at a time, the first to begin with.
 */
export function CareSection() {
  const { t } = useT();
  const [open, setOpen] = React.useState(0);

  return (
    <section id="care" className="lm-section lm-rule">
      <div className="lm-container">
        <h2 className="lm-h2 lm-reveal flex items-center gap-3">
          {t("Here for you")}
          <Heart className="h-8 w-8 flex-none" style={{ color: "var(--rose)", fill: "var(--rose)" }} aria-hidden />
        </h2>

        <div className="lm-care">
          <figure className="lm-photo lm-care-photo lm-reveal">
            <Image
              src="/people/team-talk.jpg"
              alt={t("Two colleagues talking over a clipboard in a bright office, one smiling as the other explains")}
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover object-[center_38%]"
            />
          </figure>

          <div className="lm-care-body lm-reveal">
            <h3 className="lm-care-lead">{t("We set you up, and we stay to help")}</h3>
            <div className="lm-care-list">
              {PANELS.map((p, i) => {
                const on = open === i;
                return (
                  <div key={p.title} className="lm-care-item">
                    <button
                      type="button"
                      className="lm-care-toggle"
                      aria-expanded={on}
                      aria-controls={`care-panel-${i}`}
                      onClick={() => setOpen(on ? -1 : i)}
                    >
                      {t(p.title)}
                      <ChevronDown aria-hidden />
                    </button>
                    <ul id={`care-panel-${i}`} className="lm-care-points" hidden={!on}>
                      {p.points.map((point) => (
                        <li key={point}>
                          <CircleCheck aria-hidden />
                          {t(point, FIGURES)}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
