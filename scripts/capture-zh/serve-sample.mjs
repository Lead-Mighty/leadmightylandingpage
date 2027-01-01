// Put a made-up company (samples.mjs) on the page without saving anything:
// answers from the app's server are swapped on their way in, and writes are
// dropped on their way out. Pictures the samples ask for are drawn here.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./hr.mjs";
import { sample } from "./samples.mjs";

export async function serveSample(context, name, zh) {
  const answers = sample(name, zh);
  // A function is handed what was asked and the app's own answer, when there is one.
  const answer = (q, real) => (typeof answers[q.path] === "function" ? answers[q.path](q.args, real) : answers[q.path]);

  await context.routeWebSocket(/\/sync(\?|$)/, (ws) => {
    const asked = new Map();
    const server = ws.connectToServer();
    let parts = [];
    ws.onMessage((raw) => {
      const m = JSON.parse(raw);
      if (m.type === "Mutation" || m.type === "Action") return; // never written
      if (m.type === "ModifyQuerySet") for (const q of m.modifications) if (q.type === "Add") asked.set(q.queryId, { path: q.udfPath.replace(".js:", ":"), args: q.args?.[0] ?? {} });
      server.send(raw);
    });
    server.onMessage((raw) => {
      let m = JSON.parse(raw);
      if (m.type === "TransitionChunk") {
        parts.push(m.chunk);
        if (parts.length < m.totalParts) return;
        m = JSON.parse(parts.join(""));
        parts = [];
      }
      if (m.type !== "Transition") return ws.send(raw);
      m.modifications = m.modifications.map((x) => {
        const q = asked.get(x.queryId);
        if (!q || !(q.path in answers) || x.type === "QueryRemoved") return x;
        // A made-up id is an error to the real server, and an answer here.
        return { type: "QueryUpdated", queryId: x.queryId, value: answer(q, x.type === "QueryUpdated" ? x.value : undefined), logLines: [], journal: x.journal ?? null };
      });
      ws.send(JSON.stringify(m));
    });
  });

  await context.route(/\/__sample\/faces\/([a-z-]+\.webp)$/, (route) =>
    route.fulfill({ contentType: "image/webp", body: fs.readFileSync(path.join(ROOT, "public/faces", path.basename(new URL(route.request().url()).pathname))) }),
  );
  await context.route(/\/__sample\/bill-(zh|en)\.png$/, async (route) => route.fulfill({ contentType: "image/png", body: await draw(context, supplierBill(zh), 560, 760) }));
  await context.route(/\/__sample\/poster-(zh|en)\.png$/, async (route) => route.fulfill({ contentType: "image/png", body: await draw(context, poster(zh), 1040, 460) }));
  await context.route(/\/api\/drive\/thumbnail\/node_/, async (route) => {
    const key = /node_(\w+)/.exec(route.request().url())[1];
    await route.fulfill({ contentType: "image/png", body: await draw(context, page1(key, zh), 520, 400) });
  });
}

async function draw(context, html, width, height) {
  const page = await context.browser().newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.setContent(`<style>*{box-sizing:border-box;margin:0}body{font-family:Inter,"PingFang HK",system-ui,sans-serif;width:${width}px;height:${height}px;overflow:hidden}</style>${html}`);
  const buf = await page.screenshot({ type: "png" });
  await page.close();
  return buf;
}

// A supplier's bill, as it arrives by email: what the documents inbox reads.
export const supplierBill = (zh) => {
  const T = (en, cn) => (zh ? cn : en);
  const rows = [
    [T("Bread flour, 25 kg", "高筋麵粉 25 公斤"), "60", "38.00", "2,280.00"],
    [T("Wholemeal flour, 25 kg", "全麥麵粉 25 公斤"), "20", "42.00", "840.00"],
    [T("Rye flour, 10 kg", "黑麥麵粉 10 公斤"), "12", "32.00", "384.00"],
    [T("Delivery", "送貨"), "1", "96.00", "96.00"],
  ];
  const td = "padding:9px 8px;border-bottom:1px solid #e5e7eb";
  return `<div style="background:#fff;min-height:100%;padding:38px 40px;color:#1f2933;font-size:13px">
  <div style="display:flex;justify-content:space-between;align-items:flex-start">
    <div data-m="supplier"><div style="font-size:21px;font-weight:700;color:#8a5a12">Golden Wheat ${T("Flour Mills", "麵粉廠")}</div><div style="color:#667;margin-top:5px;line-height:1.5">21 Senoko Drive, Singapore 758210<br>GST Reg. No. 200412345K</div></div>
    <div style="text-align:right"><div style="font-size:20px;font-weight:700;letter-spacing:.04em">${T("TAX INVOICE", "稅務發票")}</div><div data-m="number" style="color:#667;margin-top:5px;line-height:1.5">${T("No.", "編號")} GW-88214<br>${T("Date", "日期")} 18/12/2026<br>${T("Due", "到期")} 17/01/2027</div></div>
  </div>
  <div style="margin-top:26px;color:#667">${T("Bill to", "客戶")}</div><div style="font-weight:600;margin-top:3px">Pandan Lane Bakery Pte Ltd</div>
  <table style="width:100%;border-collapse:collapse;margin-top:22px"><tr style="background:#f6f1e7;font-weight:600"><td style="${td}">${T("Description", "項目")}</td><td style="${td};text-align:right">${T("Qty", "數量")}</td><td style="${td};text-align:right">${T("Unit", "單價")}</td><td style="${td};text-align:right">${T("Amount", "金額")}</td></tr>
  ${rows.map((r, n) => `<tr data-m="line${n}">${r.map((c, i) => `<td style="${td};text-align:${i ? "right" : "left"}">${c}</td>`).join("")}</tr>`).join("")}</table>
  <div style="margin:18px 0 0 auto;width:230px;line-height:2">
    <div style="display:flex;justify-content:space-between"><span>${T("Subtotal", "小計")}</span><span>3,600.00</span></div>
    <div style="display:flex;justify-content:space-between"><span>GST 9%</span><span>324.00</span></div>
    <div data-m="total" style="display:flex;justify-content:space-between;font-weight:700;font-size:15px;border-top:1.5px solid #1f2933"><span>${T("Total SGD", "總計 SGD")}</span><span>3,924.00</span></div>
  </div>
  <div style="margin-top:34px;color:#667;line-height:1.6">${T("Payment within 30 days to DBS 072-904518-2.", "請於 30 天內付款至 DBS 072-904518-2。")}</div></div>`;
};

