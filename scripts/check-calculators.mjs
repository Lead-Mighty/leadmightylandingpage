#!/usr/bin/env node
// Checks the site's calculators (app/_lib) before their figures go public.
//
//   node --experimental-strip-types scripts/check-calculators.mjs [path to the HRMS repo]
//
// CPF: every status, age band and year over a sweep of salaries and bonuses,
// against the same sum done in whole numbers, and against a few of the CPF
// Board's figures typed out below. It also says where the HRMS's payroll engine
// (convex/model/cpf.ts) differs from the exact sum. Everything else: the worked
// examples on the official pages, and the figures our own pages print.

import assert from "node:assert/strict";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registerHooks } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HR = path.resolve(process.argv[2] ?? path.join(ROOT, "../LeadMightyHR"));

// The HRMS imports without file extensions.
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith(".") && !path.extname(spec) && ctx.parentURL?.startsWith("file:")) {
      const file = path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), `${spec}.ts`);
      if (fs.existsSync(file)) return next(pathToFileURL(file).href, ctx);
    }
    return next(spec, ctx);
  },
});

const cpf = await import("../app/_lib/cpf.ts");
const leave = await import("../app/_lib/leave.ts");
const ot = await import("../app/_lib/overtime.ts");

/* ── CPF against published figures ── */
const at = (salary, age, year, status = "full", bonus = 0) => {
  const c = cpf.cpfFor({ salary: salary * 100, bonus: bonus * 100, age, year, status });
  return [c.employee / 100, c.employer / 100];
};
assert.deepEqual(at(4200, "55", 2027), [840, 714]);
assert.deepEqual(at(8000, "55", 2027), [1600, 1360]);
assert.deepEqual(at(12000, "55", 2027), [1600, 1360]); // capped at the $8,000 ceiling
assert.deepEqual(at(5000, "60", 2026), [900, 800]); // 18% and 16%
assert.deepEqual(at(5000, "60", 2027), [950, 825]); // 19% and 16.5%
assert.deepEqual(at(5000, "65", 2027), [650, 650]); // 13% and 13%
assert.deepEqual(at(50, "55", 2027), [0, 0]);
assert.deepEqual(at(500, "55", 2027), [0, 85]);
assert.equal(cpf.sdlFor(60950), 200);
assert.equal(cpf.sdlFor(200000), 500);
assert.equal(cpf.sdlFor(450203), 1125);

/* ── The last day of notice, on MOM's own examples ── */
const { lastDayOfNotice } = await import("../app/_lib/notice.ts");
assert.equal(lastDayOfNotice("2025-07-15", 1, "month"), "2025-08-14");
for (const d of ["2025-01-29", "2025-01-30", "2025-01-31", "2025-02-01"]) assert.equal(lastDayOfNotice(d, 1, "month"), "2025-02-28");
assert.equal(lastDayOfNotice("2025-07-15", 1, "day"), "2025-07-15");
assert.equal(lastDayOfNotice("2027-01-04", 2, "week"), "2027-01-17");
assert.equal(lastDayOfNotice("2026-12-31", 2, "month"), "2027-02-28");
assert.equal(lastDayOfNotice("2027-11-30", 3, "month"), "2028-02-29");

/* ── The sums the blog prints ── */
assert.deepEqual(at(3500, "55", 2027), [700, 595]);
assert.equal(Math.floor(cpf.sdlFor(350000) / 100), 8);
const onBonus = (salary, bonus) => at(salary, "55", 2027, "full", bonus).map((n, i) => n - at(salary, "55", 2027)[i]);
assert.deepEqual(onBonus(5000, 5000), [1000, 850]);
assert.deepEqual(onBonus(9000, 9000), [1200, 1020]);
const bridges = leave.BRIDGES.map((b) => leave.leaveRun(b.from, b.to));
assert.deepEqual([bridges.reduce((n, r) => n + r.used, 0), bridges.reduce((n, r) => n + r.off, 0)], [10, 27]);
const january = Array.from({ length: 31 }, (_, i) => leave.isoDay(2027, 1, i + 1)).filter((d) => leave.weekday(d) < 5);
assert.deepEqual([january.length, january.filter((d) => d >= "2027-01-18").length], [21, 10]);

