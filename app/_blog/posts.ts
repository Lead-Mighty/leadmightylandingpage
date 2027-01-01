import type { ResourceKey, SitePage, SolutionKey } from "../_components/site-pages";
import { OFFICIAL } from "../_components/solution-content";
import { VENDORS } from "../_lib/payroll-prices";
import type { Answer } from "./parts";

/*
 * The blog: English only, one post per question people in Singapore search for.
 * To add one, write its body in this folder, list it in bodies.tsx and describe
 * it here; the index, the sitemap and the structured data follow.
 *
 * Every rule and figure is read from the official page in `sources`. No made-up
 * customers, staff or stories: a joke is fine, an invented case is not. Each
 * post opens with a photo: a real place in Singapore where there is one. The
 * posts about software open with a drawn price slip (scripts/draw-slips.mjs).
 */

export type Post = SitePage & {
  slug: string;
  title: string;
  /** Under the title, and on the index. */
  intro: string;
  /** YYYY-MM-DD. Move `updated` when the text changes, not when the code does. */
  published: string;
  updated: string;
  /** What it is about, in a word or two. */
  topic: "Leave" | "Pay" | "CPF" | "Leaving a job" | "Software";
  /** At the top of the post, on its card and in link previews. Licences: public/blog/CREDITS.md. */
  photo: { src: string; alt: string; caption?: string; credit?: { name: string; href: string } };
  answers: Answer[];
  sources: { name: string; href: string }[];
  /** Under the sources, where the usual line about MOM doesn't fit. */
  sourcesNote?: string;
  /** The product page and the free tool to offer at the end. */
  product: SolutionKey;
  tool: ResourceKey;
};

const MOM = {
  holidayPay: { name: "MOM, public holidays: entitlement and pay", href: "https://www.mom.gov.sg/employment-practices/public-holidays-entitlement-and-pay" },
  saturday: {
    name: "MOM, holidays on a rest day or non-working day",
    href: "https://www.mom.gov.sg/faq/public-holidays/is-an-employee-entitled-to-another-day-off-if-a-public-holiday-falls-on-a-rest-day-or-non-working-day",
  },
  aws: { name: "MOM, AWS, bonus and variable pay", href: "https://www.mom.gov.sg/employment-practices/salary/variable-wage-components" },
  awsLess: {
    name: "MOM, AWS with under 12 months' service",
    href: "https://www.mom.gov.sg/faq/salary/if-i-ve-worked-for-a-company-for-less-than-12-months-am-i-entitled-to-an-aws-or-13th-month-bonus",
  },
  notice: { name: "MOM, termination with notice", href: "https://www.mom.gov.sg/employment-practices/termination-of-employment/termination-with-notice" },
  termination: { name: "MOM, what is termination", href: "https://www.mom.gov.sg/employment-practices/termination-of-employment/what-is-termination" },
  paying: { name: "MOM, paying salary", href: "https://www.mom.gov.sg/employment-practices/salary/paying-salary" },
  rates: { name: "MOM, monthly and daily salary", href: "https://www.mom.gov.sg/employment-practices/salary/monthly-and-daily-salary" },
  clinics: { name: "MOM, limiting staff to certain clinics", href: "https://www.mom.gov.sg/faq/sick-leave/can-employers-limit-employees-going-to-specific-clinics" },
  returnEarly: {
    name: "MOM, returning before sick leave ends",
    href: "https://www.mom.gov.sg/faq/sick-leave/can-my-employer-ask-me-to-return-to-work-before-the-end-of-my-sick-leave-period",
  },
  childcare: {
    name: "MOM, refusing childcare leave",
    href: "https://www.mom.gov.sg/faq/childcare-leave/can-an-employer-reject-my-paid-childcare-leave-application-for-work-reasons",
  },
  flexible: { name: "MOM, flexible work arrangements", href: "https://www.mom.gov.sg/employment-practices/good-work-practices/flexible-work-arrangements" },
  leaveCases: { name: "MOM, annual leave in special situations", href: "https://www.mom.gov.sg/employment-practices/leave/annual-leave/special-situations" },
};

const CPF = {
  wages: { name: "CPF Board, what counts as wages", href: "https://www.cpf.gov.sg/employer/employer-obligations/what-constitutes-wages-for-cpf-contributions" },
  list: {
    name: "CPF Board, which payments attract CPF (PDF)",
    href: "https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/6jan2026_which_allowances_and_payments_attract_cpf_contributions.pdf",
  },
  late: { name: "CPF Board, late payment", href: "https://www.cpf.gov.sg/employer/compliance-and-rectifications/enforcement-and-penalties-for-non-compliance" },
};

