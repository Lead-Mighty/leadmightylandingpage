/*
 * The four self-help group funds, taken from the employee's pay and sent with
 * CPF: the CPF Board's tables, by the month's total wages. Money is in cents.
 * https://www.cpf.gov.sg/employer/employer-obligations/contributions-to-self-help-groups
 *
 * CDAC said on 6 December 2026 that its rates will go up, without a date. Look
 * at the CPF Board's page again before changing FUNDS_READ.
 */
export type FundKey = "cdac" | "mbmf" | "sinda" | "ecf";
export const FUNDS_READ = "1 January 2027";

/** Up to and including these wages (in dollars), this much. The last is everything above. */
type Band = [upTo: number, cents: number];

export const FUNDS: Record<FundKey, { name: string; full: string; who: string; bands: Band[] }> = {
  cdac: {
    name: "CDAC",
    full: "Chinese Development Assistance Council",
    who: "Chinese citizens and PRs",
    bands: [[2_000, 50], [3_500, 100], [5_000, 150], [7_500, 200], [Infinity, 300]],
  },
  mbmf: {
    name: "MBMF",
    full: "Mosque Building and Mendaki Fund",
    who: "Muslim citizens, PRs and foreign employees",
    bands: [[1_000, 300], [2_000, 450], [3_000, 650], [4_000, 1_500], [6_000, 1_950], [8_000, 2_200], [10_000, 2_400], [Infinity, 2_600]],
  },
  sinda: {
    name: "SINDA",
    full: "Singapore Indian Development Association",
    who: "Citizens, PRs and Employment Pass holders of Indian descent",
    bands: [[1_000, 100], [1_500, 300], [2_500, 500], [4_500, 700], [7_500, 900], [10_000, 1_200], [15_000, 1_800], [Infinity, 3_000]],
  },
  ecf: {
    name: "ECF",
    full: "Eurasian Community Fund",
    who: "Eurasian citizens and PRs",
    bands: [[1_000, 200], [1_500, 400], [2_500, 600], [4_000, 900], [7_000, 1_200], [10_000, 1_600], [Infinity, 2_000]],
  },
};

export const FUND_KEYS = Object.keys(FUNDS) as FundKey[];

export function fundFor(fund: FundKey, wagesCents: number) {
  if (wagesCents <= 0) return 0;
  return FUNDS[fund].bands.find(([upTo]) => wagesCents <= upTo * 100)![1];
}
