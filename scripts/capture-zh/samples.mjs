/* ══════════════════════════════════════════════════════════════════════════
   A made-up company for the screens the test company has nothing to show on:
   its roster, org chart, equipment, Drive and news.

   Nothing here is ever saved. The page asks the app's own server as usual;
   on the way back capture.mjs swaps the answers to the queries named below
   for these, and every write the page tries is dropped. So the screens are
   the real ones, and the database is left exactly as it was.

   `sample(name, zh)` → { "file:query": value | (args) => value }, in English
   or in Chinese. The people are the captures' invented people (names.mjs);
   the faces are the ones the site already shows (public/faces).
   ══════════════════════════════════════════════════════════════════════════ */

import { books } from "./samples-books.mjs";
import { desk } from "./samples-desk.mjs";

const DAY = 86_400_000;
const at = (iso) => new Date(`${iso}+08:00`).getTime();

const FACES = new Set(["adrian-koh", "david-lee", "farah-osman", "marcus-lim", "nurul-huda", "rachel-chua", "serena-wong", "wei-lin-tan"]);
const slug = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const face = (name) => (FACES.has(slug(name)) ? `/__sample/faces/${slug(name)}.webp` : null);
const id = (kind, name) => `${kind}_${slug(name)}`;

/* ── The company ─────────────────────────────────────────────────────── */

const OFFICES = [
  { key: "hq", en: "Singapore HQ", zh: "新加坡總部", country: "SG" },
  { key: "orchard", en: "Orchard store", zh: "烏節店", country: "SG" },
  { key: "tampines", en: "Tampines store", zh: "淡濱尼店", country: "SG" },
  { key: "kl", en: "Kuala Lumpur", zh: "吉隆坡", country: "MY" },
];
const DEPARTMENTS = [
  { key: "exec", en: "Management", zh: "管理層" },
  { key: "ops", en: "Operations", zh: "營運部" },
  { key: "sales", en: "Sales", zh: "銷售部" },
  { key: "finance", en: "Finance", zh: "財務部" },
  { key: "people", en: "People", zh: "人事部" },
];

// name, title, title in Chinese, department, office, reports to, vacant
const PEOPLE = [
  ["David Lee", "Chief Executive", "行政總裁", "exec", "hq", null],
  ["Rachel Chua", "Head of Operations", "營運總監", "ops", "hq", "David Lee"],
  ["Adrian Koh", "Head of Sales", "銷售總監", "sales", "hq", "David Lee"],
  ["Serena Wong", "Finance Manager", "財務經理", "finance", "hq", "David Lee"],
  ["Farah Osman", "People Manager", "人事經理", "people", "hq", "David Lee"],
  ["Nurul Huda", "Store Manager", "店長", "ops", "orchard", "Rachel Chua"],
  ["Kevin Teo", "Store Manager", "店長", "ops", "tampines", "Rachel Chua"],
  ["Marcus Lim", "Supervisor", "主管", "ops", "orchard", "Nurul Huda"],
  ["Priya Nair", "Associate", "店員", "ops", "orchard", "Nurul Huda"],
  ["Jonathan Goh", "Associate", "店員", "ops", "tampines", "Kevin Teo"],
  ["Aisyah Rahman", "Sales Lead", "銷售主管", "sales", "hq", "Adrian Koh"],
  ["Sales Executive", "Sales Executive", "銷售主任", "sales", "hq", "Adrian Koh", true],
  ["Wei Lin Tan", "Accountant", "會計", "finance", "hq", "Serena Wong"],
  ["Dave Ong", "HR Executive", "人事主任", "people", "hq", "Farah Osman"],
];
// A second country, and only the heads: the picture of every country at once.
const MALAYSIA = [
  ["Hafiz Rahman", "Country Manager", "地區經理", "exec", "kl", "David Lee"],
  ["Mei Xuan Lim", "Sales Manager", "銷售經理", "sales", "kl", "Hafiz Rahman"],
  ["Irfan Aziz", "Operations Manager", "營運經理", "ops", "kl", "Hafiz Rahman"],
];

const word = (list, key, zh) => list.find((x) => x.key === key)[zh ? "zh" : "en"];
const officeCountry = (key) => OFFICES.find((o) => o.key === key).country;

