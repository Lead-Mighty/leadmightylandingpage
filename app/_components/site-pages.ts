import { LEGAL, type FnKey, type ModuleKey } from "./site-data";

/*
 * The pages that answer one search each: a page per HRMS function people look
 * for by name, the free tools and guides, and the blog. English only: they are
 * about Singapore's CPF, MOM and IRAS rules. The legal documents are English
 * only too. None has a /hk copy, so the language switch goes to the Hong Kong
 * home page, and the sitemap lists each once.
 */

export type SitePage = {
  path: string;
  /** In the footer, breadcrumbs and links between pages. */
  name: string;
  /** One line under the name where the page is offered. */
  line: string;
  seo: { title: string; shareTitle: string; description: string };
};

export type SolutionKey = Extract<ModuleKey, "payroll" | "attendance" | "leave" | "claims">;
export type ResourceKey =
  | "cpf"
  | "salary"
  | "overtime"
  | "partMonth"
  | "sdl"
  | "levy"
  | "holidays"
  | "workingDays"
  | "leave"
  | "childcare"
  | "maternity"
  | "sick"
  | "payslip"
  | "ir8a";

export const SOLUTIONS: Record<SolutionKey, SitePage> = {
  payroll: {
    path: "/payroll-software",
    name: "Payroll software",
    line: "CPF, payslips, bank files and IR8A",
    seo: {
      title: "Payroll Software for Small Business in Singapore | Lead Mighty",
      shareTitle: "Payroll software for small businesses in Singapore",
      description:
        "Run payroll with CPF, SDL and overtime worked out, itemised payslips, bank files and IR8A sent to IRAS. From $5 per person a month. Try it free for 30 days.",
    },
  },
  attendance: {
    path: "/attendance-system",
    name: "Attendance system",
    line: "QR and GPS clock-in, rosters and overtime",
    seo: {
      title: "Attendance System in Singapore: QR & GPS Clock-In | Lead Mighty",
      shareTitle: "Attendance system for Singapore offices, sites and shops",
      description:
        "Staff clock in by phone with a QR code or GPS. Late starts, hours and overtime are worked out and sent to payroll. From $5 per person a month.",
    },
  },
  leave: {
    path: "/leave-management-system",
    name: "Leave management system",
    line: "Balances, approvals and public holidays",
    seo: {
      title: "Leave Management System in Singapore, from $5 | Lead Mighty",
      shareTitle: "A leave management system that knows Singapore's holidays",
      description:
        "Staff apply for leave by phone, managers approve it, and balances, pro-rating and Singapore public holidays are handled. From $5 per person a month.",
    },
  },
  claims: {
    path: "/expense-claims-software",
    name: "Expense claims software",
    line: "Receipts read by AI, approved and paid",
    seo: {
      title: "Expense Claims Software in Singapore with AI Receipts | Lead Mighty",
      shareTitle: "Expense claims software that reads the receipt for you",
      description:
        "Staff photograph a receipt and AI fills in the claim. Limits, approvals and GST are checked, then it's paid with the salary. From $5 per person a month.",
    },
  },
};

