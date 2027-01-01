/*
 * Foreign worker levy and quota, from MOM's sector pages and its guide to
 * working both out (July 2026). Money is in cents.
 * https://www.mom.gov.sg/passes-and-permits/work-permit-for-foreign-worker/sector-specific-rules
 * https://www.mom.gov.sg/-/media/mom/documents/services-forms/passes/guide_on_comp_of_company_quota_balance.pdf
 *
 * Employees who earn the Local Qualifying Salary count as one each, and the
 * part-timers on half of it as a half. Employment Pass holders, sole proprietors
 * and partners aren't counted.
 */
export type SectorKey = "services" | "manufacturing" | "construction" | "process" | "marine";

type Pair = { higher: number; basic: number };
/** A share of the workforce, and the rates for the workers who fall in it. */
type Tier = Pair & { upTo: number };
/** Sectors without tiers charge by where the worker comes from. */
type Group = Pair & { key: string; label: string };

export type Sector = {
  name: string;
  /** Work Permit and S Pass holders together, per employee who counts. */
  perLocal: number;
  /** The same limit as a share of the workforce, as MOM prints it. */
  share: string;
  sPassShare: number;
  tiers?: Tier[];
  groups?: Group[];
};

const d = (higher: number, basic: number): Pair => ({ higher: higher * 100, basic: basic * 100 });

export const S_PASS_LEVY = 65_000;
/** The full Local Qualifying Salary, and the half that counts as half a person. */
export const LQS = { full: 1_800, half: 900 };

export const SECTORS: Record<SectorKey, Sector> = {
  services: {
    name: "Services",
    perLocal: 35 / 65,
    share: "35%",
    sPassShare: 0.1,
    tiers: [
      { upTo: 0.1, ...d(300, 450) },
      { upTo: 0.25, ...d(400, 600) },
      { upTo: 0.35, ...d(600, 800) },
    ],
  },
  manufacturing: {
    name: "Manufacturing",
    perLocal: 1.5,
    share: "60%",
    sPassShare: 0.15,
    tiers: [
      { upTo: 0.25, ...d(250, 370) },
      { upTo: 0.5, ...d(350, 470) },
      { upTo: 0.6, ...d(550, 650) },
    ],
  },
  construction: {
    name: "Construction",
    perLocal: 5,
    share: "83.3%",
    sPassShare: 0.15,
    groups: [
      { key: "near", label: "Malaysia, China, Hong Kong, Macau, South Korea, Taiwan", ...d(300, 700) },
      { key: "nts", label: "India, Bangladesh, Myanmar, Thailand and other non-traditional sources", ...d(500, 900) },
      { key: "offsite", label: "Off-site construction, from anywhere", ...d(250, 370) },
    ],
  },
  process: {
    name: "Process",
    perLocal: 5,
    share: "83.3%",
    sPassShare: 0.15,
    groups: [
      { key: "near", label: "Malaysia, China, Hong Kong, Macau, South Korea, Taiwan", ...d(200, 450) },
      { key: "nts", label: "India, Bangladesh, Myanmar, Thailand and other non-traditional sources", ...d(300, 650) },
    ],
  },
  marine: {
    name: "Marine shipyard",
    perLocal: 3,
    share: "75%",
    sPassShare: 0.15,
    groups: [{ key: "all", label: "From anywhere", ...d(350, 500) }],
  },
};

export const SECTOR_KEYS = Object.keys(SECTORS) as SectorKey[];

/** For a pass held for part of a month: a year's levy over 365 days, rounded up to the cent. */
export function dailyLevy(monthlyCents: number) {
  return Math.ceil((monthlyCents * 12) / 365 - 1e-9);
}

export type LevyLine = { label: string; count: number; each: number; total: number };

export function levyFor({
  sector,
  full,
  half = 0,
  sPass = 0,
  higher = 0,
  basic = 0,
  group,
}: {
  sector: SectorKey;
  /** Employees on the full Local Qualifying Salary, and on half of it. */
  full: number;
  half?: number;
  sPass?: number;
  higher?: number;
  basic?: number;
  /** Where the workers come from, in the sectors without tiers. */
  group?: string;
}) {
  const s = SECTORS[sector];
  const counted = full + half * 0.5;
  const foreign = sPass + higher + basic;
  const workforce = counted + foreign;
  // The nudge keeps 65 × 35/65 from landing just under 35.
  const limit = Math.floor(counted * s.perLocal + 1e-9);
  const lines: LevyLine[] = [];
  const add = (label: string, count: number, each: number) => {
    if (count > 0) lines.push({ label, count, each, total: count * each });
  };

  add("S Pass", sPass, S_PASS_LEVY);
  if (s.tiers) {
    // S Pass holders fill the cheapest tier first, then the higher-skilled, then the rest.
    let [higherLeft, basicLeft] = [higher, basic];
    let before = 0;
    let sLeft = sPass;
    s.tiers.forEach((t, i) => {
      const last = i === s.tiers!.length - 1;
      const top = Math.floor(workforce * t.upTo + 1e-9);
      let room = last ? Infinity : Math.max(0, top - before);
      before = Math.max(before, top);
      const take = (n: number) => {
        const k = Math.min(n, room);
        room -= k;
        return k;
      };
      sLeft -= take(sLeft);
      const h = take(higherLeft);
      higherLeft -= h;
      const b = take(basicLeft);
      basicLeft -= b;
      add(`Higher-skilled, tier ${i + 1}`, h, t.higher);
      add(`Basic-skilled, tier ${i + 1}`, b, t.basic);
    });
  } else {
    const g = s.groups!.find((x) => x.key === group) ?? s.groups![0];
    add("Higher-skilled", higher, g.higher);
    add("Basic-skilled", basic, g.basic);
  }

  return {
    counted,
    foreign,
    workforce,
    limit,
    /** Below nothing when the company is over its quota. */
    room: limit - foreign,
    /** How many S Pass holders there could be with this many other people. */
    sPassOver: sPass > workforce * s.sPassShare + 1e-9,
    sPassRoom: foreign < limit && sPass + 1 <= (workforce + 1) * s.sPassShare + 1e-9,
    lines,
    total: lines.reduce((n, l) => n + l.total, 0),
  };
}