function reference(zh) {
  const org = "org_sample";
  return {
    "offices:list": OFFICES.map((o) => ({
      _id: id("office", o.key), _creationTime: 1, orgId: org, name: o[zh ? "zh" : "en"], isDefault: o.key === "hq",
      countryId: `country_${o.country}`, defaultCurrency: o.country === "SG" ? "SGD" : "MYR", qrEnabled: false, timezone: "Asia/Singapore",
    })),
    "departments:list": DEPARTMENTS.map((d) => ({ _id: id("dept", d.key), _creationTime: 1, orgId: org, name: d[zh ? "zh" : "en"] })),
    "countries:list": [
      { _id: "country_SG", _creationTime: 1, orgId: org, code: "SG", currency: "SGD", isDefault: true, fiscalYearStartMonth: 1, language: "en", timezone: "Asia/Singapore", weekStart: 1 },
      { _id: "country_MY", _creationTime: 2, orgId: org, code: "MY", currency: "MYR", fiscalYearStartMonth: 1, language: "en", timezone: "Asia/Kuala_Lumpur", weekStart: 1 },
    ],
  };
}

/* ── The org chart ───────────────────────────────────────────────────── */

function orgChart(zh, people) {
  return {
    ...reference(zh),
    "employees:orgChart": people.map(([name, en, cn, dept, office, manager, vacant], i) => ({
      _id: id("emp", name), additionalManagerIds: [], countryCode: officeCountry(office), countryName: null,
      departmentId: id("dept", dept), departmentName: word(DEPARTMENTS, dept, zh), employeeNumber: `E-${String(i + 1).padStart(4, "0")}`,
      isVacant: !!vacant, managerId: manager ? id("emp", manager) : null, name: vacant && zh ? cn : name,
      officeId: id("office", office), officeName: word(OFFICES, office, zh), photoUrl: vacant ? null : face(name),
      positionId: id("pos", en), positionTitle: zh ? cn : en, workEmail: `${slug(name)}@leadmighty.com`,
    })),
    "employees:layoutPositions": [],
    "employees:countryPositions": [],
    "employees:countryOrder": ["SG", "MY"],
    "positions:list": people.map(([, en, cn, dept]) => ({ _id: id("pos", en), _creationTime: 1, orgId: "org_sample", departmentId: id("dept", dept), title: zh ? cn : en })),
  };
}

/* ── The roster: one shop, the week of 28 December ───────────────────── */

const WEEK = ["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"];
const TEMPLATES = [
  { key: "open", en: "Opening", zh: "早班", start: "09:00", end: "17:00", rest: 60, color: "#0ea5e9" },
  { key: "close", en: "Closing", zh: "晚班", start: "13:00", end: "21:00", rest: 60, color: "#8b5cf6" },
  { key: "eve", en: "Evening", zh: "黃昏更", start: "17:00", end: "21:00", rest: 0, color: "#f59e0b" },
  { key: "mid", en: "Midday", zh: "午間更", start: "11:00", end: "16:00", rest: 30, color: "#10b981" },
];
// One letter a day, Monday first: Open, Close, Evening, Midday, "." for off.
// A small letter is planned but not published yet.
const CREW = [
  ["Marcus Lim", "Supervisor", "主管", "full_time", "OOCC.oo"],
  ["Priya Nair", "Associate", "店員", "full_time", "CC.OOcc"],
  ["Hui Min Lee", "Associate", "店員", "full_time", "O.OOCc."],
  ["Jia Hui Tan", "Associate", "店員", "part_time", "E.E.Mm."],
  ["Kavya Menon", "Associate", "店員", "part_time", ".E.EEmm"],
];
const NEEDED = [4, 4, 4, 5, 4, 6, 4];
const LETTER = { o: "open", c: "close", e: "eve", m: "mid" };

