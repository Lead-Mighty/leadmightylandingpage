"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { useT } from "../_i18n/client";
import { FunctionDialog, FunctionTiles, type FnItem } from "./function-dialog";
import { FEATURE_ICONS } from "./module-icons";
import { Screen } from "./screen";
import SHOTS from "./story-shots.json";
import { BankFileDemo, BillDemo, CallDemo, CatchupDemo, ChatBotDemo, DraftDemo, MatchDemo, PostDemo } from "./suite-demos";
import { SUITE_EXTRA, SUITE_FNS, SUITE_STORIES } from "./suite-stories";
import { SwipeRow } from "./swipe-row";
import { PRODUCT_BY_SLUG, type Product, type Shot } from "./site-data";
import { useReducedMotion } from "./use-reduced-motion";

const TABS = [PRODUCT_BY_SLUG.accounting, PRODUCT_BY_SLUG["help-desk"], PRODUCT_BY_SLUG.business];
const CAPTURES = SHOTS as Record<string, { src: string; w: number; h: number }>;

/** The screen beside each name: a recorded page of the product, or Business's own screenshot. */
const HERO: Record<string, { capture?: string; alt: string; url: string }> = {
  accounting: { capture: "acc-dashboard", alt: "The Accounting dashboard: cash in the bank, what is owed and owing, and what needs you today", url: "hr.leadmighty.com/accounting" },
  "help-desk": { capture: "desk-ticket", alt: "A customer's email open in the Help Desk inbox, beside every other conversation and its deadline", url: "hr.leadmighty.com/desk" },
  business: { alt: "", url: "hr.leadmighty.com/business" },
};

/** `ai` says the card shows AI at work: the others are worked out by rule, and wear blue. */
type Highlight = { key: string; name: string; Demo: React.ComponentType; ai: boolean };
/** What each product does for you, as a row of live cards. Business has none. */
const HIGHLIGHTS: Record<string, Highlight[]> = {
  accounting: [
    { key: "bill", name: "AI reads supplier bills", Demo: BillDemo, ai: true },
    { key: "bank-file", name: "AI reads your bank's file", Demo: BankFileDemo, ai: true },
    { key: "match", name: "Bank lines matched for you", Demo: MatchDemo, ai: false },
    { key: "post", name: "Payroll posts itself", Demo: PostDemo, ai: false },
  ],
  "help-desk": [
    { key: "chat", name: "AI chat assistant", Demo: ChatBotDemo, ai: true },
    { key: "draft", name: "AI drafts the reply", Demo: DraftDemo, ai: true },
    { key: "catchup", name: "AI catches you up", Demo: CatchupDemo, ai: true },
    { key: "call", name: "AI call summaries", Demo: CallDemo, ai: true },
  ],
};

/** A product's tiles: its page's features, in the tab's order, with their recorded screens. */
function fnsOf(p: Product): FnItem[] {
  const more = (id: string) => `/products/${p.slug}#${id}`;
  const icons = FEATURE_ICONS[p.slug] ?? {};
  const listed = SUITE_FNS[p.slug].flatMap((fn) => {
    const f = p.features.find((x) => x.id === fn.id);
    if (!f) return [];
    return [
      {
        key: `${p.slug}:${f.id}`,
        name: fn.name ?? f.kicker,
        line: fn.line ?? f.title,
        body: fn.body ?? f.body,
        entails: fn.entails ?? f.bullets,
        Icon: icons[f.id] ?? BarChart3,
        tone: fn.tone,
        scenes: SUITE_STORIES[`${p.slug}:${f.id}`] ?? [],
        more: more(f.id),
        signUp: p.signUp,
      },
    ];
  });
  const extra = (SUITE_EXTRA[p.slug] ?? []).map((x) => ({
    key: `${p.slug}:${x.id}`,
    name: x.name,
    line: x.line,
    body: x.body,
    entails: x.entails,
    Icon: BarChart3,
    tone: x.tone,
    scenes: SUITE_STORIES[`${p.slug}:${x.id}`] ?? [],
    more: `/products/${p.slug}`,
    signUp: p.signUp,
  }));
  return [...listed, ...extra];
}
const FNS = Object.fromEntries(TABS.map((p) => [p.slug, fnsOf(p)])) as Record<string, FnItem[]>;

const LOOP_MS = 7000;

