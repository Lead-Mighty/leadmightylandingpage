import type React from "react";
import { Allowances } from "./allowances";
import { BossSaysNo } from "./boss-says-no";
import { FirstPayroll } from "./first-payroll";
import { LongWeekends } from "./long-weekends";
import { NoticePeriod } from "./notice-period";
import { SaturdayHoliday } from "./saturday-holiday";
import { ThirteenthMonth } from "./thirteenth-month";

/** Each post's text, by slug; what surrounds it is in posts.ts. Plain functions, so the page can read their headings (outline.tsx): no hooks in a body itself. */
export const BODIES: Record<string, () => React.ReactNode> = {
  "long-weekends-2027-singapore": LongWeekends,
  "public-holiday-on-saturday-singapore": SaturdayHoliday,
  "is-13th-month-bonus-compulsory-singapore": ThirteenthMonth,
  "allowances-subject-to-cpf-singapore": Allowances,
  "notice-period-singapore": NoticePeriod,
  "can-employer-reject-leave-mc-resignation": BossSaysNo,
  "how-to-do-payroll-in-singapore": FirstPayroll,
};
