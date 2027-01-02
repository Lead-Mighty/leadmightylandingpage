"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Calculator, ChevronDown, CirclePlay, Globe, LifeBuoy, Menu, MessageCircleQuestion, Newspaper, X, type LucideIcon } from "lucide-react";
import { Logo } from "./brand";
import { PRODUCT_ICONS } from "./module-icons";
import { APP_URL, PRODUCTS, SIGN_IN, SIGN_UP, WEBSITE_PRICE } from "./site-data";
import { BLOG, RESOURCES_HUB } from "./site-pages";
import { LanguageSwitch } from "./language-switch";
import { useT } from "../_i18n/client";

// "Products" opens a pocket rate card: a row per product, its line and its
// price, the same card the home page prints, then websites under a rule.
type MenuItem = { href: string; name: string; line: string; from?: boolean; system?: boolean; price: number; unit: string; Icon: LucideIcon };

const PRODUCT_ITEMS: MenuItem[] = PRODUCTS.map((p) => ({
  href: `/products/${p.slug}`,
  name: p.short,
  line: p.tagline,
  from: p.price.from,
  system: p.price.system,
  price: p.price.amount,
  unit: p.price.unit,
  Icon: PRODUCT_ICONS[p.slug],
}));

// Not a fifth product: a service, priced by the year.
const WEBSITE_ITEM: MenuItem = {
  href: "/websites",
  name: "Websites",
  line: "Built, hosted and kept running",
  from: true,
  price: WEBSITE_PRICE,
  unit: "per site, per year",
  Icon: Globe,
};

// "Resources" holds what a visitor reads, watches or works something out with.
// The free tools share one line, to the page that lists them.
type ResourceItem = { href: string; name: string; line: string; Icon: LucideIcon; english?: boolean; app?: boolean };

const RESOURCE_ITEMS: ResourceItem[] = [
  { href: BLOG.path, name: BLOG.name, line: "Questions about leave, pay and CPF", Icon: Newspaper, english: true },
  { href: RESOURCES_HUB.path, name: RESOURCES_HUB.name, line: "Work out CPF, pay, leave and levies", Icon: Calculator, english: true },
  { href: `${APP_URL}/guides`, name: "Video guides", line: "Short videos for each task", Icon: CirclePlay, app: true },
  { href: "/support", name: "Support", line: "How to reach us when you need help", Icon: LifeBuoy },
  { href: "/#faq", name: "FAQ", line: "Prices, setup and your data", Icon: MessageCircleQuestion },
];

type MenuKey = "products" | "resources";

function MenuRow({ item, onPick }: { item: MenuItem; onPick: () => void }) {
  const { t, rich, lp, price, cash, deskSystem } = useT();
  const { Icon } = item;
  const system = item.system ? deskSystem : 0;
  return (
    <Link href={lp(item.href)} className="lm-menu-row" onClick={onPick}>
      <span className="lm-menu-icon" aria-hidden>
        <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 items-end gap-2">
        <span className="lm-menu-name">{t(item.name)}</span>
        <span className="lm-leader" aria-hidden />
      </span>
      <span className="lm-menu-price">
        {item.from
          ? rich("{from}{price}", { from: <span className="lm-menu-from">{t("from ")}</span>, price: price(item.price) })
          : system > 0 ? `${cash(system)} + ${price(item.price)}` : price(item.price)}
      </span>
      <span className="lm-menu-line">{t(item.line)}</span>
      <span className="lm-menu-unit">{t(system > 0 ? "system + per agent, per month" : item.unit)}</span>
    </Link>
  );
}

function ResourceRow({ item, onPick }: { item: ResourceItem; onPick: () => void }) {
  const { t, lp } = useT();
  const { Icon } = item;
  const body = (
    <>
      <span className="lm-menu-icon" aria-hidden>
        <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.75} />
      </span>
      <span className="lm-menu-name">{t(item.name)}</span>
      <span className="lm-menu-line">{t(item.line)}</span>
    </>
  );
  return item.app ? (
    <a href={item.href} className="lm-menu-row lm-menu-row-plain">
      {body}
    </a>
  ) : (
    <Link href={lp(item.href)} className="lm-menu-row lm-menu-row-plain" onClick={onPick}>
      {body}
    </Link>
  );
}

/** A button in the bar with its card under it. Opens on hover or on a click. */
function BarMenu({
  id,
  name,
  open,
  setOpen,
  width,
  children,
}: {
  id: MenuKey;
  name: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  width: string;
  children: React.ReactNode;
}) {
  // A short wait both ways: the pointer can cross the bar without opening a
  // menu, and leave the card for a moment without losing it.
  const timer = React.useRef<number | undefined>(undefined);
  const later = (next: boolean, after: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), after);
  };
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && later(true, 90)}
      onPointerLeave={(e) => e.pointerType === "mouse" && later(false, 140)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="lm-nav-link"
        aria-expanded={open}
        aria-controls={`lm-menu-${id}`}
        onClick={() => {
          window.clearTimeout(timer.current);
          setOpen(!open);
        }}
      >
        {name}
        <ChevronDown
          className="h-3.5 w-3.5 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
          aria-hidden
        />
      </button>
      <div id={`lm-menu-${id}`} className="lm-mega" style={{ width }} data-open={open} inert={!open}>
        <div className="lm-mega-card">{children}</div>
      </div>
    </li>
  );
}