/** The row of live cards: each demo replays while the row is on screen. */
function Highlights({ items }: { items: Highlight[] }) {
  const { t } = useT();
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [round, setRound] = React.useState(0);
  const [seen, setSeen] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!seen || reduced) return;
    const id = setInterval(() => setRound((r) => r + 1), LOOP_MS);
    return () => clearInterval(id);
  }, [seen, reduced]);

  return (
    <div ref={ref} className="mt-8 md:mt-10">
      <SwipeRow as="ul" label="Highlights" className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {items.map(({ key, name, Demo, ai }) => (
          <li key={key} className="lm-ai-tile" style={ai ? undefined : ({ "--violet": "var(--blue)" } as React.CSSProperties)}>
            <div className="lm-ai-stage">
              {seen && (
                <div key={round} className="lm-beat w-full">
                  <Demo />
                </div>
              )}
            </div>
            <h4 className="px-4 py-3 text-[0.95rem] font-semibold">{t(name)}</h4>
          </li>
        ))}
      </SwipeRow>
    </div>
  );
}

/**
 * Accounting, Help Desk and Business in one section, a tab each, and each tab
 * laid out as the HRMS section is: the name with one line under it beside a
 * screen of the product, a row of what it does for you, and its functions as
 * tiles that open to their screens. Every panel is in the page; the ones not
 * chosen are hidden.
 */
export function SuiteTabs() {
  const { t, lp, price, cash, deskSystem, story } = useT();
  const priceLine = (p: Product) =>
    p.price.system && deskSystem > 0
      ? t("{system} a month for the system + {price} per agent, per month", { system: cash(deskSystem), price: price(p.price.amount) })
      : t("{price} {unit}", { price: price(p.price.amount), unit: t(p.price.unit) });
  const [active, setActive] = React.useState(0);
  const [open, setOpen] = React.useState<number | null>(null);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move along the tabs, as a tab list should.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const heroOf = (p: Product): Shot => {
    const h = HERO[p.slug];
    const c = h.capture ? story(h.capture, CAPTURES as never) : undefined;
    // The alt stays English here: Screen puts it into the page's language.
    return c ? { src: c.src, w: c.w, h: c.h, alt: h.alt } : p.hero;
  };

  return (
    <section id="suite" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-2xl">
          <h2 className="lm-h2">{t("The rest of your business, on the same system")}</h2>
          <p className="lm-lead mt-4">{t("Every product runs on one integrated system, and your data syncs between them automatically.")}</p>
        </div>

        <div role="tablist" aria-label={t("Products")} className="mt-8 grid grid-cols-3 gap-2 md:mt-10 md:gap-3">
          {TABS.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`suite-tab-${p.slug}`}
              aria-selected={i === active}
              aria-controls={`suite-panel-${p.slug}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="lm-suite-tab"
              data-product={p.slug}
            >
              <span className="lm-suite-tab-name">{t(p.short)}</span>
              <span className="text-sm max-md:hidden" style={{ color: "var(--muted)" }}>
                {priceLine(p)}
              </span>
            </button>
          ))}
        </div>

        {TABS.map((p, i) => (
          <div key={p.slug} role="tabpanel" id={`suite-panel-${p.slug}`} aria-labelledby={`suite-tab-${p.slug}`} hidden={i !== active} className="mt-10 md:mt-14">
            <div className="lm-hrms-head lm-suite-head">
              <div>
                <h3 className="lm-product-name lm-product-name-lg" data-product={p.slug}>
                  {t(p.short)}
                </h3>
                <p className="lm-hrms-sub">
                  <strong>{t(p.tagline)}</strong>
                  {t(p.tab?.line ?? p.summary)}
                </p>
                <div className="mt-5 flex flex-col items-start gap-3">
                  <a href={lp(p.signUp)} className="lm-btn lm-btn-primary">
                    {t("Try {product} free", { product: t(p.short) })} <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link href={lp(`/products/${p.slug}`)} className="lm-link text-sm">
                    {t("See everything in {product}", { product: t(p.short) })} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {/* A phone's tabs carry the names only: the price sits here. */}
                <p className="mt-4 text-sm md:hidden" style={{ color: "var(--muted)" }}>
                  {priceLine(p)}
                </p>
              </div>
              <Screen shot={heroOf(p)} url={HERO[p.slug].url} className="lm-hrms-hero" sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>

            {HIGHLIGHTS[p.slug] && <Highlights items={HIGHLIGHTS[p.slug]} />}

            <FunctionTiles
              items={FNS[p.slug]}
              label={t("{product} functions", { product: t(p.short) })}
              onOpen={setOpen}
              className={HIGHLIGHTS[p.slug] ? "mt-14 md:mt-20" : "mt-10 md:mt-14"}
            />
            <p className="mt-8 text-center text-sm" style={{ color: "var(--muted)" }}>
              {t("Open a function to see its screens and what it includes.")}
            </p>
          </div>
        ))}
      </div>

      <FunctionDialog items={FNS[TABS[active].slug]} index={open} onIndex={setOpen} />
    </section>
  );
}
