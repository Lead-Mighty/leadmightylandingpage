import type { Dictionary } from "../core";

export const EXPLORER: Dictionary = {
  // module-explorer.tsx: the HRMS section and its function pop-ups
  "The HRMS home page: the week's timesheet, projects, tasks, leave and claims at a glance, beside a team calendar":
    "HRMS 主頁：本週工時表、項目、任務、假期及報銷一目了然，旁邊是團隊日曆",
  "AI-powered HR management system": "AI 驅動的人力資源管理系統",
  "Leave, claims, payroll and attendance in one place, with an AI that fills in the forms.":
    "假期、報銷、薪酬及考勤集中一處，更有 AI 為你填寫表格。",
  "HRMS functions": "HRMS 功能",
  "Open a function to see its screens and what it includes.": "打開任何一項功能，即可查看它的畫面及包括的內容。",
  "Previous: {name}": "上一項：{name}",
  "Next: {name}": "下一項：{name}",
  Close: "關閉",
  "What {name} includes": "{name}包括的內容",
  "What it includes": "包括的內容",
  "Get started": "立即開始",
  "More on {name}": "進一步了解{name}",

  // module-explorer.tsx and shot-pair.tsx: whose screen it is
  Admin: "管理員",
  Employee: "員工",

  // function-story.tsx: the drawn phone and laptop around each story
  "{title}, on the phone": "{title}（手機版）",
  Replay: "重播",
  Recents: "最近項目",
  "AI reading": "AI 讀取中",

  // function-stories.ts: whose screen each scene is
  HR: "HR",
  Manager: "經理",
  Finance: "財務",
  Team: "團隊",
  Everyone: "所有人",
  "HR and managers": "HR 及經理",
  "Managers and HR": "經理及 HR",

  // function-stories.ts: employee management
  "Start from your old spreadsheet: AI maps every column": "由舊有的電子表格開始：AI 自動對應每一欄",
  "Map with AI": "用 AI 對應",
  "Your own column names, in any order": "沿用你的欄位名稱，順序不拘",
  "Dates read the way your file writes them": "按檔案原有的格式讀取日期",
  "Every record in one grid": "所有記錄盡在一個表格",
  "Filter any column, edit any cell": "篩選任何一欄、編輯任何儲存格",
  "Export any view to Excel": "任何檢視都可匯出至 Excel",
  "Each person's own record, on their phone": "每位員工的個人記錄，就在手機上",
  "They keep their own details up to date": "員工自行更新個人資料",
  "Documents, pay and family in one place": "文件、薪酬及家庭資料集中一處",

  // function-stories.ts: leave
  "Apply for leave in a few taps": "輕按幾下即可申請假期",
  "Apply for leave": "申請假期",
  "Weekends and public holidays left out for you": "自動扣除週末及公眾假期",
  "Attach the MC, or take a photo of it": "附上病假證明，或即時拍照",
  "Approve from one list": "在同一清單內審批",
  Review: "審閱",
  "Approve or reject, with the reason beside it": "批准或拒絕，申請原因就在旁邊",
  "Plans changed? Edit the dates for them": "計劃有變？可代為修改日期",
  "The whole company's leave on one calendar": "全公司的假期，盡在一個日曆",
  "Who is away, day by day": "逐日顯示誰在休假",
  "Public holidays for each office": "各辦公室的公眾假期",

  // function-stories.ts: expense claims
  "Upload a receipt, and AI fills in the claim": "上載收據，AI 即替你填好報銷申請",
  "Upload receipt": "上載收據",
  "Merchant, date, amount and tax read from the receipt": "從收據讀取商戶、日期、金額及稅項",
  "The claim type picked for you": "自動選好報銷類別",
  "And how much of the limit is left": "並顯示剩餘的報銷額度",
  "Approve the month's claims as one batch": "整個月的報銷申請，一批審批",
  "Open the batch": "開啟批次",
  "Approve the whole batch at once": "一次批准整批申請",
  "Or flag one claim and send it back": "或標記個別申請並退回",
  "Pay what's approved": "支付已批准的款項",
  "Approved batches wait here to be paid": "已批准的批次在此等候付款",
  "Export them with the receipts attached": "連同收據一併匯出",

  // function-stories.ts: payment requests
  "Upload the invoice, and AI fills in the request": "上載發票，AI 即替你填好付款申請",
  "Upload invoice": "上載發票",
  "Payee, invoice number, date and total read from the invoice": "從發票讀取收款人、發票號碼、日期及總額",
  "In the invoice's own currency": "沿用發票本身的貨幣",
  "One queue of everything owed": "所有應付款項，一個清單看清",
  "Approved requests, ready to mark paid": "已批准的申請，隨時標記為已付款",
  "Export the list for payment": "匯出清單以便付款",

  // function-stories.ts: attendance
  "Clock in from the phone, with the place recorded": "用手機打卡，同時記錄地點",
  "Clock In": "上班打卡",
  "Clocked in at 09:00, at the Singapore office": "09:00 已在新加坡辦公室打卡",
  "Where each clock-in was taken, kept with it": "每次打卡的地點都一併記錄",
  "Clock out at the end of the day": "下班時打卡",
  "Clock Out": "下班打卡",
  "8h 4m worked, added up for you": "已工作 8 小時 4 分鐘，自動計算",
  "In at 09:00 and out at 17:05, each with its location": "09:00 上班、17:05 下班，各附地點",
  "Who is in this morning, and how they clocked in": "今早誰已上班，以及如何打卡",
  "9 of 12 in, counted as they arrive": "12 人中 9 人已到，隨到隨計",
  "Each clock-in: the time, and the office QR it was taken at": "每次打卡的時間，以及所用的辦公室 QR 碼",
  "Fix a missed clock-in in a few clicks": "漏打卡？按幾下即可補回",

  // function-stories.ts: payroll
  "Run payroll, then release every payslip": "計算薪酬，然後發放每份糧單",
  "Open the run": "開啟薪酬計算",
  "Each payslip approved before it goes out": "每份糧單經審批後才發出",
  "Preview or download anyone's payslip, in your own template": "以你的範本預覽或下載任何人的糧單",
  "Payslips in your own design": "糧單按你的設計製作",
  Design: "設計",
  "Drop fields anywhere: name, NRIC, pay period, net pay": "欄位隨處放置：姓名、NRIC、薪酬期、實發薪金",
  "Add text, tables, boxes, your logo and signatures": "加入文字、表格、方框、公司標誌及簽名",
  "Your own font and colours": "自訂字型及顏色",
  "Every payslip behind a password": "每份糧單均設密碼保護",
  "Each person's own, from their NRIC and birth date": "每人專屬密碼，由 NRIC 及出生日期組成",
  "A fallback for anyone missing those details": "資料不全者另設後備密碼",
  "The downloaded PDF locked too": "下載的 PDF 同樣加密",
  "The reports the CPF Board and IRAS ask for": "公積金局 (CPF Board) 及 IRAS 要求的報表",
  "The CPF payment advice, ready to submit": "公積金 (CPF) 供款通知書，隨時可提交",
  "Export any report to Excel or PDF": "任何報表都可匯出為 Excel 或 PDF",
  "Payslips on the phone": "在手機查看糧單",
  "Every month's payslip, the day it's paid": "每月糧單，發薪當日即可查看",
  "Tax forms beside them": "稅務表格一併列出",

  // function-stories.ts: timesheets
  "Log time from the phone": "用手機記錄工時",
  "Log time": "記錄工時",
  "Against a task in a project": "按項目中的任務記錄",
  "Or a meeting or training, with who was there": "或記錄會議、培訓及出席者",
  "The week at a glance": "本週一目了然",
  "Public holidays and leave already counted": "已計入公眾假期及休假",
  "Open tasks, ready to log against": "未完成的任務，隨時可記錄工時",

  // function-stories.ts: projects and tasks
  "Your tasks, on the laptop and the phone": "你的任務，手提電腦及手機皆可查看",
  "Open a task": "開啟任務",
  "Whose turn it is, stage by stage": "逐個階段顯示輪到誰處理",
  "Log time from the task itself": "直接在任務內記錄工時",
  "Files and checklists kept with it": "檔案及檢查清單一併保存",
  "A workspace for each project": "每個項目都有專屬工作區",
  "Sprints planned, active and done": "Sprint：已規劃、進行中、已完成",
  "Progress across the whole project": "整個項目的進度",
  "Add a task, a bug or an epic": "新增任務、Bug 或 Epic",
  "Everyone's work by person, in every country": "按人員查看各國所有人的工作",
  Report: "報表",
  "Each country's people, or everyone at once": "按國家查看員工，或一併查看所有人",
  "On time, bounced back or slipped, for each person": "每人準時、被退回或延誤的情況",
  "Export it for the monthly review": "匯出作每月檢討之用",

  // function-stories.ts: performance
  "An appraisal cycle, stage by stage": "考核週期，逐個階段推進",
  "Who has filled in their forms": "誰已填妥表格",
  "Results released when you're ready": "由你決定何時公佈結果",
  "Each person sees how they're doing": "每位員工都能看到自己的表現",
  "Their appraisal rating": "個人考核評級",
  "And how they're doing on their tasks": "以及任務的完成情況",

  // function-stories.ts: facility booking
  "Pick a room, then a time": "先選房間，再選時間",
  "Jasmine Room": "Jasmine Room",
  "Booked times are crossed out: pick a start and an end": "已預約的時段會劃掉：選擇開始及結束時間",
  "Each room's own rules": "每個房間各自的規則",
  "Every room and shared item on one day's schedule": "所有房間及共用物品，盡在一天的時間表",
  "Rooms that need approval show as waiting": "需要審批的房間顯示為待審批",
  "Your own bookings in blue": "你的預約以藍色顯示",
  "Book from here, or from the phone": "可在此預約，或用手機預約",
};