function roster(zh) {
  const nine = { startTime: "10:00", endTime: "19:00", breakMinutes: 60 };
  const person = (name, title, type, extra) => ({
    employeeId: id("emp", name), employeeNumber: "E-0000", name, photoUrl: face(name), jobTitle: title, officeId: id("office", "orchard"),
    employmentType: type, canRoster: true, fixedWeek: null, shifts: [], away: [], joinsOn: null, leavesOn: null, ...extra,
  });
  const holiday = { date: "2027-01-01", kind: "holiday", part: "full", label: zh ? "元旦" : "New Year's Day", startTime: null, endTime: null };
  const people = [
    person("Nurul Huda", zh ? "店長" : "Store Manager", "full_time", { canRoster: false, fixedWeek: [nine, nine, nine, nine, nine, null, null], away: [holiday] }),
    ...CREW.map(([name, en, cn, type, week]) =>
      person(name, zh ? cn : en, type, {
        away: name === "Hui Min Lee" ? [{ date: "2027-01-03", kind: "leave", part: "full", label: null, startTime: null, endTime: null }, holiday] : [holiday],
        shifts: [...week].flatMap((letter, i) => {
          const tpl = TEMPLATES.find((x) => x.key === LETTER[letter.toLowerCase()]);
          if (!tpl) return [];
          return [{
            id: `shift_${slug(name)}_${i}`, date: WEEK[i], startTime: tpl.start, endTime: tpl.end, breakMinutes: tpl.rest,
            templateId: id("tpl", tpl.key), name: tpl[zh ? "zh" : "en"], status: letter === letter.toLowerCase() ? "draft" : "published", pendingRemoval: false,
          }];
        }),
      }),
    ),
  ];
  const on = (type) => (i) => people.filter((p) => p.employmentType === type && (p.fixedWeek ? p.fixedWeek[i] && i !== 4 : p.shifts.some((s) => s.date === WEEK[i]))).length;
  const board = ({ from, to }) => {
    const days = [];
    for (let t = at(`${from}T12:00:00`); t <= at(`${to}T12:00:00`); t += DAY) days.push(new Date(t).toISOString().slice(0, 10));
    return {
      from, to, people, scoped: false, canRoster: true, canSetNeeded: true,
      offices: [{ officeId: id("office", "orchard"), name: word(OFFICES, "orchard", zh) }],
      counts: [{
        officeId: id("office", "orchard"),
        days: days.map((d) => {
          const i = WEEK.indexOf(d);
          return i < 0 ? { fullTime: 1, partTime: 0, other: 0, needed: null } : { fullTime: on("full_time")(i), partTime: on("part_time")(i), other: 0, needed: NEEDED[i] };
        }),
      }],
    };
  };
  return {
    ...reference(zh),
    "roster:board": board,
    "roster:pay": ({ from }) => CREW.filter((c) => c[3] === "part_time").map(([name]) => ({ employeeId: id("emp", name), currency: "SGD", rates: [{ from, rateCents: 1300 }] })),
    "shiftTemplates:list": TEMPLATES.map((x) => ({ _id: id("tpl", x.key), _creationTime: 1, orgId: "org_sample", active: true, name: x[zh ? "zh" : "en"], startTime: x.start, endTime: x.end, breakMinutes: x.rest, color: x.color })),
    "shiftWeekTemplates:list": [],
  };
}

/** One person's own week, after the publish. */
function myRoster(zh) {
  const own = "OOCC.OO";
  return {
    "schedules:mySchedule": ({ start }) => ({
      payType: "fixed",
      days: [...own].map((letter, i) => {
        const date = new Date(at(`${start}T12:00:00`) + i * DAY).toISOString().slice(0, 10);
        const tpl = TEMPLATES.find((x) => x.key === LETTER[letter.toLowerCase()]);
        return {
          date, off: !tpl, overtime: [], holidayName: date === "2027-01-01" ? (zh ? "元旦" : "New Year's Day") : null,
          shifts: tpl ? [{ acknowledged: false, breakMinutes: tpl.rest, color: tpl.color, derived: false, startTime: tpl.start, endTime: tpl.end, shiftId: `mine_${i}`, shiftRoleName: null,
            note: i === 3 ? (zh ? "年終盤點，關店後開始" : "Year-end stock count after closing") : null }] : [],
        };
      }),
    }),
  };
}

/* ── Equipment ───────────────────────────────────────────────────────── */

const CATEGORIES = [
  { key: "laptop", en: "Laptop", zh: "手提電腦", icon: "laptop", color: "#3b82f6" },
  { key: "phone", en: "Phone", zh: "電話", icon: "phone", color: "#8b5cf6" },
  { key: "monitor", en: "Monitor", zh: "顯示屏", icon: "monitor", color: "#0ea5e9" },
  { key: "pos", en: "POS terminal", zh: "收銀機", icon: "barcode", color: "#f97316" },
  { key: "key", en: "Keys", zh: "鎖匙", icon: "key", color: "#eab308" },
];
const cat = (key) => CATEGORIES.find((c) => c.key === key);

