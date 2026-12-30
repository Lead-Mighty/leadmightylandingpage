import type { Dictionary } from "../core";

export const SECTIONS: Dictionary = {
  /* ── contact-section.tsx: the form, and the WhatsApp message it types ── */
  "Tell us about your business": "介紹一下你的業務",
  "We'll reply within one working day with a quote.": "我們會在一個工作天內回覆報價。",
  "Get started": "立即開始",
  "Try Lead Mighty free for {days} days, for up to {seats} people. We reply within a working day.":
    "免費試用領先 {days} 天，最多 {seats} 人。我們會在一個工作天內回覆。",
  "Message us on WhatsApp": "透過 WhatsApp 發訊息給我們",
  "Set up within {days} working days": "{days} 個工作天內完成設定",
  "Bring your staff list, AI maps it in": "提供員工名單，AI 自動對應匯入",
  "Two colleagues smiling over a laptop in a bright office": "兩位同事在明亮的辦公室裏對着手提電腦微笑",
  "Chat with us on WhatsApp": "在 WhatsApp 與我們聯絡",
  "Or fill in a short form first": "或先填寫簡短表格",
  "Your message is ready in WhatsApp": "訊息已在 WhatsApp 準備好",
  "Press send there, and we'll reply within one working day.": "在 WhatsApp 按下發送，我們會在一個工作天內回覆。",
  "Open WhatsApp again": "再次開啟 WhatsApp",
  "Start over": "重新填寫",
  Name: "姓名",
  "Enter your name.": "請輸入你的姓名。",
  Company: "公司",
  "(optional)": "（選填）",
  "How many people?": "有多少位員工？",
  "Start with": "先使用",
  "More than one product": "多於一個產品",
  Enterprise: "企業版",
  "How do you run HR today?": "你們現時如何管理人事？",
  "What you sell, and what the site should do: a menu, opening hours, a way to order.":
    "你賣甚麼，以及網站需要做到甚麼：例如餐牌、營業時間、網上訂購。",
  "We're 40 people, running leave and claims on spreadsheets and payroll through our accountant.":
    "我們有 40 人，假期和報銷用電子表格處理，薪酬則交由會計師計算。",
  "Send on WhatsApp": "透過 WhatsApp 發送",
  "Opens WhatsApp with your details typed in. By sending you agree to our {link}.":
    "將開啟 WhatsApp，並已填好你的資料。發送即表示你同意我們的{link}。",
  "privacy policy": "私隱政策",
  // The WhatsApp message: a greeting, then a *bold* label per field.
  "Hi Lead Mighty, I'd like to get started.": "你好，領先團隊，我想開始使用你們的系統。",
  "*{label}:* {value}": "*{label}：* {value}",
  "About my business": "關於我的業務",
  "How we run HR today": "我們現時的人事管理方式",

  /* ── websites-section.tsx ── */
  Websites: "網站",
  "Made for your business, not from a template": "為你的業務度身訂造，不套用模板",
  "We design and build your site, put it online, register the domain name and keep it running. When your menu, prices or opening hours change, send us a message and we update it.":
    "我們為你設計及建立網站、將網站上線、註冊域名，並負責日常運作。餐牌、價格或營業時間有變，只需給我們發個訊息，我們便會更新。",
  // "from $560 a year, all included": three pieces, styled apart.
  from: "每年",
  "a year, all included": "起，費用全包",
  "Get a quote": "索取報價",
  "Ask on WhatsApp": "WhatsApp 查詢",

  /* ── suite-tabs.tsx ── */
  "The rest of your business, on the same system": "業務其他環節，同一個系統處理",
  "Every product runs on one integrated system, and your data syncs between them automatically.":
    "所有產品都在同一個整合系統上運作，數據會在產品之間自動同步。",
  Products: "產品",
  // A tab's price: "$29 per agent, per month" → "每位客服人員每月 $29".
  "{price} {unit}": "{unit} {price}",
  "{label}:": "{label}：",
  "{unit}. {note}": "{unit}。{note}",
  "Try {product} free": "免費試用{product}",
  "See everything in {product}": "查看{product}的全部功能",
  "A bank statement with every line matched to the books, ready to reconcile": "銀行月結單每一行都已與賬目配對，可以進行對賬",

  /* ── video-button.tsx (the film itself stays English) ── */
  "Watch video": "觀看影片",
  "Close video": "關閉影片",
  "Turn sound on": "開啟聲音",

  /* ── quote.tsx: the steppers (pricing-section translates the label) ── */
  "Fewer {label}": "減少{label}",
  "More {label}": "增加{label}",

  /* ── swipe-row.tsx: its label, in the English ai-strip passes ── */
  "Show {n} of {count}": "顯示第 {n} 項，共 {count} 項",
  "AI features": "AI 功能",

  /* ── support-section.tsx, and the page's head (_pages/support.tsx) ── */
  "Support | Lead Mighty": "支援 | 領先",
  "Lead Mighty support": "領先支援",
  "Get help with Lead Mighty HRMS, Accounting, Help Desk or Business: who to email, how to reach us on WhatsApp, and video guides for common tasks.":
    "使用領先 HRMS、會計、客服中心或商務時需要協助？這裡列出電郵、WhatsApp 聯絡方式，以及常用功能的教學影片。",
  "How can we help?": "有甚麼可以幫到你？",
  "Find the line that fits, and where to take it.": "找出符合你情況的一項，便知道該聯絡誰。",
  "You can't sign in, or something isn't working": "無法登入，或系統出現問題",
  "Tell us what you were doing, with a screenshot if you can. Someone who works on the product replies within one business day.":
    "請告訴我們你當時正在做甚麼，如可以請附上截圖。負責產品的同事會在一個工作天內回覆。",
  "It's about your own leave, payslip or claim": "關於你自己的假期、糧單或報銷",
  "Your company keeps those records, so its HR team can check and correct them.": "這些記錄由你的公司管理，公司的人力資源團隊可以查核及更正。",
  "Ask your HR team": "請向公司的人力資源團隊查詢",
  "You want to see how something is done": "想看看某項功能如何使用",
  "Short videos for employees, managers and HR, one task each.": "為員工、主管及人力資源人員而設的短片，每條講解一項工作（英語旁白）。",
  "You're setting up, or moving from another system": "正在設定系統，或從其他系統轉用",
  "Tell us what you use today and how many people you have.": "告訴我們你現時使用甚麼系統，以及公司有多少人。",
  "You've found a security problem": "發現保安漏洞",
  "Send us the steps to reproduce it, and give us reasonable time to fix it before you share it.": "請把重現問題的步驟傳送給我們，並在公開之前給我們合理時間修正。",
  "You have a question about your personal data": "對你的個人資料有疑問",
  "Including how to see it, correct it or have it deleted.": "包括如何查閱、更正或刪除個人資料。",
  "Quick answers": "快速解答",
  "Prices are on the {pricing} card, and how we protect your data is on the {security} page.": "價錢請看{pricing}，我們如何保護你的資料請看{security}（英文）。",
  pricing: "價格一覽",
  security: "保安頁面",
};
