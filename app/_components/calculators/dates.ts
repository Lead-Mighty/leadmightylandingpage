import { weekday } from "../../_lib/leave";

/* Dates and counts as the calculators and their pages print them. Written out
   here because browsers and servers shorten months differently. */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** "2027-09-28" → "28 September 2027". */
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
/** → "Tue 28 Sep" */
export function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${WEEKDAYS[weekday(iso)].slice(0, 3)} ${d} ${MONTHS[m - 1].slice(0, 3)}`;
}
export const monthName = (month: string) => `${MONTHS[Number(month.slice(5, 7)) - 1]} ${month.slice(0, 4)}`;
export const weekdayName = (iso: string) => WEEKDAYS[weekday(iso)];

/** 0.5 → "½", 9.5 → "9½", 9 → "9" */
export const halves = (n: number) => (n % 1 === 0.5 ? `${Math.floor(n) || ""}½` : String(Math.round(n * 100) / 100));
export const plural = (n: number, s: string) => `${halves(n)} ${s}${n === 1 || n === 0.5 ? "" : "s"}`;