// tag, name, Chinese name, category, holder, office, status, cost, bought, condition, serial, warranty, acknowledged
const ASSETS = [
  ["LM-1042", "MacBook Air 13\"", null, "laptop", "Wei Lin Tan", "hq", "assigned", 159900, "2026-03-02", "new", "C02KX41QMD6T", "2027-03-01", true],
  ["LM-1038", "iPhone 16", null, "phone", "Aisyah Rahman", "hq", "assigned", 129900, "2026-02-10", "new", "F17LQ2T9HX", "2027-02-09", true],
  ["LM-1035", "ThinkPad X1 Carbon", null, "laptop", "Farah Osman", "hq", "assigned", 238000, "2025-08-18", "good", "PF4R9K2A", "2028-08-17", true],
  ["LM-1031", "Dell 27\" monitor", "Dell 27 吋顯示屏", "monitor", "Serena Wong", "hq", "assigned", 48900, "2025-06-05", "good", "CN0H7V41", "2028-06-04", true],
  ["LM-1027", "Till 1", "1 號收銀機", "pos", null, "orchard", "in_store", 98000, "2025-01-20", "good", "PAX-88213", "2027-01-19", false],
  ["LM-1026", "Till 2", "2 號收銀機", "pos", null, "orchard", "in_repair", 98000, "2025-01-20", "fair", "PAX-88214", "2027-01-19", false],
  ["LM-1019", "Orchard store keys", "烏節店鎖匙", "key", "Nurul Huda", "orchard", "assigned", null, null, "good", null, null, true],
  ["LM-1018", "Tampines store keys", "淡濱尼店鎖匙", "key", "Kevin Teo", "tampines", "assigned", null, null, "good", null, null, false],
  ["LM-1012", "iPad 11\"", null, "phone", "Marcus Lim", "orchard", "assigned", 59900, "2025-11-11", "good", "DMPX3Q7K", "2026-11-10", true],
  ["LM-1009", "MacBook Pro 14\"", null, "laptop", "Adrian Koh", "hq", "assigned", 289900, "2025-02-24", "good", "C02HV77NQ05D", "2028-02-23", true],
];
function asset(zh, [tag, en, cn, category, holder, office, status, cost, bought, condition, serial, warranty, acknowledged]) {
  const c = cat(category);
  const months = bought ? Math.round((at("2026-12-28T00:00:00") - at(`${bought}T00:00:00`)) / (30.4 * DAY)) : 0;
  const worth = cost ? Math.max(0, Math.round((cost * (36 - months)) / 36 / 100) * 100) : null;
  return {
    _id: `asset_${tag}`, _creationTime: 1, assetTag: tag, name: zh && cn ? cn : en, bookValueCents: worth, categoryId: id("cat", c.key), categoryName: c[zh ? "zh" : "en"],
    categoryIcon: c.icon, categoryColor: c.color, companyId: null, condition, currency: "SGD", disposalNote: null, dueDate: null,
    holderEmployeeId: holder ? id("emp", holder) : null, holderName: holder, holderPhotoUrl: holder ? face(holder) : null, invoiceRef: null, issuedAt: holder ? "2026-03-04" : null,
    acknowledgedAt: holder && acknowledged ? at("2026-03-04T10:12:00") : null, locationId: null, locationName: status === "in_store" ? (zh ? "後勤室" : "Back room") : null, manufacturer: null, model: null, notes: null,
    officeCurrency: "SGD", officeId: id("office", office), officeInherited: false, officeName: word(OFFICES, office, zh), photoUrl: null, purchaseCostCents: cost, purchaseDate: bought,
    retiredAt: null, salvageValueCents: null, serialNumber: serial, status, supplier: null, usefulLifeMonths: cost ? 36 : null, warrantyExpiry: warranty,
  };
}

