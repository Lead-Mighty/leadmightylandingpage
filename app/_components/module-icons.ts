import {
  ArrowLeftRight,
  Banknote,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  CalendarClock,
  CalendarDays,
  DoorOpen,
  Clock,
  FileText,
  FolderOpen,
  Globe,
  Headset,
  History,
  Gauge,
  Inbox,
  Landmark,
  LibraryBig,
  MessageCircle,
  Newspaper,
  Package,
  Percent,
  PencilRuler,
  Phone,
  Receipt,
  RefreshCw,
  Server,
  Sparkles,
  SquareKanban,
  Sun,
  Target,
  Timer,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { FnKey, ModuleKey, Product, WebsiteInclude } from "./site-data";

/** Each product line's mark: the same icon the app switcher shows for it. */
export const PRODUCT_ICONS: Record<Product["slug"], LucideIcon> = {
  hrms: Users,
  accounting: Calculator,
  "help-desk": Headset,
  business: BriefcaseBusiness,
};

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
  facilities: DoorOpen,
};

/** The four functions every package includes. */
export const CORE_ICONS: Record<"employees" | "inventory" | "drive" | "news", LucideIcon> = {
  employees: Users,
  inventory: Package,
  drive: FolderOpen,
  news: Newspaper,
};

/** Every HRMS function that opens to its screens. */
export const FN_ICONS: Record<FnKey, LucideIcon> = {
  ...MODULE_ICONS,
  people: CORE_ICONS.employees,
  rostering: CalendarClock,
  inventory: CORE_ICONS.inventory,
  drive: CORE_ICONS.drive,
  news: CORE_ICONS.news,
};

/** The same treatment for Accounting, Help Desk and Business features, keyed by feature id. */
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
  business: {
    today: Sun,
    board: SquareKanban,
    timeline: History,
    suite: ArrowLeftRight,
    reports: BarChart3,
  },
};

/** What a website's yearly price covers, one icon each. */
export const WEBSITE_ICONS: Record<WebsiteInclude, LucideIcon> = {
  build: PencilRuler,
  hosting: Server,
  domain: Globe,
  changes: RefreshCw,
};
