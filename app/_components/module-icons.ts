import {
  Banknote,
  BarChart3,
  BookOpen,
  CalendarDays,
  Clock,
  FileText,
  Gauge,
  Inbox,
  Landmark,
  LibraryBig,
  MessageCircle,
  Percent,
  Phone,
  Receipt,
  Sparkles,
  SquareKanban,
  Target,
  Timer,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { ModuleKey } from "./site-data";

/** One plain line icon per HRMS module, drawn in the text colour. */
export const MODULE_ICONS: Record<ModuleKey, LucideIcon> = {
  leave: CalendarDays,
  claims: Receipt,
  payment_requests: Banknote,
  attendance: Clock,
  payroll: Wallet,
  timesheets: Timer,
  projects: SquareKanban,
  performance: Target,
};

/** The same treatment for Accounting and Help Desk features, keyed by feature id. */
export const FEATURE_ICONS: Record<string, Record<string, LucideIcon>> = {
  accounting: {
    ledger: BookOpen,
    gst: Percent,
    payables: Wallet,
    sales: FileText,
    bank: Landmark,
    reports: BarChart3,
  },
  "help-desk": {
    inbox: Inbox,
    calls: Phone,
    chat: MessageCircle,
    sla: Gauge,
    knowledge: LibraryBig,
    ai: Sparkles,
  },
};