function inventory(zh) {
  const assets = ASSETS.map((a) => asset(zh, a));
  const laptop = { ...assets[0], manufacturer: "Apple", model: "Air 13, M4", locationName: zh ? "財務部" : "Finance desk", supplier: zh ? "公司 IT 供應商" : "Office IT supplier" };
  const held = (who, from, to, out, back, ack) => ({
    _id: `custody_${slug(who)}`, _creationTime: 1, acknowledgedAt: ack, assetId: laptop._id, assetName: laptop.name, assetTag: laptop.assetTag, categoryColor: laptop.categoryColor, categoryIcon: laptop.categoryIcon,
    categoryName: laptop.categoryName, conditionIn: back, conditionOut: out, dueDate: null, employeeId: id("emp", who), employeeName: who, employeePhotoUrl: face(who), issuedAt: from, notes: null, returnedAt: to,
  });
  // The company's whole book, office by office.
  const office = (key, n, worth, stockUnits, stock, inRepair = 0, overdue = 0) => ({
    key: id("office", key), officeId: id("office", key), name: word(OFFICES, key, zh), currency: key === "kl" ? "MYR" : "SGD", rate: key === "kl" ? 0.31 : 1, assetCount: n, liveAssetCount: n,
    assetValueCents: worth, localAssetValueCents: key === "kl" ? Math.round(worth / 0.31) : worth, stockUnits, stockValueCents: stock, localStockValueCents: key === "kl" ? Math.round(stock / 0.31) : stock,
    totalValueCents: worth + stock, localTotalCents: key === "kl" ? Math.round((worth + stock) / 0.31) : worth + stock, inRepair, overdue,
  });
  const sg = [office("hq", 48, 4_862_000, 120, 214_000, 1, 1), office("orchard", 26, 1_948_000, 640, 1_126_000, 1), office("tampines", 21, 1_534_000, 410, 803_000)];
  const my = [office("kl", 17, 1_176_000, 96, 168_000)];
  const add = (list, k) => list.reduce((n, o) => n + o[k], 0);
  const country = (code, list) => ({
    key: `country_${code}`, countryId: `country_${code}`, code, name: zh ? { SG: "新加坡", MY: "馬來西亞" }[code] : { SG: "Singapore", MY: "Malaysia" }[code], officeCount: list.length, offices: list,
    assetCount: add(list, "assetCount"), assetValueCents: add(list, "assetValueCents"), stockValueCents: add(list, "stockValueCents"), totalValueCents: add(list, "totalValueCents"),
  });
  const all = [...sg, ...my];
  const rates = { ageDays: 0, date: "2026-12-28", missing: false, provider: "open.er-api", stale: false };
  const months = Array.from({ length: 12 }, (_, i) => `2026-${String(i + 1).padStart(2, "0")}`);
  const curve = [81, 80, 84, 88, 86, 85, 90, 97, 95, 93, 98, 95.2];
  return {
    ...reference(zh),
    "inventoryDashboard:globalOverview": {
      currency: "SGD", orgCurrency: "SGD", rates, unpriced: [], attention: { overdue: 1, warrantyExpiring: 3, lowStockLines: 2, openRequests: 4 },
      status: { assigned: 86, inStore: 22, inRepair: 2, lost: 0, retired: 2 },
      totals: {
        assetCount: add(all, "assetCount"), liveAssetCount: add(all, "assetCount") - 2, stockUnits: add(all, "stockUnits"), stockLines: 38, officeCount: 4, countryCount: 2,
        assetBookValueCents: add(all, "assetValueCents"), assetPurchaseCostCents: 14_860_000, stockValueCents: add(all, "stockValueCents"), totalValueCents: add(all, "totalValueCents"),
      },
      countries: [country("SG", sg), country("MY", my)],
      byCategory: [["laptop", 41, 4_980_000], ["pos", 12, 1_890_000], ["phone", 29, 1_720_000], ["monitor", 24, 930_000]].map(([k, count, valueCents]) => ({ name: cat(k)[zh ? "zh" : "en"], icon: cat(k).icon, color: cat(k).color, count, valueCents })),
    },
    "inventoryDashboard:valueTrend": { currency: "SGD", rates, points: months.map((month, i) => ({ month, bookValueCents: curve[i] * 100_000, purchaseCostCents: 14_860_000, acquired: 2, disposed: 0 })) },
    "inventoryDashboard:officeScopes": { orgCurrency: "SGD", offices: OFFICES.map((o) => ({ officeId: id("office", o.key), name: o[zh ? "zh" : "en"], currency: o.country === "SG" ? "SGD" : "MYR", countryCode: o.country, countryName: null })) },
    "inventorySettings:listCategories": CATEGORIES.map((c) => ({ _id: id("cat", c.key), _creationTime: 1, orgId: "org_sample", name: c[zh ? "zh" : "en"], icon: c.icon, color: c.color })),
    "inventorySettings:listLocations": [],
    "inventorySettings:settings": { allowEmployeeRequests: true, defaultLoanDays: 0, defaultUsefulLifeMonths: 36, dueSoonLeadDays: 3, nextTagNumber: 1043, tagPrefix: "LM", warrantyLeadDays: 30 },
    "inventory:listAssets": assets,
    "inventory:getAsset": laptop,
    "inventory:assignableEmployees": PEOPLE.filter((p) => !p[6]).map(([name, , , dept]) => ({ _id: id("emp", name), name, departmentName: word(DEPARTMENTS, dept, zh), photoUrl: face(name) })),
    "assetCustody:historyForAsset": [
      held("Wei Lin Tan", "2026-08-03", null, "good", null, at("2026-08-03T10:12:00")),
      held("Jonathan Goh", "2026-03-04", "2026-07-31", "new", "good", at("2026-03-04T09:40:00")),
    ],
    "assetMaintenance:list": [{ _id: "job_1", _creationTime: 1, assetId: laptop._id, kind: "service", status: "done", vendor: zh ? "電池更換" : "Battery replaced", sentAt: "2026-07-31", returnedAt: "2026-08-02", costCents: 24900, notes: null }],
  };
}

