/*
 * Annual leave under Singapore's Employment Act, as MOM works it out:
 * 7 days in the first year of service and one more each year up to 14, pro-rated
 * by completed months and rounded at half a day. Dates are "YYYY-MM-DD".
 * https://www.mom.gov.sg/employment-practices/leave/annual-leave/eligibility-and-entitlement
 */

type D = { y: number; m: number; d: number };

export function parseDay(iso: string): D | null {
  const hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!hit) return null;
  const [y, m, d] = [Number(hit[1]), Number(hit[2]), Number(hit[3])];
  if (y < 1950 || y > 2100 || m < 1 || m > 12 || d < 1 || d > new Date(Date.UTC(y, m, 0)).getUTCDate()) return null;
  return { y, m, d };
}

const utc = ({ y, m, d }: D) => Date.UTC(y, m - 1, d);
const nextDay = (x: D): D => {
  const t = new Date(utc(x) + 86_400_000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};

/** Whole months from `a` up to but not including `b`. */
export function monthsBetween(a: D, b: D) {
  let n = (b.y - a.y) * 12 + (b.m - a.m);
  // A start on the 31st completes a shorter month on its last day.
  const lastOfB = new Date(Date.UTC(b.y, b.m, 0)).getUTCDate();
  if (b.d < Math.min(a.d, lastOfB)) n -= 1;
  return Math.max(0, n);
}

/** The Employment Act minimum for the nth year of service. */
export function minimumDays(serviceYear: number) {
  return Math.min(14, 6 + Math.max(1, serviceYear));
}

export type LeaveResult = {
  /** Which year of service the date falls in, from 1. */
  serviceYear: number;
  /** Completed months in that year, 0 to 12. */
  months: number;
  /** Completed months since the first day. */
  totalMonths: number;
  /** The full year's entitlement it is pro-rated from. */
  entitlement: number;
  /** Before rounding. */
  exact: number;
  days: number;
  /** Under three months' service there is no paid annual leave yet. */
  eligible: boolean;
};

export function annualLeave(startIso: string, endIso: string, companyDays?: number): LeaveResult | null {
  const start = parseDay(startIso);
  const last = parseDay(endIso);
  if (!start || !last || utc(last) < utc(start)) return null;
  // The last day counts, so 14 March to 13 July is four months.
  const total = monthsBetween(start, nextDay(last));
  // A year just completed is counted as that year in full, not as month 0 of the next.
  const wholeYears = Math.floor(total / 12);
  const months = total > 0 && total % 12 === 0 ? 12 : total % 12;
  const serviceYear = months === 12 ? wholeYears : wholeYears + 1;
  const entitlement = Math.max(companyDays ?? 0, minimumDays(serviceYear));
  const exact = (months / 12) * entitlement;
  const eligible = total >= 3;
  return {
    serviceYear,
    months,
    totalMonths: total,
    entitlement,
    exact,
    // Half a day and up rounds up.
    days: eligible ? Math.floor(exact + 0.5 + 1e-9) : 0,
    eligible,
  };
}

/* ── Public holidays ─────────────────────────────────────────────────── */

/** MOM's list for 2026, with the Monday off after a Sunday holiday. */
export const HOLIDAYS_2026: Record<string, string> = {
  "2026-01-01": "New Year's Day",
  "2026-02-17": "Chinese New Year",
  "2026-02-18": "Chinese New Year",
  "2026-03-21": "Hari Raya Puasa",
  "2026-04-03": "Good Friday",
  "2026-05-01": "Labour Day",
  "2026-05-27": "Hari Raya Haji",
  "2026-05-31": "Vesak Day",
  "2026-06-01": "Vesak Day (in lieu)",
  "2026-08-09": "National Day",
  "2026-08-10": "National Day (in lieu)",
  "2026-11-08": "Deepavali",
  "2026-11-09": "Deepavali (in lieu)",
  "2026-12-25": "Christmas Day",
};

/** MOM's list for 2027, with the Monday off after a Sunday holiday. */
export const HOLIDAYS_2027: Record<string, string> = {
  "2027-01-01": "New Year's Day",
  "2027-02-06": "Chinese New Year",
  "2027-02-07": "Chinese New Year",
  "2027-02-08": "Chinese New Year (in lieu)",
  "2027-03-10": "Hari Raya Puasa",
  "2027-03-26": "Good Friday",
  "2027-05-01": "Labour Day",
  "2027-05-17": "Hari Raya Haji",
  "2027-05-20": "Vesak Day",
  "2027-08-09": "National Day",
  "2027-10-28": "Deepavali",
  "2027-12-25": "Christmas Day",
};

export const isoDay = (y: number, m: number, d: number) =>
  `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Monday 0 … Sunday 6. */
export function weekday(iso: string) {
  return (new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7;
}

export function addDays(iso: string, n: number) {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
}

/** On a Monday-to-Friday week: a weekend or a public holiday. */
export const isOff = (iso: string) => weekday(iso) > 4 || iso in HOLIDAYS_2027;

/**
 * What a leave request costs and what it gets: the working days it uses, and
 * the unbroken run of days off once the weekends and holidays on either side
 * are counted.
 */
export function leaveRun(from: string, to: string) {
  let used = 0;
  for (let d = from; d <= to; d = addDays(d, 1)) if (!isOff(d)) used++;
  let a = from;
  let b = to;
  while (isOff(addDays(a, -1))) a = addDays(a, -1);
  while (isOff(addDays(b, 1))) b = addDays(b, 1);
  const off = Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000) + 1;
  return { used, off, from: a, to: b };
}

/** The leave that joins a holiday to its weekend: the calendar's shortcuts and the long weekends table. */
export const BRIDGES = [
  { name: "Chinese New Year", from: "2027-02-09", to: "2027-02-12" },
  { name: "Hari Raya Puasa", from: "2027-03-11", to: "2027-03-12" },
  { name: "Vesak Day", from: "2027-05-18", to: "2027-05-21" },
  { name: "Deepavali", from: "2027-10-29", to: "2027-10-29" },
];

/** Completed months of service from a first day to a last day, both worked. Null if the dates are wrong. */
export function completedMonths(startIso: string, lastIso: string): number | null {
  const start = parseDay(startIso);
  const last = parseDay(lastIso);
  if (!start || !last || utc(last) < utc(start)) return null;
  return monthsBetween(start, nextDay(last));
}

/** The date `n` months after `iso`: the day someone has completed them. The 31st becomes the month's last day. */
export function addMonths(iso: string, n: number) {
  const { y, m, d } = parseDay(iso)!;
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))).toISOString().slice(0, 10);
}
