import { parseDay } from "./leave";

/*
 * The last day of a notice period as MOM counts it: the day notice is given is
 * day one, and weekends and public holidays count. A month ends the day before
 * the same date, or on the last day of a month that hasn't got that date.
 * https://www.mom.gov.sg/employment-practices/termination-of-employment/termination-with-notice
 */
export type NoticeUnit = "day" | "week" | "month";

export function lastDayOfNotice(given: string, n: number, unit: NoticeUnit): string | null {
  const g = parseDay(given);
  if (!g || !Number.isInteger(n) || n < 1) return null;
  if (unit !== "month") {
    const days = n * (unit === "week" ? 7 : 1) - 1;
    return new Date(Date.UTC(g.y, g.m - 1, g.d + days)).toISOString().slice(0, 10);
  }
  const lastOfMonth = new Date(Date.UTC(g.y, g.m - 1 + n + 1, 0)).getUTCDate();
  const end = g.d > lastOfMonth ? Date.UTC(g.y, g.m - 1 + n, lastOfMonth) : Date.UTC(g.y, g.m - 1 + n, g.d - 1);
  return new Date(end).toISOString().slice(0, 10);
}
