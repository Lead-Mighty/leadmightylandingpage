"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";

type Receipt = {
  tab: string;
  shop: string;
  place: string;
  lines: [string, string][];
  total: [string, string];
  fields: [string, string][];
  /** How much of the limit is used once this claim is in, out of 100. */
  used: number;
  limit: string;
};

// Made-up shops and amounts. GST is 9% of the price before it.
const RECEIPTS: Receipt[] = [
  {
    tab: "Lunch",
    shop: "The Corner Kitchen",
    place: "Tue 15 Dec 2026, 1:12 pm",
    lines: [
      ["Set lunch × 4", "78.00"],
      ["Service charge 10%", "7.80"],
      ["GST 9%", "7.72"],
    ],
    total: ["Total", "$93.52"],
    fields: [
      ["Merchant", "The Corner Kitchen"],
      ["Date", "15 Dec 2026"],
      ["Claim type", "Meals"],
      ["Amount", "$93.52"],
      ["GST", "$7.72"],
    ],
    used: 62,
    limit: "$56.48 left of this month's $150",
  },
  {
    tab: "Taxi",
    shop: "Harbourside Taxis",
    place: "Wed 16 Dec 2026, 9:47 pm",
    lines: [
      ["Fare", "19.10"],
      ["Booking fee", "4.30"],
      ["Includes GST 9%", "1.93"],
    ],
    total: ["Total", "$23.40"],
    fields: [
      ["Merchant", "Harbourside Taxis"],
      ["Date", "16 Dec 2026"],
      ["Claim type", "Transport"],
      ["Amount", "$23.40"],
      ["GST", "$1.93"],
    ],
    used: 28,
    limit: "$143.10 left of this month's $200",
  },
  {
    tab: "Hotel in Melaka",
    shop: "Riverside Hotel",
    place: "Fri 18 Dec 2026, 11:03 am",
    lines: [
      ["Room, 1 night", "294.44"],
      ["Service tax 8%", "23.56"],
    ],
    total: ["Total", "MYR 318.00"],
    fields: [
      ["Merchant", "Riverside Hotel"],
      ["Date", "18 Dec 2026"],
      ["Claim type", "Travel"],
      ["Amount", "MYR 318.00"],
      ["In Singapore dollars", "$101.76 at 0.32"],
    ],
    used: 20,
    limit: "$398.24 left of this trip's $500",
  },
];

/** The claims page's opening: pick a receipt and the claim writes itself. */
export function ReceiptReader() {
  const [i, setI] = React.useState(0);
  const [round, setRound] = React.useState(0);
  const r = RECEIPTS[i];
  return (
    <div className="lm-pg-tool lm-rise">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pick a receipt">
        {RECEIPTS.map((x, n) => (
          <button
            key={x.tab}
            type="button"
            className="lm-pg-pill"
            aria-pressed={n === i}
            onClick={() => {
              setI(n);
              setRound(round + 1);
            }}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="lm-pg-claim" key={`${i}-${round}`}>
        <div className="lm-pg-receipt">
          <span className="lm-pg-scan" aria-hidden />
          <p className="font-semibold">{r.shop}</p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            {r.place}
          </p>
          <ul>
            {r.lines.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <span className="lm-num">{v}</span>
              </li>
            ))}
          </ul>
          <p className="lm-pg-receipt-total">
            <span>{r.total[0]}</span>
            <span className="lm-num">{r.total[1]}</span>
          </p>
        </div>

        <div className="lm-pg-form">
          <p className="lm-pg-ai">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Filled in by AI
          </p>
          <dl>
            {r.fields.map(([k, v], n) => (
              <div key={k} style={{ "--i": n } as React.CSSProperties}>
                <dt>{k}</dt>
                <dd className="lm-num">
                  {v} <Check className="h-3.5 w-3.5" aria-hidden />
                </dd>
              </div>
            ))}
          </dl>
          <div className="lm-pg-limit">
            <span className="lm-pg-meter" aria-hidden>
              <i style={{ width: `${r.used}%` }} />
            </span>
            {r.limit}
          </div>
        </div>
      </div>
    </div>
  );
}
