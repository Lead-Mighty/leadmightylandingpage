"use client";

import React from "react";
import Image from "next/image";
import { useInView } from "./use-in-view";
import { FREE_MAN_DAYS, type Shot } from "./site-data";

const HR = "/leadmightyHR/shots";

/**
 * Work built into a customer's account, each with the man-days it took; the
 * meter under the screen shows that job's share of the free days. `fit`
 * keeps a very wide capture whole instead of cropping it.
 */
const JOBS: { title: string; days: number; shot: Shot; fit?: "contain" }[] = [
  {
    title: "Custom payslip template",
    days: 2,
    shot: { src: `${HR}/payroll-templates.png`, w: 1169, h: 810, alt: "A payslip template with the company's own layout, colours and logo" },
  },
  {
    title: "Custom customer-satisfaction form",
    days: 3,
    shot: { src: `${HR}/performance-reviews.png`, w: 1169, h: 810, alt: "A customer-satisfaction form built into performance reviews" },
  },
  {
    title: "Custom report builder",
    days: 3,
    shot: { src: `${HR}/reports-builder.png`, w: 1169, h: 810, alt: "Report builder with the company's own report types" },
  },
  {
    title: "Custom claim types & limits",
    days: 1,
    shot: { src: `${HR}/claims-types.png`, w: 1169, h: 755, alt: "The company's own claim types, each with its limit and receipt rule" },
  },
  {
    title: "Custom home dashboard",
    days: 2,
    shot: { src: `${HR}/home-dashboard.png`, w: 2392, h: 1305, alt: "An employee's home page with the company's own tiles" },
  },
  {
    title: "Custom org chart",
    days: 2,
    shot: { src: `${HR}/people-org-chart.png`, w: 2120, h: 705, alt: "The org chart with the company's departments and reporting lines" },
    fit: "contain",
  },
];

/** Every screen sits in the same frame, so the card doesn't jump as they change. */
const FRAME = "1169 / 810";

export function CustomWork() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = React.useState(0);
  const [hold, setHold] = React.useState(false);
  const job = JOBS[i];

  return (
    <div
      ref={ref}
      className="lm-cw"
      data-run={inView && !hold}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="lm-screen">
        <div className="lm-screen-bar" aria-hidden>
          <i />
          <i />
          <i />
          <span>Built for one customer</span>
        </div>
        <div className="lm-cw-frame" style={{ aspectRatio: FRAME }}>
          {JOBS.map((j, k) => (
            <Image
              key={j.title}
              src={j.shot.src}
              alt={k === i ? j.shot.alt : ""}
              aria-hidden={k !== i}
              width={j.shot.w}
              height={j.shot.h}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="lm-cw-shot"
              data-on={k === i}
              data-fit={j.fit}
            />
          ))}
          <span key={job.title} className="lm-cw-badge">
            {job.days} man-days
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h4 key={job.title} className="lm-cw-title">
          {job.title}
        </h4>
        <span className="lm-mono whitespace-nowrap text-xs" style={{ color: "var(--muted)" }}>
          {job.days} of your {FREE_MAN_DAYS} free days
        </span>
      </div>

      {/* The free days, this job's share lit */}
      <div className="lm-days mt-3" aria-hidden>
        {Array.from({ length: FREE_MAN_DAYS }, (_, d) => (
          <i key={`${i}-${d}`} data-state={d < job.days ? "now" : "free"} style={{ ["--k" as string]: d }} />
        ))}
      </div>

      <div role="tablist" aria-label="Custom work" className="lm-cw-tabs mt-4">
        {JOBS.map((j, k) => (
          <button
            key={j.title}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`${j.title}, ${j.days} man-days`}
            className="lm-cw-tab"
            onClick={() => setI(k)}
          >
            {k === i && <i className="lm-vs-progress" onAnimationEnd={() => setI((k + 1) % JOBS.length)} />}
          </button>
        ))}
      </div>
    </div>
  );
}
