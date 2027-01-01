import type { Rule } from "./page-parts";
import type { Faq } from "./seo";
import { RESOURCES, SOLUTIONS, type SitePage, type SolutionKey } from "./site-pages";

/*
 * What each function page says. Every rule links the official page it was read
 * from (December 2026 and January 2027); when a rate or a date changes, change it here and in
 * app/_lib. Every "does" is something the HRMS does today.
 */

export const OFFICIAL = {
  payslips: { name: "MOM, itemised payslips", href: "https://www.mom.gov.sg/employment-practices/salary/itemised-payslips" },
  hours: { name: "MOM, hours of work and overtime", href: "https://www.mom.gov.sg/employment-practices/hours-of-work-overtime-and-rest-days" },
  records: { name: "MOM, employment records", href: "https://www.mom.gov.sg/employment-practices/employment-records" },
  annualLeave: {
    name: "MOM, annual leave",
    href: "https://www.mom.gov.sg/employment-practices/leave/annual-leave/eligibility-and-entitlement",
  },
  sickLeave: { name: "MOM, sick leave", href: "https://www.mom.gov.sg/employment-practices/leave/sick-leave/eligibility-and-entitlement" },
  holidays: { name: "MOM, public holidays", href: "https://www.mom.gov.sg/employment-practices/public-holidays" },
  cpfRates: {
    name: "CPF Board, how much to pay",
    href: "https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay",
  },
  cpfDue: { name: "CPF Board, paying contributions", href: "https://www.cpf.gov.sg/employer/making-cpf-contributions" },
  cpfCeiling: {
    name: "CPF Board, wage ceilings",
    href: "https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling",
  },
  sdl: { name: "CPF Board, Skills Development Levy", href: "https://www.cpf.gov.sg/employer/employer-obligations/skills-development-levy" },
  funds: {
    name: "CPF Board, self-help group funds",
    href: "https://www.cpf.gov.sg/employer/employer-obligations/contributions-to-self-help-groups",
  },
  holidayPay: { name: "MOM, public holiday entitlement and pay", href: "https://www.mom.gov.sg/employment-practices/public-holidays-entitlement-and-pay" },
  payRates: { name: "MOM, monthly and daily salary", href: "https://www.mom.gov.sg/employment-practices/salary/monthly-and-daily-salary" },
  partMonth: { name: "MOM, pay for an incomplete month", href: "https://www.mom.gov.sg/employment-practices/salary/calculate-pay-for-incomplete-month" },
  schoolTerms: { name: "MOE, academic calendar", href: "https://www.moe.gov.sg/calendar" },
  childcareLeave: { name: "MSF, childcare leave", href: "https://www.profamilyleave.msf.gov.sg/schemes/childcare-leave" },
  childcareMom: {
    name: "MOM, childcare leave",
    href: "https://www.mom.gov.sg/employment-practices/leave/childcare-leave/eligibility-and-entitlement",
  },
  childcareProRated: {
    name: "MOM, pro-rated childcare leave",
    href: "https://www.mom.gov.sg/employment-practices/leave/childcare-leave/pro-rated-childcare-leave",
  },
  familyLeave2028: {
    name: "NPTD, the changes for 2027 and 2028",
    href: "https://www.population.gov.sg/media-centre/enhanced-childcare-leave-to-be-mandated-from-2028/",
  },
  maternity: { name: "MSF, maternity leave", href: "https://www.profamilyleave.msf.gov.sg/schemes/maternity-leave" },
  maternityMom: {
    name: "MOM, maternity leave",
    href: "https://www.mom.gov.sg/employment-practices/leave/maternity-leave/eligibility-and-entitlement",
  },
  paternity: { name: "MSF, paternity leave", href: "https://www.profamilyleave.msf.gov.sg/schemes/paternity-leave" },
  sharedLeave: { name: "MSF, shared parental leave", href: "https://www.profamilyleave.msf.gov.sg/schemes/shared-parental-leave" },
  levyRates: {
    name: "MOM, levy and quota by sector",
    href: "https://www.mom.gov.sg/passes-and-permits/work-permit-for-foreign-worker/sector-specific-rules",
  },
  levyGuide: {
    name: "MOM, how to work out quota and levy (PDF)",
    href: "https://www.mom.gov.sg/-/media/mom/documents/services-forms/passes/guide_on_comp_of_company_quota_balance.pdf",
  },
  sPass: { name: "MOM, S Pass quota and levy", href: "https://www.mom.gov.sg/passes-and-permits/s-pass/quota-and-levy/levy-and-quota-requirements" },
  ir8a: {
    name: "IRAS, employment income filing",
    href: "https://www.iras.gov.sg/taxes/individual-income-tax/employers/auto-inclusion-scheme-(ais)-for-employment-income/reporting-employee-earnings-(ir8a-appendix-8a-appendix-8b)",
  },
  ais: {
    name: "IRAS, Auto-Inclusion Scheme",
    href: "https://www.iras.gov.sg/taxes/individual-income-tax/employers/auto-inclusion-scheme-(ais)-for-employment-income",
  },
  ir21: {
    name: "IRAS, tax clearance",
    href: "https://www.iras.gov.sg/taxes/individual-income-tax/employers/tax-clearance-for-foreign-spr-employees-(ir21)",
  },
  submit: {
    name: "IRAS, submitting employment income records",
    href: "https://www.iras.gov.sg/taxes/individual-income-tax/employers/auto-inclusion-scheme-(ais)-for-employment-income/submit-employment-income-records",
  },
  // LEAD MIGHTY PTE. LTD. is on it (no. 71, 15 December 2026, for Year of
  // Assessment 2027). Say "listed" or "on the list", never "approved": IRAS
  // says the list is no endorsement. It is redone every year, so check it again
  // when it says a new year.
  irasVendors: { name: "IRAS, payroll software for 2026 income (PDF)", href: "https://go.gov.sg/ais-api-supporting-vendors" },
} as const;

