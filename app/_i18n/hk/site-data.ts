import type { Dictionary } from "../core";

/*
 * Everything in app/_components/site-data.ts, keyed by the English exactly as
 * it evaluates at runtime (template literals already filled in: "$5", "$49",
 * "$560", "30 days"); the Chinese writes a price as a token, `{$49}`. Names of customers and the websites we built stay as
 * they are. ../README.md has the glossary.
 */
export const SITE_DATA: Dictionary = {
  /* ── Contact: WhatsApp messages typed in for the visitor ── */
  "Hi Lead Mighty, I'd like to know more about your software.": "你好，領先團隊，我想進一步了解你們的軟件。",
  "Hi Lead Mighty, I'd like a website for my business.": "你好，領先團隊，我想為我的業務製作一個網站。",

  /* ── Countries ── */
  "Singapore": "新加坡",
  "Malaysia": "馬來西亞",
  "Indonesia": "印尼",
  "Philippines": "菲律賓",
  "Thailand": "泰國",
  "Vietnam": "越南",
  "Cambodia": "柬埔寨",
  "Myanmar": "緬甸",
  "China": "中國",
  "Hong Kong": "香港",
  "Taiwan": "台灣",
  "Japan": "日本",

  /* ── Customers (names stay as they are) ── */
  "Wizlearn Technologies": "Wizlearn Technologies",
  "ASKnLearn": "ASKnLearn",
  "Deye": "Deye",
  "Wittis": "Wittis",
  "PAVE Education": "PAVE Education",
  "Tudung Muezza": "Tudung Muezza",
  "HANOA": "HANOA",
  "Muscle Prep": "Muscle Prep",
  "Huggie Buddies": "Huggie Buddies",
  "Ministry of Spud": "Ministry of Spud",
  "Manjapot": "Manjapot",

  /* ── Security ── */
  "A workspace of your own": "專屬工作區",
  "Your company's data is kept apart from every other customer's.": "貴公司的資料與其他所有客戶的資料分開存放。",
  "Permissions on the server": "伺服器端權限管控",
  "Roles decide who sees salaries and payslips, enforced on every request, not just hidden on screen.": "由角色決定誰可查看薪金和糧單，每一次請求都嚴格執行，而不只是在畫面上隱藏。",
  "Encrypted": "加密保護",
  "In transit with TLS, and at rest with our cloud providers.": "傳輸時以 TLS 加密，存放時由我們的雲端服務供應商加密。",
  "Backed up": "資料備份",
  "Managed backups and redundancy, on providers with recognised security certifications.": "託管備份及備援，所用服務供應商均持有公認的安全認證。",
  "An audit trail": "審計記錄",
  "Sensitive actions are logged: who did what, and when.": "敏感操作均有記錄：誰在何時做了甚麼。",
  "Under the PDPA": "遵從 PDPA",
  "Personal data is handled in line with Singapore's Personal Data Protection Act.": "個人資料按照新加坡《個人資料保護法》處理。",
  "Need-to-know access for us": "我們僅在必要時存取",
  "Our own staff get access only when a support request needs it.": "我們的員工只會在處理支援請求有需要時，才獲得存取權限。",
  "Your own deployment": "專屬部署",
  "On Enterprise, a single-tenant copy on your own database and domain.": "企業版提供單一租戶的獨立版本，使用你自己的資料庫和網域。",

  /* ── Modules › Leave ── */
  "Leave": "假期",
  "Leave applications and approvals": "請假申請及審批",
  "Balances, entitlements and carry-forward": "假期結餘、應享假期及結轉",
  "Team leave calendar": "團隊假期日曆",
  "Public holidays per office": "按辦公室設定公眾假期",
  "Leave policies and rules": "假期政策及規則",
  "Policies, balances, holidays and approvals.": "假期政策、結餘、公眾假期及審批。",
  "Set entitlements, accrual and carry-forward once, with public holidays per office. Employees see live balances, approvers get reminded, and the team calendar shows who is away.":
    "應享假期、累計及結轉只需設定一次，並可按辦公室設定公眾假期。員工可查看即時假期結餘，審批人會收到提醒，團隊日曆則顯示誰在休假。",
  "Year-wide calendar by department, office or leave type": "全年日曆，可按部門、辦公室或假期類別查看",
  "Per-office public holidays and policy rules": "按辦公室設定的公眾假期及政策規則",
  "Reminders for approvals that are waiting": "待審批事項提醒",
  "A month of leave across the company on one calendar": "全公司一個月的假期，盡在一個日曆",
  "Applying for leave": "申請假期",

  /* ── Modules › Expense Claims ── */
  "Expense Claims": "報銷",
  "Claims with receipt scanning": "報銷申請，支援收據掃描",
  "Claim types, limits and approvers": "報銷類別、限額及審批人",
  "Multi-currency claims": "多幣種報銷",
  "Batches for finance": "供財務處理的報銷批次",
  "Exports with receipts attached": "匯出時附上收據",
  "Claims, approval flows and reimbursement.": "報銷申請、審批流程及發還款項。",
  "Staff submit receipts in any currency. Claims follow your approval rules, finance marks them paid, and approved claims can be pulled straight into the next payroll run.":
    "員工可提交任何貨幣的收據。報銷申請按你的審批規則流轉，財務標記為已付款，已批核的報銷更可直接納入下一次薪酬計算。",
  "Configurable claim types, limits and approvers": "可自訂報銷類別、限額及審批人",
  "Multi-country, multi-currency in one ledger": "多國家、多幣種，同一分類賬",
  "Exports with the receipts attached": "匯出時附上收據",
  "Expense claims awaiting review": "待審核的報銷申請",
  "A new claim, with AI receipt reading": "新報銷申請，由 AI 讀取收據",

  /* ── Modules › Payment Requests ── */
  "Payment Requests": "付款申請",
  "Requests to pay vendors and payees": "向供應商及收款人付款的申請",
  "Payee details kept on file": "收款人資料存檔",
  "Approval trail on every request": "每項申請均有審批記錄",
  "Bank payment files": "銀行付款檔案",
  "Request-for-payment for vendors and payees.": "供應商及收款人的付款申請。",
  "Raise a request to pay a supplier, attach the invoice, and route it for approval. Finance sees one queue of everything owed and marks each one paid.":
    "提出向供應商付款的申請，附上發票，再送交審批。財務在同一隊列中查看所有應付款項，並逐一標記為已付款。",
  "Vendor and payee details kept on file": "供應商及收款人資料存檔",
  "Shares the claims queue for finance": "與報銷共用財務處理隊列",
  "Payment requests queue": "付款申請隊列",
  "Raising a payment request": "提出付款申請",

  /* ── Modules › Attendance ── */
  "Attendance": "考勤",
  "QR and location clock-in": "QR 碼及定位打卡",
  "Offices and geofences": "辦公室及地理圍欄",
  "Work patterns and rosters": "工作模式及更表",
  "Corrections and team attendance": "考勤修正及團隊考勤",
  "Overtime that feeds payroll": "加班自動計入薪酬",
  "QR clock-in, rosters and overtime.": "QR 碼打卡、更表及加班。",
  "Staff clock in with the office QR code. Work patterns fill the roster, and late starts, overtime and missing days show up in the timesheet the same day.":
    "員工掃描辦公室的 QR 碼打卡。工作模式自動填入更表，遲到、加班及缺勤當天便會在工時表上顯示。",
  "Rosters generated from work patterns": "按工作模式自動生成更表",
  "Overtime that feeds the payroll run": "加班直接計入薪酬計算",
  "Attendance roster with overtime": "附加班記錄的考勤更表",
  "Clocking in from the browser": "在瀏覽器打卡",

  /* ── Modules › Payroll ── */
  "Payroll": "薪酬",
  "Payroll runs with CPF": "薪酬計算，包括 CPF",
  "Allowances, deductions and pay items": "津貼、扣款及薪酬項目",
  "Payslip templates and release": "糧單範本及發放",
  "Run history": "薪酬計算記錄",
  "IR8A and IRAS submission": "IR8A 及 IRAS 申報",
  "CPF payroll, payslips and IR8A.": "CPF 薪酬、糧單及 IR8A。",
  "Adjust, review, pay. No-pay leave is prorated, claims and overtime come in from their modules, and CPF is calculated as you go. Payslips and IR8A files come out the other end.":
    "調整、覆核、發薪。無薪假按比例扣減，報銷及加班從各自的模組自動帶入，CPF 即時計算。完成後，糧單及 IR8A 檔案隨即產生。",
  "Employer and employee CPF on every run": "每次薪酬計算均計算僱主及僱員 CPF",
  "Multi-currency compensation on one payroll": "一次薪酬計算，支援多種貨幣薪酬",
  "Payslip templates, run history and IR8A": "糧單範本、薪酬計算記錄及 IR8A",
  "Adjusting a payroll run, with CPF worked out per person": "調整薪酬計算，逐人計算 CPF",
  "An employee's payslip": "員工的糧單",

  /* ── Modules › Timesheets ── */
  "Timesheets": "工時表",
  "Weekly timesheets": "每週工時表",
  "Approval by managers": "由經理審批",
  "Hours by project or person": "按項目或人員統計工時",
  "Team timesheet view": "團隊工時表檢視",
  "Hours logged against projects and clients.": "按項目及客戶記錄工時。",
  "People log time against projects and tasks, managers approve the week, and the hours are there for project costing and reports.":
    "員工按項目及任務記錄工時，經理按週審批，工時隨即可用於項目成本計算及報表。",
  "Weekly timesheets with approval": "每週工時表，設審批",
  "Team view for managers": "經理專用的團隊檢視",
  "Team timesheets for the week": "團隊本週工時表",
  "Logging time against a task": "為任務記錄工時",

  /* ── Modules › Projects & Tasks ── */
  "Projects & Tasks": "項目與任務",
  "Project workspaces with boards, lists and timelines": "項目工作區，設看板、清單及時間軸",
  "Tasks with flows, stages and approvals": "任務設流程、階段及審批",
  "Sprints, epics and milestones": "Sprint、Epic 及里程碑",
  "Timers that write to timesheets": "計時器自動寫入工時表",
  "Task exports in your own designed layout": "以你自行設計的版面匯出任務",
  "Project workspaces, boards and timers.": "項目工作區、看板及計時器。",
  "A workspace for each project with a task board, assignees, due dates and timers. Time tracked on a task lands in the timesheet without retyping.":
    "每個項目都有自己的工作區，設任務看板、負責人、截止日期及計時器。任務上記錄的時間會自動進入工時表，無須重新輸入。",
  "Kanban boards and task lists": "Kanban 看板及任務清單",
  "Projects shared with the right teams": "項目與合適的團隊共享",
  "Project task board": "項目任務看板",
  "Creating a task": "建立任務",

  /* ── Modules › Performance ── */
  "Performance": "績效",
  "Self, manager and peer appraisals": "自我考核、經理考核及同事互評",
  "Custom appraisal forms": "自訂考核表格",
  "Goals and KPIs": "目標及 KPI",
  "Talent grid and succession": "人才矩陣及接班規劃",
  "Results released and acknowledged": "發放結果及確認收悉",
  "Appraisal cycles, goals and forms.": "考核週期、目標及表格。",
  "Run self, manager and peer appraisals in one cycle and see each stage complete on one board. You know who is holding the cycle up before the deadline, not after.":
    "在同一考核週期內進行自我考核、經理考核及同事互評，並在同一看板上查看每個階段的完成情況。誰在拖慢進度，你在截止日期前就會知道，而不是事後才發現。",
  "Results released and acknowledged in-app": "在應用程式內發放結果及確認收悉",
  "Annual appraisal cycle progress": "年度考核週期進度",
  "An employee's own performance view": "員工自己的績效頁面",

  /* ── Modules › Facility Booking ── */
  "Facility Booking": "設施預約",
  "Rooms, study rooms and shared items on one schedule": "會議室、自修室及共用物品，同一時間表",
  "Hours, limits and who may book, per facility": "每項設施可設開放時間、限制及可預約人士",
  "Approval for the rooms that need it": "需要審批的房間可設審批",
  "QR door signs, check-in and no-shows released": "QR 門牌、簽到，未到場即釋放",
  "Calendar invites and repeat bookings": "日曆邀請及重複預約",
  "Usage, no-show and cost reports": "使用量、未到場及成本報表",
  "Rooms, shared items, approvals and check-in.": "房間、共用物品、審批及簽到。",
  "Meeting rooms, study rooms, the training room and the company van on one schedule. People see what is free and book it; you set the hours, who may book, which rooms need approval, and whether a room nobody checks in to is given back.":
    "會議室、自修室、培訓室以至公司客貨車，全部在同一時間表上。員工看到哪些空閒便可預約；由你設定開放時間、誰可預約、哪些房間需要審批，以及無人簽到的房間是否釋放出來。",
  "Every room and shared item on one day's schedule": "所有房間及共用物品，盡在一天的時間表",
  "Approval and QR check-in, room by room": "逐個房間設定審批及 QR 簽到",
  "Reports on hours used, no-shows and cost": "使用時數、未到場及成本報表",
  "A day's bookings across every room": "所有房間一天的預約",
  "Booking a room": "預約房間",

  /* ── Packages ── */
  "Essentials": "基本版",
  "The basics, such as leave, claims and payroll.": "基本所需，例如假期、報銷及薪酬。",
  "Growth": "成長版",
  "Bring attendance and appraisals off spreadsheets too.": "連考勤和考核也不再靠電子表格。",
  "Professional": "專業版",
  "Every function on every person, Projects & Tasks included.": "每位員工都有全部功能，包括項目與任務。",

  /* ── Core: what every package includes ── */
  "Employee management": "員工管理",
  "Profiles, documents, the directory and the org chart": "個人檔案、文件、員工名錄及組織架構圖",
  "Employee profiles and documents": "員工檔案及文件",
  "Employee directory": "員工名錄",
  "Org chart, departments and offices": "組織架構圖、部門及辦公室",
  "Roles and permissions": "角色及權限",
  "Records and reports": "記錄及報表",
  "Asset & inventory management": "資產及存貨管理",
  "Who has which laptop, phone and key, and when it is due for service": "誰持有哪部手提電腦、手機和鎖匙，以及何時需要保養",
  "Asset register": "資產登記冊",
  "Assign and return equipment, with acknowledgement": "分配及歸還設備，並確認收妥",
  "Asset requests from employees": "員工資產申請",
  "Maintenance schedules and reminders": "保養時間表及提醒",
  "Asset history per person": "每位員工的資產記錄",
  "Company Drive": "公司雲端硬碟",
  "Files and folders, shared one folder at a time": "檔案及資料夾，逐個資料夾分享",
  "Company files and folders": "公司檔案及資料夾",
  "Sharing one folder at a time": "逐個資料夾分享",
  "Preview and edit Office files": "預覽及編輯 Office 檔案",
  "Version history": "版本記錄",
  "Company news": "公司消息",
  "Announcements everyone sees when they log in": "所有人登入時都會看到的公告",
  "Announcements with photos and video": "附相片及影片的公告",
  "Posts for everyone, or one office, department or team": "發佈給所有人，或指定辦公室、部門或團隊",
  "Pinned posts and company events": "置頂帖子及公司活動",
  "An email to everyone a post is for": "以電郵通知帖子的所有對象",

  /* ── Extras: the functions without a price of their own ── */
  Rostering: "更表編排",
  Inventory: "資產及存貨",
  Drive: "雲端硬碟",
  News: "公司消息",
  "with Attendance or Timesheets": "隨考勤或工時表提供",
  "Who is working, and when, on one board": "誰在何時上班，一張更表看清",
  "Plan the week for full-timers and part-timers together. Leave and public holidays are already on the board, a day that's short of people is marked, and nobody is told anything until you publish.":
    "全職及兼職員工的更次一併編排。假期及公眾假期自動顯示，人手不足的日子會標示出來；發佈之前，不會通知任何人。",
  "Day, week and month views": "日、週、月檢視",
  "How many people each office needs a day": "各辦公室每日所需人手",
  "Copy last week, then change what's different": "複製上週更表，再作修改",
  "Shifts imported from a spreadsheet": "由電子表格匯入更次",
  "Staff told when their shifts change": "更次有變時通知員工",
  "Know who has what, and what it's worth": "清楚物品在誰手上、價值多少",
  "Every laptop, phone, key and till has a record: who has it, who had it before, its warranty and its repairs. Staff confirm what they're given and ask for what they need from their phone.":
    "每部手提電腦、手機、收銀機及每條鎖匙都有記錄：現時由誰使用、之前由誰使用、保養期及維修紀錄。員工可用手機確認收到的物品，並申請所需物品。",
  "The company's files, beside its people": "公司檔案，與員工資料同在一處",
  "Handbooks, contracts and store plans live where your team already signs in. Share a folder with one person, a department or everyone, and go back to an earlier version when someone saves over the wrong one.":
    "員工手冊、合約及門市計劃，都放在團隊本已登入的系統內。資料夾可分享給個別員工、整個部門或所有人；如有人誤存覆蓋，可還原至較早的版本。",
  "Announcements that reach the right people": "公告直達相關的人",
  "Post to the whole company, or to one country, office or department. You see how many people it reaches before it goes out, and what matters most stays pinned to the top.":
    "發佈給全公司，或只發給指定國家、辦公室或部門。發佈前可先看有多少人會收到，重要消息則置頂顯示。",

  /* ── Websites ── */
  "A website": "網站",
  "Website Design & Hosting for Singapore Businesses | Lead Mighty": "香港商業網站設計、製作及寄存服務 | 領先",
  "We design, build and host your business website, register the domain and make your changes, from $560 a year, all included.":
    "我們為你設計、製作及寄存商業網站，代為註冊網域，並按你的要求修改內容，每年 {$560} 起，全包在內。",
  "Design and build": "設計及製作",
  "Made for phones and computers": "手機和電腦都適用",
  "Hosting": "網站寄存",
  "Fast to load, with HTTPS": "載入快速，支援 HTTPS",
  "Domain name": "網域名稱",
  "Registered and renewed for you": "代你註冊及續期",
  "Changes": "修改",
  "Updated whenever you ask": "隨時按你要求更新",

  /* ── Websites › examples (business names stay as they are) ── */
  "Furever Love": "Furever Love",
  "v slow sips": "v slow sips",
  "High-protein meals at KINEX, Paya Lebar.": "位於 Paya Lebar KINEX 的高蛋白餐。",
  "The Muscle Prep website, from its menu to its contact form": "Muscle Prep 網站，由菜單到聯絡表格",
  "The Muscle Prep website on a phone": "手機上的 Muscle Prep 網站",
  "Matcha and hojicha from a home café in Tampines.": "位於 Tampines 的家庭咖啡店，主打抹茶及焙茶。",
  "The HANOA website, from its menu to its opening hours": "HANOA 網站，由菜單到營業時間",
  "The HANOA website on a phone": "手機上的 HANOA 網站",
  "Pet cakes, cat boarding and a cat playground in Subang Jaya.": "位於 Subang Jaya 的寵物蛋糕、貓咪寄宿及貓咪遊樂場。",
  "The Manjapot website, from its pet cakes to its opening hours": "Manjapot 網站，由寵物蛋糕到營業時間",
  "The Manjapot website on a phone": "手機上的 Manjapot 網站",
  "Puppies, grooming and dental scaling in MacPherson.": "位於 MacPherson 的幼犬、美容及洗牙服務。",
  "The Furever Love website, from its puppies to its shop hours": "Furever Love 網站，由幼犬到店舖營業時間",
  "The Furever Love website on a phone": "手機上的 Furever Love 網站",
  "Iced matcha and houjicha lattes in Tampines.": "位於 Tampines 的冰抹茶及焙茶拿鐵。",
  "The v slow sips website, from its menu to where to find it": "v slow sips 網站，由菜單到店舖位置",
  "The v slow sips website on a phone": "手機上的 v slow sips 網站",
  "Sourcing, registration and distribution from Hong Kong.": "立足香港的採購、註冊及分銷服務。",
  "The Wittis Smart Technology website, from its services to its company record": "Wittis Smart Technology 網站，由服務介紹到公司資料",
  "The Wittis Smart Technology website on a phone": "手機上的 Wittis Smart Technology 網站",
  "Loaded baked spuds at pasar malams across Singapore.": "在新加坡各地夜市售賣的滿料焗薯。",
  "The Ministry of Spud website, from its menu to its enquiry form": "Ministry of Spud 網站，由菜單到查詢表格",
  "The Ministry of Spud website on a phone": "手機上的 Ministry of Spud 網站",

  /* ── AI in the HRMS ── */
  "Voice assistant": "語音助理",
  "Ask out loud what's waiting for you, or say what you want to do. It answers from your own HR data and opens the right page.":
    "直接開口問有甚麼事等你處理，或說出你想做的事。它會根據你自己的人事資料回答，並打開相應的頁面。",
  "Receipt scanning": "收據掃描",
  "Snap a receipt and the claim fills itself in: merchant, date, amount, tax and claim type.":
    "拍下收據，報銷申請便會自動填好：商戶、日期、金額、稅項及報銷類別。",
  "Spreadsheet import": "電子表格匯入",
  "Drop in your old Excel files. AI maps the columns to employees, leave and payroll history.":
    "放入你舊有的 Excel 檔案，AI 會把各欄對應到員工、假期及薪酬記錄。",
  "Voice to task": "語音轉任務",
  "Say what needs doing. It becomes a task with an owner and a due date.": "說出要做的事，它便會成為一項有負責人和截止日期的任務。",

  /* ── Hero film ── */
  "Mighty Systems For Your Business | Lead Mighty": "為你的業務而設的強大系統 | 領先",

  /* ── Products › HRMS ── */
  "Lead Mighty HRMS": "領先 HRMS",
  "HRMS": "HRMS",
  "HR that does the busywork for you": "繁瑣的人事工作，交給系統代勞",
  "HR and payroll software for Singapore companies: leave, claims, CPF payroll, attendance, timesheets, projects and appraisals, plus room booking. Choose a package for each group of people and pick the functions it carries.":
    "人事及薪酬管理軟件：假期、報銷、CPF 薪酬、考勤、工時表、項目及考核，還有房間預約。為每組員工選擇一個方案，再挑選方案包含的功能。",
  "HR & Payroll Software in Singapore, CPF & IR8A | Lead Mighty": "香港人事管理系統 HRMS：假期、報銷、考勤 | 領先",
  "Singapore HRMS with CPF payroll and IR8A, leave, expense claims, attendance, timesheets and appraisals, plus an AI assistant. From $5 a person a month.":
    "人事管理系統，涵蓋假期、報銷、考勤、工時表、考核及薪酬（支援新加坡 CPF 及 IR8A），另附 AI 助理。每人每月 {$5} 起。",
  "per person, per month": "每人每月",
  "Running payroll in Lead Mighty HRMS": "在領先 HRMS 計算薪酬",
  "CPF payroll and IR8A built in": "內置 CPF 薪酬及 IR8A",
  "AI assistant, receipt scanning and import": "AI 助理、收據掃描及資料匯入",
  "Leave, claims, attendance and more": "假期、報銷、考勤等等",
  "People": "員工",
  "A directory that knows who reports to whom": "清楚誰向誰匯報的員工名錄",
  "Records carry departments, offices, countries and roles, and the org chart is drawn from them. Drag a person onto another to change their manager, and approvals follow.":
    "員工記錄載有部門、辦公室、國家及角色，組織架構圖據此繪製。把一個人拖到另一人身上即可更改其上司，審批流程亦會隨之更新。",
  "Employee records with documents and history": "附文件及歷史的員工記錄",
  "Drag-to-rearrange org chart": "拖放即可調整的組織架構圖",
  "Managers see their own people only": "經理只能看到自己的下屬",
  "Reports · included": "報表 · 已包括",
  "Reports": "報表",
  "included": "已包括",
  "The numbers, without an export": "數據一目了然，無須匯出",
  "Headcount, joiners, leavers, turnover, leave taken and claim spend for any period, plus a report builder for the questions we didn't think of.":
    "任何期間的人數、新入職、離職、流失率、已放假期及報銷開支，還有報表建構工具，解答我們沒有預想到的問題。",
  "Workforce trend and attrition": "人手趨勢及流失",
  "Leave and payroll statistics": "假期及薪酬統計",
  "Saved custom reports": "已儲存的自訂報表",
  "Reports overview": "報表概覽",

  /* ── Products › Accounting ── */
  "Lead Mighty Accounting": "領先會計",
  "Accounting": "會計",
  "Books that write themselves": "自動入賬的賬簿",
  "Accounting software for small businesses in Singapore: a double-entry ledger with GST, bills, bank reconciliation and the reports your accountant asks for. Inside the HRMS, every pay run and approved claim posts itself. It also works on its own.":
    "適合中小企的會計軟件：複式記賬的分類賬，包括 GST、賬單、銀行對賬及會計師要求的各類報表。配合 HRMS 使用時，每次薪酬計算及已批核的報銷都會自動入賬，亦可單獨使用。",
  "Accounting Software for Singapore SMEs, GST F5 | Lead Mighty": "香港中小企會計軟件：發票、賬單、銀行對賬 | 領先",
  "Double-entry accounting for small companies in Singapore: GST F5 returns, invoices, bills, bank reconciliation and Xero integration. $49 per company a month.":
    "為小型公司而設的複式記賬會計軟件：發票、賬單、銀行對賬、Xero 整合及新加坡 GST F5 申報。每間公司每月 {$49}。",
  "per company, per month": "每間公司每月",
  "Chart of accounts": "會計科目表",
  "Payroll and claims post themselves": "薪酬及報銷自動入賬",
  "GST returns from the ledger": "直接從分類賬產生 GST 申報",
  "Xero integration included": "已包括 Xero 整合",
  "A double-entry general ledger with GST, bills, bank reconciliation and the reports your accountant asks for. On its own, it's a complete ledger for a small company.":
    "複式記賬的總分類賬，包括 GST、賬單、銀行對賬及會計師要求的各類報表。單獨使用時，它就是一套適合小型公司的完整分類賬。",
  "With the HRMS": "配合 HRMS 使用",
  "every pay run and approved claim posts itself to the ledger.": "每次薪酬計算及已批核的報銷都會自動記入分類賬。",
  "Xero included.": "已包括 Xero。",
  "General ledger": "總分類賬",
  "Double-entry, with nothing to re-key": "複式記賬，無須重複輸入",
  "A chart of accounts, journals and a trial balance that are always current. When a pay run is released or a claim batch is approved in the HRMS, the journal is posted as it happens.":
    "會計科目表、日記賬及試算表時刻保持最新。在 HRMS 發放薪酬或批核報銷批次時，日記賬會即時過賬。",
  "Chart of accounts and manual journals": "會計科目表及手動日記賬",
  "Posted entries are never edited, only reversed": "已過賬的分錄只可沖銷，不能修改",
  "Separate books for each company you run": "旗下每間公司各有獨立賬簿",
  "GST": "GST",
  "Tax worked out line by line": "逐行計算稅項",
  "Every line carries its tax code, so net plus tax always equals gross. Run the GST report on an accrual or cash basis when the return is due.":
    "每一行都帶有稅碼，所以淨額加稅款必定等於總額。到申報期時，可按應計制或現金制產生 GST 報表。",
  "GST and SST tax codes": "GST 及 SST 稅碼",
  "Accrual or cash basis": "應計制或現金制",
  "Recoverable and non-recoverable tax kept apart": "可退回及不可退回的稅項分開處理",
  "A quarter's GST F5 return, worked out from the ledger": "從分類賬計算出的一季 GST F5 申報表",
  "Bills & payments": "賬單及付款",
  "What you owe, and when": "欠多少、何時要付，一清二楚",
  "Enter supplier bills, approve and pay them, and see what's due this week. Expenses, payment requests and purchase orders all land in the same payables ledger.":
    "輸入供應商賬單，審批後付款，並查看本週到期的款項。開支、付款申請及採購訂單全部記入同一應付賬款分類賬。",
  "Bills, expenses and purchase orders": "賬單、開支及採購訂單",
  "Approve, then pay": "先審批，後付款",
  "One contacts list for suppliers and customers": "供應商及客戶共用一份聯絡人名單",
  "Bills to pay, by due date": "按到期日排列的待付賬單",
  "Invoices & quotes": "發票及報價單",
  "Quote it, invoice it, get paid": "報價、開發票、收款",
  "Send quotes, turn them into invoices, record receipts and set up repeating invoices for retainers.":
    "發出報價單並轉為發票、記錄收款，以及為長期服務費設定定期發票。",
  "Quotes that become invoices": "可轉為發票的報價單",
  "Repeating invoices": "定期發票",
  "Receipts against invoices": "按發票記錄收款",
  "Invoices awaiting payment, with what is overdue": "待收款的發票，並標示逾期項目",
  "Open quotes": "未完成的報價單",
  "Invoices": "發票",
  "Quotes": "報價單",
  "Bank reconciliation": "銀行對賬",
  "Match the statement in one sitting": "一次完成銀行月結單對賬",
  "Import your bank statement as a CSV and match each line to a payment, a receipt or a new entry.":
    "以 CSV 匯入銀行月結單，再把每一行配對到付款、收款或新分錄。",
  "CSV statement import": "CSV 月結單匯入",
  "Create an entry straight from a line": "直接從一行建立分錄",
  "Reconciled balance on every account": "每個賬戶均顯示已對賬結餘",
  "Reconciling the bank account against its statement": "將銀行賬戶與月結單對賬",
  "Reports & Xero": "報表及 Xero",
  "The reports your accountant asks for": "會計師要求的報表",
  "Profit and loss, balance sheet, trial balance, aged payables and the accounts list. Already on Xero? The integration is included, and pushes finalised records across.":
    "損益表、資產負債表、試算表、應付賬款賬齡分析及科目列表。已在使用 Xero？整合功能已包括在內，可把已定稿的記錄推送過去。",
  "P&L, balance sheet, trial balance": "P&L、資產負債表、試算表",
  "Excel exports": "Excel 匯出",
  "Xero integration at no extra cost": "Xero 整合，無須額外付費",
  "Trial balance with year-to-date figures": "附年初至今數字的試算表",

  /* ── Products › Help Desk ── */
  "Lead Mighty Help Desk": "領先客服中心",
  "Help Desk": "客服中心",
  "Every customer, one inbox": "所有客戶，一個收件匣",
  "One inbox for every customer conversation, answered by your own team. Local phone numbers, SLAs, satisfaction surveys, a public help centre and AI-drafted replies. Pay for the people who answer, not the people who watch.":
    "一個收件匣處理所有客戶對話，由你自己的團隊回覆。本地電話號碼、SLA、滿意度調查、公開的幫助中心，以及由 AI 草擬的回覆。只為負責回覆的人付費，旁觀的人不用付。",
  "Help Desk Software Singapore: Calls, Email & Chat | Lead Mighty": "香港客服中心軟件：電話、電郵及即時聊天 | 領先",
  "One inbox for phone calls, email and website chat, with Singapore numbers bought in-app, SLAs, a help centre and AI-drafted replies. $29 per agent a month.":
    "一個收件匣處理電話、電郵及網站聊天，可在應用程式內購買新加坡號碼，並設有 SLA、幫助中心及 AI 草擬回覆。每位客服人員每月 {$29}。",
  "per agent, per month": "每位客服人員每月",
  "A website chat open in the Help Desk inbox": "客服中心收件匣中開啟的網站聊天",
  "Phone, email and chat together": "電話、電郵及聊天集於一處",
  "Local phone numbers, bought in-app": "在應用程式內購買本地電話號碼",
  "Supervisors and admins free": "主管及管理員免費",
  "One inbox for every customer conversation, answered by your own team. Local phone numbers, SLAs, satisfaction surveys, a public help centre and AI-drafted replies.":
    "一個收件匣處理所有客戶對話，由你自己的團隊回覆。本地電話號碼、SLA、滿意度調查、公開的幫助中心，以及由 AI 草擬的回覆。",
  "your agents sign in with the login they already have, on the same yearly bill.": "你的客服人員以現有帳戶登入，費用列在同一張年度賬單上。",
  "Supervisors and admins free.": "主管及管理員免費。",
  "Inbox": "收件匣",
  "Every channel, one timeline": "所有渠道，一條時間線",
  "A call, the email that followed and last week's chat sit on one ticket for one customer. Assign it, add a private note, set the priority, and see when a colleague is already replying.":
    "同一位客戶的來電、隨後的電郵以及上週的聊天，都在同一張工單上。你可以分派工單、加上內部備註、設定優先次序，並看到同事是否已在回覆。",
  "Calls, email and website chat on one ticket": "來電、電郵及網站聊天集中在同一張工單",
  "Views for mine, unassigned and at risk": "「我的」、「未分派」及「有風險」檢視",
  "See who else is on the ticket": "查看還有誰在處理這張工單",
  "A website chat open in the inbox": "收件匣中開啟的網站聊天",
  "Calls": "電話",
  "A phone line that rings in the browser": "在瀏覽器響起的電話線",
  "Buy a local number in the app, set business hours and queues, and calls ring the next free agent. Hold, transfer, listen in, voicemail and optional recording are all there.":
    "在應用程式內購買本地號碼，設定辦公時間及來電隊列，來電便會轉到下一位有空的客服人員。保留、轉駁、監聽、留言信箱及可選的錄音功能，一應俱全。",
  "Singapore numbers bought in-app": "在應用程式內購買新加坡號碼",
  "Bring your own number over SIP": "透過 SIP 使用你現有的號碼",
  "Routing that skips people on leave": "來電分配自動略過休假人員",
  "Website chat": "網站聊天",
  "Chat on your site in one script tag": "加一行程式碼，網站即有即時聊天",
  "Add the widget to your website and visitors can chat with your team. It suggests help articles as they type, and conversations land in the same inbox.":
    "把小工具加到你的網站，訪客便可與你的團隊聊天。訪客輸入時，它會建議相關的幫助文章，對話則會進入同一個收件匣。",
  "One-line install": "一行代碼即可安裝",
  "Help articles suggested as visitors type": "訪客輸入時建議幫助文章",
  "Satisfaction survey when the chat closes": "聊天結束時進行滿意度調查",
  "SLAs & surveys": "SLA 及調查",
  "Deadlines counted in business hours": "以辦公時間計算的期限",
  "Set a first-reply and resolution target per priority. The clock pauses outside business hours and on public holidays, and tickets close to their deadline come to the top.":
    "按優先次序設定首次回覆及解決目標。辦公時間以外及公眾假期會暫停計時，臨近期限的工單會排到最前。",
  "Targets per priority": "按優先次序設定目標",
  "Business hours and public holidays": "辦公時間及公眾假期",
  "Satisfaction ratings on every solved ticket": "每張已解決的工單都有滿意度評分",
  "Response targets per priority": "按優先次序設定的回應目標",
  "Knowledge base": "知識庫",
  "A help centre your customers can search": "客戶可自行搜尋的幫助中心",
  "Write articles once and publish them to a public help centre. Agents insert links to them in replies, and the chat widget suggests them before a visitor asks.":
    "文章只需撰寫一次，即可發佈到公開的幫助中心。客服人員可在回覆中插入文章連結，聊天小工具更會在訪客發問前主動建議。",
  "Draft and published articles": "草稿及已發佈文章",
  "Public, searchable help centre": "公開、可搜尋的幫助中心",
  "Linked from replies and chat": "可在回覆及聊天中連結",
  "AI assist": "AI 輔助",
  "Suggested replies and call summaries": "建議回覆及通話摘要",
  "Draft a reply from the ticket's history, suggest a priority and tags, or summarise a call or voicemail. Each is a button an agent presses, never something sent on its own.":
    "根據工單記錄草擬回覆、建議優先次序及標籤，或為來電及留言撰寫摘要。每項都是客服人員自己按下的按鈕，絕不會自行發出。",
  "Suggested replies": "建議回覆",
  "Triage: priority and tags": "分流：優先次序及標籤",
  "Call and voicemail summaries": "通話及留言摘要",

  /* ── Products › Business ── */
  "Lead Mighty Business": "領先商務",
  "Business": "商務",
  "Every deal has a next step": "每個商機都有下一步",
  "A simple CRM for a small team: the companies and people you sell to, one deal pipeline, and a Today page that says what to do next. A won deal becomes a quote in Accounting and a project in Projects without re-keying. Pay for the people who sell, not the people who watch.":
    "為小團隊而設的簡易 CRM：你的客戶公司及聯絡人、一條商機銷售漏斗，以及告訴你下一步做甚麼的「今日」頁面。贏得的商機會成為會計中的報價單和「項目與任務」中的項目，無須重新輸入。只為負責銷售的人付費，旁觀的人不用付。",
  "Simple CRM for Singapore Small Businesses | Lead Mighty": "香港小型企業適用的簡易 CRM 系統 | 領先",
  "A sales CRM for small teams: companies, contacts, one deal pipeline and a daily follow-up list. Won deals become quotes and projects. $29 per seller a month.":
    "為小團隊而設的銷售 CRM：公司、聯絡人、一條商機銷售漏斗及每日跟進清單。贏得的商機會成為報價單及項目。每位銷售人員每月 {$29}。",
  "per seller, per month": "每位銷售人員每月",
  "The deal board, one column per stage": "商機看板，每個階段一欄",
  "Companies, people and one pipeline": "公司、聯絡人及一條銷售漏斗",
  "A next step on every deal": "每個商機都有下一步",
  "Managers and admins free": "經理及管理員免費",
  "A simple CRM for a small team: the companies and people you sell to, one deal pipeline, and a Today page that says what to do next.":
    "為小團隊而設的簡易 CRM：你的客戶公司及聯絡人、一條商機銷售漏斗，以及告訴你下一步做甚麼的「今日」頁面。",
  "With the suite": "配合整套系統",
  "a won deal becomes a quote in Accounting and a project in Projects, without re-keying.": "贏得的商機會成為會計中的報價單和「項目與任務」中的項目，無須重新輸入。",
  "Managers and admins free.": "經理及管理員免費。",
  "Today": "今日",
  "What to do next, every morning": "每天早上，清楚下一步",
  "Your follow-ups grouped by overdue, today, tomorrow and this week, the pipeline's shape, and the deals that have gone quiet. Tick a step off and the deal asks for the next one.":
    "你的跟進事項按已逾期、今日、明日及本週分組，並顯示銷售漏斗的概況，以及久無動靜的商機。把一個步驟標記為完成，商機便會要求你設定下一步。",
  "Overdue · Today · Tomorrow · This week": "已逾期 · 今日 · 明日 · 本週",
  "Stalled deals, with why": "停滯的商機及原因",
  "What the team did": "團隊的動態",
  "Today: follow-ups grouped by when they are due": "今日：按到期時間分組的跟進事項",
  "Deals": "商機",
  "A board you can drag": "可拖放的看板",
  "One column per stage with its count and total. Drag a deal to move it, drop it on Won or Lost to close it. Stages, win odds and stale days are yours to change.":
    "每個階段一欄，顯示數量及總額。拖動商機即可移動，放到「贏得」或「失去」即可結束。階段、成交機率及停滯日數均可自行修改。",
  "Weighted total from your odds": "按你的成交機率計算加權總額",
  "Stale deals marked": "標示停滯商機",
  "Won and lost drop zones": "「贏得」及「失去」放置區",
  "The deal board": "商機看板",
  "Timeline": "時間線",
  "One timeline across the suite": "整套系統，一條時間線",
  "Calls, notes, meetings and email on the deal, with what the suite did beside them: the quote sent from Accounting, the project handed over, the ticket Help Desk opened.":
    "商機上的來電、筆記、會議及電郵，旁邊還有整套系統的相關動態：從會計發出的報價單、已移交的項目、客服中心開出的工單。",
  "Notes, calls, meetings, email": "筆記、來電、會議、電郵",
  "Quote sent, invoice paid, ticket opened": "報價單已發出、發票已付款、工單已開立",
  "Set the next step as you log": "記錄時即可設定下一步",
  "A deal's timeline and next step": "商機的時間線及下一步",
  "The suite": "整套系統",
  "Won means a quote and a project, not a copy-paste": "贏得商機，即有報價單和項目，無須複製貼上",
  "Raise a quote from the deal and an accepted quote wins it. Winning offers a project to deliver it. The company page shows what Accounting has invoiced and what Help Desk has open.":
    "從商機開出報價單，報價單一經接納，商機即告贏得。贏得後，系統會提議開立項目來交付。公司頁面會顯示會計已開出的發票，以及客服中心尚未處理完的工單。",
  "Quote from the deal": "從商機開出報價單",
  "Project when you win": "贏得即開項目",
  "Invoices and tickets on the company": "公司頁面顯示發票及工單",
  "Four charts, nothing to configure": "四個圖表，無須設定",
  "Pipeline by stage, won and lost by month, won by owner this quarter, and where deals drop off. A target per seller shows in their appraisal.":
    "按階段劃分的銷售漏斗、每月贏得及失去的商機、本季各負責人贏得的商機，以及商機在哪個階段流失。每位銷售人員的目標會顯示在其考核中。",
  "Weighted pipeline": "加權銷售漏斗",
  "Win rate and lost reasons": "成交率及失去原因",
  "Targets that reach Performance": "目標直達績效模組",

  /* ── Home page search result ── */
  "HR, Payroll & Accounting Software in Singapore | Lead Mighty": "香港人事、會計及 CRM 軟件，內置 AI | 領先",
  "HR and CPF payroll software for Singapore SMEs, from $5 a person a month, plus accounting with GST, a help desk and a CRM. We build and host websites too.":
    "為香港及新加坡中小企而設的人事、會計、客服中心及 CRM 軟件，內置 AI 助理，每人每月 {$5} 起。我們亦提供網站製作及寄存服務。",

  /* ── FAQ ── */
  "What counts as a person?": "怎樣才算「一人」？",
  "Anyone you put on a package. Each person costs their package's price a month, billed yearly, so 25 people on Essentials is $125 a month, or $1,500 a year. Former employees and people with no modules cost nothing.":
    "凡是你加入方案的人都算。每人每月的費用就是其方案的價格，按年收費；所以 25 人使用基本版，即每月 {$5x25}，全年 {$5x25x12}。前員工及沒有任何模組的人不收費用。",
  "Can different people be on different packages?": "不同員工可以使用不同方案嗎？",
  "Yes, and that's the point. Put your field staff on Essentials with Attendance, Leave and Claims, your office on Growth, and your project team on Professional. Each group pays for its own package, and every package includes employee management, asset & inventory management, the Company Drive and company news.":
    "可以，這正是設計的用意。外勤員工用基本版，配考勤、假期及報銷；辦公室員工用成長版；項目團隊則用專業版。每組只為自己的方案付費，而每個方案都包括員工管理、資產及存貨管理、公司雲端硬碟及公司消息。",
  "Do I need the HRMS to use Accounting, Help Desk or Business?": "要使用會計、客服中心或商務，必須先用 HRMS 嗎？",
  "No. Each has its own sign-up and works on its own: Accounting is $49 per company per month, Help Desk is $29 per agent per month, Business is $29 per seller per month. If you also use the HRMS, they share one login and one bill, and payroll and claims post into the books automatically.":
    "不需要。每個產品都可獨立登記、獨立使用：會計每間公司每月 {$49}，客服中心每位客服人員每月 {$29}，商務每位銷售人員每月 {$29}。如果你同時使用 HRMS，它們會共用同一個登入帳戶和同一張賬單，薪酬及報銷亦會自動記入賬簿。",
  "What does the free trial include?": "免費試用包括甚麼？",
  "30 days with the modules you pick, for up to 30 people. After that, you pay for the package each person is on.":
    "30 天內可使用你選擇的模組，最多 30 人。之後，按每人所用的方案付費。",
  "How is it billed?": "如何收費？",
  "Yearly, in advance. Prices are shown per person per month so they're easy to compare, and a year's bill is twelve months of that. Accounting, Help Desk and Business go on the same yearly bill.":
    "每年預繳。價格以每人每月列出，方便比較，全年賬單即十二個月的費用。會計、客服中心及商務都列在同一張年度賬單上。",
  "How do you keep our data safe?": "你們如何保障我們的資料安全？",
  "Each company's data sits in its own workspace, encrypted in transit and at rest, with managed backups. Who can see salaries and payslips is enforced on the server, and sensitive actions are logged.":
    "每間公司的資料都存放在獨立的工作區，傳輸及存放時均經加密，並設託管備份。誰能查看薪金和糧單，由伺服器嚴格執行；敏感操作亦會記錄在案。",
  "How long does switching take?": "轉用需要多久？",
  "We set up your company within 3 working days: offices, leave policies and pay items. You send your staff spreadsheet, and AI maps its columns to employees, leave and payroll history.":
    "我們會在 3 個工作天內為你設定好公司：辦公室、假期政策及薪酬項目。你只需傳送員工電子表格，AI 便會把各欄對應到員工、假期及薪酬記錄。",
  "How are Help Desk calls charged?": "客服中心的通話如何收費？",
  "The agent licence covers the inbox, email, chat and the softphone. Phone minutes and numbers are drawn from prepaid credit at the per-minute rates listed in the app.":
    "客服人員授權涵蓋收件匣、電郵、聊天及網絡電話。通話分鐘及號碼的費用從預付額度中扣除，按應用程式內列明的每分鐘收費計算。",
  "What does a website from $560 a year include?": "每年 {$560} 起的網站包括甚麼？",
  "We design and build it, host it, register and renew the domain name, and make the changes you send us through the year: new prices, photos, opening hours. You don't need any of our software to get one. A site with more pages or more to do costs more, so tell us about yours and we'll quote it.":
    "我們負責設計及製作、寄存網站、註冊及續期網域名稱，並在一年內按你的要求修改內容，如新價格、相片、營業時間。你無須使用我們任何軟件也可訂購。頁面更多或功能更多的網站收費較高，告訴我們你的需要，我們便會報價。",
  "We already use Xero. Can we keep it?": "我們已在使用 Xero，可以繼續用嗎？",
  "Yes. The Xero integration is included with Accounting, so you can push finalised records into Xero, or move your books over to Lead Mighty when you're ready.":
    "可以。會計已包括 Xero 整合，你可以把已定稿的記錄推送到 Xero，或在準備好時把賬簿轉移到領先。",
};
