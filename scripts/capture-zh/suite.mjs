// The stories of Accounting and Help Desk: taken in English and in Chinese by
// the same specs, on the made-up bakery of samples-books.mjs and
// samples-desk.mjs. The scenes that show them are in
// app/_components/suite-stories.ts.
import { WIDGET_KEY } from "./samples-desk.mjs";

// A list card's rows sit against each other.
const ROWS = 'main [data-slot="card"].divide-y{gap:0!important}';
// These pages begin with their heading: leave it room under the hidden bars.
const TOP = "main{padding-top:1.5rem!important}";

// What the app itself still prints in English on these screens, in Chinese.
const BOOKS_ZH = {
  say: {
    "Last 45 days": "最近 45 天", "awaiting payment": "待付款", "Entered by hand": "手動輸入", "Payment request": "付款申請",
    "Invoice number": "發票編號", Invoice: "發票", number: "編號", due: "到期", "Due date": "到期日", Reference: "參考編號", "Bill to": "客戶", Description: "項目", Qty: "數量", "Unit price": "單價", Amount: "金額",
  },
  phrases: [
    [/^Every source last checked today at (\S+)\.$/, "所有來源已於今天 $1 檢查。"],
    [/^(\S+) due (\S+)$/, "$1，$2 到期"],
    [/^As the statement printed it, to (\S+)$/, "按結單所示，截至 $1"],
    [/^Posted to (\d+) up to (\S+)$/, "已過賬至 $1，截至 $2"],
    [/^(\d+) statement lines the ledger hasn't seen$/, "$1 筆結單交易尚未入賬"],
    [/^(\d+) payments the statement hasn't shown$/, "$1 筆付款尚未在結單出現"],
  ],
};

// A ticket keeps its customer panel: the page's own side panel, on the right.
const SIDE = 'main aside{display:flex!important}main div[class*="100dvh-1"]{height:calc(100dvh - 1.25rem)!important}';
// The reply AI drafts, as it lands in the box for the agent to edit and send.
const DRAFT_EN =
  "Hi Mei Ling,\n\nI'm sorry, the seeded rye is sold out for Saturday. We do have wholemeal sourdough that morning. Shall I add one to order PL-10482 for you?\n\nDave\nPandan Lane Bakery";
const DRAFT_ZH = "Mei Ling 你好，\n\n很抱歉，星期六的雜穀黑麥麵包已售罄。當天早上仍有全麥酸種麵包，要幫你加一個到訂單 PL-10482 嗎？\n\nDave\n班蘭里麵包店";
// Scroll a ticket's messages back to the first one.
const TO_TOP =
  "(() => { let e = [...document.querySelectorAll('main *')].find((n) => n.scrollHeight > n.clientHeight + 40 && getComputedStyle(n).overflowY !== 'visible' && n.textContent.includes('PL-10482')); for (;;) { const inner = e && [...e.children].find((c) => c.scrollHeight > c.clientHeight + 40 && getComputedStyle(c).overflowY !== 'visible' && c.textContent.includes('PL-10482')); if (!inner) break; e = inner; } if (e) e.scrollTop = 0; })()";

export const suite = (zh) => [
  /* ── Accounting ──────────────────────────────────────────────────── */
  {
    key: "acc-dashboard",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting",
    css: TOP,
    marks: { cash: { text: "Cash in bank" }, moves: { text: "When money moves" }, needs: { text: "Needs you" }, gst: { text: "GST to pay" } },
  },
  {
    key: "acc-invoice-list",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/invoices",
    css: TOP,
    marks: { row: { text: "INV-000151" }, late: { text: "INV-000143" }, sent: { text: "Sent", exact: true, nth: 1 } },
    next: [{ key: "acc-invoice", tap: "row", marks: { stands: { text: "Where it stands" }, paid: { text: "Getting paid" }, receipt: { role: ["button", "Record a receipt"] }, send: { role: ["button", "Send again"] } } }],
  },
  {
    key: "acc-sales",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/sales",
    css: TOP,
    marks: { overdue: { text: "Overdue · 1" }, coming: { text: "Money coming in" }, top: { text: "Customers owing the most" }, quotes: { text: "1 accepted, not invoiced" } },
  },
  {
    key: "acc-inbox-empty",
    device: "laptop",
    sample: "books-empty",
    ...BOOKS_ZH,
    path: "/accounting/inbox",
    css: TOP,
    marks: { upload: { role: ["button", "Upload files"] }, address: { text: "Forward bills to" } },
  },
  {
    key: "acc-inbox",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/inbox",
    css: TOP,
    marks: {
      ready: { text: "Ready", exact: true },
      duplicate: { text: "Possible duplicate" },
      supplier: { css: "main button[role=combobox]", nth: 0 },
      reference: { css: "main input[value='GW-88214']" },
      date: { css: "main button:has(svg[class*='calendar'])", nth: 0 },
      due: { css: "main button:has(svg[class*='calendar'])", nth: 1 },
      line0: { css: zh ? "main input[value^='高筋']" : "main input[value^='Bread flour']" },
      line1: { css: zh ? "main input[value^='全麥']" : "main input[value^='Wholemeal']" },
      account: { css: "main button[role=combobox]", nth: 2 },
    },
  },
  {
    key: "acc-bills",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/payables",
    css: TOP + ROWS,
    marks: { payroll: { text: "CPF Board" }, overdue: { text: "Of that, overdue" }, pay: { role: ["button", "Record payment"] }, read: { text: zh ? "Golden Wheat 麵粉廠" : "Golden Wheat Flour Mills" } },
  },
  {
    key: "acc-bank",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/banking?tab=reconcile",
    css: TOP,
    steps: [{ scrollTo: { text: "Statement closing balance" } }, { scrollBy: [null, 150] }],
    marks: { tie: { text: "The figures tie" }, line: { text: "FAST PAYMENT VERDANT CAFE GROUP" }, match: { text: "PAY-000231", nth: 0 } },
  },
  {
    key: "acc-gst-f5",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/tax",
    css: TOP,
    // Past the page's own reminder to read the figures against the form.
    steps: [{ scrollBy: [null, 340] }],
    marks: { check: { text: "Cross-check passed." }, output: { text: zh ? "應繳銷項稅" : "Output tax due" }, net: { text: zh ? "應向 IRAS 繳付或申索的 GST 淨額" : "Net GST to be paid to / claimed from IRAS" }, yourself: { text: "Type these yourself" } },
  },
  {
    key: "acc-review",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/review",
    css: TOP,
    marks: { run: { text: zh ? "2026 年 12 月薪資" : "December 2026 pay run" }, open: { css: `main tr:has-text('${zh ? "2026 年 12 月薪資" : "December 2026 pay run"}') button:has(svg.tabler-icon-chevron-right)`, nth: 0 }, settled: { text: "38 of the last 40 posted unchanged." } },
    next: [{ key: "acc-review-open", tap: "open", marks: { wages: { text: zh ? "薪金及工資" : "Salaries and wages" }, cpf: { text: zh ? "應付公積金 (CPF)" : "CPF payable" }, post: { role: ["button", "Post"], nth: 0 } } }],
  },
  {
    key: "acc-pnl",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/reports/profit-and-loss",
    marks: { net: { text: "NET PROFIT" }, compare: { text: "No comparison" }, multi: { text: "Multi-period" }, email: { role: ["button", "Schedule email"] }, export: { role: ["button", "Export"] } },
  },
  {
    key: "acc-balance",
    device: "laptop",
    sample: "books",
    ...BOOKS_ZH,
    path: "/accounting/reports/balance-sheet",
    steps: [{ scrollBy: [null, 100] }],
    marks: { equity: { text: "TOTAL EQUITY" }, receivable: { text: "1100", exact: true }, asAt: { text: "As at" } },
  },

  /* ── Help Desk ───────────────────────────────────────────────────── */
  {
    key: "desk-ticket",
    device: "laptop",
    sample: "desk",
    path: "/desk/inbox/conv_2487?view=all",
    css: SIDE,
    marks: { draft: { role: ["button", "Draft"] }, note: { text: "Internal", nth: 0 }, due: { text: "Due in 1.3h", nth: 0 }, live: { text: "Live", exact: true }, urgent: { text: "Urgent", nth: 0 }, waiting: { text: /callers waiting/ }, others: { text: /Other tickets/ }, sla: { text: "Service level" } },
    next: [
      {
        key: "desk-draft",
        steps: [{ fill: [{ css: "main textarea" }, zh ? DRAFT_ZH : DRAFT_EN] }],
        marks: { reply: { css: "main textarea" }, macros: { role: ["button", "Macros"] } },
      },
    ],
  },
  {
    key: "desk-catchup",
    device: "laptop",
    sample: "desk",
    path: "/desk/inbox/conv_2487?view=all",
    css: SIDE,
    steps: [{ eval: TO_TOP }],
    marks: { summary: { text: zh ? /Mei Ling 將訂單/ : /Mei Ling moved the pickup/ }, steps: { text: zh ? "建議改訂全麥酸種麵包" : "Offer the wholemeal sourdough instead" }, first: { text: /PL-10482/, nth: 1 } },
  },
  {
    key: "desk-call",
    device: "laptop",
    sample: "desk",
    path: "/desk/inbox/conv_2485?view=all",
    css: SIDE,
    marks: { recording: { text: "Call recording · Serena Wong" }, summary: { text: zh ? /通話摘要/ : /Call summary/ }, internal: { text: "Internal", nth: 0 } },
  },
  {
    key: "desk-today",
    device: "laptop",
    sample: "desk",
    path: "/desk/home",
    css: TOP,
    marks: { needs: { text: "Needs you" }, next: { text: "Up next" }, take: { role: ["button", "Take"] }, solved: { text: "Solved this week" } },
  },
  {
    key: "desk-live",
    device: "laptop",
    sample: "desk",
    path: "/desk/live",
    css: TOP,
    marks: { answer: { role: ["button", "Answer"] }, listen: { role: ["button", "Listen"] }, whisper: { role: ["button", "Whisper"] }, back: { text: "Asked us to call back" }, team: { text: "Team", exact: true } },
  },
  {
    key: "desk-chat-phone",
    device: "phone",
    sample: "desk",
    path: `/chat/${WIDGET_KEY}?origin=http://localhost:3000`,
    storage: { [`lm-desk-chat:${WIDGET_KEY}`]: "sample" },
    marks: { ai: { text: zh ? /我們的班蘭戚風蛋糕沒有果仁/ : /Our pandan chiffon has no nuts/ }, human: { text: zh ? /我是 Marcus/ : /Marcus here/ }, call: { text: "Call us now" } },
  },
  {
    key: "desk-contact-phone",
    device: "phone",
    sample: "desk",
    path: "/c/pandan-lane",
    marks: { call: { text: "Call us now" }, chat: { text: "Chat with us" }, whatsapp: { text: "WhatsApp", exact: true }, answers: { text: "Quick answers" } },
  },
  {
    key: "desk-help",
    device: "phone",
    sample: "desk",
    path: "/help/pandan-lane",
    marks: { search: { placeholder: "Search for answers" }, section: { text: zh ? "送貨" : "Delivery", exact: true } },
  },
  {
    key: "desk-sla-targets",
    device: "laptop",
    sample: "desk",
    path: "/desk/settings/sla",
    css: TOP,
    steps: [{ scrollBy: [null, 120] }],
    marks: { urgent: { text: "Urgent", exact: true }, hours: { text: "Count time during" }, survey: { text: "Satisfaction survey", exact: true }, policies: { text: "Policies for some tickets" } },
  },
  {
    key: "desk-reports",
    device: "laptop",
    sample: "desk",
    path: "/desk/reports",
    css: TOP,
    marks: { target: { text: "Replies on target" }, perDay: { text: "Tickets per day" }, channel: { text: "By channel" }, touch: { text: "Solved in one touch" } },
  },
];
