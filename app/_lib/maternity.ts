import { addDays, addMonths, parseDay } from "./leave";

/*
 * Maternity leave, from an expected birth date.
 * https://www.profamilyleave.msf.gov.sg/schemes/maternity-leave
 * https://www.mom.gov.sg/employment-practices/leave/maternity-leave/eligibility-and-entitlement
 *
 * 16 weeks for a citizen's mother with three months' service before the birth,
 * 12 under the Employment Act for the rest. Either begins no more than 28 days
 * before the birth and no later than it, and the first 8 weeks are one block.
 */
export type Plan = "block" | "split";

export function maternityLeave({
  due,
  start,
  citizen,
  served,
  order,
  plan,
  daysAWeek,
}: {
  due: string;
  /** The first day of leave. */
  start: string;
  citizen: boolean;
  /** Three months' service right before the birth. */
  served: boolean;
  order: 1 | 3;
  plan: Plan;
  daysAWeek: number;
}) {
  if (!parseDay(due) || !parseDay(start)) return null;
  const earliest = addDays(due, -28);
  // The Employment Act's 12 weeks are all a mother has before three months' service.
  const scheme = citizen && served ? "gpml" : "act";
  const weeks = scheme === "gpml" ? 16 : 12;
  const later = weeks - 8;
  const from = start < earliest ? earliest : start > due ? due : start;
  return {
    scheme: scheme as "gpml" | "act",
    weeks,
    /** Weeks paid by right. A contract can pay for more. */
    paidWeeks: scheme === "gpml" ? 16 : served && order < 3 ? 8 : 0,
    earliest,
    from,
    moved: from !== start,
    /** The last day of the block: of all of it, or of the first eight weeks. */
    blockEnds: addDays(from, (plan === "block" ? weeks : 8) * 7 - 1),
    /** What is left to take day by day, and by when. */
    days: plan === "split" ? later * Math.min(6, daysAWeek) : 0,
    useBy: addDays(addMonths(due, 12), -1),
    tellBy: addDays(from, scheme === "gpml" ? -28 : -7),
    /** The most the Government pays the employer back, in dollars. */
    payback: scheme === "gpml" ? (order === 3 ? 40_000 : 20_000) : 0,
  };
}