export const RESOURCES: Record<ResourceKey, SitePage> = {
  cpf: {
    path: "/resources/cpf-calculator",
    name: "CPF calculator",
    line: "Employer and employee contributions for 2026 and 2027",
    seo: {
      title: "CPF Calculator 2027: Employer & Employee Contributions | Lead Mighty",
      shareTitle: "CPF calculator for 2027",
      description:
        "Work out employer and employee CPF from a monthly salary and bonus, on the 2026 and 2027 rates, by age and for new PRs. With the rate tables and rounding rules.",
    },
  },
  salary: {
    path: "/resources/salary-calculator",
    name: "Salary calculator",
    line: "Take-home pay after CPF, or the salary behind it",
    seo: {
      title: "Salary Calculator Singapore 2027: Take-Home Pay After CPF | Lead Mighty",
      shareTitle: "Salary calculator for Singapore, after CPF",
      description:
        "What a monthly salary comes to after CPF in 2027, for citizens, PRs and work pass holders, and what it costs the employer. Works backwards from take-home pay too.",
    },
  },
  overtime: {
    path: "/resources/overtime-calculator",
    name: "Overtime calculator",
    line: "Overtime, rest days and public holidays",
    seo: {
      title: "Overtime Pay Calculator Singapore: MOM's 1.5× Rate | Lead Mighty",
      shareTitle: "Overtime pay calculator for Singapore",
      description:
        "Work out overtime, rest day and public holiday pay in Singapore from a monthly basic salary, by MOM's formula. With the $2,600 and $4,500 limits explained.",
    },
  },
  partMonth: {
    path: "/resources/pro-rated-salary-calculator",
    name: "Pro-rated salary calculator",
    line: "Pay for someone who joined, left or took no-pay leave",
    seo: {
      title: "Pro-Rated Salary Calculator Singapore: Incomplete Month | Lead Mighty",
      shareTitle: "Pro-rated salary calculator for an incomplete month",
      description:
        "Work out a part month's pay in Singapore the way MOM does, for someone who joined, left or took no-pay leave. Pays out unused annual leave too.",
    },
  },
  sdl: {
    path: "/resources/sdl-calculator",
    name: "SDL calculator",
    line: "The levy, with CDAC, MBMF, SINDA and ECF",
    seo: {
      title: "SDL Calculator Singapore, with CDAC, MBMF, SINDA & ECF | Lead Mighty",
      shareTitle: "SDL calculator, with the self-help group funds",
      description:
        "Work out the month's Skills Development Levy for your team, rounded as the CPF Board rounds it, and what to take for CDAC, MBMF, SINDA or ECF. With the rate tables.",
    },
  },
  levy: {
    path: "/resources/foreign-worker-levy-calculator",
    name: "Foreign worker levy calculator",
    line: "The month's levy, and how many more you may hire",
    seo: {
      title: "Foreign Worker Levy & Quota Calculator Singapore 2027 | Lead Mighty",
      shareTitle: "Foreign worker levy and quota calculator",
      description:
        "Work out the monthly levy for S Pass and Work Permit holders by sector and tier, and how many more people your quota lets you hire. On MOM's rates for 2027.",
    },
  },
  holidays: {
    path: "/resources/public-holidays-singapore",
    name: "Public holidays 2027",
    line: "The dates, what each one gives you, and the school holidays",
    seo: {
      title: "Public Holidays 2027 Singapore: Dates & Off in Lieu | Lead Mighty",
      shareTitle: "Singapore's public holidays for 2027",
      description:
        "All 11 public holidays in Singapore for 2027, which ones earn another day off, the MOE school holidays beside them, and a file for your phone's calendar.",
    },
  },
  workingDays: {
    path: "/resources/working-days-calculator",
    name: "Working days calculator",
    line: "Days between two dates, without the holidays",
    seo: {
      title: "Working Days Calculator Singapore 2027, Month by Month | Lead Mighty",
      shareTitle: "Working days calculator for Singapore",
      description:
        "Count the working days between two dates in Singapore, with the 2026 and 2027 public holidays taken out. 2027 has 253 on a five-day week: see each month.",
    },
  },
  leave: {
    path: "/resources/annual-leave-calculator",
    name: "Annual leave calculator",
    line: "Pro-rated leave from a start and an end date",
    seo: {
      title: "Annual Leave Calculator Singapore 2027, Pro-Rated (MOM) | Lead Mighty",
      shareTitle: "Annual leave calculator for Singapore",
      description:
        "Work out pro-rated annual leave in Singapore from a start date and a last day, the way MOM counts it: completed months, 7 to 14 days, rounded at half a day.",
    },
  },
  childcare: {
    path: "/resources/childcare-leave-calculator",
    name: "Childcare leave calculator",
    line: "6 days, 2 days, or the new 8, 10 and 12",
    seo: {
      title: "Childcare Leave Calculator Singapore 2027: 6 to 12 Days | Lead Mighty",
      shareTitle: "Childcare leave calculator for 2027",
      description:
        "How many days of childcare leave a parent gets in 2027, pro-rated for joiners and leavers, what the Government pays back, and the new 8, 10 or 12 days from 2028.",
    },
  },
  maternity: {
    path: "/resources/maternity-leave-calculator",
    name: "Maternity leave calculator",
    line: "The dates, the weeks and who pays for them",
    seo: {
      title: "Maternity Leave Calculator Singapore 2027: Dates & Pay | Lead Mighty",
      shareTitle: "Maternity leave calculator for Singapore",
      description:
        "Enter a due date to get 16 or 12 weeks of maternity leave in dates, when to tell the employer, and who pays. With paternity and shared parental leave for 2027.",
    },
  },
  sick: {
    path: "/resources/sick-leave-calculator",
    name: "Sick leave calculator",
    line: "Paid MC and hospitalisation days by months worked",
    seo: {
      title: "Sick Leave Calculator Singapore: MC Entitlement by Month | Lead Mighty",
      shareTitle: "Sick leave calculator for Singapore",
      description:
        "How many days of paid MC and hospitalisation leave an employee has in Singapore, from the day they started. 5 days after three months, 14 after six.",
    },
  },
  payslip: {
    path: "/resources/itemised-payslip-template",
    name: "Itemised payslip template",
    line: "Fill it in and print it, or download the Excel file",
    seo: {
      title: "Itemised Payslip Template Singapore, Free Excel & PDF | Lead Mighty",
      shareTitle: "A free itemised payslip template for Singapore",
      description:
        "A payslip template with every item MOM requires. Fill it in on the page and save it as a PDF, or download the Excel file. Free, with no sign-up.",
    },
  },
  ir8a: {
    path: "/resources/how-to-submit-ir8a",
    name: "How to submit IR8A",
    line: "The steps, the forms and the 1 March deadline",
    seo: {
      title: "How to Submit IR8A to IRAS for 2026 Income, Step by Step | Lead Mighty",
      shareTitle: "How to submit IR8A to IRAS, step by step",
      description:
        "Who needs an IR8A, which appendix goes with it, and how to submit it to IRAS by 1 March 2027 through payroll software or myTax Portal.",
    },
  },
};