/* ── What payroll software costs: the totals the vendors' own calculators and
      toggles showed on 28 December 2026, and the figures the blog prints ── */
const { VENDORS, compare } = await import("../app/_lib/payroll-prices.ts");
const price = (name, people, ...extras) => VENDORS.find((v) => v.name === name).quote(people, extras)?.monthly ?? null;
const all = ["leave", "claims", "attendance"];
for (const [people, ...totals] of [
  [1, 3.82, 3.82, 3.82, 7.63],
  [3, 11.45, 15.26, 19.08, 30.52],
  [5, 19.08, 26.71, 34.34, 53.41],
  [10, 38.15, 53.41, 68.67, 106.82],
  [50, 190.75, 267.05, 343.35, 534.1],
  [200, 763, 1068.2, 1373.4, 2136.4],
])
  totals.forEach((total, i) => assert.ok(Math.abs(price("Payboy", people, ...all.slice(0, i)) - total) < 0.011, `Payboy ${people} ${i}`));
assert.deepEqual([price("SimplePay", 3), price("SimplePay", 10), price("SimplePay", 30)], [12, 40, 115]);
assert.deepEqual([price("Talenox", 5), price("Talenox", 5, "leave"), price("Talenox", 2)], [21.8, 38.15, 21.8]);
assert.deepEqual([price("Swingvy", 10, ...all) * 12, price("BrioHR", 10, ...all) * 12, price("HReasily", 10, ...all) * 12, price("Lead Mighty", 10, ...all) * 12], [1326, 840, 720, 840]);
assert.deepEqual(
  compare(10, ["leave", "claims"]).priced.map((r) => [r.vendor.name, r.quote.monthly]),
  [["Singroll", 25], ["SimplePay", 40], ["Lead Mighty", 50], ["HReasily", 60], ["Payboy", 68.67], ["BrioHR", 70], ["Talenox", 76.3], ["Swingvy", 85], ["Employment Hero", 120]],
);
assert.deepEqual(["Payboy", "SimplePay", "HReasily", "Talenox", "Lead Mighty", "Singroll"].map((n) => price(n, 5)), [19.08, 20, 21.5, 21.8, 25, 25]);
assert.equal(price("Singroll", 4), 0);
for (let n = 3; n <= 200; n++) assert.ok(price("SimplePay", n, "leave") < price("Lead Mighty", n, "leave") && price("HReasily", n, "leave") < price("Lead Mighty", n, "leave"), `${n} people`);
console.log("Payroll prices: the blog's figures hold");

/* ── The tools on pay, levies and family leave, on the official examples ── */
const wd = await import("../app/_lib/workdays.ts");
const part = await import("../app/_lib/part-month.ts");
const fund = await import("../app/_lib/funds.ts");
const sal = await import("../app/_lib/salary.ts");
const sick = await import("../app/_lib/sick-leave.ts");
const care = await import("../app/_lib/childcare.ts");
const levy = await import("../app/_lib/levy.ts");
const mat = await import("../app/_lib/maternity.ts");

// Every holiday is on the weekday MOM prints, and there are eleven a year before the Mondays in lieu.
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const named = (list) => Object.keys(list).map((d) => `${d.slice(5)} ${DAYS[leave.weekday(d)]}`).join(", ");
assert.equal(named(leave.HOLIDAYS_2026), "01-01 Thu, 02-17 Tue, 02-18 Wed, 03-21 Sat, 04-03 Fri, 05-01 Fri, 05-27 Wed, 05-31 Sun, 06-01 Mon, 08-09 Sun, 08-10 Mon, 11-08 Sun, 11-09 Mon, 12-25 Fri");
assert.equal(named(leave.HOLIDAYS_2027), "01-01 Fri, 02-06 Sat, 02-07 Sun, 02-08 Mon, 03-10 Wed, 03-26 Fri, 05-01 Sat, 05-17 Mon, 05-20 Thu, 08-09 Mon, 10-28 Thu, 12-25 Sat");
for (const list of [leave.HOLIDAYS_2026, leave.HOLIDAYS_2027]) assert.equal(Object.values(list).filter((n) => !n.includes("in lieu")).length, 11);

