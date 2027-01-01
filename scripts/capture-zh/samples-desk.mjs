/* ══════════════════════════════════════════════════════════════════════════
   The help desk of the same made-up bakery, Pandan Lane Bakery: its inbox,
   one ticket, a call and its summary, the live board, the website chat, the
   contact page, the help centre, the reply targets and the reports.

   Nothing is saved (see samples.mjs). The customers are invented, and their
   addresses end in .example. "Now" is the moment the stories are set in:
   Monday 28 December 2026, 9.02 in the morning.
   ══════════════════════════════════════════════════════════════════════════ */

const MIN = 60_000;
const NOW = new Date("2026-12-28T09:02:00+08:00").getTime();
const ago = (minutes) => NOW - minutes * MIN;
const FACES = { "Serena Wong": "serena-wong", "Marcus Lim": "marcus-lim", "Wei Lin Tan": "wei-lin-tan" };
const face = (name) => (FACES[name] ? `/__sample/faces/${FACES[name]}.webp` : null);

export const WIDGET_KEY = "lmw_pandanlane";

export function desk(zh) {
  const T = (en, cn) => (zh ? cn : en);
  const shop = T("Pandan Lane Bakery", "班蘭里麵包店");
  const SUPPORT = "hello@pandanlane.example";
  const QUEUES = { orders: T("Orders", "訂單"), general: T("General", "一般查詢") };
  const AGENTS = ["Dave Ong", "Serena Wong", "Marcus Lim", "Wei Lin Tan"];
  const emp = (name) => `emp_${name.toLowerCase().replace(/ /g, "_")}`;

  /* ── Tickets ───────────────────────────────────────────────────────── */
  const ticket = (number, subject, contactName, originChannel, status, priority, assignee, lastMin, x = {}) => ({
    _id: `conv_${number}`,
    aiLanguage: null,
    aiSentiment: null,
    assigneeEmployeeId: assignee ? emp(assignee) : null,
    assigneeName: assignee,
    assigneePhotoUrl: assignee ? face(assignee) : null,
    call: null,
    contactId: `contact_${number}`,
    contactName,
    createdAt: ago(lastMin + 90),
    csat: null,
    customerAddress: originChannel === "email" ? `${contactName.toLowerCase().replace(/ /g, ".")}@mail.example` : null,
    customerWaiting: status === "open" || status === "new",
    hasRecording: false,
    lastMessageAt: ago(lastMin),
    liveChat: false,
    number,
    organizationId: null,
    organizationName: null,
    originChannel,
    priority,
    queueId: "queue_orders",
    queueName: QUEUES.orders,
    slaBreached: false,
    slaDueAt: status === "open" || status === "new" ? NOW + (priority === "urgent" ? 18 : 78) * MIN : null,
    status,
    subject,
    supportAddress: originChannel === "email" ? SUPPORT : null,
    tags: [],
    ticketType: null,
    unread: false,
    viewing: 0,
    visitor: null,
    ...x,
  });
  const TICKETS = [
    ticket(2487, T("Change my pickup to Saturday?", "可以改到星期六取貨嗎？"), "Mei Ling Tan", "email", "open", "normal", "Dave Ong", 11, { unread: true, tags: [T("pickup", "取貨")] }),
    ticket(2486, T("Is the pandan chiffon nut-free?", "班蘭戚風蛋糕含果仁嗎？"), "Arjun Menon", "chat", "open", "normal", "Marcus Lim", 4, { liveChat: true, visitor: { seenAt: ago(1), typingAt: null }, tags: [T("allergens", "致敏原")] }),
    ticket(2485, T("Call from Grace Lim", "Grace Lim 來電"), "Grace Lim", "voice", "open", "normal", "Serena Wong", 22, { hasRecording: true, tags: [T("delivery", "送貨")] }),
    ticket(2483, T("Refund for a cake that arrived damaged", "蛋糕送到時已損壞，要求退款"), "Siti Aminah", "email", "open", "urgent", "Serena Wong", 50, { aiSentiment: "negative", unread: true, tags: [T("refund", "退款")] }),
    ticket(2484, T("Corporate order: 120 bento boxes for 15 Jan", "公司訂單：1 月 15 日 120 個便當"), "Daniel Ho", "email", "pending", "high", "Dave Ong", 940, { organizationId: "org_hotel", organizationName: T("Harbourfront Hotel", "港灣酒店"), customerWaiting: false }),
    ticket(2482, T("Voicemail from +65 8222 0190", "+65 8222 0190 的留言"), "+65 8222 0190", "voice", "new", "normal", null, 35, { queueId: "queue_general", queueName: QUEUES.general, unread: true }),
    ticket(2480, T("Invoice copy for December", "索取 12 月發票副本"), "Joanne Teo", "email", "on_hold", "low", "Dave Ong", 1260, { organizationId: "org_verdant", organizationName: T("Verdant Café Group", "翠園咖啡集團"), customerWaiting: false }),
    ticket(2481, T("Do you deliver to Jurong West?", "可以送貨到裕廊西嗎？"), "Rahul Sharma", "chat", "solved", "normal", "Marcus Lim", 1330, { customerWaiting: false, csat: "good" }),
    ticket(2479, T("Gift card balance", "禮品卡餘額"), "Kelvin Ng", "manual", "solved", "low", "Wei Lin Tan", 1500, { customerWaiting: false }),
  ];
  const byNumber = (n) => TICKETS.find((t) => t.number === n);

  /* ── One email ticket, four messages long ──────────────────────────── */
  const message = (n, kind, authorKind, authorName, minutes, body, x = {}) => ({ _id: `msg_${n}`, authorKind, authorName, authorPhotoUrl: authorName ? face(authorName) : null, body, call: null, createdAt: ago(minutes), email: null, kind, ...x });
  const mail = (from, to, subject) => ({ email: { attachments: [], delivery: null, error: null, from, subject, to: [to] } });
  const PICKUP = T("Change my pickup to Saturday?", "可以改到星期六取貨嗎？");
  const meiLing = "mei.ling.tan@mail.example";
  const emailTicket = {
    canAct: true,
    canReassign: true,
    canReply: true,
    ccDefaults: [],
    chat: null,
    contact: { _id: "contact_2487", companyName: null, deleted: false, identities: [{ kind: "email", value: meiLing }, { kind: "phone", value: "+6591230041" }], name: "Mei Ling Tan" },
    conversation: byNumber(2487),
    mergedInto: null,
    messages: [
      message(1, "email_in", "customer", null, 768, T(
        "Hi there,\n\nI ordered two sourdough loaves and a kaya butter cake for pickup on Tuesday (order PL-10482). Something has come up at work. Could I collect them on Saturday morning instead?\n\nThanks!\nMei Ling",
        "你好，\n\n我訂了兩個酸種麵包和一個咖央牛油蛋糕，原定星期二取貨（訂單 PL-10482）。公司臨時有事，可以改到星期六早上取嗎？\n\n謝謝！\nMei Ling",
      ), mail(meiLing, SUPPORT, PICKUP)),
      message(2, "email_out", "agent", "Dave Ong", 42, T(
        "Hi Mei Ling,\n\nOf course. I've moved order PL-10482 to Saturday 2 January, 9am to 12pm, at our Tiong Bahru shop. Nothing else changes.\n\nDave\nPandan Lane Bakery",
        "Mei Ling 你好，\n\n沒問題。訂單 PL-10482 已改為 1 月 2 日星期六上午 9 時至 12 時，在中峇魯店取貨，其他不變。\n\nDave\n班蘭里麵包店",
      ), mail(SUPPORT, meiLing, `Re: ${PICKUP}`)),
      message(3, "email_in", "customer", null, 11, T(
        "Thank you! One more thing: could you add a seeded rye loaf to the same order?",
        "謝謝！還有一件事：可以在同一張訂單加一個雜穀黑麥麵包嗎？",
      ), mail(meiLing, SUPPORT, `Re: ${PICKUP}`)),
      message(4, "note", "agent", "Serena Wong", 7, T("Seeded rye is sold out for Saturday. Wholemeal sourdough is still available.", "星期六的雜穀黑麥麵包已售罄，全麥酸種麵包仍有貨。")),
    ],
    replyAddresses: [meiLing],
    replyChannels: ["email"],
    sla: { createdAt: ago(768), firstReplyBreached: false, firstReplyDueAt: ago(768) + 240 * MIN, firstRespondedAt: ago(42), nextReplyBreached: false, nextReplyDueAt: NOW + 78 * MIN, paused: false, solveBreached: false, solveDueAt: NOW + 680 * MIN, solvedAt: null },
    viewerEmployeeId: emp("Dave Ong"),
    viewers: [],
  };
  const catchup = {
    summary: T(
      "Mei Ling moved the pickup of order PL-10482 from Tuesday to Saturday 2 January, and Dave confirmed it. She now wants to add a seeded rye loaf, which is sold out for Saturday.",
      "Mei Ling 將訂單 PL-10482 的取貨日由星期二改為 1 月 2 日星期六，Dave 已確認。她現在想加一個雜穀黑麥麵包，但星期六已售罄。",
    ),
    nextSteps: [T("Offer the wholemeal sourdough instead", "建議改訂全麥酸種麵包"), T("Update the order once she agrees", "她同意後更新訂單")],
    createdAt: ago(1),
    byName: "Dave Ong",
    newer: 0,
  };

  /* ── One call, recorded and summarised ─────────────────────────────── */
  const callTicket = {
    ...emailTicket,
    contact: { _id: "contact_2485", companyName: null, deleted: false, identities: [{ kind: "phone", value: "+6591234412" }], name: "Grace Lim" },
    conversation: byNumber(2485),
    messages: [
      message(11, "call", "customer", null, 26, "", {
        call: { _id: "call_1", direction: "inbound", status: "completed", from: "+6591234412", to: "+6561234567", answeredAt: ago(26), endedAt: ago(22.9), agentName: "Serena Wong", voicemailSeconds: null, hasVoicemail: false, recordingSeconds: 184, hasRecording: true, recordingDeleted: false, billedMicros: 0, recordingSummarised: true, voicemailSummarised: false },
      }),
      message(12, "note", "agent", "Serena Wong", 21, T(
        "Call summary\nGrace asked if a 2 kg durian cake can reach Bedok on 31 December before 6pm. Serena offered the 3pm to 5pm slot with a $12 delivery fee, and Grace agreed. She will pay by PayNow today.\n\nNext steps\n• Send the PayNow request\n• Book the 3pm to 5pm delivery",
        "通話摘要\nGrace 查詢 2 公斤榴槤蛋糕能否在 12 月 31 日下午 6 時前送到勿洛。Serena 建議下午 3 時至 5 時的時段，送貨費 $12，Grace 同意，今天會用 PayNow 付款。\n\n跟進事項\n• 發出 PayNow 收款要求\n• 預約下午 3 時至 5 時送貨",
      )),
    ],
    replyAddresses: ["+6591234412"],
    replyChannels: ["voice"],
    sla: { ...emailTicket.sla, createdAt: ago(26), firstReplyDueAt: ago(26) + 60 * MIN, firstRespondedAt: ago(26) },
  };
  const get = (args) => (args.conversationId === "conv_2485" ? callTicket : emailTicket);
  const others = (args) => {
    const t = get({ conversationId: args.contactId === "contact_2485" ? "conv_2485" : "conv_2487" });
    const row = (c) => ({ _id: c._id, assigneeName: c.assigneeName, createdAt: c.createdAt, lastMessageAt: c.lastMessageAt, number: c.number, originChannel: c.originChannel, status: c.status, subject: c.subject });
    const earlier = { _id: "conv_2391", assigneeName: "Marcus Lim", createdAt: ago(30240), lastMessageAt: ago(30100), number: 2391, originChannel: "chat", status: "solved", subject: T("Do you have eggless cakes?", "有無蛋蛋糕嗎？") };
    return { contact: { ...t.contact, firstSeenAt: ago(30240), lastSeenAt: t.conversation.lastMessageAt, openTickets: 1, organizationId: null, organizationName: null, tickets: 2, ticketsCapped: false }, tickets: [row(t.conversation), earlier] };
  };

  /* ── The team, and who is on the phone ─────────────────────────────── */
  const agent = (name, presence, x = {}) => ({ agentId: `agent_${emp(name)}`, idleSince: ago(6), live: presence === "online", name, photoUrl: face(name), presence, ringing: false, transfersOnly: false, voiceBusy: false, ...x });
  const live = {
    agents: [agent("Dave Ong", "online"), agent("Serena Wong", "online", { voiceBusy: true }), agent("Marcus Lim", "online", { ringing: true }), agent("Wei Lin Tan", "away")],
    callbacks: [{ _id: "call_cb", conversationId: "conv_2482", from: "+6582220190", requestedAt: ago(9), queueName: QUEUES.general }],
    calls: [
      { _id: "call_q", conversationId: "conv_2488", direction: "inbound", from: "+6598765432", to: "+6561234567", status: "ringing", queuedAt: NOW - 42_000, answeredAt: null, agentName: null, queueName: QUEUES.orders, contactName: "Joanne Teo", ringing: ["Marcus Lim"], ringingMe: false },
      { _id: "call_t", conversationId: "conv_2489", direction: "inbound", from: "+6590017788", to: "+6561234567", status: "in_progress", queuedAt: ago(4), answeredAt: NOW - 201_000, agentName: "Serena Wong", queueName: QUEUES.orders, contactName: "Hafizah Noor", ringing: [], ringingMe: false },
    ],
  };
  const home = {
    breached: 0,
    callbacks: [],
    following: [byNumber(2483)],
    mine: { new: 0, on_hold: 1, open: 1, pending: 1 },
    nextUp: [2483, 2487, 2486, 2485, 2482].map(byNumber),
    solvedThisWeek: 14,
    unassigned: 1,
    updates: [2487, 2486, 2485].map(byNumber),
    voicemails: [],
    waitingChats: [{ contactName: "Arjun Menon", conversationId: "conv_2486", since: ago(4) }],
  };

  /* ── Help centre ───────────────────────────────────────────────────── */
  const HELP = [
    [T("Orders and pickup", "訂單及取貨"), [T("How do I change my pickup day?", "如何更改取貨日期？"), T("How far ahead should I order a cake?", "蛋糕要提前多久預訂？"), T("Can someone else collect my order?", "可以請別人代取訂單嗎？")]],
    [T("Delivery", "送貨"), [T("Where do you deliver, and what does it cost?", "送貨範圍及收費"), T("What if nobody is home?", "送貨時沒有人在家怎麼辦？")]],
    [T("Cakes and allergens", "蛋糕及致敏原"), [T("Which cakes are nut-free?", "哪些蛋糕不含果仁？"), T("Do you make eggless cakes?", "有無蛋蛋糕嗎？")]],
    [T("Paying", "付款"), [T("Which payment methods do you accept?", "接受哪些付款方式？"), T("How do refunds work?", "如何辦理退款？")]],
  ];
  const slugOf = (i, j) => `article-${i + 1}-${j + 1}`;
  const centre = { chatKey: WIDGET_KEY, orgName: shop, sections: HELP.map(([name, titles], i) => ({ name, articles: titles.map((title, j) => ({ slug: slugOf(i, j), title })) })), title: T("Pandan Lane Help", "班蘭里幫助中心") };

  /* ── Website chat, answered by the assistant ───────────────────────── */
  const bot = T("Pandan, AI assistant", "Pandan（AI 助理）");
  const say = (n, from, authorName, minutes, body) => ({ _id: `wmsg_${n}`, from, authorName, body, createdAt: ago(minutes) });
  const chat = {
    status: "active",
    agentName: bot,
    agentTypingAt: null,
    messages: [
      say(1, "visitor", null, 3, T("Hi, is the pandan chiffon cake nut-free?", "你好，班蘭戚風蛋糕含果仁嗎？")),
      say(2, "agent", bot, 2.8, T(
        "Yes. Our pandan chiffon has no nuts in it. It is baked in a kitchen that also handles almonds and walnuts, so we can't promise it is free of traces.",
        "不含。我們的班蘭戚風蛋糕沒有果仁，但廚房同時處理杏仁和核桃，無法保證完全沒有微量果仁。",
      )),
      say(3, "visitor", null, 1.5, T("OK. Can I pick one up today at Tiong Bahru?", "好的。今天可以在中峇魯店取一個嗎？")),
      say(4, "agent", bot, 1.3, T(
        "Whole cakes need a day's notice, so I'll pass you to the team to check today's stock. One moment.",
        "整個蛋糕需提前一天預訂，我請同事為你查看今天的存貨，請稍候。",
      )),
      say(5, "agent", "Marcus", 0.4, T("Hi, Marcus here. We have two left today. Shall I hold one for you until 6pm?", "你好，我是 Marcus。今天還有兩個，要幫你留一個到下午 6 時嗎？")),
    ],
    survey: null,
    askEmail: false,
    canCall: true,
    call: null,
  };
  const widget = (a, real) => ({
    canCall: true,
    color: "#0f766e",
    fields: [],
    greeting: T("Hi! Ask us about orders, pickup or delivery.", "你好！歡迎查詢訂單、取貨或送貨。"),
    kind: "chat",
    logoUrl: null,
    online: true,
    options: real?.options ?? { autoOpenSeconds: 0, awayText: "", emailField: "optional", hideOnMobile: false, hideWhenOffline: false, launcher: "icon", launcherLabel: "", messagePlaceholder: "", nameField: "required", onlineText: "", position: "right", showLogo: false, startLabel: "", whenBusy: "callback" },
    teamName: shop,
  });
  const contactPage = {
    about: T("Open daily, 7am to 6pm.\n57 Eng Hoon Street, Tiong Bahru.", "每日上午 7 時至下午 6 時營業。\n中峇魯 Eng Hoon Street 57 號。"),
    articles: HELP.slice(0, 2).flatMap(([, titles], i) => titles.slice(0, 2).map((title, j) => ({ title, url: `/help/pandan-lane/${slugOf(i, j)}` }))),
    channels: { call: true, chat: true, message: true },
    color: "#0f766e",
    helpUrl: "/help/pandan-lane",
    links: [{ label: T("Menu", "餐牌"), url: "https://pandanlane.example/menu" }, { label: T("Order online", "網上訂購"), url: "https://pandanlane.example/order" }],
    logoUrl: null,
    name: shop,
    phone: "+65 6123 4567",
    poweredBy: { name: zh ? "領先" : "Lead Mighty", url: "https://www.leadmighty.com" },
    publicKey: WIDGET_KEY,
    tagline: T("Fresh bread and kaya cakes, baked every morning in Tiong Bahru", "每天早上在中峇魯新鮮出爐的麵包和咖央蛋糕"),
    whatsapp: "+65 9123 4567",
  };

  /* ── Reports: the last 30 days ─────────────────────────────────────── */
  const DAYS = Array.from({ length: 30 }, (_, i) => new Date(NOW - (29 - i) * 1440 * MIN + 8 * 60 * MIN).toISOString().slice(0, 10));
  const PER_DAY = [11, 14, 9, 6, 12, 15, 13, 12, 16, 8, 7, 13, 15, 14, 12, 17, 9, 8, 14, 16, 15, 18, 21, 12, 10, 19, 22, 17, 4, 3];
  const opened = PER_DAY.reduce((a, b) => a + b, 0);
  const reports = (args, real) => {
    const r = (x) => (real?.calls?.answerRate > 1 ? Math.round(x * 100) : x); // a share, as the app keeps it
    const brackets = real?.efficiency?.brackets?.map((b) => b.bracket) ?? ["under_1h", "1h_8h", "8h_24h", "1d_7d", "over_7d"];
    const sla = (first, solve, measured) => ({ firstResponse: r(first), resolution: r(solve), measured });
    return {
      from: NOW - 30 * 1440 * MIN,
      truncated: false,
      tickets: { opened, solved: 371, byChannel: { voice: 92, email: 158, chat: 129, manual: opened - 379 }, perDay: DAYS.map((date, i) => ({ date, count: PER_DAY[i] })), medianFirstResponseMins: 14, medianResolutionMins: 212 },
      sla: sla(0.94, 0.91, 371),
      slaByPriority: [["urgent", 0.97, 0.9, 21], ["high", 0.95, 0.92, 64], ["normal", 0.94, 0.91, 243], ["low", 0.91, 0.93, 43]].map(([priority, a, b, n]) => ({ priority, sla: sla(a, b, n) })),
      slaByPolicy: [],
      efficiency: { oneTouch: r(0.62), oneTouchMeasured: 371, reopened: r(0.04), brackets: brackets.map((bracket, i) => ({ bracket, count: [148, 131, 58, 29, 5][i] ?? 0 })) },
      arrivals: Array.from({ length: 7 }, (_, d) => Array.from({ length: 24 }, (_, h) => (h < 7 || h > 19 ? 0 : Math.max(0, Math.round((d === 5 || d === 6 ? 4.2 : 2.6) * (1 - Math.abs(h - 12) / 9) + ((d * 7 + h * 3) % 3) - 0.6))))),
      backlog: DAYS.map((date, i) => ({ date, backlog: 18 + ((i * 5) % 9) + (i > 20 ? 6 : 0) })),
      csat: { good: 168, bad: 9, score: r(0.95) },
      calls: { inbound: 131, answered: 118, abandoned: 7, voicemail: 6, outbound: 42, answerRate: r(0.9), avgWaitSec: 21, avgHandleSec: 196 },
      agents: [["Serena Wong", 124, 117, 52, 61, 2], ["Marcus Lim", 109, 101, 38, 47, 3], ["Dave Ong", 88, 84, 21, 36, 2], ["Wei Lin Tan", 72, 69, 7, 24, 2]].map(([name, assigned, solved, callsAnswered, good, bad]) => ({ employeeId: emp(name), name, assigned, solved, callsAnswered, good, bad })),
    };
  };

  return {
    "desk:overview": (a, real) => real && { ...real, me: { ...real.me, live: true, presence: "online" } },
    "deskConversations:counts": { mine: 3, open: 6, unassigned: 1 },
    "deskConversations:list": TICKETS,
    "deskConversations:liveNow": [],
    "deskConversations:get": get,
    "deskFields:forTicket": { fields: [], followers: [], following: false, formId: null, ticketType: null, values: [] },
    "deskFields:config": { fields: [], forms: [] },
    "deskContacts:tickets": others,
    "deskAi:catchup": (args) => (args.conversationId === "conv_2487" ? catchup : null),
    "deskViews:list": [],
    "deskViews:counts": [],
    "deskOrganizations:names": [],
    "deskEmail:addresses": [{ _id: "address_1", address: SUPPORT, name: "hello" }],
    "deskQueues:list": (a, real) => real && { ...real, queues: [{ ...real.queues[0], _id: "queue_orders", name: QUEUES.orders }, { ...real.queues[0], _id: "queue_general", name: QUEUES.general, isDefault: false }] },
    "deskAgents:live": live,
    "deskAgents:team": AGENTS.map((name, i) => ({ employeeId: emp(name), isMe: i === 0, name, photoUrl: face(name), state: i === 3 ? "away" : "online" })),
    "deskSearch:home": home,
    "deskHealth:health": (a, real) => real && { ...real, attention: [], setup: real.setup.map((x) => ({ ...x, done: true })) },
    "deskKb:centre": centre,
    "deskWidget:config": widget,
    "deskWidget:session": chat,
    "deskKb:widgetSuggestions": [],
    "deskContactPage:view": contactPage,
    "deskContactPage:availability": { canCall: true, online: true },
    "deskSla:settings": { csat: { delayMinutes: 60, enabled: true }, sla: { enabled: true, targets: [["urgent", 30, 240], ["high", 60, 480], ["normal", 240, 1440], ["low", 480, 2880]].map(([priority, firstResponseMins, resolutionMins]) => ({ priority, firstResponseMins, resolutionMins })) } },
    "deskSla:policies": [],
    "deskReports:summary": reports,
  };
}
