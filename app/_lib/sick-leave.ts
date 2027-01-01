import { addMonths, completedMonths } from "./leave";

/*
 * Paid sick leave under the Employment Act, by completed months of service.
 * The hospitalisation days include the outpatient ones.
 * https://www.mom.gov.sg/employment-practices/leave/sick-leave/eligibility-and-entitlement
 */
export const SICK_LEAVE: { months: number; outpatient: number; hospital: number }[] = [
  { months: 3, outpatient: 5, hospital: 15 },
  { months: 4, outpatient: 8, hospital: 30 },
  { months: 5, outpatient: 11, hospital: 45 },
  { months: 6, outpatient: 14, hospital: 60 },
];

export function sickLeave(start: string, on: string, used = { outpatient: 0, hospital: 0 }) {
  // Someone has completed a month on the day that starts the next one, so the
  // day itself isn't counted as worked yet.
  const dayBefore = new Date(Date.parse(`${on}T00:00:00Z`) - 86_400_000);
  if (!start || !on || Number.isNaN(dayBefore.getTime()) || on < start) return null;
  const months = on === start ? 0 : completedMonths(start, dayBefore.toISOString().slice(0, 10));
  if (months === null) return null;
  const step = [...SICK_LEAVE].reverse().find((s) => months >= s.months) ?? { months: 0, outpatient: 0, hospital: 0 };
  const next = SICK_LEAVE.find((s) => s.months > months);
  const taken = used.outpatient + used.hospital;
  const hospitalLeft = Math.max(0, step.hospital - taken);
  return {
    months,
    outpatient: step.outpatient,
    hospital: step.hospital,
    /** Outpatient days come out of the hospitalisation total too. */
    outpatientLeft: Math.min(hospitalLeft, Math.max(0, step.outpatient - used.outpatient)),
    hospitalLeft,
    next: next ? { ...next, on: addMonths(start, next.months) } : null,
  };
}