// Working days: the year, and a month with a whole, a half and no Saturday.
const span = (a, b, w) => {
  const c = wd.countDays(a, b, w);
  return [c.calendar, c.working, c.holidays];
};
assert.deepEqual(span("2027-01-01", "2027-12-31", 5), [365, 261, 8]);
assert.deepEqual(span("2027-01-01", "2027-12-31", 6), [365, 313, 11]);
assert.deepEqual(span("2027-01-01", "2027-12-31", 5.5), [365, 287, 9.5]);
assert.deepEqual(span("2027-02-01", "2027-02-28", 5), [28, 20, 1]);
assert.equal(wd.countDays("2027-03-02", "2027-03-01", 5), null);
assert.equal(wd.addWorkingDays("2027-02-05", 1, 5), "2027-02-09"); // over Chinese New Year
assert.equal(wd.addWorkingDays("2027-12-31", 1, 5), null);
const months = Array.from({ length: 12 }, (_, i) => wd.countDays(...wd.monthEnds(`2027-${String(i + 1).padStart(2, "0")}`), 5).working);
assert.deepEqual(months, [21, 20, 23, 22, 21, 22, 22, 22, 22, 21, 22, 23]);

// The part month in the blog, and MOM's daily rate.
assert.equal(part.partMonthPay(350000, 10, 21), 166667);
assert.equal(part.partMonthPay(350000, 21, 21), 350000);
assert.equal(Math.round(part.dailyRate(260000, 5)), 12000);

// MOM's rest day and holiday rules on $2,600 and five days a week: $120 a day.
assert.equal(ot.restDayPayCents(260000, 5, 1), 24000);
assert.equal(ot.holidayPayCents(260000, 5, 1), 12000);
// MOM prints $40.80 for two hours at this salary, from an hourly rate it rounds to $13.60.
assert.equal(ot.overtimePayCents(260000, 120), 4091);

// SDL: the CPF Board's example of five people, and its rounding of the company's total.
const wages = [60950, 200000, 450000, 450203, 1000000];
assert.deepEqual(wages.map((w) => cpf.sdlFor(w)), [200, 500, 1125, 1125, 1125]);
assert.equal(Math.floor(wages.reduce((n, w) => n + cpf.sdlFor(w), 0) / 100), 40);

// The funds, on either side of a band.
assert.deepEqual([200000, 200001, 500000, 750000, 750001].map((w) => fund.fundFor("cdac", w)), [50, 100, 150, 200, 300]);
assert.deepEqual([100000, 300000, 300001, 1000001].map((w) => fund.fundFor("mbmf", w)), [300, 650, 1500, 2600]);
assert.deepEqual([450000, 450001, 1500001].map((w) => fund.fundFor("sinda", w)), [700, 900, 3000]);
assert.deepEqual([100000, 400001, 1000001].map((w) => fund.fundFor("ecf", w)), [200, 1200, 2000]);

// Take-home, and the salary that leaves a given amount, over every kind of person.
assert.deepEqual([sal.takeHome(500000, { age: "55", status: "full", fund: "cdac" }).net, sal.takeHome(500000, { age: "55", status: "full" }).cost], [399850, 586125]);
assert.equal(sal.takeHome(500000, { age: "55", status: "foreigner" }).net, 500000);
let asked = 0;
for (const status of ["full", "pr1", "pr2", "foreigner"])
  for (const age of ["55", "60", "65", "70", "above"])
    for (const f of [undefined, ...fund.FUND_KEYS])
      for (let net = 30000; net <= 1500000; net += 73100) {
        const who = { age, status, fund: f };
        const s = sal.salaryFor(net, who);
        assert.ok(sal.takeHome(s, who).net >= net && sal.takeHome(s - 100, who).net < net, `${status} ${age} ${f} ${net}`);
        asked++;
      }

