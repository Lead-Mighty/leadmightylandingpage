import { cpfFor, sdlFor, type AgeBand, type CpfStatus } from "./cpf";
import { fundFor, type FundKey } from "./funds";

/*
 * What a monthly salary comes to after what is taken from it, and what it costs
 * on top. Singapore takes no income tax from a salary: people pay IRAS
 * themselves. Money is in cents.
 */
export type Person = { age: AgeBand; status: CpfStatus | "foreigner"; fund?: FundKey };

export function takeHome(salary: number, { age, status, fund }: Person) {
  const cpf = status === "foreigner" ? { employee: 0, employer: 0, total: 0 } : cpfFor({ salary, age, status, year: 2027 });
  const toFund = fund ? fundFor(fund, salary) : 0;
  const sdl = sdlFor(salary);
  return { salary, cpf, fund: toFund, sdl, net: salary - cpf.employee - toFund, cost: salary + cpf.employer + sdl };
}

/** The lowest whole-dollar salary that leaves at least `net` a month. */
export function salaryFor(net: number, person: Person) {
  if (net <= 0) return 0;
  // Take-home can slip by a dollar or a few where a share rounds or a fund's
  // band starts, so look from below the answer instead of halving to it.
  let s = Math.ceil(net / 100) * 100;
  for (let guess = 0; guess < 60 && takeHome(s, person).net < net; guess++) s += Math.max(100, Math.floor((net - takeHome(s, person).net) / 100) * 100);
  while (s > 100 && takeHome(s - 100, person).net >= net) s -= 100;
  return s;
}
