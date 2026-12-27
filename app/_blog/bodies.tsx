import type React from "react";
import { Allowances } from "./allowances";
import { BossSaysNo } from "./boss-says-no";
import { EdgeGrant } from "./edge-grant";
import { FirstPayroll } from "./first-payroll";
import { FreePayroll } from "./free-payroll";
import { LongWeekends } from "./long-weekends";
import { NoticePeriod } from "./notice-period";
import { SaturdayHoliday } from "./saturday-holiday";
import { SoftwareCompared } from "./software-compared";
import { ThirteenthMonth } from "./thirteenth-month";

/** Each post's text, by slug; what surrounds it is in posts.ts. Plain functions, so the page can read their headings (outline.tsx): no hooks in a body itself. */
export const BODIES: Record<string, () => React.ReactNode> = {
  "long-weekends-2027-singapore": LongWeekends,
  "payroll-software-singapore-comparison": SoftwareCompared,
  "public-holiday-on-saturday-singapore": SaturdayHoliday,
  "is-13th-month-bonus-compulsory-singapore": ThirteenthMonth,
  "allowances-subject-to-cpf-singapore": Allowances,
  "psg-edge-grant-hr-software-singapore": EdgeGrant,
  "notice-period-singapore": NoticePeriod,
  "can-employer-reject-leave-mc-resignation": BossSaysNo,
  "how-to-do-payroll-in-singapore": FirstPayroll,
  "free-payroll-software-singapore": FreePayroll,
};
