/*
 * Pay for part of a month, and the daily rates MOM uses. Money is in cents.
 * https://www.mom.gov.sg/employment-practices/salary/monthly-and-daily-salary
 */

/**
 * A month someone did not work in full, because they joined, left or took
 * no-pay leave: the monthly gross over the month's working days, times the days
 * paid for. Public holidays count on both sides.
 */
export function partMonthPay(grossCents: number, daysPaid: number, daysInMonth: number) {
  return daysInMonth > 0 ? Math.round((grossCents * Math.min(daysPaid, daysInMonth)) / daysInMonth) : 0;
}

/**
 * One day's pay: 12 months over 52 weeks. On the gross salary it is for leave
 * that is paid out, a public holiday and notice; on the basic salary it is for
 * work on a rest day or a holiday.
 */
export function dailyRate(monthlyCents: number, daysAWeek: number) {
  return (12 * monthlyCents) / (52 * daysAWeek);
}