function equipment(zh, confirmed) {
  const row = (tag, en, cn, category, issued, ack, out = "new", due = null) => ({
    _id: `mine_${tag}`, _creationTime: 1, acknowledgedAt: ack, assetId: `asset_${tag}`, assetName: zh && cn ? cn : en, assetTag: tag, categoryColor: cat(category).color, categoryIcon: cat(category).icon,
    categoryName: cat(category)[zh ? "zh" : "en"], conditionIn: null, conditionOut: out, dueDate: due, employeeId: "emp_dave-ong", employeeName: "Dave Ong", employeePhotoUrl: null, issuedAt: issued, notes: null, returnedAt: null,
  });
  return {
    "assetCustody:mine": [
      row("LM-1043", "MacBook Air 13\"", null, "laptop", "2026-12-28", confirmed ? at("2026-12-28T09:02:00") : null),
      row("LM-1022", "iPhone 16", null, "phone", "2026-03-04", at("2026-03-04T10:00:00")),
      row("LM-1033", "Office keys", "辦公室鎖匙", "key", "2026-01-05", at("2026-01-05T09:20:00"), "good"),
    ],
    "stock:myLoans": [],
    "assetRequests:mine": [{
      _id: "req_1", _creationTime: 1, employeeId: "emp_dave-ong", employeeName: "Dave Ong", employeePhotoUrl: null, categoryId: "cat_monitor", categoryName: cat("monitor")[zh ? "zh" : "en"], categoryIcon: "monitor", categoryColor: cat("monitor").color,
      requested: zh ? "第二部顯示屏" : "A second monitor", justification: null, neededBy: "2027-01-08", status: "approved", decisions: [], fulfilledAssetId: null, fulfilledAssetTag: null, submittedAt: at("2026-12-22T15:10:00"), canDecide: false,
    }],
    "inventorySettings:listCategories": CATEGORIES.map((c) => ({ _id: id("cat", c.key), _creationTime: 1, orgId: "org_sample", name: c[zh ? "zh" : "en"], icon: c.icon, color: c.color })),
    "inventorySettings:settings": { allowEmployeeRequests: true, defaultLoanDays: 0, defaultUsefulLifeMonths: 36, dueSoonLeadDays: 3, nextTagNumber: 1043, tagPrefix: "LM", warrantyLeadDays: 30 },
  };
}

/* ── The Drive ───────────────────────────────────────────────────────── */

