/*
 * CPF for the site's calculators: the CPF Board's published tables and rounding,
 * for a monthly salary and an optional bonus. The same tables and rules as the
 * HRMS's payroll (convex/lib/cpfTables.ts and convex/model/cpf.ts in that repo);
 * scripts/check-calculators.mjs compares the two. When a new year's rates are
 * published, add a set here and there.
 *
 * Money is in cents.
 */

export type CpfYear = 2026 | 2027;
export type CpfStatus = "full" | "pr1" | "pr2";
export type AgeBand = "55" | "60" | "65" | "70" | "above";

type Rate = { employer: number; employee: number };

export const AGE_BANDS: { key: AgeBand; label: string; short: string }[] = [
  { key: "55", label: "55 and below", short: "55 and below" },
  { key: "60", label: "Above 55 to 60", short: "55 to 60" },
  { key: "65", label: "Above 60 to 65", short: "60 to 65" },
  { key: "70", label: "Above 65 to 70", short: "65 to 70" },
  { key: "above", label: "Above 70", short: "Above 70" },
];

const r = (employer: number, employee: number): Rate => ({ employer, employee });

/** Percent of wages above $750 a month, by status and age. PR years 1 and 2 are the graduated rates. */
export const CPF_RATES: Record<CpfYear, Record<CpfStatus, Record<AgeBand, Rate>>> = {
  2026: {
    full: { "55": r(17, 20), "60": r(16, 18), "65": r(12.5, 12.5), "70": r(9, 7.5), above: r(7.5, 5) },
    pr1: { "55": r(4, 5), "60": r(4, 5), "65": r(3.5, 5), "70": r(3.5, 5), above: r(3.5, 5) },
    pr2: { "55": r(9, 15), "60": r(6, 12.5), "65": r(3.5, 7.5), "70": r(3.5, 5), above: r(3.5, 5) },
  },
  2027: {
    full: { "55": r(17, 20), "60": r(16.5, 19), "65": r(13, 13), "70": r(9, 7.5), above: r(7.5, 5) },
    pr1: { "55": r(4, 5), "60": r(4, 5), "65": r(3.5, 5), "70": r(3.5, 5), above: r(3.5, 5) },
    pr2: { "55": r(9, 15), "60": r(6, 12.5), "65": r(3.5, 7.5), "70": r(3.5, 5), above: r(3.5, 5) },
  },
};

/** Monthly Ordinary Wage ceiling and yearly wage ceiling: the same in 2026 and 2027. */
export const OW_CEILING = 800_000;
export const YEAR_CEILING = 10_200_000;

const roundDollar = (cents: number) => Math.round(cents / 100) * 100;
const floorDollar = (cents: number) => Math.floor(cents / 100) * 100;

export type Cpf = {
  /** What the contribution was charged on, after both ceilings. */
  wage: number;
  employee: number;
  employer: number;
  total: number;
  rate: Rate;
  /** Bonus above the year's ceiling, which attracts no CPF. */
  bonusOverCeiling: number;
};

/**
 * One month's CPF. The bonus's ceiling is the year's ($102,000) less twelve
 * months of this salary up to the monthly ceiling, so it assumes the same
 * salary all year.
 */
export function cpfFor({
  salary,
  bonus = 0,
  age,
  status = "full",
  year = 2027,
}: {
  salary: number;
  bonus?: number;
  age: AgeBand;
  status?: CpfStatus;
  year?: CpfYear;
}): Cpf {
  const rate = CPF_RATES[year][status][age];
  const ow = Math.min(salary, OW_CEILING);
  const awCeiling = Math.max(0, YEAR_CEILING - 12 * ow);
  const aw = Math.min(bonus, awCeiling);
  const wage = ow + aw;
  const month = salary + bonus;

  let total = 0;
  let employee = 0;
  if (month > 75_000) {
    total = ((rate.employer + rate.employee) / 100) * wage;
    employee = (rate.employee / 100) * wage;
  } else if (month > 50_000) {
    // The employee's share comes in gradually between $500 and $750.
    employee = ((rate.employee * 3) / 100) * Math.max(0, wage - 50_000);
    total = (rate.employer / 100) * wage + employee;
  } else if (month > 5_000) {
    total = (rate.employer / 100) * wage;
  }

  // The CPF Board's rounding: the total to the nearest dollar, the employee's
  // share down to the dollar, the employer's share the difference. The nudge
  // stops 0.1 + 0.2 arithmetic from landing a cent under a whole dollar.
  const t = roundDollar(total + 1e-6);
  const e = Math.min(t, floorDollar(employee + 1e-6));
  return { wage, employee: e, employer: t - e, total: t, rate, bonusOverCeiling: bonus - aw };
}

type Shares = { second: number; ma: number };
/** Under 35, 45 and 50 the 55-and-below split changes, though the rate does not. */
export type SplitAge = "35" | "45" | "50" | AgeBand;
const YOUNGER: Record<"35" | "45" | "50" | "55" | "70" | "above", Shares> = {
  "35": { second: 0.1621, ma: 0.2162 },
  "45": { second: 0.1891, ma: 0.2432 },
  "50": { second: 0.2162, ma: 0.2702 },
  "55": { second: 0.3108, ma: 0.2837 },
  "70": { second: 0.303, ma: 0.6363 },
  above: { second: 0.08, ma: 0.84 },
};
const CPF_SPLIT: Record<CpfYear, Record<SplitAge, Shares>> = {
  2026: { ...YOUNGER, "60": { second: 0.3382, ma: 0.3088 }, "65": { second: 0.44, ma: 0.42 } },
  2027: { ...YOUNGER, "60": { second: 0.3661, ma: 0.2957 }, "65": { second: 0.4615, ma: 0.4038 } },
};

/** How a month's total is shared between the accounts: MediSave and the Special (Retirement above 55) first, the rest Ordinary. */
export function splitFor(total: number, age: SplitAge, year: CpfYear = 2027) {
  const s = CPF_SPLIT[year][age];
  const ma = Math.round(total * s.ma);
  const second = Math.round(total * s.second);
  return { oa: total - ma - second, second, ma };
}

/** Skills Development Levy: 0.25% of the month's wages, from $2 to $11.25 a person. */
export function sdlFor(wagesCents: number) {
  if (wagesCents <= 0) return 0;
  return Math.min(1_125, Math.max(200, Math.round(wagesCents * 0.0025)));
}

/** "$4,200.00" */
export function dollars(cents: number, decimals: 0 | 2 = 2) {
  const n = Math.abs(cents) / 100;
  const s = n.toLocaleString("en-SG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return `${cents < 0 ? "−" : ""}$${s}`;
}
