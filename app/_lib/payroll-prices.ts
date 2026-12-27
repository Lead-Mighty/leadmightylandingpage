/*
 * What payroll software costs in Singapore, worked out from each vendor's own
 * public price page. Used by the comparison on the blog
 * (app/_blog/software-prices.tsx) and the pictures of it (scripts/draw-slips.mjs).
 *
 * Read again before moving PRICES_READ, all of them on one day, and run
 * scripts/check-calculators.mjs: it checks these against the totals the
 * vendors' own calculators gave.
 */

export const PRICES_READ = "2026-12-28";

export type Extra = "leave" | "claims" | "attendance";

export type Quote = {
  plan: string;
  /** Singapore dollars a month, as the page gives it. */
  monthly: number;
  /** What the figure hides, in a few words. */
  note?: string;
};

export type Vendor = {
  name: string;
  href: string;
  ours?: boolean;
  /** Payroll for this many people, with these extras. Null when its page has no price for one of them. */
  quote: (people: number, extras: Extra[]) => Quote | null;
};

const cents = (n: number) => Math.round(n * 100) / 100;

export const VENDORS: Vendor[] = [
  {
    name: "Lead Mighty",
    href: "https://www.leadmighty.com/#pricing",
    ours: true,
    // Essentials takes three functions, Growth five.
    quote: (n, extras) => (extras.length > 2 ? { plan: "Growth", monthly: 7 * n, note: "Billed yearly" } : { plan: "Essentials", monthly: 5 * n, note: "Billed yearly" }),
  },
  {
    name: "Singroll",
    href: "https://singroll.com/web/pricing",
    // Priced by the company. Receipts can be uploaded from Lite up.
    quote: (n, extras) => {
      if (n < 5 && !extras.includes("claims")) return { plan: "Free", monthly: 0, note: "With advertisements" };
      const [plan, monthly] = n <= 10 ? ["Lite", 25] : n <= 20 ? ["Advance", 50] : n <= 50 ? ["Prime", 100] : ["Premium", 200];
      return { plan: plan as string, monthly: monthly as number, note: "Counts people who have left" };
    },
  },
  {
    name: "SimplePay",
    href: "https://www.simplepay.com.sg/pricing",
    quote: (n, extras) =>
      extras.includes("attendance") ? null : { plan: "One plan", monthly: 12 + 4 * Math.max(0, Math.min(n, 25) - 3) + 3 * Math.max(0, n - 25) },
  },
  {
    name: "HReasily",
    href: "https://hreasilygroup.com/compare-plans/",
    // Claims and attendance are add-ons to Classic with no price given, and part of Pro.
    quote: (n, extras) =>
      extras.includes("claims") || extras.includes("attendance")
        ? { plan: "Pro", monthly: cents(6 * n), note: "Its page calls this price indicative" }
        : { plan: "Classic", monthly: cents(4.3 * n) },
  },
  {
    name: "Payboy",
    href: "https://payboy.sg/pricing/",
    // $3.50 for each person who uses a module that month. Its calculator fills
    // in four people in ten for leave and for claims; the totals include GST.
    quote: (n, extras) => {
      const some = Math.floor(n * 0.4);
      const uses = n + (extras.includes("leave") ? some : 0) + (extras.includes("claims") ? some : 0) + (extras.includes("attendance") ? n : 0);
      return { plan: "Pay per use", monthly: cents(uses * 3.5 * 1.09), note: extras.some((e) => e !== "attendance") ? "GST included. If 4 in 10 use leave or claims that month" : "GST included" };
    },
  },
  {
    name: "BrioHR",
    href: "https://briohr.com/pricing-plans-sg/",
    quote: (n, extras) => {
      const [plan, each] = extras.includes("attendance") ? ["Payroll Pro", 5] : extras.includes("leave") ? ["Payroll Essentials", 3.9] : ["Payroll", 3];
      const claims = extras.includes("claims");
      const sum = ((each as number) + (claims ? 2 : 0)) * n;
      return { plan: claims ? `${plan} and Claims` : (plan as string), monthly: cents(Math.max(70, sum)), note: sum < 70 ? "$70 a month at least" : undefined };
    },
  },
  {
    name: "Talenox",
    href: "https://www.talenox.com.sg/pricing/",
    quote: (n, extras) => {
      if (extras.includes("attendance")) return null;
      const at = Math.max(5, n);
      return extras.length
        ? { plan: "Suite", monthly: cents(7.63 * at), note: "GST included. Billed yearly" }
        : { plan: "Payroll", monthly: cents(4.36 * at), note: "GST included. Billed yearly" };
    },
  },
  {
    name: "Swingvy",
    href: "https://www.swingvy.com/sg/pricing",
    quote: (n, extras) => {
      const premium = extras.includes("leave") || extras.includes("claims");
      const time = extras.includes("attendance");
      const plan = ["Payroll", premium && "Premium", time && "Time"].filter(Boolean).join(" + ");
      return { plan, monthly: cents((4.25 + (premium ? 4.25 : 0) + (time ? 2.55 : 0)) * Math.max(5, n)), note: "Billed yearly, plus a one-time set-up fee" };
    },
  },
  {
    name: "Employment Hero",
    href: "https://employmenthero.com/sg/pricing/",
    quote: (n, extras) => {
      const [plan, each, least] = extras.includes("attendance") ? (["Payroll Premium", 8, 160] as const) : (["Payroll Standard", 6, 120] as const);
      return { plan, monthly: Math.max(least, each * n), note: each * n < least ? `$${least} a month at least` : undefined };
    },
  },
];

/** Every vendor with a price for this company, the lowest first, and the ones without. */
export function compare(people: number, extras: Extra[]) {
  const all = VENDORS.map((vendor) => ({ vendor, quote: vendor.quote(people, extras) }));
  return {
    priced: all.filter((r): r is { vendor: Vendor; quote: Quote } => r.quote !== null).sort((a, b) => a.quote.monthly - b.quote.monthly),
    without: all.filter((r) => r.quote === null).map((r) => r.vendor),
  };
}