export const RESOURCES_HUB: SitePage = {
  path: "/resources",
  name: "Free tools",
  line: "Calculators for pay, leave and levies, and a payslip",
  seo: {
    title: "Free HR & Payroll Tools for Singapore Employers | Lead Mighty",
    shareTitle: "Free HR and payroll tools for Singapore employers",
    description:
      "Free calculators for CPF, take-home pay, overtime, levies, leave and public holidays in Singapore, with a payslip template and an IR8A guide. No sign-up.",
  },
};

export const BLOG: SitePage = {
  path: "/blog",
  name: "Blog",
  line: "Leave, pay and other things people argue about",
  seo: {
    title: "HR & Payroll Blog for Singapore Employers | Lead Mighty",
    shareTitle: "Leave, pay and other things people argue about",
    description:
      "Straight answers on leave, public holidays, CPF, bonuses, notice periods and payroll in Singapore, checked against MOM, the CPF Board and IRAS.",
  },
};

/** The legal documents (_legal/, drawn by _pages/legal.tsx). */
export type LegalKey = keyof typeof LEGAL;

export const LEGAL_PAGES: Record<LegalKey, SitePage> = {
  privacy: {
    path: LEGAL.privacy,
    name: "Privacy Policy",
    line: "What we collect, why, and your rights",
    seo: {
      title: "Privacy Policy | Lead Mighty",
      shareTitle: "Lead Mighty privacy policy",
      description: "How LeadMighty collects, uses, protects and shares personal data across its products.",
    },
  },
  terms: {
    path: LEGAL.terms,
    name: "Terms of Service",
    line: "The agreement between us and your company",
    seo: {
      title: "Terms of Service | Lead Mighty",
      shareTitle: "Lead Mighty terms of service",
      description: "The terms that govern your use of LeadMighty products, including LeadMightyHR.",
    },
  },
  security: {
    path: LEGAL.security,
    name: "Security",
    line: "How your data is isolated, encrypted and backed up",
    seo: {
      title: "Security | Lead Mighty",
      shareTitle: "Security at Lead Mighty",
      description: "How LeadMighty protects your organisation's data: isolation, encryption, access control and operational practices.",
    },
  },
};

export const LEGAL_LIST = Object.values(LEGAL_PAGES);
export const SOLUTION_LIST = Object.values(SOLUTIONS);
export const RESOURCE_LIST = Object.values(RESOURCES);
/** The tools the footer has room for, most searched first. */
export const FOOTER_TOOLS: SitePage[] = (["cpf", "salary", "holidays", "leave", "childcare", "overtime", "partMonth", "levy"] as const).map((k) => RESOURCES[k]);

/** The English-only pages, for the sitemap, which adds the posts (_blog/posts.ts) and the legal pages itself. */
export const ENGLISH_PAGES: SitePage[] = [...SOLUTION_LIST, RESOURCES_HUB, ...RESOURCE_LIST, BLOG];

const ENGLISH_PATHS = new Set([...ENGLISH_PAGES, ...LEGAL_LIST].map((p) => p.path));

/** Whether a path (without its locale prefix) exists in English only. */
export function isEnglishOnly(path: string) {
  return ENGLISH_PATHS.has(path.replace(/\/$/, "")) || path.startsWith(`${BLOG.path}/`);
}

/** The function's own page, where it has one. */
export function solutionPath(key: string): string | undefined {
  return key in SOLUTIONS ? SOLUTIONS[key as SolutionKey].path : undefined;
}

/**
 * Each function's colour, on its tile and on its page. In the grid's order, and
 * spread so no two neighbours share one, whether it is seven, five or two wide.
 */
export const TONES: Record<FnKey, string> = {
  people: "#0e7490",
  leave: "#6d4aff",
  claims: "#b4570e",
  payment_requests: "#0e7490",
  attendance: "#1e56e8",
  rostering: "#6d4aff",
  payroll: "#b8235a",
  timesheets: "#1e56e8",
  projects: "#b4570e",
  performance: "#0e7490",
  facilities: "#0b7a5c",
  inventory: "#6d4aff",
  drive: "#b8235a",
  news: "#0b7a5c",
};