/** A group in the phone menu, folded until it is pressed. */
function FoldGroup({ id, name, open, onToggle, children }: { id: MenuKey; name: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <li>
      <button type="button" className="lm-nav-fold" aria-expanded={open} aria-controls={`lm-fold-${id}`} onClick={onToggle}>
        {name}
        <ChevronDown className="h-4 w-4 transition-transform duration-200" style={{ transform: open ? "rotate(180deg)" : "none" }} aria-hidden />
      </button>
      <div id={`lm-fold-${id}`} className="lm-collapse" data-open={open} inert={!open}>
        <div>
          <ul className="-mx-3 pb-3">{children}</ul>
        </div>
      </div>
    </li>
  );
}

export function LandingNav() {
  const { t, lp, locale } = useT();
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [menu, setMenu] = React.useState<MenuKey | null>(null);
  const [mobile, setMobile] = React.useState(false);
  const [fold, setFold] = React.useState<MenuKey | null>(null);
  const resources = RESOURCE_ITEMS.filter((r) => locale === "en" || !r.english);

  React.useEffect(() => {
    setMenu(null);
    setMobile(false);
    setFold(null);
  }, [pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const only = (key: MenuKey) => (open: boolean) => setMenu((now) => (open ? key : now === key ? null : now));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="lm-nav relative"
        data-scrolled={scrolled || menu !== null || mobile}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenu(null);
            setMobile(false);
          }
        }}
      >
        <div className="lm-container flex h-[4.25rem] items-center">
          <Link href={lp("/")} aria-label={t("Lead Mighty home")} className="flex shrink-0 items-center">
            <Logo className="h-[30px]" />
          </Link>

          <ul className="ml-10 hidden items-center gap-2 lg:flex xl:ml-14">
            <BarMenu id="products" name={t("Products")} open={menu === "products"} setOpen={only("products")} width="30rem">
              <ul className="p-1.5">
                {PRODUCT_ITEMS.map((item) => (
                  <li key={item.href}>
                    <MenuRow item={item} onPick={() => setMenu(null)} />
                  </li>
                ))}
                <li className="mt-1.5 border-t pt-1.5" style={{ borderColor: "var(--line)" }}>
                  <MenuRow item={WEBSITE_ITEM} onPick={() => setMenu(null)} />
                </li>
              </ul>
              <div className="lm-mega-foot">
                <span>{t("Use one product, or all four on the same login.")}</span>
                <Link href={lp("/#pricing")} className="lm-link" onClick={() => setMenu(null)}>
                  {t("See pricing")} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </BarMenu>
            <li>
              <Link href={lp("/#pricing")} className="lm-nav-link">
                {t("Pricing")}
              </Link>
            </li>
            <BarMenu id="resources" name={t("Resources")} open={menu === "resources"} setOpen={only("resources")} width="21rem">
              <ul className="p-1.5">
                {resources.map((item) => (
                  <li key={item.href}>
                    <ResourceRow item={item} onPick={() => setMenu(null)} />
                  </li>
                ))}
              </ul>
            </BarMenu>
            <li>
              <Link href={lp("/#contact")} className="lm-nav-link">
                {t("Contact")}
              </Link>
            </li>
          </ul>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitch className="lm-nav-link hidden sm:inline-flex" />
            <a href={SIGN_IN} className="lm-nav-link hidden sm:inline-flex">
              {t("Log in")}
            </a>
            <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary lm-btn-sm ml-2 hidden sm:inline-flex">
              {t("Get started")}
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg lg:hidden"
              style={{ border: "1px solid var(--line-2)" }}
              aria-label={mobile ? t("Close menu") : t("Open menu")}
              aria-expanded={mobile}
              aria-controls="lm-mobile-menu"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Phone and tablet: the same four entries, the two menus folded ──── */}
      <div id="lm-mobile-menu" className="lm-collapse lg:hidden" data-open={mobile} inert={!mobile}>
        <div>
          <div
            className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b px-5 pt-1 pb-6"
            style={{ background: "var(--panel)", borderColor: "var(--line)" }}
          >
            <ul className="lm-nav-folds">
              <FoldGroup id="products" name={t("Products")} open={fold === "products"} onToggle={() => setFold(fold === "products" ? null : "products")}>
                {[...PRODUCT_ITEMS, WEBSITE_ITEM].map((item) => (
                  <li key={item.href}>
                    <MenuRow item={item} onPick={() => setMobile(false)} />
                  </li>
                ))}
              </FoldGroup>
              <li>
                <Link href={lp("/#pricing")} onClick={() => setMobile(false)} className="lm-nav-fold">
                  {t("Pricing")}
                </Link>
              </li>
              <FoldGroup id="resources" name={t("Resources")} open={fold === "resources"} onToggle={() => setFold(fold === "resources" ? null : "resources")}>
                {resources.map((item) => (
                  <li key={item.href}>
                    <ResourceRow item={item} onPick={() => setMobile(false)} />
                  </li>
                ))}
              </FoldGroup>
              <li>
                <Link href={lp("/#contact")} onClick={() => setMobile(false)} className="lm-nav-fold">
                  {t("Contact")}
                </Link>
              </li>
              <li>
                <LanguageSwitch className="lm-nav-fold" showIcon={false} />
              </li>
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <a href={SIGN_IN} className="lm-btn lm-btn-ghost w-full">
                {t("Log in")}
              </a>
              <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary w-full">
                {t("Get started")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
