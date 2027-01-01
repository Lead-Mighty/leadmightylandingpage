import { addMonths, completedMonths } from "./leave";

/*
 * Childcare leave for one parent in 2027. A child's age is the age they turn in
 * the year.
 * https://www.profamilyleave.msf.gov.sg/schemes/childcare-leave
 * https://www.population.gov.sg/media-centre/enhanced-childcare-leave-to-be-mandated-from-2028/
 */
export const CHILDCARE_YEAR = 2027;
/** What the Government pays back for a day in 2027, CPF included, in dollars. */
export const CHILDCARE_CAP = 500;

/** From 2028, or in 2027 where the employer offers it: by how many citizen children are 12 or younger. */
export const NEW_DAYS = { 1: 8, 2: 10, 3: 12 } as const;
export type Children = keyof typeof NEW_DAYS;

/** The six days, by completed months in the year, for someone who joined or is leaving in it. */
export function proRatedChildcare(months: number) {
  return Math.min(6, Math.max(2, Math.ceil(months / 2)));
}

export type Childcare = {
  days: number;
  kind: "six" | "extended" | "act" | "new" | "none";
  why?: "service" | "age";
  /** Completed months of service in the year. */
  months: number;
  /** The first day it can be taken. */
  from: string;
};

export function childcareLeave({
  scheme,
  citizen,
  youngestBorn,
  children,
  start,
  last,
}: {
  scheme: "law" | "new";
  citizen: boolean;
  youngestBorn: number;
  children: Children;
  start: string;
  /** Their last day, if they are leaving in the year. */
  last?: string;
}): Childcare | null {
  const open = `${CHILDCARE_YEAR}-01-01`;
  const close = `${CHILDCARE_YEAR}-12-31`;
  const end = last && last < close ? last : close;
  const service = completedMonths(start, end);
  const months = completedMonths(start > open ? start : open, end);
  if (service === null || months === null) return null;
  const ready = addMonths(start, 3);
  const base = { months, from: ready > open ? ready : open };
  const age = CHILDCARE_YEAR - youngestBorn;
  if (age > (citizen ? 12 : 6)) return { ...base, days: 0, kind: "none", why: "age" };
  if (service < 3) return { ...base, days: 0, kind: "none", why: "service" };
  if (!citizen) return { ...base, days: 2, kind: "act" };
  if (scheme === "new") return { ...base, days: NEW_DAYS[children], kind: "new" };
  if (age > 6) return { ...base, days: 2, kind: "extended" };
  return { ...base, days: proRatedChildcare(months), kind: "six" };
}
