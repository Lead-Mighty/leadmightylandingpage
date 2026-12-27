#!/usr/bin/env node
// Writes the payslip page's Excel file: the same twelve items as the page
// (app/_components/payslip-maker.tsx), with the totals as formulas.
//
//   node scripts/build-payslip-template.mjs [path to the HRMS repo]
//
// exceljs comes from the HRMS repo, so this site doesn't carry it.

import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HR = path.resolve(process.argv[2] ?? path.join(ROOT, "../LeadMightyHR"));
const ExcelJS = createRequire(path.join(HR, "package.json"))("exceljs");

const wb = new ExcelJS.Workbook();
wb.creator = "Lead Mighty";
const ws = wb.addWorksheet("Payslip", {
  views: [{ showGridLines: false }],
  pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: true, fitToWidth: 1, fitToHeight: 1, printArea: "A1:E37" },
});
ws.columns = [{ width: 30 }, { width: 16 }, { width: 3 }, { width: 30 }, { width: 16 }];

const NAVY = "FF0E1A3A";
const MUTED = "FF646F8A";
const MONEY = '"$"#,##0.00';
const DATE = "d mmm yyyy";
const fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFBF1F5" } };
const line = (style, argb = "FFCFD6E3") => ({ style, color: { argb } });

const put = (cell, value, { bold, size = 11, color = NAVY, fmt, entry, right } = {}) => {
  const c = ws.getCell(cell);
  c.value = value;
  c.font = { name: "Arial", size, bold, color: { argb: color } };
  if (fmt) c.numFmt = fmt;
  if (right) c.alignment = { horizontal: "right" };
  if (entry) {
    c.fill = fill;
    c.border = { bottom: line("dotted") };
  }
  return c;
};
const head = (a, b, text) => {
  put(a, text, { bold: true });
  for (const c of [a, b]) ws.getCell(c).border = { bottom: line("thin") };
};

put("A1", "Example Trading Pte Ltd", { bold: true, size: 16, entry: true });
put("E1", "Payslip", { bold: true, size: 14, right: true });
for (const c of "ABCDE") ws.getCell(`${c}2`).border = { bottom: line("medium", NAVY) };

const facts = [
  ["A4", "Employee", "A5", "Wei Lin Tan"],
  ["D4", "Date of payment", "D5", new Date(Date.UTC(2027, 0, 29))],
  ["A7", "Salary period from", "A8", new Date(Date.UTC(2027, 0, 1))],
  ["D7", "Salary period to", "D8", new Date(Date.UTC(2027, 0, 31))],
];
for (const [k, label, v, value] of facts) {
  put(k, label, { size: 9, color: MUTED });
  put(v, value, { entry: true, fmt: value instanceof Date ? DATE : undefined }).alignment = { horizontal: "left" };
}

const money = (cell, value) => put(cell, value ?? null, { entry: true, fmt: MONEY });

head("A10", "B10", "Pay");
put("A11", "Basic salary");
money("B11", 2400);
put("A13", "Allowances", { size: 9, color: MUTED });
put("A14", "Transport", { entry: true });
money("B14", 120);
for (const r of [15, 16]) {
  put(`A${r}`, null, { entry: true });
  money(`B${r}`);
}
put("A18", "Other payments (bonus, rest day or public holiday pay)", { size: 9, color: MUTED });
for (const r of [19, 20, 21]) {
  put(`A${r}`, null, { entry: true });
  money(`B${r}`);
}

head("D10", "E10", "Deductions");
put("D11", "Employee CPF", { entry: true });
money("E11", 519);
for (const r of [12, 13, 14, 15]) {
  put(`D${r}`, null, { entry: true });
  money(`E${r}`);
}
head("D17", "E17", "Overtime");
put("D18", "Hours worked");
put("E18", 4, { entry: true, fmt: "0.##" });
put("D19", "Overtime pay");
money("E19", 75.52);
put("D20", "Period from, if different");
put("E20", null, { entry: true, fmt: DATE });
put("D21", "Period to");
put("E21", null, { entry: true, fmt: DATE });

const pay = "B11+SUM(B14:B16)+SUM(B19:B21)+E19";
put("D24", "Total pay");
put("E24", { formula: pay, result: 2595.52 }, { fmt: MONEY });
put("D25", "Total deductions");
put("E25", { formula: "SUM(E11:E15)", result: 519 }, { fmt: MONEY });
put("D26", "Net salary", { bold: true, size: 13 });
put("E26", { formula: "E24-E25", result: 2076.52 }, { bold: true, size: 13, fmt: MONEY });
for (const c of ["D26", "E26"]) ws.getCell(c).border = { top: line("medium", NAVY) };

const notes = [
  "Type over the shaded cells. The totals work themselves out.",
  "Give the payslip with the salary, or within 3 working days of paying it.",
  "Employee CPF for January 2027 onwards: leadmighty.com/resources/cpf-calculator",
  "The items follow MOM's list: mom.gov.sg/employment-practices/salary/itemised-payslips",
];
notes.forEach((n, i) => put(`A${30 + i}`, n, { size: 9, color: MUTED }));

const out = path.join(ROOT, "public/downloads/itemised-payslip-template-singapore.xlsx");
await wb.xlsx.writeFile(out);
console.log(out);
