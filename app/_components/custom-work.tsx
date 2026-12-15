"use client";

import React from "react";
import Image from "next/image";
import { useInView } from "./use-in-view";
import { FREE_MAN_DAYS, type Shot } from "./site-data";

const HR = "/leadmightyHR/shots";

/**
 * Work built into a customer's account, each with the man-days it took. They
 * add up to the free allowance, so the meter under the screen fills as the
 * order plays through.
 */
const JOBS: { title: string; days: number; shot: Shot }[] = [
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
    title: "Custom work patterns",
    days: 2,
    shot: { src: `${HR}/attendance-patterns.png`, w: 1169, h: 810, alt: "Work patterns that fill the roster for salaried staff" },
  },
];

/** Where each job's days start on the meter. */
const STARTS = JOBS.reduce<number[]>((acc, _, j) => [...acc, j === 0 ? 0 : acc[j - 1] + JOBS[j - 1].days], []);

export function CustomWork() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = React.useState(0);
  const [hold, setHold] = React.useState(false);
  const job = JOBS[i];
  const used = STARTS[i] + job.days;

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
        <div className="lm-cw-frame" style={{ aspectRatio: `${job.shot.w} / ${job.shot.h}` }}>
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
          {used} of {FREE_MAN_DAYS} free days
        </span>
      </div>

      {/* The free days: earlier jobs spent, this job lit, the rest to come */}
      <div className="lm-days mt-3" aria-hidden>
        {Array.from({ length: FREE_MAN_DAYS }, (_, d) => (
          <i
            key={`${i}-${d}`}
            data-state={d < STARTS[i] ? "spent" : d < used ? "now" : "free"}
            style={{ ["--k" as string]: d - STARTS[i] }}
          />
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
