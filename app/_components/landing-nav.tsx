"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe, Menu, X, type LucideIcon } from "lucide-react";
import { Logo } from "./brand";
import { PRODUCT_ICONS } from "./module-icons";
import { PRODUCTS, SIGN_IN, SIGN_UP, WEBSITE_PRICE } from "./site-data";
import { BLOG, RESOURCES_HUB } from "./site-pages";
import { LanguageSwitch } from "./language-switch";
import { useT } from "../_i18n/client";

// "Products" opens a pocket rate card: a row per product, its line and its
// price, the same card the home page prints, then websites under a rule.
type MenuItem = { href: string; name: string; line: string; from?: boolean; price: number; unit: string; Icon: LucideIcon };

const PRODUCT_ITEMS: MenuItem[] = PRODUCTS.map((p) => ({
  href: `/products/${p.slug}`,
  name: p.short,
  line: p.tagline,
  from: p.price.from,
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

const LINKS: { name: string; href: string; wide?: boolean }[] = [
  { name: "Pricing", href: "/#pricing" },
  { name: "Websites", href: "/#websites" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/#contact" },
];
/** English only: the tools and the blog are about Singapore's rules. `wide`: the bar has no room for them under 75rem; the footer has them too. */
const ENGLISH_LINKS = [...LINKS.slice(0, 2), ...[RESOURCES_HUB, BLOG].map((p) => ({ name: p.name, href: p.path, wide: true })), ...LINKS.slice(2)];

function MenuRow({ item, onPick }: { item: MenuItem; onPick: () => void }) {
  const { t, rich, lp, price } = useT();
  const { Icon } = item;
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
          : price(item.price)}
      </span>
      <span className="lm-menu-line">{t(item.line)}</span>
      <span className="lm-menu-unit">{t(item.unit)}</span>
    </Link>
  );
}

export function LandingNav() {
  const { t, lp, locale } = useT();
  const links = locale === "en" ? ENGLISH_LINKS : LINKS;
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [menu, setMenu] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);
  const closing = React.useRef<number | null>(null);

  React.useEffect(() => {
    setMenu(false);
    setMobile(false);
  }, [pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const open = () => {
    if (closing.current) window.clearTimeout(closing.current);
    setMenu(true);
  };
  const close = (after = 120) => {
    if (closing.current) window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setMenu(false), after);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="lm-nav relative"
        data-scrolled={scrolled || menu || mobile}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenu(false);
            setMobile(false);
          }
        }}
      >
        <div className="lm-container flex h-16 items-center justify-between gap-6">
          <Link href={lp("/")} aria-label={t("Lead Mighty home")} className="flex shrink-0 items-center">
            <Logo className="h-[30px]" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            <li
              className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && open()}
              onPointerLeave={(e) => e.pointerType === "mouse" && close()}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(false);
              }}
            >
              <button
                type="button"
                className="lm-nav-link"
                aria-expanded={menu}
                aria-controls="lm-products-menu"
                onClick={() => (menu ? setMenu(false) : open())}
              >
                {t("Products")}
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-200"
                  style={{ transform: menu ? "rotate(180deg)" : "none" }}
                  aria-hidden
                />
              </button>

              {/* ── Desktop: the products card ──────────────────────────── */}
              <div id="lm-products-menu" className="lm-mega" data-open={menu} inert={!menu}>
                <div className="lm-mega-card">
                  <ul className="p-1.5">
                    {PRODUCT_ITEMS.map((item) => (
                      <li key={item.href}>
                        <MenuRow item={item} onPick={() => setMenu(false)} />
                      </li>
                    ))}
                    <li className="mt-1.5 border-t pt-1.5" style={{ borderColor: "var(--line)" }}>
                      <MenuRow item={WEBSITE_ITEM} onPick={() => setMenu(false)} />
                    </li>
                  </ul>
                  <div className="lm-mega-foot">
                    <span>{t("Use one product, or all four on the same login.")}</span>
                    <Link href={lp("/#pricing")} className="lm-link" onClick={() => setMenu(false)}>
                      {t("See pricing")} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
            {links.map((l) => (
              <li key={l.name} className={l.wide ? "hidden min-[75rem]:block" : undefined}>
                <Link href={lp(l.href)} className="lm-nav-link">
                  {t(l.name)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitch className="lm-nav-link hidden sm:inline-flex" />
            <a href={SIGN_IN} className="lm-nav-link hidden sm:inline-flex">
              {t("Log in")}
            </a>
            <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary lm-btn-sm hidden sm:inline-flex">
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

      {/* ── Mobile: the same rows, then the page links ─────────────────────── */}
      <div id="lm-mobile-menu" className="lm-collapse lg:hidden" data-open={mobile} inert={!mobile}>
        <div>
          <div
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b px-5 pb-6"
            style={{ background: "var(--panel)", borderColor: "var(--line)" }}
          >
            <p className="lm-caption pt-5 pb-1.5">{t("Products")}</p>
            <ul className="-mx-3">
              {PRODUCT_ITEMS.map((item) => (
                <li key={item.href}>
                  <MenuRow item={item} onPick={() => setMobile(false)} />
                </li>
              ))}
              <li className="mx-3 mt-1 border-t pt-1" style={{ borderColor: "var(--line)" }}>
                <div className="-mx-3">
                  <MenuRow item={WEBSITE_ITEM} onPick={() => setMobile(false)} />
                </div>
              </li>
            </ul>
            <ul className="mt-3 border-t pt-1" style={{ borderColor: "var(--line)" }}>
              {links.map((l) => (
                <li key={l.name}>
                  <Link
                    href={lp(l.href)}
                    onClick={() => setMobile(false)}
                    className="block py-3 font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {t(l.name)}
                  </Link>
                </li>
              ))}
              <li>
                <LanguageSwitch className="py-3 font-medium" />
              </li>
            </ul>
            <div className="mt-4 grid gap-2">
              <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary w-full">
                {t("Get started")}
              </a>
              <a href={SIGN_IN} className="lm-btn lm-btn-ghost w-full">
                {t("Log in")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
