/*
 * Overtime as MOM works it out for a monthly-paid employee: the hourly basic
 * rate is 12 months' pay over 52 weeks of 44 hours, and overtime is at least 1.5
 * times that.
 * https://www.mom.gov.sg/employment-practices/hours-of-work-overtime-and-rest-days
 */
export const OT_MULTIPLIER = 1.5;

export function hourlyRateCents(monthlyBasicCents: number) {
  return (12 * monthlyBasicCents) / (52 * 44);
}

export function overtimePayCents(monthlyBasicCents: number, minutes: number) {
  return Math.round(hourlyRateCents(monthlyBasicCents) * OT_MULTIPLIER * (minutes / 60));
}

/** 552 → "9h 12m" */
export function hm(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h && m ? `${h}h ${m}m` : h ? `${h}h` : `${m}m`;
}

/** 552 → "09:12" */
export function clock(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