const GRANT = {
  edge: { name: "Enterprise Singapore, EDGE Grant", href: "https://www.enterprisesg.gov.sg/financial-support/edge-grant" },
  hrms: {
    name: "Enterprise Singapore, the grant for HR systems",
    href: "https://www.enterprisesg.gov.sg/financial-support/edge-grant/automation-and-digitalisation/single-function-solutions/human-resource-management-system",
  },
  list: { name: "IMDA, pre-approved HR systems and their packages", href: "https://smesgodigital.gov.sg/web/category/1/human-resource-management-system--hrms-" },
};

/** The price pages of the vendors named, or of them all. */
const pricePages = (...names: string[]) => VENDORS.filter((v) => !names.length || names.includes(v.name)).map((v) => ({ name: `${v.name}, prices`, href: v.href }));

const PRICES_NOTE =
  "Read on 28 December 2026. Prices and plans change, so look at the vendor's own page before you decide. If one of these is out of date, tell us and we'll correct it. The product names belong to their owners, and none of them had a hand in this.";

const DAY = "2026-12-28";

const post = (p: Omit<Post, "path" | "name" | "line" | "published" | "updated"> & { published?: string; updated?: string }): Post => ({
  published: DAY,
  updated: DAY,
  ...p,
  path: `/blog/${p.slug}`,
  name: p.title,
  line: p.intro,
});

