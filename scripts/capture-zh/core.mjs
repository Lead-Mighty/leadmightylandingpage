// The stories of the functions every package includes, and of the roster:
// taken in English and in Chinese by the same specs, on the made-up company
// of samples.mjs. `zh` is only for things found by the sample's own text.
// The scenes that show them are in app/_components/function-stories.ts.

// The chart's box fills the window under the app's bars; those are hidden here.
const CHART = 'main div[class*="34rem"]{height:calc(100dvh - 8rem)!important}';
// The chart filling the window, as its own full-screen button makes it.
const FULL =
  'main div[class*="34rem"]{position:fixed!important;inset:0;width:100vw!important;height:100dvh!important;margin:0!important;border:0!important;border-radius:0!important;z-index:9;background:var(--background)}';
// A list card's rows sit against each other.
const ROWS = 'main [data-slot="card"].divide-y{gap:0!important}';
// The section's own row of links, on a phone.
const NO_LINKS = "main div:has(> nav.lm-scroll-x){display:none!important}";

// What the app itself still prints in English on these screens, in Chinese.
const CHART_ZH = {
  say: { Malaysia: "馬來西亞", country: "個國家", 品牌: "讓" },
  phrases: [
    [/在其整行中/, "向其彙報，分佈在"],
    [/不在這一行中/, "人不在此線"],
    [/在此行中/, "在此線"],
  ],
};
const EQUIPMENT_ZH = {
  say: {
    "作為...發給您": "發出時狀況：",
    "All offices": "所有辦公室", Overview: "總覽", Stock: "存貨", Repairs: "維修", "Stock-takes": "盤點", Issued: "已發出", "In store": "在倉", "In repair": "維修中", Retired: "已停用",
    New: "全新", Good: "良好", Fair: "一般", Service: "保養", Back: "已送回", org: "公司", "· out: Good": "· 發出時：良好", "· out: New": "· 發出時：全新", "· back: Good": "· 歸還時：良好",
  },
  phrases: [
    [/^You're holding (\d+) items?\.$/, "你持有 $1 件公司物品。"],
    [/needed by (\S+)/, "需於 $1 前"],
    [/^(\d+) months$/, "$1 個月"],
    [/^(\d+) tracked · cost (.*)$/, "登記 $1 件 · 成本 $2"],
    [/^([\d,]+) units across (\d+) lines$/, "$2 個品項，共 $1 件"],
    [/^(\d+) still in the fleet$/, "$1 件仍在使用"],
    [/^across (\d+) countries$/, "遍及 $1 個國家"],
    [/^(\d+) overdue$/, "$1 件逾期"],
  ],
};
const NEWS_ZH = {
  say: {
    Countries: "國家", Offices: "辦公室", Departments: "部門", "Search offices…": "搜尋辦公室…", 分享物件: "分享對象",
    Su: "日", Mo: "一", Tu: "二", We: "三", Th: "四", Fr: "五", Sa: "六", DEC: "12月", Dec: "12月",
  },
  phrases: [
    [/^(\d+) Dec (\d{4})$/, "$2年12月$1日"],
    [/^(\d+) days ago$/, "$1 天前"],
    [/^(\d+) minutes ago$/, "$1 分鐘前"],
    [/\+(\d+) more/, "及另外 $1 人"],
  ],
};

export const core = (zh) => [
  /* Employee management: the org chart */
  {
    ...CHART_ZH,
    key: "org-countries",
    device: "laptop",
    sample: "org-countries",
    path: "/hr-space/org-chart",
    css: FULL,
    steps: [{ click: { css: "button:has(.tabler-icon-focus-centered)" }, settle: 1500 }],
    marks: { trace: { css: "[title=\"Trace Hafiz Rahman's line\"]" } },
    next: [{ key: "org-traced", tap: "trace", marks: { lane: { text: "3/3" }, line: { css: "main div:has(> button:text-is('Show everyone')) > span" } } }],
  },
  {
    ...CHART_ZH,
    key: "org-chart",
    device: "laptop",
    sample: "org",
    path: "/hr-space/org-chart",
    css: CHART,
    storage: { "org-chart:density": "compact" },
    marks: { card: { text: "Marcus Lim" } },
    next: [
      {
        key: "org-move",
        steps: [{ drag: [{ text: "Marcus Lim" }, { text: "Kevin Teo" }] }],
        marks: { confirm: { css: "main div.bg-popover:has(button:text-is('Confirm'))" }, vacant: { text: "VACANT" }, export: { role: ["button", "Export"] } },
      },
    ],
  },
  { key: "org-phone", device: "phone", sample: "org", path: "/team/org-chart", css: `${NO_LINKS}main div[class*="34rem"]{height:calc(100dvh - 2rem)!important}`, storage: { "org-chart:density": "outline" }, marks: {} },

  /* Rostering */
  {
    key: "roster-week",
    device: "laptop",
    sample: "roster",
    path: "/hr-space/staff-roster",
    marks: { publish: { role: ["button", "Publish"] }, short: { text: "3 of 4, 1 short" }, leave: { text: "On leave" }, pay: { text: "Pay for hourly staff" } },
    next: [{ key: "roster-publish", tap: "publish", marks: { gaps: { text: "Worth a look first" }, only: { text: "Only they are notified" }, send: { role: ["button", "Publish and notify"] } } }],
  },
  {
    key: "roster-day",
    device: "laptop",
    sample: "roster",
    path: "/hr-space/staff-roster",
    steps: [{ click: { css: "[aria-label*='Sat']" } }],
    marks: { busy: { text: "0", exact: true, nth: 3 }, short: { text: "5 of 6, 1 short" }, draft: { text: "13:00–21:00", nth: 1 } },
  },
  {
    key: "roster-phone",
    device: "phone",
    sample: "my-roster",
    path: "/my-roster",
    marks: { shift: { text: "13:00–21:00", nth: 0 }, note: { text: zh ? "年終盤點" : "Year-end stock count" }, total: { text: "Total hours" } },
  },

  /* Assets and inventory */
  { ...EQUIPMENT_ZH, key: "inv-phone", device: "phone", sample: "equipment", path: "/my-equipment", css: ROWS, marks: { have: { role: ["button", "I have this"] } } },
  {
    ...EQUIPMENT_ZH,
    key: "inv-phone-ok",
    device: "phone",
    sample: "equipment-confirmed",
    path: "/my-equipment",
    css: ROWS,
    marks: { confirmed: { text: "Confirmed", nth: 0 }, request: { role: ["button", "Request equipment"] }, approved: { text: "Approved", exact: true } },
  },
  {
    ...EQUIPMENT_ZH,
    key: "inv-register",
    device: "laptop",
    sample: "inventory",
    path: "/hr-space/inventory/o/all?tab=assets",
    css: ROWS,
    marks: { row: { text: "MacBook Air 13" } },
  },
  {
    ...EQUIPMENT_ZH,
    key: "inv-asset",
    device: "laptop",
    sample: "inventory",
    path: "/hr-space/inventory/assets/asset_LM-1042",
    css: ROWS,
    marks: { label: { css: ".asset-label" }, worth: { text: "Book value today" }, custody: { text: "Custody history" }, repairs: { text: "Repairs & servicing" } },
  },
  {
    ...EQUIPMENT_ZH,
    key: "inv-home",
    device: "laptop",
    sample: "inventory",
    path: "/hr-space/inventory",
    marks: { total: { text: /118,310\.00/ }, attention: { text: "Needs attention" }, offices: { text: "Value by office" } },
  },

  /* Company Drive */
  {
    key: "drive-home",
    device: "laptop",
    sample: "drive",
    path: "/drive",
    marks: { folder: { text: zh ? "門市營運" : "Store operations" } },
    next: [
      {
        key: "drive-share",
        steps: [{ menu: { text: zh ? "門市營運" : "Store operations" } }, { click: { role: ["menuitem", "Share", true] } }],
        marks: { who: { css: "[role=dialog] div.inline-flex:has(button:text-is('Department'))" }, access: { css: "[role=dialog] [role=combobox]", nth: 2 } },
      },
    ],
  },
  {
    key: "drive-list",
    device: "laptop",
    sample: "drive",
    path: "/drive",
    steps: [{ click: { css: "[aria-label='List view']" } }],
    marks: { file: { text: zh ? "員工手冊 2027.docx" : "Employee handbook 2027.docx" } },
    next: [
      {
        key: "drive-versions",
        steps: [{ menu: { text: zh ? "員工手冊 2027.docx" : "Employee handbook 2027.docx" } }, { click: { role: ["menuitem", "Version history"] } }],
        marks: { by: { text: "Farah Osman · 479 KB" }, restore: { role: ["button", "Restore"], nth: 1 } },
      },
    ],
  },
  { key: "drive-phone", device: "phone", sample: "drive", path: "/drive", marks: {} },

  /* Company news */
  {
    ...NEWS_ZH,
    key: "news-phone",
    device: "phone",
    sample: "news",
    path: "/news",
    marks: { pinned: { css: "main .tabler-icon-pin" }, event: { css: "main div.bg-primary\\/10:has(> span.font-bold)" }, office: { css: "main [data-slot=badge]" } },
  },
  {
    ...NEWS_ZH,
    key: "news-feed",
    device: "laptop",
    sample: "news",
    path: "/news",
    css: "main aside{display:flex!important}",
    steps: [{ click: { css: "main aside button:text-is('31')" } }],
    marks: { compose: { css: "main button.rounded-full" } },
    next: [
      {
        key: "news-post",
        steps: [
          { click: { css: "main button.rounded-full" } },
          { click: { text: "Everyone in the organisation" } },
          { click: { role: ["button", "Offices"] } },
          { click: { text: zh ? "烏節店" : "Orchard store", within: "[role=dialog]" } },
          { fill: [{ placeholder: "What's the announcement?" }, zh ? "星期四晚年終盤點" : "Year-end stock count on Thursday night"] },
          { fill: [{ css: "[role=dialog] [contenteditable=true]" }, zh ? "12 月 31 日晚班同事會留到晚上 10 時半盤點，宵夜由公司請客。" : "The closing shift stays until 10.30pm on 31 December to count stock. Supper is on us."] },
        ],
        marks: { axes: { role: ["button", "Countries"] }, reach: { text: "6 people will see this" } },
      },
    ],
  },
];