const poster = (zh) => `<div style="height:100%;background:#0f3d33;color:#fdf6e3;padding:52px 60px;position:relative;overflow:hidden">
  <div style="font-size:21px;color:#f2b84b;font-weight:600">${zh ? "12 月 31 日，星期四" : "Thursday, 31 December"}</div>
  <div style="font-size:${zh ? 78 : 74}px;font-weight:700;line-height:1.05;margin-top:16px;max-width:560px;letter-spacing:-.02em">${zh ? "年終<br>公司午餐" : "Year-end<br>team lunch"}</div>
  <div style="font-size:23px;margin-top:26px;opacity:.85">${zh ? "中午 12 時半，總部 2 樓" : "12.30pm, HQ level 2"}</div>
  <svg viewBox="0 0 400 400" style="position:absolute;right:20px;top:20px;width:430px">
    <circle cx="200" cy="200" r="176" fill="#f2b84b"/><circle cx="200" cy="200" r="138" fill="#fdf6e3"/><circle cx="200" cy="200" r="112" fill="#e9dfc4"/>
    <path d="M120 214a80 80 0 0 1 160 0z" fill="#fff"/><circle cx="246" cy="236" r="26" fill="#d9573f"/><circle cx="150" cy="240" r="20" fill="#3f8f5d"/><circle cx="184" cy="252" r="17" fill="#3f8f5d"/><path d="M198 236h30v26h-30z" rx="6" fill="#e58a2f"/>
    <path d="M330 46 214 330M352 58 236 340" stroke="#7a3d1d" stroke-width="9" stroke-linecap="round"/>
  </svg></div>`;

const lines = (n, w = [100, 96, 98, 72]) => Array.from({ length: n }, (_, i) => `<div style="height:7px;border-radius:4px;background:#dfe3e8;margin-top:11px;width:${w[i % w.length]}%"></div>`).join("");
function page1(key, zh) {
  const sheet = (inner) => `<div style="background:#fff;height:100%;padding:34px 46px;color:#1f2933">${inner}</div>`;
  if (key === "handbook") return sheet(`<div style="font-size:12px;color:#0b6b50;font-weight:600">2027</div><div style="font-size:30px;font-weight:700;margin-top:6px">${zh ? "員工手冊" : "Employee handbook"}</div>${lines(4)}<div style="font-size:17px;font-weight:600;margin-top:28px">${zh ? "1. 工作時間" : "1. Working hours"}</div>${lines(4)}<div style="font-size:17px;font-weight:600;margin-top:26px">${zh ? "2. 假期" : "2. Leave"}</div>${lines(4)}`);
  if (key === "lease") return sheet(`<div style="text-align:center;font-size:22px;font-weight:700">${zh ? "租約" : "TENANCY AGREEMENT"}</div><div style="text-align:center;font-size:12px;color:#667;margin-top:6px">${zh ? "烏節店" : "Orchard store"}</div>${lines(12)}<div style="display:flex;gap:60px;margin-top:40px"><div style="border-top:1.5px solid #333;width:150px"></div><div style="border-top:1.5px solid #333;width:150px"></div></div>`);
  if (key === "opening") return `<div style="background:#1d3b8b;height:100%;color:#fff;padding:120px 48px"><div style="font-size:38px;font-weight:700;line-height:1.15">${zh ? "新店開張計劃" : "Store opening plan"}</div><div style="margin-top:14px;font-size:16px;opacity:.8">${zh ? "2027 年第一季" : "First quarter, 2027"}</div></div>`;
  // The sheet
  const head = zh ? ["門市", "目標", "銷售", "差額"] : ["Store", "Target", "Sales", "Gap"];
  const rows = (zh ? ["烏節店", "淡濱尼店", "吉隆坡", "網店", "總計"] : ["Orchard", "Tampines", "Kuala Lumpur", "Online", "Total"]).map((n, i) => [n, ["120,000", "90,000", "60,000", "40,000", "310,000"][i], ["128,400", "91,250", "57,900", "46,300", "323,850"][i], ["+8,400", "+1,250", "-2,100", "+6,300", "+13,850"][i]]);
  const cell = (v, i, b) => `<div style="flex:${i ? 1 : 1.5};padding:11px 12px;border-right:1px solid #e3e7eb;text-align:${i ? "right" : "left"};font-weight:${b ? 700 : 400};color:${/^-/.test(v) ? "#c0392b" : "#1f2933"}">${v}</div>`;
  const row = (r, b, bg = "#fff") => `<div style="display:flex;border-bottom:1px solid #e3e7eb;background:${bg}">${r.map((v, i) => cell(v, i, b)).join("")}</div>`;
  return `<div style="background:#fff;height:100%;font-size:15px">${row(head, true, "#e6f4ec")}${rows.map((r, i) => row(r, i === 4)).join("")}${row(["", "", "", ""]) .repeat(4)}</div>`;
}