/** Newest first; the first one leads the index. */
export const POSTS: Post[] = [
  post({
    slug: "long-weekends-2027-singapore",
    title: "Long weekends in 2027, and the three days in May to book first",
    intro: "Every public holiday, and where ten days of leave turn into 27 days off.",
    updated: "2027-01-01",
    topic: "Leave",
    photo: { src: "/blog/long-weekends.jpg", alt: "Travellers pushing a luggage trolley through a departure hall at Changi Airport", caption: "Changi Airport" },
    seo: {
      title: "Long Weekends 2027 Singapore: Best Days to Take Leave | Lead Mighty",
      shareTitle: "Long weekends in 2027, and the three days in May to book first",
      description:
        "Singapore's 2027 public holidays and long weekends, the best days to take leave, and a calendar to try your own dates. Ten days of leave can get you 27 days off.",
    },
    answers: [
      ["Best days to take leave", "18, 19 and 21 May"],
      ["What that gets you", "9 days off for 3"],
      ["Long weekends that need no leave", "5"],
      ["All four bridges together", "27 days off for 10"],
    ],
    sources: [OFFICIAL.holidays, MOM.holidayPay],
    product: "leave",
    tool: "holidays",
  }),
  post({
    slug: "payroll-software-singapore-comparison",
    title: "Nine payroll systems in Singapore, priced for your company",
    intro: "We make one of them. Here are the other eight as well, including the two that cost less.",
    topic: "Software",
    photo: {
      src: "/blog/price-lists.png",
      alt: "A printed list of payroll prices for ten people, with Lead Mighty's $50 marked in yellow",
      caption: "A month for ten people, with payroll, leave and claims",
    },
    seo: {
      title: "Payroll Software in Singapore: 9 Prices Compared | Lead Mighty",
      shareTitle: "Nine payroll systems in Singapore, priced for your company",
      description:
        "What payroll software costs in Singapore, from nine vendors' own price pages. Type in your headcount and compare Talenox, HReasily, Swingvy, Payboy and more.",
    },
    answers: [
      ["Ten people, lowest of the nine", "Singroll, $25 a month"],
      ["Lead Mighty, for the same", "$50 a month"],
      ["Highest of the nine", "Employment Hero, $120"],
      ["Can send IR8A to IRAS", "All nine"],
    ],
    sources: [...pricePages(), OFFICIAL.irasVendors, GRANT.list, OFFICIAL.records],
    sourcesNote: PRICES_NOTE,
    product: "payroll",
    tool: "cpf",
  }),
  post({
    slug: "public-holiday-on-saturday-singapore",
    title: "The public holiday is on a Saturday. What do your staff get?",
    intro: "It happens three times in 2027, and Chinese New Year is the one people miss.",
    updated: "2027-01-01",
    topic: "Leave",
    photo: {
      src: "/blog/chinatown.jpg",
      alt: "Lanterns and Chinese New Year figures outside a temple in Chinatown, Singapore",
      caption: "Chinatown at Chinese New Year",
      credit: { name: "Jakub Hałun, CC BY 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=146458925" },
    },
    seo: {
      title: "Public Holiday on a Saturday in Singapore: Off in Lieu or Pay? | Lead Mighty",
      shareTitle: "The public holiday is on a Saturday. What do your staff get?",
      description:
        "When a public holiday falls on a Saturday in Singapore, a five-day-week employee gets a day off in lieu or a day's pay. Who chooses, and the three dates in 2027.",
    },
    answers: [
      ["If they don't work Saturdays", "A day off or a day's pay"],
      ["Who chooses", "The employer"],
      ["If they do", "That day off, paid"],
      ["If it's their rest day", "The next working day off"],
    ],
    sources: [MOM.holidayPay, MOM.saturday, OFFICIAL.holidays],
    product: "leave",
    tool: "holidays",
  }),
  post({
    slug: "is-13th-month-bonus-compulsory-singapore",
    title: "Is the 13th month bonus compulsory in Singapore?",
    intro: "What AWS is, when you owe it, and how much of it arrives after CPF.",
    topic: "Pay",
    photo: { src: "/blog/bonus.jpg", alt: "Five hands holding red packets together in a circle" },
    seo: {
      title: "Is AWS (13th Month Bonus) Compulsory in Singapore? | Lead Mighty",
      shareTitle: "Is the 13th month bonus compulsory in Singapore?",
      description:
        "AWS is not compulsory in Singapore unless the contract says so. How it's pro-rated, what happens when someone leaves, and how much CPF comes off it, with sums.",
    },
    answers: [
      ["Compulsory by law", "No"],
      ["If it's in the contract", "Yes, you owe it"],
      ["Does it need CPF", "Yes"],
      ["Joined or left mid-year", "Whatever the contract says"],
    ],
    sources: [MOM.aws, MOM.awsLess, CPF.wages, OFFICIAL.cpfCeiling],
    product: "payroll",
    tool: "cpf",
  }),
  post({
    slug: "allowances-subject-to-cpf-singapore",
    title: "Which allowances need CPF? Transport, meals, phones and ang bao",
    intro: "One question that sorts most of them, and a list to look up the rest.",
    topic: "CPF",
    photo: { src: "/blog/receipts.jpg", alt: "Someone sorting receipts on a desk beside a calculator" },
    seo: {
      title: "Is Transport, Meal or Phone Allowance Subject to CPF? | Lead Mighty",
      shareTitle: "Which allowances need CPF? Transport, meals, phones and ang bao",
      description:
        "A fixed transport, meal or phone allowance needs CPF in Singapore. Paying back a work expense doesn't. Look up 31 payments from the CPF Board's own list.",
    },
    answers: [
      ["Fixed allowance every month", "CPF"],
      ["Paying back a work expense", "No CPF"],
      ["Cash gifts, ang bao included", "CPF"],
      ["Gifts that aren't cash", "No CPF"],
    ],
    sources: [CPF.list, CPF.wages, CPF.late],
    product: "claims",
    tool: "cpf",
  }),
  post({
    slug: "psg-edge-grant-hr-software-singapore",
    title: "The PSG has ended. Is the EDGE Grant worth it for HR software?",
    intro: "It pays for half of the first year. For a small team, look at what half comes to.",
    topic: "Software",
    photo: {
      src: "/blog/grant-slip.png",
      alt: "A bill for $2,900 with $1,450 taken off by the EDGE Grant, marked in yellow",
      caption: "QuickHR's package for up to ten people, before and after the grant",
    },
    seo: {
      title: "PSG for HR Software Is Now the EDGE Grant: Worth It? | Lead Mighty",
      shareTitle: "The PSG has ended. Is the EDGE Grant worth it for HR software?",
      description:
        "The EDGE Grant replaced Enterprise Singapore's PSG in September 2026. What it pays for HR and payroll software, how to apply, and when the full price is cheaper.",
    },
    answers: [
      ["What replaced the PSG", "The EDGE Grant"],
      ["For HR software", "Half, up to $10,000"],
      ["Apply", "Before you pay anything"],
      ["The money comes", "After you've paid it all"],
    ],
    sources: [GRANT.edge, GRANT.hrms, GRANT.list, ...pricePages("Swingvy", "BrioHR", "HReasily")],
    sourcesNote: `${PRICES_NOTE} Whether you get the grant is Enterprise Singapore's decision.`,
    product: "payroll",
    tool: "cpf",
  }),
  post({
    slug: "notice-period-singapore",
    title: "How to count a notice period and get the last day right",
    intro: "With a counter, the difference between taking leave and trading it, and when the last salary is due.",
    updated: "2027-01-01",
    topic: "Leaving a job",
    photo: { src: "/blog/handshake.jpg", alt: "Two colleagues shaking hands in an office" },
    seo: {
      title: "Notice Period Calculator Singapore: Find the Last Day | Lead Mighty",
      shareTitle: "How to count a notice period and get the last day right",
      description:
        "Enter the day notice is given to get the last working day in Singapore. With how annual leave and MCs affect it, leave encashment, and when final salary is due.",
    },
    answers: [
      ["The day notice is given", "Counts as day one"],
      ["Weekends and public holidays", "Count"],
      ["An MC during notice", "Counts too"],
      ["Reservist during notice", "Adds to it"],
    ],
    sources: [MOM.notice, MOM.paying, MOM.rates, CPF.list],
    product: "leave",
    tool: "partMonth",
  }),
  post({
    slug: "can-employer-reject-leave-mc-resignation",
    title: "Can the boss say no? Leave, MCs, resignations and five more",
    intro: "Eight things people ask for at work, and who gets the last word on each.",
    updated: "2027-01-01",
    topic: "Leave",
    photo: { src: "/blog/two-colleagues.jpg", alt: "A colleague standing at a desk, talking to a man at his laptop" },
    seo: {
      title: "Can an Employer Reject Leave, an MC or a Resignation? | Lead Mighty",
      shareTitle: "Can the boss say no? Leave, MCs, resignations and five more",
      description:
        "Can your employer reject annual leave, an MC, childcare leave or your resignation in Singapore? Eight common requests and what MOM says about each.",
    },
    answers: [
      ["Your resignation", "No"],
      ["An MC from a registered doctor", "No"],
      ["The dates of your annual leave", "Yes"],
      ["Childcare leave", "Yes, but carefully"],
    ],
    sources: [MOM.termination, MOM.clinics, MOM.returnEarly, MOM.leaveCases, MOM.childcare, MOM.flexible, OFFICIAL.hours, OFFICIAL.sickLeave],
    product: "leave",
    tool: "sick",
  }),
  post({
    slug: "how-to-do-payroll-in-singapore",
    title: "How to do payroll in Singapore for your first employee",
    intro: "By hand, once, from someone who sells software for it.",
    updated: "2027-01-01",
    topic: "Pay",
    photo: { src: "/blog/cafe-owner.jpg", alt: "A woman in an apron working on a laptop at a café counter" },
    seo: {
      title: "How to Do Payroll in Singapore for 1 or 2 Employees | Lead Mighty",
      shareTitle: "How to do payroll in Singapore for your first employee",
      description:
        "Payroll for one or two people in Singapore, step by step: a part month's pay, CPF, SDL, the payslip and IR8A, worked through on a $3,500 salary.",
    },
    answers: [
      ["Salary", "Within 7 days of month-end"],
      ["Payslip", "Within 3 working days"],
      ["CPF", "By the last day of the month"],
      ["IR8A", "By 1 March"],
    ],
    sources: [MOM.paying, MOM.rates, OFFICIAL.payslips, OFFICIAL.cpfRates, OFFICIAL.cpfDue, OFFICIAL.sdl, OFFICIAL.ais],
    product: "payroll",
    tool: "payslip",
  }),
  post({
    slug: "free-payroll-software-singapore",
    title: "Free payroll software in Singapore, and what free gets you",
    intro: "One free plan, one free way without software, and the point where both run out.",
    topic: "Software",
    photo: { src: "/blog/free-tag.png", alt: "A price tag that says $0, for up to four people" },
    seo: {
      title: "Free Payroll Software in Singapore: What You Get | Lead Mighty",
      shareTitle: "Free payroll software in Singapore, and what free gets you",
      description:
        "Is there free payroll software in Singapore? One plan is free for up to four people. What it leaves out, how to do payroll for nothing, and what comes after a trial.",
    },
    answers: [
      ["Free for good", "Singroll, up to 4 people"],
      ["Free without software", "A calculator and CPF EZPay"],
      ["Free trials", "7 to 30 days"],
      ["At five people", "From about $19 a month"],
    ],
    sources: [
      ...pricePages("Singroll", "Payboy", "SimplePay", "HReasily", "Talenox", "Lead Mighty"),
      { name: "CPF Board, CPF EZPay", href: "https://www.cpf.gov.sg/employer/making-cpf-contributions/submitting-cpf-contributions-via-cpf-ezpay" },
      OFFICIAL.payslips,
      OFFICIAL.ais,
      CPF.late,
    ],
    sourcesNote: PRICES_NOTE,
    product: "payroll",
    tool: "payslip",
  }),
];

export const POST_BY_SLUG: Record<string, Post | undefined> = Object.fromEntries(POSTS.map((p) => [p.slug, p]));