export type SolutionContent = {
  h1: string;
  lead: string;
  storyTitle: string;
  storyIntro: string;
  /** Which of the function's scenes to play, by their place in STORIES. */
  scenes?: number[];
  rulesTitle: string;
  rulesHeads: [string, string];
  rules: Rule[];
  priceTitle: string;
  picks: string;
  priceNote: string;
  faqTitle: string;
  faqs: Faq[];
  features: string[];
  more: SitePage[];
};

export const SOLUTION_CONTENT: Record<SolutionKey, SolutionContent> = {
  payroll: {
    h1: "Payroll software for small businesses in Singapore",
    lead: "Type in the salary once. Lead Mighty works out CPF, overtime and no-pay leave, writes the payslips, and gets the bank file and IR8A ready.",
    storyTitle: "A pay run, from the first check to the payslip",
    storyIntro: "Check the month on one screen, then send every payslip out together.",
    scenes: [1, 2],
    rulesTitle: "Singapore's payroll rules, built in",
    rulesHeads: ["The rule", "What Lead Mighty does"],
    rules: [
      {
        rule: "CPF is due on salaries up to $8,000 a month, at a rate set by the person's age.",
        does: "Picks the rate and the ceiling for each person, and moves to the new 55 to 65 rates from January 2027 by itself.",
        source: OFFICIAL.cpfRates,
      },
      {
        rule: "Every employee gets an itemised payslip with the salary, or within three working days of it.",
        does: "Releases every payslip in one go. Staff open theirs on the phone, behind their own password.",
        source: OFFICIAL.payslips,
      },
      {
        rule: "Overtime is paid at 1.5 times the hourly basic rate or more.",
        does: "Brings overtime in from Attendance, priced at your rate, as its own line on the payslip.",
        source: OFFICIAL.hours,
      },
      {
        rule: "Employers pay a Skills Development Levy of 0.25% of each salary, from $2 to $11.25 a person.",
        does: "Adds it to the company's side of the run, so the total is what the month really costs.",
        source: OFFICIAL.sdl,
      },
      {
        rule: "Employers with five or more staff send the year's earnings to IRAS by 1 March.",
        does: "Fills in IR8A, Appendix 8A and 8B from the year's payslips, and sends them after you sign in with Corppass.",
        source: OFFICIAL.ais,
      },
    ],
    priceTitle: "What payroll costs for ten people",
    picks: "Payroll, Leave and Claims",
    priceNote:
      "Payroll needs no-pay leave and claims to be right, so most small companies start with all three. That is the Essentials package, at $5 a person.",
    faqTitle: "Questions about payroll",
    faqs: [
      {
        q: "How much does payroll software cost for a small business in Singapore?",
        a: "Lead Mighty is $5 per person a month on Essentials, which includes payroll and two more functions of your choice. Ten people cost $50 a month. There is no setup fee and no minimum number of people.",
      },
      {
        q: "Is there free payroll software in Singapore?",
        a: "You can use everything in Lead Mighty free for 30 days, for up to 30 people. After that it is a paid product. If you only need one figure or one payslip, our CPF calculator and payslip template are free to use without an account.",
      },
      {
        q: "Does it handle foreign staff on work passes?",
        a: "Yes. CPF is worked out for citizens and PRs, including the lower rates in a PR's first two years, and left out for foreign staff. The Skills Development Levy is still counted for everyone.",
      },
      {
        q: "Which banks can I pay salaries through?",
        a: "Payroll makes the salary file for you to upload to your bank's business portal, with formats for DBS, UOB and Standard Chartered. If you bank elsewhere, tell us which bank before you start and we'll check it with you.",
      },
      {
        q: "Can I move over in the middle of the year?",
        a: "Yes. Send us your past payroll in Excel. The months before the move are imported, so the CPF yearly ceiling and the year's IR8A include them.",
      },
      {
        q: "Will payroll software submit my IR8A?",
        a: "Yes. The forms are filled in from the year's payslips. You review them, sign in with Corppass and send them to IRAS from the same page, and the acknowledgement number is kept. Lead Mighty is on IRAS's list of payroll software that can submit 2026 income directly, for IR8A, Appendix 8A and Appendix 8B.",
      },
    ],
    features: ["CPF for employer and employee", "Itemised payslips", "Overtime, allowances and deductions", "Bank salary files", "IR8A, Appendix 8A and 8B sent to IRAS"],
    more: [RESOURCES.cpf, RESOURCES.partMonth, RESOURCES.sdl, RESOURCES.levy, RESOURCES.payslip, RESOURCES.ir8a],
  },

  attendance: {
    h1: "Attendance system for Singapore offices, sites and shops",
    lead: "Staff clock in on their own phone with a QR code or their location. Late starts, hours and overtime are worked out as the day ends.",
    storyTitle: "Clocking in, and what HR sees",
    storyIntro: "No device to buy or wire up: a printed QR code at the door is enough.",
    rulesTitle: "What MOM asks for, and who keeps count",
    rulesHeads: ["The rule", "What Lead Mighty does"],
    rules: [
      {
        rule: "Keep a record of each employee's working hours, including breaks. Two years for current staff.",
        does: "Every clock-in and clock-out is kept, with its time and where it was made.",
        source: OFFICIAL.records,
      },
      {
        rule: "Overtime is at least 1.5 times the hourly basic rate, for staff covered by Part 4 of the Employment Act.",
        does: "You choose who earns overtime. Their extra hours are priced and go into the next pay run.",
        source: OFFICIAL.hours,
      },
      {
        rule: "No more than 72 hours of overtime in a month, and no more than 12 hours of work in a day.",
        does: "Hours add up through the month beside each name, so a heavy month shows before it ends.",
        source: OFFICIAL.hours,
      },
      {
        rule: "One rest day in every week.",
        does: "Work patterns fill the roster for you, rest days and public holidays included.",
        source: OFFICIAL.hours,
      },
    ],
    priceTitle: "What attendance costs for ten people",
    picks: "Attendance, Payroll and Leave",
    priceNote: "With Payroll and Leave beside it, overtime goes into the salary and a day of leave never shows up as an absence.",
    faqTitle: "Questions about attendance",
    faqs: [
      {
        q: "Do we need to buy a fingerprint or face scanner?",
        a: "No. Staff use their own phone. You print the office's QR code and put it at the entrance, or show a code that changes on a tablet by the door.",
      },
      {
        q: "How do you stop people clocking in for each other, or from home?",
        a: "Each person signs in to their own account, and the phone has to be within the distance you set around the office. If you'd rather not leave a printed code up, a tablet can show one that keeps changing.",
      },
      {
        q: "What about staff who work on site or at a client's place?",
        a: "Let them clock in remotely. Their location is recorded with the time, and the day is marked as worked outside the office.",
      },
      {
        q: "Does it work out overtime pay?",
        a: "Yes. You set the shift, who earns overtime and at what rate. The hours past the shift are added up, and Payroll picks them up in the next run.",
      },
      {
        q: "What if someone forgets to clock out?",
        a: "They send a correction with the time and a reason, and their manager approves it.",
      },
      {
        q: "How much does an attendance system cost in Singapore?",
        a: "Lead Mighty is $5 per person a month on Essentials, with attendance and two more functions of your choice. Ten people cost $50 a month, with no hardware and no setup fee.",
      },
    ],
    features: ["QR code and GPS clock-in", "Offices with their own radius", "Rosters from work patterns", "Late starts and overtime", "Corrections with approval"],
    more: [RESOURCES.overtime, RESOURCES.workingDays, SOLUTIONS.payroll, SOLUTIONS.leave],
  },

  leave: {
    h1: "A leave management system that knows Singapore's holidays",
    lead: "Staff pick their dates. Weekends and public holidays are left out, the balance is checked, and the manager approves from a phone.",
    storyTitle: "From “can I take Friday” to approved",
    storyIntro: "What an employee, a manager and HR each see.",
    rulesTitle: "Leave rules you don't have to remember",
    rulesHeads: ["The rule", "What Lead Mighty does"],
    rules: [
      {
        rule: "Annual leave starts at 7 days and rises by one a year, to 14 from the eighth year.",
        does: "Set the minimum or your own policy once. Each person's days go up with their years of service.",
        source: OFFICIAL.annualLeave,
      },
      {
        rule: "An incomplete year is pro-rated by completed months, and rounded at half a day.",
        does: "Joiners and leavers are pro-rated from their dates. There's nothing to work out.",
        source: OFFICIAL.annualLeave,
      },
      {
        rule: "Paid sick leave is 14 days a year, and 60 days if the person is in hospital, after six months.",
        does: "Both come ready to use. Staff take a photo of the MC and attach it when they apply.",
        source: OFFICIAL.sickLeave,
      },
      {
        rule: "There are 11 paid public holidays a year.",
        does: "They're on the calendar for each office, and they never use up a day of leave.",
        source: OFFICIAL.holidays,
      },
    ],
    priceTitle: "What leave management costs for ten people",
    picks: "Leave, Claims and Payroll",
    priceNote: "Leave is one of three functions you pick on Essentials. Add Payroll, and no-pay leave comes off the salary without anyone typing it in.",
    faqTitle: "Questions about leave",
    faqs: [
      {
        q: "How is annual leave calculated in Singapore?",
        a: "Under the Employment Act it is 7 days in the first year of service, one more each year, up to 14 days. It starts after three months. For an incomplete year, divide the completed months by 12 and multiply by the year's days. Our annual leave calculator does it from two dates.",
      },
      {
        q: "Can we give more than the minimum?",
        a: "Yes. Set any number of days, by years of service, by office or for one person, and choose how many days can be carried forward.",
      },
      {
        q: "Which kinds of leave are included?",
        a: "Annual, sick, hospitalisation, childcare and extended childcare leave are set up for Singapore. Add your own, such as birthday or volunteer leave, with its own rules.",
      },
      {
        q: "Can staff in other countries use it?",
        a: "Yes. Each office has its own public holidays and policies, so a team in Kuala Lumpur sees Malaysia's holidays.",
      },
      {
        q: "Can we move our balances from Excel?",
        a: "Yes. Upload the file and AI matches its columns. You check the balances before they go live, and we help you do it.",
      },
      {
        q: "How much does a leave management system cost?",
        a: "Lead Mighty is $5 per person a month on Essentials, with leave and two more functions of your choice. Ten people cost $50 a month.",
      },
    ],
    features: ["Leave applications and approvals by phone", "Balances, pro-rating and carry-forward", "Singapore public holidays per office", "Team leave calendar", "No-pay leave sent to payroll"],
    more: [RESOURCES.leave, RESOURCES.holidays, RESOURCES.childcare, SOLUTIONS.attendance],
  },

  claims: {
    h1: "Expense claims software that reads the receipt for you",
    lead: "Staff take a photo. AI fills in the shop, the date, the amount and the GST, and picks the claim type. They check it and send it.",
    storyTitle: "From the receipt to the money back",
    storyIntro: "What the employee, the manager and finance each do.",
    rulesTitle: "What's settled before anyone approves",
    rulesHeads: ["What usually goes wrong", "What Lead Mighty does"],
    rules: [
      {
        rule: "The receipt is lost by the time finance asks for it.",
        does: "The photo is part of the claim from the start, and exports carry it along.",
      },
      {
        rule: "Someone claims more than the policy allows.",
        does: "Each claim type has its limit. Staff see what's left while they fill in the claim.",
      },
      {
        rule: "A trip's receipts are in ringgit, baht and yen.",
        does: "Claim in the receipt's own currency. The rate and the Singapore dollar amount are kept with it.",
      },
      {
        rule: "Thirty small claims land on one manager on the last day of the month.",
        does: "They arrive as one batch per person. Approve all of it, or send back the one that's wrong.",
      },
      {
        rule: "Paying it back is a second round of bank transfers.",
        does: "Add approved claims to the pay run, and they're paid with the salary and shown on the payslip.",
      },
    ],
    priceTitle: "What claims cost for ten people",
    picks: "Claims, Leave and Payroll",
    priceNote: "Reading receipts with AI is included, not an extra. With Payroll beside it, claims are paid back with the salary.",
    faqTitle: "Questions about claims",
    faqs: [
      {
        q: "How does the AI read a receipt?",
        a: "Staff take a photo of the receipt, or pick one from their phone. AI reads the merchant, date, amount, tax and currency, picks the claim type and fills in the form. The person checks every field before sending it.",
      },
      {
        q: "Can we set our own limits and approvers?",
        a: "Yes. Set a limit for each claim type, by claim, by month or by year, and decide who approves. A larger claim can go to one more approver.",
      },
      {
        q: "Can claims be paid through payroll?",
        a: "Yes. When you run payroll, pick the approved claims and they're added to each person's payslip. They don't attract CPF. You can also pay them separately and mark them paid.",
      },
      {
        q: "Does it work with foreign currency?",
        a: "Yes. The claim keeps the original amount, the exchange rate and its date, and the amount in your own currency.",
      },
      {
        q: "Can finance get the receipts out?",
        a: "Yes. Export a month or a batch with the receipts attached, ready for your accountant.",
      },
      {
        q: "How much does expense claims software cost?",
        a: "Lead Mighty is $5 per person a month on Essentials, with claims and two more functions of your choice. Ten people cost $50 a month, AI included.",
      },
    ],
    features: ["Receipts read by AI", "Limits and approvers per claim type", "Claims in any currency", "Batches for managers and finance", "Paid back with the salary"],
    more: [SOLUTIONS.payroll, SOLUTIONS.leave, SOLUTIONS.attendance, RESOURCES.payslip],
  },
};
