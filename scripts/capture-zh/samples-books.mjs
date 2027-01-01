/* ══════════════════════════════════════════════════════════════════════════
   The books of a made-up bakery, Pandan Lane Bakery Pte Ltd, for the
   Accounting screens: invoices, bills, the documents inbox, the bank
   statement, the GST return, the ledger's review queue and the reports.

   One set of figures, so the screens agree with each other: the invoices
   still owed add up to the receivables on the balance sheet, the bills to
   the payables, the pay run's entry to the CPF bill, and the profit on the
   profit and loss to the equity on the balance sheet.

   Nothing is saved (see samples.mjs). Money is in cents. The week is the
   one the stories are set in: Monday 28 December 2026.
   ══════════════════════════════════════════════════════════════════════════ */

const at = (iso) => new Date(`${iso}+08:00`).getTime();
const TODAY = "2026-12-28";
const COMPANY = "g17jewd27t8tx8try3d2d8x5z98cnkc1"; // replaced by the app's own, when it answers

export function books(zh) {
  const T = (en, cn) => (zh ? cn : en);
  const companyName = T("Pandan Lane Bakery Pte Ltd", "班蘭里麵包店有限公司");

  /* ── Chart of accounts ─────────────────────────────────────────────── */
  const SUB = {
    equity: ["equity", T("Equity", "權益")],
    retained_earnings: ["equity", T("Retained earnings", "保留盈餘")],
    bank: ["asset", T("Bank", "銀行")],
    cash: ["asset", T("Cash", "現金")],
    accounts_receivable: ["asset", T("Accounts receivable", "應收賬款")],
    current_asset: ["asset", T("Current assets", "流動資產")],
    fixed_asset: ["asset", T("Fixed assets", "固定資產")],
    accounts_payable: ["liability", T("Accounts payable", "應付賬款")],
    current_liability: ["liability", T("Current liabilities", "流動負債")],
    non_current_liability: ["liability", T("Non-current liabilities", "非流動負債")],
    revenue: ["revenue", T("Revenue", "收入")],
    direct_cost: ["expense", T("Direct costs", "直接成本")],
    expense: ["expense", T("Expenses", "開支")],
  };
  const CHART = [
    ["0900", "Owner's capital", "東主資本", "equity"],
    ["0910", "Retained earnings", "保留盈餘", "retained_earnings"],
    ["1000", "Business bank account", "公司銀行戶口", "bank"],
    ["1010", "Petty cash", "零用現金", "cash"],
    ["1100", "Accounts receivable", "應收賬款", "accounts_receivable"],
    ["1160", "Deposits paid", "已付按金", "current_asset"],
    ["1200", "Inventory", "存貨", "current_asset"],
    ["1500", "Kitchen equipment", "廚房設備", "fixed_asset"],
    ["1510", "Kitchen equipment, accumulated depreciation", "廚房設備累計折舊", "fixed_asset"],
    ["1600", "Leasehold improvements", "租賃物業裝修", "fixed_asset"],
    ["2000", "Accounts payable", "應付賬款", "accounts_payable"],
    ["2050", "Employee reimbursements payable", "應付員工報銷", "current_liability"],
    ["2100", "GST", "消費稅 (GST)", "current_liability"],
    ["2200", "CPF payable", "應付公積金 (CPF)", "current_liability"],
    ["2220", "SDL payable", "應付技能發展稅 (SDL)", "current_liability"],
    ["2300", "Accruals", "應計費用", "current_liability"],
    ["2700", "Bank loan", "銀行貸款", "non_current_liability"],
    ["4000", "Sales", "銷售", "revenue"],
    ["4010", "Catering", "到會服務", "revenue"],
    ["5000", "Cost of goods sold", "銷貨成本", "direct_cost"],
    ["6000", "Salaries and wages", "薪金及工資", "expense"],
    ["6030", "Employer CPF", "僱主公積金 (CPF)", "expense"],
    ["6040", "Skills Development Levy", "技能發展稅 (SDL)", "expense"],
    ["6100", "Rent", "租金", "expense"],
    ["6110", "Utilities", "水電", "expense"],
    ["6120", "Shop supplies", "店舖用品", "expense"],
    ["6140", "Repairs and maintenance", "維修及保養", "expense"],
    ["6200", "Telephone and internet", "電話及互聯網", "expense"],
    ["6300", "Travel, local", "本地交通", "expense"],
    ["6330", "Entertainment", "應酬", "expense"],
    ["6400", "Advertising and marketing", "廣告及推廣", "expense"],
    ["6600", "Insurance", "保險", "expense"],
    ["6700", "Bank charges", "銀行手續費", "expense"],
    ["6710", "Merchant and payment fees", "收款手續費", "expense"],
    ["6800", "Depreciation", "折舊", "expense"],
  ];
  const acct = (code) => `acct_${code}`;
  const name = (code) => {
    const r = CHART.find((c) => c[0] === code);
    return T(r[1], r[2]);
  };
  const accounts = CHART.map(([code, en, cn, subtype]) => ({
    _id: acct(code),
    active: true,
    code,
    companyBankId: null,
    defaultTaxCode: null,
    defaultTaxRateId: null,
    defaultTaxRecoverable: null,
    description: null,
    locked: subtype === "retained_earnings",
    mappingRoles: [],
    name: T(en, cn),
    subtype,
    subtypeLabel: SUB[subtype][1],
    systemRole: null,
    type: SUB[subtype][0],
    used: true,
  }));

  /* ── Who the bakery sells to, and buys from ────────────────────────── */
  const PEOPLE = {
    verdant: ["Verdant Café Group", "翠園咖啡集團", "accounts@verdantcafe.example", "customer"],
    hotel: ["Harbourfront Hotel", "港灣酒店", "payables@harbourfronthotel.example", "customer"],
    northpoint: ["Northpoint Learning Centre", "北角學習中心", "office@northpoint.example", "customer"],
    dental: ["Tanjong Pagar Dental Clinic", "丹戎巴葛牙科診所", "admin@tpdental.example", "customer"],
    bloom: ["Bloom & Petal Florists", "花語花店", "hello@bloompetal.example", "customer"],
    kallang: ["Kallang Wave Fitness", "加冷浪健身室", "team@kallangwave.example", "customer"],
    mill: ["Golden Wheat Flour Mills", "Golden Wheat 麵粉廠", "billing@goldenwheat.example", "supplier"],
    landlord: ["Harbourview Estates", "海景置業", "leasing@harbourview.example", "supplier"],
    telecom: ["Brightline Telecom", "Brightline 電訊", "billing@brightline.example", "supplier"],
    packaging: ["Meridian Packaging", "Meridian 包裝", "sales@meridianpack.example", "supplier"],
    cpf: ["CPF Board", "公積金局 (CPF Board)", null, "statutory"],
  };
  const who = (k) => T(PEOPLE[k][0], PEOPLE[k][1]);
  const cid = (k) => `contact_${k}`;

  /* ── Invoices still owed: $19,170.00, one of them late ─────────────── */
  const INVOICES = [
    // key, number, customer, date, due, total, lines, sent
    [149, "verdant", "2026-12-15", "2027-01-14", 540000, 2, "2026-12-15"],
    [151, "hotel", "2026-12-08", "2027-01-07", 872000, 3, "2026-12-08"],
    [152, "northpoint", "2026-12-10", "2027-01-09", 280000, 2, "2026-12-10"],
    [155, "dental", "2026-12-15", "2027-01-14", 65000, 1, "2026-12-16"],
    [143, "bloom", "2026-11-20", "2026-12-20", 42000, 1, "2026-11-20"],
    [157, "kallang", "2026-12-22", "2027-01-21", 118000, 2, "2026-12-22"],
  ];
  const label = (prefix, n) => `${prefix}-${String(n).padStart(6, "0")}`;
  const late = (due) => Math.max(0, Math.round((Date.parse(TODAY) - Date.parse(due)) / 86_400_000));
  const invoice = ([number, k, date, dueDate, total, lineCount, sent]) => ({
    _id: `inv_${number}`,
    attachmentCount: 0,
    companyId: COMPANY,
    contactEmail: PEOPLE[k][2],
    contactId: cid(k),
    contactName: who(k),
    creditedCents: 0,
    currency: "SGD",
    date,
    daysOverdue: late(dueDate),
    discountCents: 0,
    dueDate,
    entryId: `entry_inv_${number}`,
    expectedDate: null,
    label: label("INV", number),
    lineCount,
    noReminders: false,
    notes: null,
    number,
    outstandingCents: total,
    overdue: late(dueDate) > 0,
    paidCents: 0,
    rate: null,
    reference: null,
    sendCount: 1,
    sentAt: at(`${sent}T10:12:00`),
    source: "manual",
    status: "awaiting_payment",
    subtotalCents: total,
    taxCents: Math.round((total * 9) / 109),
    totalCents: total,
  });
  const invoices = INVOICES.map(invoice).sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1));
  const owed = invoices.reduce((s, i) => s + i.outstandingCents, 0);
  const THEME = {
    accentColor: "#0f172a",
    companyDetails: T(
      "UEN 201812345K\nGST Reg. No. M9-2648317-4\n57 Eng Hoon Street, #01-88, Singapore 160057\nhello@pandanlane.example · 6123 4567",
      "UEN 201812345K\nGST 登記號碼 M9-2648317-4\n57 Eng Hoon Street, #01-88, Singapore 160057\nhello@pandanlane.example · 6123 4567",
    ),
    density: "normal",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    fontScale: 1,
    footerText: null,
    headerNote: null,
    heading: null,
    logoHeight: 44,
    logoUrl: null,
    payQrSize: 120,
    payQrUrl: null,
    show: { companyDetails: true, companyName: true, customerTaxId: true, discountColumn: true, logo: true, notes: true, paymentInstructions: true, paymentQr: true, statusBanner: true, taxColumn: true, terms: true },
    spacing: { line: 1, row: 1, section: 1 },
    textColor: "#0f172a",
    trim: "plain",
  };
  const line = (description, qty, unit, code = "4000") => ({
    accountCode: code,
    accountId: acct(code),
    accountName: name(code),
    amountCents: qty * unit,
    cellText: null,
    description,
    discount: null,
    discountBasisPoints: null,
    freeText: false,
    itemId: null,
    kind: "charge",
    periodFrom: null,
    periodMilli: null,
    periodTo: null,
    periodUnit: null,
    quantityMilli: qty * 1000,
    taxCents: Math.round((qty * unit * 9) / 109),
    taxCode: "SR",
    taxRateId: null,
    unitPriceCents: unit,
  });
  const oneInvoice = (args, real) => ({
    attachments: [],
    companyName,
    contactDetails: { address: T("1 Maritime Square, Singapore 099253", "1 Maritime Square, Singapore 099253"), attention: T("Accounts payable", "應付賬款部"), fields: [] },
    credits: [],
    customerTaxId: null,
    documentCanvas: null,
    fieldValues: [{ key: "paymentInstructions", value: T("PayNow to UEN 201812345K, or bank transfer to DBS 072-123456-7.", "PayNow 至 UEN 201812345K，或轉賬至 DBS 072-123456-7。") }],
    hasPdf: false,
    invoice: invoices.find((i) => i._id === args.invoiceId) ?? invoices.find((i) => i.number === 151),
    layout: { canvas: null, layoutPreset: "statement" },
    lines: [
      line(T("Breakfast pastries, daily delivery in December", "早餐酥點，12 月每日送貨"), 31, 18000),
      line(T("Sourdough loaves", "酸種麵包"), 120, 950),
      line(T("Festive log cakes", "節日樹頭蛋糕"), 25, 8000),
    ],
    linesNote: null,
    paymentInstructions: T("PayNow to UEN 201812345K, or bank transfer to DBS 072-123456-7.", "PayNow 至 UEN 201812345K，或轉賬至 DBS 072-123456-7。"),
    receipts: [],
    salesOwner: null,
    salesOwnerLabel: null,
    sentToEmails: [PEOPLE.hotel[2]],
    taxMode: "inclusive",
    templateFields: [{ key: "paymentInstructions", label: T("How to pay", "付款方法"), required: false, type: "multiline" }],
    templateId: real?.templateId ?? "template_sample",
    terms: T("Payment within 30 days.", "請於 30 天內付款。"),
    theme: { ...THEME, ...(real?.theme?.fontFamily ? { fontFamily: real.theme.fontFamily } : {}) },
    voidReason: null,
  });

  /* ── Bills to pay: $23,274.90 ──────────────────────────────────────── */
  const BILLS = [
    // number, supplier, reference, date, due, total, source, sourceLabel
    [212, "cpf", T("CPF Board, December 2026", "公積金局，2026 年 12 月"), "2026-12-24", "2027-01-14", 1162200, "payroll_statutory", T("December 2026 pay run", "2026 年 12 月薪資"), "/hr-space/payroll"],
    [209, "mill", "GW-88214", "2026-12-18", "2027-01-17", 392400, "manual", null, null],
    [207, "landlord", T("Rent, January 2027", "2027 年 1 月租金"), "2026-12-15", "2027-01-01", 680000, "manual", null, null],
    [210, "telecom", "BT-2026-12", "2026-12-20", "2027-01-04", 18640, "manual", null, null],
    [205, "packaging", "MP-4471", "2026-12-05", "2026-12-26", 74250, "manual", null, null],
  ];
  const bills = BILLS.map(([number, k, reference, date, dueDate, total, source, sourceLabel, sourceHref]) => ({
    _id: `bill_${number}`,
    approval: null,
    attachmentCount: source === "manual" ? 1 : 0,
    companyId: COMPANY,
    contactId: cid(k),
    contactKind: PEOPLE[k][3],
    contactName: who(k),
    currency: "SGD",
    date,
    daysOverdue: late(dueDate),
    dueDate,
    entryId: `entry_bill_${number}`,
    foreign: null,
    label: label("BILL", number),
    netCents: null,
    notes: null,
    number,
    outstandingCents: total,
    paidCents: 0,
    plannedDate: null,
    reference,
    source,
    sourceHref,
    sourceLabel,
    status: "awaiting_payment",
    taxCents: null,
    totalCents: total,
  })).sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1));
  const owing = bills.reduce((s, b) => s + b.outstandingCents, 0);

  const contacts = Object.entries(PEOPLE).map(([k, [, , email, kind]]) => ({
    _id: cid(k),
    active: true,
    bankAccountNo: null,
    bankName: null,
    bankSwiftCode: null,
    creditHeldCents: 0,
    defaultDueDays: 30,
    defaultExpenseAccountId: k === "mill" ? acct("5000") : null,
    email,
    kind,
    name: who(k),
    notes: null,
    openBillCount: bills.filter((b) => b.contactId === cid(k)).length,
    openInvoiceCount: invoices.filter((i) => i.contactId === cid(k)).length,
    outstandingCents: bills.filter((b) => b.contactId === cid(k)).reduce((s, b) => s + b.outstandingCents, 0),
    payableOverdueCents: 0,
    receivableCents: invoices.filter((i) => i.contactId === cid(k)).reduce((s, i) => s + i.outstandingCents, 0),
    receivableOverdueCents: 0,
    taxId: null,
  }));

  /* ── Documents inbox: a flour bill, read and waiting for a yes ─────── */
  const DOCS = [
    { _id: "doc_flour", fileName: "GW-88214.png", source: "email", fromEmail: PEOPLE.mill[2], supplierName: who("mill"), totalCents: 392400, flag: "ready", uploadedBy: null, createdAt: at("2026-12-28T08:14:00") },
    { _id: "doc_packaging", fileName: "meridian-4502.pdf", source: "upload", fromEmail: null, supplierName: who("packaging"), totalCents: 61830, flag: "possibleDuplicate", uploadedBy: "Serena Wong", createdAt: at("2026-12-27T16:40:00") },
    { _id: "doc_oven", fileName: T("oven-service.jpg", "焗爐保養.jpg"), source: "upload", fromEmail: null, supplierName: T("Kiln & Crust Services", "Kiln & Crust 工程"), totalCents: 78000, flag: "newSupplier", uploadedBy: "Serena Wong", createdAt: at("2026-12-27T16:38:00") },
  ].map((d) => ({ currency: "SGD", error: null, kind: "bill", mime: d.fileName.endsWith(".pdf") ? "application/pdf" : "image/png", resultId: null, status: "review", ...d }));
  const flourBill = {
    _id: "doc_flour",
    companyId: COMPANY,
    error: null,
    extraction: {
      confidence: 0.97,
      currency: "SGD",
      date: "2026-12-18",
      dueDate: "2027-01-17",
      kind: "bill",
      lines: [
        { amountCents: 228000, description: T("Bread flour, 25 kg × 60", "高筋麵粉 25 公斤 × 60") },
        { amountCents: 84000, description: T("Wholemeal flour, 25 kg × 20", "全麥麵粉 25 公斤 × 20") },
        { amountCents: 38400, description: T("Rye flour, 10 kg × 12", "黑麥麵粉 10 公斤 × 12") },
        { amountCents: 9600, description: T("Delivery", "送貨") },
      ],
      reference: "GW-88214",
      subtotalCents: 360000,
      supplierName: who("mill"),
      supplierTaxId: "200412345K",
      taxCents: 32400,
      totalCents: 392400,
    },
    fileName: "GW-88214.png",
    fileUrl: `/__sample/bill-${zh ? "zh" : "en"}.png`,
    flags: [],
    fromEmail: PEOPLE.mill[2],
    mime: "image/png",
    resultId: null,
    source: "email",
    status: "review",
    suggestedAccountId: acct("5000"),
    supplier: { contactId: cid("mill"), name: who("mill") },
  };

  /* ── The bank: six lines off the statement, three with a match ─────── */
  const LEDGER_BANK = 9674740;
  const bankLine = (n, date, amountCents, description, payee, reference, balanceCents, extra = {}) => ({
    _id: `line_${n}`,
    amountCents,
    balanceCents,
    date,
    description,
    excludedReason: null,
    importId: "import_dec",
    matchKind: null,
    matchedAt: null,
    matchedEntryId: null,
    matchedPaymentId: null,
    note: null,
    payee,
    prefill: null,
    reference,
    status: "unreconciled",
    suggestions: [],
    ...extra,
  });
  const offer = (kind, ref, date, amountCents, reason) => ({ kind, paymentId: kind === "payment" ? `pay_${ref}` : null, entryId: kind === "entry" ? `entry_${ref}` : null, label: ref, date, amountCents, reason });
  const coded = (source, ruleName, count, code, amountCents) => ({
    source,
    ruleId: source === "rule" ? "rule_1" : null,
    ruleName,
    count,
    kind: "code",
    contactName: null,
    description: null,
    transferAccountId: null,
    lines: [{ accountId: acct(code), taxRateId: null, departmentId: null, amountCents }],
  });
  const lines = [
    bankLine(1, "2026-12-22", 540000, "FAST PAYMENT VERDANT CAFE GROUP", who("verdant"), "INV-000141", 12850740, {
      suggestions: [offer("payment", "PAY-000231", "2026-12-21", 540000, T("PAY-000231: $5,400.00, 1 day earlier.", "PAY-000231：$5,400.00，早 1 天。"))],
    }),
    bankLine(2, "2026-12-23", -680000, "GIRO HARBOURVIEW ESTATES", who("landlord"), "RENT-1223", 12170740, {
      suggestions: [offer("payment", "PAY-000229", "2026-12-23", -680000, T("PAY-000229 on 2026-12-23: same reference and the same $6,800.00.", "PAY-000229（2026-12-23）：參考編號相同，金額同為 $6,800.00。"))],
    }),
    bankLine(3, "2026-12-24", -2496000, "GIRO SALARY DEC 2026", null, "SAL-DEC", 9674740, {
      suggestions: [
        offer("entry", "JE-000412", "2026-12-24", -2496000, T("JE-000412: the pay run released on 2026-12-24; its net pay of $24,960.00 left this account.", "JE-000412：2026-12-24 發放的薪資，實發薪金 $24,960.00 由此戶口支出。")),
      ],
    }),
    bankLine(4, "2026-12-24", 118000, "PAYNOW KALLANG WAVE FITNESS", who("kallang"), "INV-000157", 9792740),
    bankLine(5, "2026-12-26", -3850, "SERVICE CHARGE", null, null, 9788890, { prefill: coded("rule", T("Bank charges", "銀行手續費"), 0, "6700", -3850) }),
    bankLine(6, "2026-12-27", 246200, "NETS SETTLEMENT 261226", "NETS", null, 10035090, { prefill: coded("memory", null, 6, "4000", 246200) }),
  ];
  const unseen = lines.reduce((s, l) => s + l.amountCents, 0); // -$22,756.50
  const notShown = 2636000; // the three payments the ledger already holds
  const difference = unseen + notShown; // $3,603.50
  const bankAccounts = [
    {
      accountId: acct("1000"),
      active: true,
      balanceCents: LEDGER_BANK,
      bankLabel: "DBS 072-123456-7",
      code: "1000",
      companyBankId: null,
      currency: "SGD",
      feed: null,
      lastImportAt: at("2026-12-28T08:30:00"),
      lastImportFileName: "dbs-december-2026.csv",
      name: name("1000"),
      reconciledToDate: "2026-11-30",
      subtype: "bank",
      subtypeLabel: SUB.bank[1],
      systemRole: null,
      unreconciledCount: lines.length,
      unreconciledCountCapped: false,
      used: true,
    },
    { accountId: acct("1010"), active: true, balanceCents: 60000, bankLabel: null, code: "1010", companyBankId: null, currency: "SGD", feed: null, lastImportAt: null, lastImportFileName: null, name: name("1010"), reconciledToDate: null, subtype: "cash", subtypeLabel: SUB.cash[1], systemRole: null, unreconciledCount: 0, unreconciledCountCapped: false, used: true },
  ];

  /* ── Profit and loss, 2026 to date ─────────────────────────────────── */
  const PNL = {
    revenue: [["4000", 74236000], ["4010", 18640000]],
    direct_cost: [["5000", 31824000]],
    expense: [["6000", 28460000], ["6030", 4695900], ["6040", 71150], ["6100", 8160000], ["6110", 2138400], ["6120", 421260], ["6140", 785000], ["6200", 223680], ["6400", 1240000], ["6600", 528000], ["6710", 914620], ["6800", 1440000]],
  };
  const sum = (rows) => rows.reduce((s, [, v]) => s + v, 0);
  const revenue = sum(PNL.revenue); // 928,760.00
  const directCosts = sum(PNL.direct_cost);
  const expenses = sum(PNL.expense); // 490,780.10
  const netProfit = revenue - directCosts - expenses; // 119,739.90
  // A second column, when one is asked for, is last year's: a little smaller.
  const col = (v, i) => (i === 0 ? v : Math.round((v * 0.86) / 100) * 100);
  const profitAndLoss = (args) => {
    const n = args.columns.map((_, i) => i);
    return {
      columns: args.columns,
      currency: "SGD",
      directCosts: n.map((i) => col(directCosts, i)),
      expenses: n.map((i) => col(expenses, i)),
      grossProfit: n.map((i) => col(revenue, i) - col(directCosts, i)),
      groups: Object.entries(PNL).map(([subtype, rows]) => ({
        subtype,
        label: SUB[subtype][1],
        rows: rows.map(([code, v]) => ({ accountId: acct(code), code, name: name(code), values: n.map((i) => col(v, i)) })),
        totals: n.map((i) => col(sum(rows), i)),
      })),
      netProfit: n.map((i) => col(revenue, i) - col(directCosts, i) - col(expenses, i)),
      revenue: n.map((i) => col(revenue, i)),
      truncated: false,
    };
  };

  /* ── Balance sheet: assets $262,577.40 = liabilities + equity ──────── */
  const SHEET = [
    ["bank", [["1000", LEDGER_BANK]]],
    ["cash", [["1010", 60000]]],
    ["accounts_receivable", [["1100", owed]]],
    ["current_asset", [["1160", 1360000], ["1200", 1486000]]],
    ["fixed_asset", [["1500", 7200000], ["1510", -1440000], ["1600", 6000000]]],
    ["accounts_payable", [["2000", owing]]],
    ["current_liability", [["2050", 48620], ["2100", 1116900], ["2300", 340740]]],
    ["non_current_liability", [["2700", 3600000]]],
    ["equity", [["0900", 5000000]]],
    ["retained_earnings", [["0910", 1850000], ["earnings", netProfit]]],
  ];
  const TYPE = { asset: T("Assets", "資產"), liability: T("Liabilities", "負債"), equity: T("Equity", "權益") };
  const of = (type) => SHEET.filter(([s]) => SUB[s][0] === type).reduce((t, [, rows]) => t + sum(rows), 0);
  const balanceSheet = (args) => {
    const n = args.dates.map((_, i) => i);
    const v = (x, i) => (i === 0 ? x : Math.round((x * 0.9) / 100) * 100);
    return {
      assets: n.map((i) => v(of("asset"), i)),
      currency: "SGD",
      currentEarningsPosted: n.map(() => 0),
      dates: args.dates,
      difference: n.map(() => 0),
      equity: n.map((i) => v(of("equity"), i)),
      groups: SHEET.map(([subtype, rows]) => ({
        label: SUB[subtype][1],
        rows: rows.map(([code, x]) =>
          code === "earnings"
            ? { accountId: null, balances: n.map((i) => v(x, i)), code: "0920", computed: true, key: "current_earnings", name: T("Current year earnings", "本年度盈利") }
            : { accountId: acct(code), balances: n.map((i) => v(x, i)), code, computed: false, key: acct(code), name: name(code) },
        ),
        subtype,
        totals: n.map((i) => v(sum(rows), i)),
        type: SUB[subtype][0],
        typeLabel: TYPE[SUB[subtype][0]],
      })),
      liabilities: n.map((i) => v(of("liability"), i)),
      truncated: false,
    };
  };

  /* ── GST F5, October to December ───────────────────────────────────── */
  const F5 = { std_supplies: 23640000, zero_supplies: 0, exempt_supplies: 0, total_supplies: 23640000, taxable_purchases: 11230000, output_tax: 2127600, input_tax: 1010700, net_tax: 1116900, imports: 0, revenue: 23640000, reverse_charge: 0 };
  const F5_ZH = {
    std_supplies: "標準稅率供應總值",
    zero_supplies: "零稅率供應總值",
    exempt_supplies: "豁免供應總值",
    total_supplies: "(1) + (2) + (3) 總值",
    taxable_purchases: "應課稅採購總值",
    output_tax: "應繳銷項稅",
    input_tax: "申索的進項稅及退稅",
    net_tax: "應向 IRAS 繳付或申索的 GST 淨額",
    imports: "按 GST 計劃進口的貨品總值",
    revenue: "收入總值",
    reverse_charge: "適用反向徵收的進口服務總值",
  };
  // The questions the return leaves to a person, in Chinese.
  const F5_ASK = {
    10: { label: "你有否根據旅客退稅計劃申索 GST 退稅？", why: "這是一項「是／否」聲明。賬目不會記錄退款是否按該計劃作出。" },
    11: { label: "你有否申索壞賬寬免？", why: "壞賬寬免須由你決定是否申索，其條件系統無法核實。註銷發票並不代表已申索寬免。" },
    13: { label: "你有否申索登記前的進項稅？", why: "登記前的採購沒有稅碼，須由你自行填報。" },
    15: { label: "代第三方提供的數碼服務總值", why: "只適用於海外供應商登記制度下的電子市場營運商。" },
  };
  const f5 = (args, real) =>
    real && {
      ...real,
      boxes: real.boxes.map((b) => ({ ...b, amountCents: F5[b.key] ?? 0, lineCount: F5[b.key] ? 40 + (b.box * 17) % 90 : 0, label: zh ? (F5_ZH[b.key] ?? b.label) : b.label, note: null })),
      crossCheck: { ...real.crossCheck, agrees: true, differenceCents: 0, message: null, netFromControlAccountCents: F5.net_tax, netFromTaxCodesCents: F5.net_tax },
      hasDrift: false,
      manualBoxes: zh ? real.manualBoxes.map((m) => ({ ...m, ...(F5_ASK[m.box] ?? {}) })) : real.manualBoxes,
    };

  /* ── The ledger's review queue: what HR sent over ──────────────────── */
  const entry = (code, debitCents, creditCents, extra = {}) => ({ accountCode: code, accountName: name(code), debitCents, creditCents, ...extra });
  const event = (n, kind, source, labelText, summary, businessDate, totalCents, href, rows) => ({
    attempts: 1,
    businessDate,
    editable: true,
    edited: false,
    eventId: `event_${n}`,
    followers: [],
    href,
    kind,
    label: labelText,
    lines: rows,
    source,
    status: "drafted",
    summary,
    taxAdjusted: false,
    totalCents,
  });
  const queue = [
    event(1, "payroll.released", "payroll", T("December 2026 pay run", "2026 年 12 月薪資"), T("14 employees", "14 名員工"), "2026-12-24", 3658200, "/hr-space/payroll", [
      entry("6000", 3120000, 0),
      entry("6030", 530400, 0),
      entry("6040", 7800, 0),
      entry("2200", 0, 1154400),
      entry("2220", 0, 7800),
      entry("1000", 0, 2496000, { description: T("Net pay", "實發薪金") }),
    ]),
    event(2, "claims.approved", "claims", T("Expense claims December 2026 · Marcus Lim", "2026 年 12 月報銷 · Marcus Lim"), T("3 claims · 2 types", "3 項報銷 · 2 個類別"), "2026-12-22", 48620, "/hr-space/claims", [
      entry("6300", 11780, 0, { taxCode: "TX", taxCents: 1060, recoverable: true }),
      entry("6330", 35780, 0),
      entry("2100", 1060, 0),
      entry("2050", 0, 48620),
    ]),
    event(3, "paymentRequests.approved", "paymentRequests", T("Payment request PR-0042 · Oven servicing", "付款申請 PR-0042 · 焗爐保養"), T("Kiln & Crust Services", "Kiln & Crust 工程"), "2026-12-21", 78000, "/hr-space/payment-requests", [
      entry("6140", 78000, 0),
      entry("2000", 0, 78000),
    ]),
  ];
  const inbox = (args) => ({
    autoPost: false,
    counts: { blocked: 0, capped: false, drafted: queue.length },
    moreRows: false,
    postedTotal: 40,
    postedUnchanged: 38,
    rows: (args.status ?? "drafted") === "drafted" ? queue : [],
  });

  /* ── The dashboard ─────────────────────────────────────────────────── */
  const MONTHS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
  const SALES = [612, 648, 701, 689, 742, 765, 801, 778, 812, 846, 871, 1022.6];
  const COSTS = [571, 593, 621, 614, 650, 665, 682, 671, 693, 712, 728, 890.201];
  const bucket = (key, from, to, inCents, inCount, outCents, outCount) => ({ key, from, to, inCents, inCount, outCents, outCount });
  const overview = {
    balancesVerifiedAt: at("2026-12-01T09:00:00"),
    banks: [
      { accountId: acct("1000"), balanceCents: LEDGER_BANK, code: "1000", name: name("1000"), reconciledTo: "2026-11-30", trend: [612, 640, 655, 701, 690, 742, 788, 801, 846, 902, 931, 967].map((v) => v * 10000), unreconciled: lines.length, unreconciledCapped: false },
      { accountId: acct("1010"), balanceCents: 60000, code: "1010", name: name("1010"), reconciledTo: null, trend: Array(12).fill(60000), unreconciled: 0, unreconciledCapped: false },
    ],
    cashCents: LEDGER_BANK + 60000,
    cashTrend: [618, 646, 661, 707, 696, 748, 794, 807, 852, 908, 937, 973].map((v) => v * 10000),
    currency: "SGD",
    due: [
      bucket("overdue", null, "2026-12-27", 42000, 1, 74250, 1),
      bucket("week0", "2026-12-28", "2027-01-03", 0, 0, 680000, 1),
      bucket("week1", "2027-01-04", "2027-01-10", 1152000, 2, 18640, 1),
      bucket("week2", "2027-01-11", "2027-01-17", 605000, 2, 1554600, 2),
      bucket("week3", "2027-01-18", "2027-01-24", 118000, 1, 0, 0),
      bucket("later", "2027-01-25", null, 0, 0, 0, 0),
    ],
    lastMonth: "2026-11",
    months: MONTHS.map((period, i) => ({ period, revenueCents: Math.round(SALES[i] * 10000), expenseCents: Math.round(COSTS[i] * 10000) })),
    payables: { billCount: bills.length, controlDifferenceCents: 0, draftCapped: false, draftCents: 0, draftCount: 0, dueThisWeekCents: 680000, outstandingCents: owing, overdueCents: 74250, overdueCount: 1 },
    periodLockDate: "2026-11-30",
    profit: { lastMonthNetCents: 1430000, thisMonthExpenseCents: 8902010, thisMonthNetCents: 1323990, thisMonthRevenueCents: 10226000 },
    projectedCash: [9790000, 10410000, 9120000, 9930000, 10680000, 11240000],
    receivables: { draftCapped: false, draftCents: 92400, draftCount: 2, inUse: true, openCount: invoices.length, outstandingCents: owed, overdueCents: 42000, overdueCount: 1, unsentCents: 0, unsentCount: 0 },
    review: { autoPost: false, blocked: 0, drafted: queue.length },
    setUp: true,
    suspenseCents: 0,
    tax: { controlBalanceCents: F5.net_tax, lastFiledTo: "2026-09-30", name: "GST" },
    thisMonth: "2026-12",
    today: TODAY,
    watchlist: [],
    yearStart: "2026-01",
  };
  const fetched = (source) => ({ source, lastFetch: { at: at("2026-12-28T08:40:00"), blocked: 0, byName: null, drafted: source === "payroll" ? 1 : 0, from: "2026-11-13", manual: false, posted: 0, scanned: 12, to: TODAY, truncated: false, unchanged: 11 } });

  return {
    "accounting/setup:companies": (a, real) => [{ ...(real?.[0] ?? { companyId: COMPANY, accountCount: CHART.length, baseCurrency: "SGD", code: "PLB", conversionDate: "2026-01-01", isDefault: true, setUp: true, yearEndLockDate: null }), name: companyName, periodLockDate: "2026-11-30" }],
    "accounting/setup:settings": (a, real) => real && { ...real, autoPost: false, periodLockDate: "2026-11-30" },
    "accounting/accounts:list": accounts,
    "accounting/tracking:list": [],
    "accounting/checks:openCount": 0,
    "accounting/overview:overview": overview,
    "accounting/events:fetchStatus": (a, real) => ({ autoPost: false, conversionDate: "2026-01-01", sources: (real?.sources ?? [{ source: "payroll" }, { source: "claims" }]).map((s) => fetched(s.source)), sweepWindowDays: 45 }),
    "accounting/events:inbox": inbox,
    "accounting/insight:salesOverview": {
      awaiting: { cents: owed, count: invoices.length },
      buckets: [
        bucket("overdue", null, "2026-12-27", 42000, 1, 0, 0),
        bucket("thisWeek", "2026-12-28", "2027-01-03", 0, 0, 0, 0),
        bucket("nextWeek", "2027-01-04", "2027-01-10", 1152000, 2, 0, 0),
        bucket("week3", "2027-01-11", "2027-01-17", 605000, 2, 0, 0),
        bucket("week4", "2027-01-18", "2027-01-24", 118000, 1, 0, 0),
        bucket("later", "2027-01-25", null, 0, 0, 0, 0),
      ].map(({ key, from, to, inCents }) => ({ key, from, to, cents: inCents })),
      currency: "SGD",
      drafts: { cents: 92400, count: 2 },
      overdue: { cents: 42000, count: 1 },
      quotes: { acceptedNotInvoiced: 1, draft: 2, sent: 3 },
      topCustomers: ["hotel", "verdant", "northpoint", "kallang", "dental"].map((k) => ({ contactId: cid(k), name: who(k), overdueCents: 0, owesCents: invoices.find((i) => i.contactId === cid(k)).outstandingCents })),
      unsent: { cents: 0, count: 0 },
    },
    "accounting/receivables:listInvoices": (args) => ({ currency: "SGD", rows: args.status === "awaiting_payment" || !args.status ? invoices : [], scanLimited: false, totalOutstandingCents: owed, truncated: false }),
    "accounting/receivables:invoiceCounts": { awaiting: invoices.length, cap: 500, creditNotes: 0, draft: 2, overdue: 1, paid: 141, unsent: 0 },
    "accounting/receivables:getInvoice": oneInvoice,
    "accounting/gettingPaid:link": null,
    "accounting/gettingPaid:remindersSent": [],
    "accounting/payables:list": (args) => ({ currency: "SGD", rows: args.status === "awaiting_payment" || !args.status ? bills : [], totalOutstandingCents: owing, truncated: false }),
    "accounting/payables:billCounts": { awaiting: bills.length, cap: 500, draft: 0, overdue: 1, paid: 196, partial: 0 },
    "accounting/billSafety:forBills": (args) => args.billIds.map((billId) => ({ bankChangedAt: null, bankConfirmed: true, billId, firstAnswer: null, firstFromSupplier: false })),
    "accounting/payables:contacts": { rows: contacts, truncated: false },
    "accounting/capture:list": (args) => ({ counts: { done: 38, reading: 0, review: DOCS.length }, rows: args.tab === "review" ? DOCS : [] }),
    "accounting/capture:address": { address: "bills-pandanlane@in.leadmighty.com", allowedSenders: [], domainConfigured: true },
    "accounting/capture:get": flourBill,
    "accounting/banking:accounts": bankAccounts,
    "accounting/banking:lines": (args) => ({ continueCursor: "end", isDone: true, page: (args.status ?? "unreconciled") === "unreconciled" ? lines : [], status: args.status ?? "unreconciled" }),
    "accounting/banking:reconciliationSummary": (args) => ({
      asAt: args.asAt ?? TODAY,
      currency: "SGD",
      differenceCents: difference,
      explainedCents: difference,
      ledgerBalanceCents: LEDGER_BANK,
      statementBalanceAsAt: "2026-12-27",
      statementBalanceCents: LEDGER_BANK + difference,
      statementBalanceSource: "import",
      truncated: false,
      unexplainedCents: 0,
      unmatchedPaymentCents: notShown,
      unmatchedPaymentCount: 3,
      unreconciledCents: unseen,
      unreconciledCount: lines.length,
    }),
    "accounting/banking:unexplainedBreakdown": { currency: "SGD", mismatchCents: 0, mismatches: [], opening: { booksCents: 9310000, gapCents: 0, inTransitCents: 0, printedCents: 9310000, statementCents: 9310000 }, otherCents: 0, setAside: [], setAsideCents: 0, startDate: "2026-12-01", truncated: false, unexplainedCents: 0, unlinked: [], unlinkedCents: 0 },
    "accounting/taxReturns:f5Summary": f5,
    "accounting/ledgerReports:profitAndLossColumns": profitAndLoss,
    "accounting/ledgerReports:balanceSheetColumns": balanceSheet,
    "accounting/ledgerReports:letterhead": { lines: ["57 Eng Hoon Street, #01-88", "Singapore 160057"], name: companyName },
  };
}
