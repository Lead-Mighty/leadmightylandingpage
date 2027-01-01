import { HOLIDAYS_2026, HOLIDAYS_2027, addDays, isoDay, parseDay, weekday } from "./leave";

/*
 * Working days on the three weeks MOM uses: Monday to Friday, with half a
 * Saturday, and with a whole one. Sunday is the rest day. Public holidays are
 * counted separately, because MOM leaves them in when it works out a part
 * month's pay.
 * https://www.mom.gov.sg/employment-practices/salary/calculate-pay-for-incomplete-month
 */
export type Week = 5 | 5.5 | 6;

export const WEEKS: { key: Week; label: string }[] = [
  { key: 5, label: "5 days, Monday to Friday" },
  { key: 5.5, label: "5½ days, half of Saturday" },
  { key: 6, label: "6 days, Monday to Saturday" },
];

/** The days whose holidays are known. */
export const HOLIDAYS: Record<string, string> = { ...HOLIDAYS_2026, ...HOLIDAYS_2027 };
export const FIRST_DAY = "2026-01-01";
export const LAST_DAY = "2027-12-31";

/** 1, a half or nothing. */
export function dayValue(iso: string, week: Week) {
  const d = weekday(iso);
  return d < 5 ? 1 : d === 6 ? 0 : week - 5;
}

export type DayCount = {
  /** Every day, both ends included. */
  calendar: number;
  /** Working days, public holidays included. */
  working: number;
  /** The part of those that are public holidays. */
  holidays: number;
  /** The holidays themselves, in order, where they take away a working day. */
  named: [string, string][];
};

export function countDays(from: string, to: string, week: Week): DayCount | null {
  if (!parseDay(from) || !parseDay(to) || to < from || from < FIRST_DAY || to > LAST_DAY) return null;
  const out: DayCount = { calendar: 0, working: 0, holidays: 0, named: [] };
  for (let d = from; d <= to; d = addDays(d, 1)) {
    const v = dayValue(d, week);
    out.calendar++;
    out.working += v;
    if (v && d in HOLIDAYS) {
      out.holidays += v;
      out.named.push([d, HOLIDAYS[d]]);
    }
  }
  return out;
}

/** "2027-02" → its first and last day. */
export function monthEnds(month: string): [string, string] {
  const [y, m] = month.split("-").map(Number);
  return [isoDay(y, m, 1), isoDay(y, m, new Date(Date.UTC(y, m, 0)).getUTCDate())];
}

/** The `n`th working day after `from`, public holidays skipped. Null past the last known holiday. */
export function addWorkingDays(from: string, n: number, week: Week): string | null {
  if (!parseDay(from) || from < FIRST_DAY || n < 1) return null;
  let left = n;
  let d = from;
  while (left > 0) {
    d = addDays(d, 1);
    if (d > LAST_DAY) return null;
    if (!(d in HOLIDAYS)) left -= dayValue(d, week);
  }
  return d;
}