const grant = (name, access = "view") => ({ access, kind: "employee", name, photoUrl: face(name) });
function drive(zh) {
  const node = (key, kind, en, cn, extra = {}) => ({
    id: `node_${key}`, kind, name: zh ? cn : en, access: "edit", backedUp: true, contentType: null, createdAt: at("2026-10-02T09:00:00"), createdBy: "Dave Ong", hasThumbnail: kind === "file", previewKind: null,
    shared: false, sharedWith: null, sizeBytes: 0, thumbAt: kind === "file" ? 1 : null, updatedAt: at("2026-12-22T16:20:00"), ...extra,
  });
  const to = (...faces) => ({ shared: true, sharedWith: { total: faces.length, faces } });
  const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
  const rows = [
    node("hr", "folder", "HR and policies", "人事及政策", to({ access: "view", kind: "everyone", name: zh ? "所有人" : "Everyone", photoUrl: null })),
    node("stores", "folder", "Store operations", "門市營運", to(grant("Rachel Chua", "edit"), grant("Nurul Huda", "edit"), grant("Marcus Lim"))),
    node("finance", "folder", "Finance", "財務", to(grant("Serena Wong", "edit"), grant("Wei Lin Tan", "edit"))),
    node("brand", "folder", "Brand and photos", "品牌及相片", to(grant("Adrian Koh", "edit"))),
    node("handbook", "file", "Employee handbook 2027.docx", "員工手冊 2027.docx", { contentType: DOCX, sizeBytes: 482_000, previewKind: "office", ...to(grant("Farah Osman", "edit")) }),
    node("sales", "file", "December sales.xlsx", "十二月銷售.xlsx", { contentType: XLSX, sizeBytes: 96_400, previewKind: "office", ...to(grant("Adrian Koh", "edit"), grant("Serena Wong")) }),
    node("opening", "file", "Store opening plan.pptx", "新店開張計劃.pptx", { contentType: PPTX, sizeBytes: 2_310_000, previewKind: "office" }),
    node("lease", "file", "Orchard lease.pdf", "烏節店租約.pdf", { contentType: "application/pdf", sizeBytes: 1_240_000, previewKind: "pdf", ...to(grant("Rachel Chua")) }),
  ];
  const share = (subjectKind, name, access) => ({ id: `share_${slug(name)}`, subjectKind, subjectId: id("emp", name), subjectName: name, photoUrl: face(name), access, grantedAt: at("2026-10-02T09:00:00") });
  return {
    ...reference(zh),
    "drive:overview": { configured: true, entitled: true, canManage: true, poolBytes: 200_000_000_000, usedBytes: 38_400_000_000, fileCount: 1284, binnedBytes: 0, binnedFiles: 0, myUsedBytes: 1_460_000_000, myCapBytes: 10_000_000_000 },
    "drive:folder": { access: "edit", breadcrumb: [], childOrder: "manual", mine: true },
    "drive:list": { page: rows, isDone: true, continueCursor: "" },
    "drive:sharedWithMe": rows.slice(0, 3).map((row) => ({ row, owner: "Rachel Chua" })),
    "drive:shares": [share("employee", "Rachel Chua", "edit"), share("employee", "Nurul Huda", "edit"), share("employee", "Marcus Lim", "view")],
    "driveEditor:editing": { documents: true, sheets: false },
    "employees:pickerOptions": {
      teams: [["stores", "Store teams", "門市團隊", 5], ["office", "Head office", "總部團隊", 8]].map(([k, en, cn, count]) => ({ _id: id("team", k), name: zh ? cn : en, count })),
      countries: [["SG", zh ? "新加坡" : "Singapore", 13], ["MY", zh ? "馬來西亞" : "Malaysia", 3]].map(([code, name, count]) => ({ _id: `country_${code}`, code, name, count })),
      people: [...PEOPLE.filter((p) => !p[6]), ...MALAYSIA].map(([name, , , , office]) => ({ _id: id("emp", name), name, photoUrl: face(name), teamId: id("team", office === "hq" ? "office" : "stores"), countryId: `country_${officeCountry(office)}`, inactive: false })),
    },
    "driveEditor:versions": {
      name: rows[4].name, canRestore: true, current: { sizeBytes: 482_000, savedAt: at("2026-12-22T16:20:00"), savedBy: "Farah Osman" },
      versions: [["2026-12-18T11:05:00", "Farah Osman", 479_000], ["2026-12-09T14:42:00", "Dave Ong", 455_000], ["2026-11-27T10:18:00", "Dave Ong", 431_000]].map(([when, by, size], i) => ({ id: `version_${i}`, savedAt: at(when), savedBy: by, sizeBytes: size })),
    },
  };
}

/* ── Company news ────────────────────────────────────────────────────── */