// Sick leave: MOM's table for someone who starts on 13 February.
const ill = (on, used) => {
  const r = sick.sickLeave("2023-02-13", on, used);
  return [r.months, r.outpatientLeft, r.hospitalLeft];
};
assert.deepEqual(["2023-05-12", "2023-05-13", "2023-06-13", "2023-07-13", "2023-08-13"].map((d) => ill(d)), [[2, 0, 0], [3, 5, 15], [4, 8, 30], [5, 11, 45], [6, 14, 60]]);
assert.deepEqual(ill("2024-01-01", { outpatient: 14, hospital: 0 }), [10, 0, 46]);
assert.equal(sick.sickLeave("2023-02-13", "2023-03-01").next.on, "2023-05-13");

// Childcare leave: MOM's tables, then the schemes.
assert.deepEqual([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(care.proRatedChildcare), [2, 2, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6]);
const kid = (o) => {
  const r = care.childcareLeave({ scheme: "law", citizen: true, youngestBorn: 2024, children: 1, start: "2024-01-01", ...o });
  return [r.days, r.kind];
};
assert.deepEqual(kid({}), [6, "six"]);
assert.deepEqual(kid({ youngestBorn: 2021 }), [6, "six"]); // turns 6
assert.deepEqual(kid({ youngestBorn: 2020 }), [2, "extended"]); // turns 7
assert.deepEqual(kid({ youngestBorn: 2014 }), [0, "none"]); // turns 13
assert.deepEqual(kid({ last: "2027-03-15" }), [2, "six"]); // MOM's example of leaving on 15 March
assert.deepEqual(kid({ start: "2027-07-01" }), [3, "six"]);
assert.deepEqual(kid({ start: "2027-11-01" }), [0, "none"]);
assert.deepEqual(kid({ citizen: false, youngestBorn: 2022 }), [2, "act"]);
assert.deepEqual(kid({ citizen: false, youngestBorn: 2020 }), [0, "none"]);
assert.deepEqual([1, 2, 3].map((children) => kid({ scheme: "new", youngestBorn: 2017, children })[0]), [8, 10, 12]);

// Maternity leave: MOM's example of a birth due on 7 July.
const mum = (o) => mat.maternityLeave({ due: "2027-07-07", start: "2027-06-09", citizen: true, served: true, order: 1, plan: "block", daysAWeek: 5, ...o });
assert.deepEqual([mum().earliest, mum().blockEnds, mum().weeks, mum().payback], ["2027-06-09", "2027-09-28", 16, 20000]);
assert.deepEqual([mum({ plan: "split" }).blockEnds, mum({ plan: "split" }).days, mum({ plan: "split", daysAWeek: 6 }).days], ["2027-08-03", 40, 48]);
assert.equal(mum({ due: "2026-06-15", start: "2026-06-15" }).useBy, "2027-06-14"); // MSF's example
assert.deepEqual([mum({ citizen: false, plan: "split", daysAWeek: 6 }).days, mum({ citizen: false }).paidWeeks, mum({ citizen: false, order: 3 }).paidWeeks, mum({ served: false }).weeks], [24, 8, 0, 12]);

// The levy: the two bills in MOM's guide, its quotas, and the daily rates it prints.
const factory = levy.levyFor({ sector: "manufacturing", full: 25, sPass: 6, higher: 8, basic: 17 });
assert.deepEqual([factory.workforce, factory.total], [56, 1443000]);
assert.equal(levy.levyFor({ sector: "services", full: 7, higher: 3 }).total, 130000);
assert.deepEqual(
  [["construction", 2], ["process", 2], ["marine", 2], ["manufacturing", 4], ["services", 13], ["services", 65]].map(([sector, full]) => levy.levyFor({ sector, full }).limit),
  [10, 10, 6, 6, 7, 35],
);
assert.equal(levy.levyFor({ sector: "services", full: 3, half: 2 }).counted, 4);
assert.deepEqual(
  [650, 300, 450, 400, 600, 800, 250, 370, 350, 470, 550, 500, 900, 700, 200].map((m) => levy.dailyLevy(m * 100) / 100),
  [21.37, 9.87, 14.8, 13.16, 19.73, 26.31, 8.22, 12.17, 11.51, 15.46, 18.09, 16.44, 29.59, 23.02, 6.58],
);
// The figures the tools' pages print in their text.
const rounded = (n) => Math.round(n) / 100;
assert.deepEqual([rounded(ot.hourlyRateCents(300000)), rounded(ot.hourlyRateCents(240000)), rounded(ot.hourlyRateCents(240000) * 1.5)], [15.73, 12.59, 18.88]);
assert.equal(rounded(part.dailyRate(350000, 5)), 161.54);
assert.equal(wd.countDays("2027-01-18", "2027-01-31", 5).working, 10);
assert.deepEqual([5, 6].map((w) => { const c = wd.countDays("2027-01-01", "2027-12-31", w); return c.working - c.holidays; }), [253, 302]);
assert.equal(wd.addWorkingDays("2027-03-01", 10, 5), "2027-03-16");
assert.deepEqual([Math.min(...months), Math.max(...months)], [20, 23]);
assert.equal(levy.levyFor({ sector: "services", full: 2 }).limit, 1); // two locals, one Work Permit holder
assert.deepEqual([8, 9].map((full) => levy.levyFor({ sector: "services", full }).sPassRoom), [false, true]); // nine others for an S Pass holder
assert.deepEqual(Object.values(levy.SECTORS).flatMap((s) => (s.tiers ?? s.groups).flatMap((r) => [r.higher, r.basic])).reduce(([a, b], n) => [Math.min(a, n), Math.max(b, n)], [1e9, 0]), [20000, 90000]);
console.log(`Pay, levy and family leave: the official examples hold, and ${asked} take-home sums work backwards`);

/* ── CPF against exact arithmetic, and the HRMS against the same ── */

// Rates in tenths of a percent and wages in cents, so nothing is ever a
// fraction: the total to the nearest dollar (50 cents goes up), the employee's
// share down to the dollar, the employer's share the rest.
function exact(rate, wage, month) {
  const er = BigInt(Math.round(rate.employer * 10));
  const ee = BigInt(Math.round(rate.employee * 10));
  const w = BigInt(wage);
  let employee = 0n;
  let total = 0n;
  if (month > 75_000) {
    employee = ee * w;
    total = (er + ee) * w;
  } else if (month > 50_000) {
    employee = ee * 3n * (w > 50_000n ? w - 50_000n : 0n);
    total = er * w + employee;
  } else if (month > 5_000) total = er * w;
  const t = (total + 50_000n) / 100_000n;
  const e = employee / 100_000n;
  return [Number(e < t ? e : t) * 100, Number(t - (e < t ? e : t)) * 100];
}

const engine = path.join(HR, "convex/model/cpf.ts");
const { computeCpf = null, allocateCpf } = fs.existsSync(engine) ? await import(pathToFileURL(engine).href) : {};
const YEARS_OLD = { 55: 40, 60: 58, 65: 63, 70: 68, above: 74 };
let cases = 0;
const apart = [];
for (const year of [2026, 2027])
  for (const status of ["full", "pr1", "pr2"])
    for (const { key: age } of cpf.AGE_BANDS)
      for (const bonus of [0, 500, 3000, 5999.5, 20000])
        for (let salary = 0; salary <= 9000; salary += salary < 800 ? 12.5 : 25) {
          const s = Math.round(salary * 100);
          const b = Math.round(bonus * 100);
          const mine = cpf.cpfFor({ salary: s, bonus: b, age, year, status });
          const want = exact(cpf.CPF_RATES[year][status][age], mine.wage, s + b);
          const at = `${year} ${status} ${age}, salary ${salary}, bonus ${bonus}`;
          assert.deepEqual([mine.employee, mine.employer], want, at);
          cases++;
          if (!computeCpf) continue;
          const theirs = computeCpf({
            owCents: s,
            awCents: b,
            periodMonth: `${year}-12`,
            dob: `${year - YEARS_OLD[age]}-06-15`,
            status: status === "full" ? "citizen" : "pr",
            prStartDate: status === "pr1" ? `${year}-03-01` : status === "pr2" ? `${year - 1}-03-01` : undefined,
            ytdOwSubjectCents: 11 * Math.min(s, cpf.OW_CEILING),
          });
          const got = [theirs.employeeCpfCents, theirs.employerCpfCents];
          if (got[0] !== want[0] || got[1] !== want[1]) apart.push(`${at}: HRMS ${got.map((c) => c / 100)}, exact ${want.map((c) => c / 100)}`);
        }
console.log(`CPF: ${cases} cases are exact`);
if (!computeCpf) console.log(`CPF: no HRMS at ${HR}, so it was not compared`);
else if (apart.length) console.log(`CPF: the HRMS differs in ${apart.length} of them, e.g.\n  ${apart.slice(0, 3).join("\n  ")}`);
else console.log("CPF: the HRMS agrees with all of them");

if (computeCpf) {
  // The split between the accounts, on totals both sides are given.
  const AGES = { 35: 30, 45: 40, 50: 48, 55: 53, 60: 58, 65: 63, 70: 68, above: 74 };
  for (const year of [2026, 2027])
    for (const [age, old] of Object.entries(AGES))
      for (const salary of [900, 3200, 5450, 8000]) {
        const hr = computeCpf({ owCents: salary * 100, periodMonth: `${year}-12`, dob: `${year - old}-06-15`, status: "citizen" });
        const mine = cpf.splitFor(hr.totalCpfCents, age, year);
        const a = hr.allocation;
        assert.deepEqual([mine.oa, mine.second, mine.ma], [a.ordinaryCents, a.secondCents, a.medisaveCents], `split ${year} ${age} ${salary}`);
      }
  console.log("CPF: the split between accounts matches the HRMS");
}

/* ── Leave: MOM's examples ── */
const days = (a, b, own) => leave.annualLeave(a, b, own);
assert.equal(days("2014-03-14", "2014-07-13", 10).months, 4);
assert.equal(days("2014-03-14", "2014-07-31", 10).months, 4); // the part month is not counted
assert.equal(days("2014-03-14", "2014-07-31", 10).days, 3); // 3.33 rounds down
assert.equal(days("2026-01-01", "2026-02-28").eligible, false);
assert.equal(days("2026-01-01", "2026-03-31").eligible, true);
assert.deepEqual([days("2026-01-01", "2026-12-31").days, days("2026-01-01", "2026-12-31").serviceYear], [7, 1]);
assert.deepEqual([days("2025-01-01", "2026-06-30").serviceYear, days("2025-01-01", "2026-06-30").days], [2, 4]);
assert.equal(days("2010-01-01", "2026-12-31").entitlement, 14);
assert.equal(days("2026-01-31", "2026-02-27").months, 1);
assert.equal(leave.minimumDays(1), 7);
assert.equal(leave.minimumDays(8), 14);
assert.deepEqual(leave.leaveRun("2027-02-04", "2027-02-10"), { used: 4, off: 7, from: "2027-02-04", to: "2027-02-10" });
assert.equal(ot.overtimePayCents(240000, 90), 2832);
console.log("Leave and overtime: MOM's examples hold");