function news(zh) {
  const post = (key, when, author, title, body, extra = {}) => ({
    _id: `post_${key}`, _creationTime: at(when), authorName: author, authorPhotoUrl: face(author), title, body, audience: "all", audienceLabel: zh ? "所有員工" : "All employees",
    audienceDepartmentId: null, audienceOfficeId: null, audienceEmployeeIds: [], audienceScope: { everyone: true }, pinned: false, isEvent: false, eventDate: null, eventEndDate: null, eventLocation: null,
    youtubeUrl: null, media: [], canDelete: true, canEdit: true, canPin: true, ...extra,
  });
  const orchard = word(OFFICES, "orchard", zh);
  const posts = [
    post("lunch", "2026-12-28T08:40:00", "Farah Osman", zh ? "年終午餐" : "Year-end team lunch",
      zh ? "<p>星期四中午，公司請大家食飯。有飲食禁忌的同事，請於星期三前告訴 Farah。</p>" : "<p>Lunch is on us this Thursday. Tell Farah by Wednesday about anything you don't eat.</p>",
      { isEvent: true, eventDate: "2026-12-31", eventLocation: zh ? "總部 2 樓" : "HQ, level 2", media: [{ storageId: "media_lunch", url: `/__sample/poster-${zh ? "zh" : "en"}.png`, name: "lunch.png", isImage: true }] }),
    post("hours", "2026-12-24T10:15:00", "Rachel Chua", zh ? "烏節店一月起的新營業時間" : "New opening hours at Orchard from January",
      zh ? "<p>由 1 月 4 日起，逢星期五、六營業至晚上 9 時半。新更表會於星期三公佈。</p>" : "<p>From 4 January we close at 9.30pm on Fridays and Saturdays. The new roster goes out on Wednesday.</p>",
      { audience: "specific", audienceLabel: orchard, audienceScope: { officeIds: [id("office", "orchard")] } }),
    post("closed", "2026-12-21T09:00:00", "David Lee", zh ? "1 月 1 日總部休息" : "HQ is closed on 1 January",
      zh ? "<p>元旦當日總部休息，門市照常營業。祝大家假期愉快。</p>" : "<p>HQ is closed for New Year's Day. Both stores open as usual. Enjoy the long weekend.</p>", { pinned: true }),
  ];
  return {
    ...reference(zh),
    "news:list": [posts[2], posts[0], posts[1]],
    "newsSettings:myReach": { restricted: false, reachable: null },
    "news:audienceOptions": {
      teams: [], departments: DEPARTMENTS.map((d) => ({ _id: id("dept", d.key), name: d[zh ? "zh" : "en"] })),
      countries: [["SG", "Singapore", "新加坡"], ["MY", "Malaysia", "馬來西亞"]].map(([code, en, cn]) => ({ _id: `country_${code}`, code, name: zh ? cn : en })),
      offices: OFFICES.map((o) => ({ _id: id("office", o.key), name: o[zh ? "zh" : "en"], countryCode: o.country, countryId: `country_${o.country}` })),
      employees: [...PEOPLE.filter((p) => !p[6]), ...MALAYSIA, ...CREW.filter((c) => !PEOPLE.some((p) => p[0] === c[0])).map((c) => [c[0], c[1], c[2], "ops", "orchard"])].map(([name, , , dept, office], i) => ({
        _id: id("emp", name), name, employeeNumber: `E-${String(i + 1).padStart(4, "0")}`, countryCode: officeCountry(office), teamName: null, photoUrl: face(name), officeId: id("office", office), departmentId: id("dept", dept), teamId: null,
      })),
    },
  };
}

/* ── ─────────────────────────────────────────────────────────────────── */

const SAMPLES = {
  org: (zh) => orgChart(zh, PEOPLE),
  "org-countries": (zh) => orgChart(zh, [...PEOPLE.slice(0, 4), ...MALAYSIA]),
  roster,
  "my-roster": myRoster,
  inventory,
  equipment: (zh) => equipment(zh, false),
  "equipment-confirmed": (zh) => equipment(zh, true),
  drive,
  news,
  books,
  // The documents inbox before anything has arrived.
  "books-empty": (zh) => ({ ...books(zh), "accounting/capture:list": { counts: { done: 38, reading: 0, review: 0 }, rows: [] }, "accounting/capture:get": null }),
  desk,
};
export const sample = (name, zh) => SAMPLES[name](zh);
