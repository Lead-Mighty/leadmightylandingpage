"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./brand";
import { PRODUCTS, SIGN_IN, SIGN_UP, money } from "./site-data";

// "Products" opens one panel with a column per product; each column lists that
// product's features, linking to its section on the product page.
const MENU = PRODUCTS.map((p) => ({
  product: p,
  links: p.features.map((f) => ({
    label: f.kicker.split(" · ")[0],
    href: `/products/${p.slug}#${f.id}`,
  })),
}));

const LINKS = [
  { name: "Websites", href: "/#websites" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Why Lead Mighty", href: "/#why" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/#contact" },
];

export function LandingNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [menu, setMenu] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);
  const [mobileProduct, setMobileProduct] = React.useState<string | null>(null);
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
          <Link href="/" aria-label="Lead Mighty home" className="flex shrink-0 items-center">
            <Logo className="h-[30px]" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            <li
              onPointerEnter={(e) => e.pointerType === "mouse" && open()}
              onPointerLeave={(e) => e.pointerType === "mouse" && close()}
            >
              <button
                type="button"
                className="lm-nav-link"
                aria-expanded={menu}
                aria-controls="lm-products-menu"
                onClick={() => (menu ? setMenu(false) : open())}
              >
                Products
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-200"
                  style={{ transform: menu ? "rotate(180deg)" : "none" }}
                  aria-hidden
                />
              </button>
            </li>
            {LINKS.map((l) => (
              <li key={l.name}>
                <Link href={l.href} className="lm-nav-link">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={SIGN_IN} className="lm-nav-link hidden sm:inline-flex">
              Log in
            </a>
            <a href={SIGN_UP} className="lm-btn lm-btn-primary lm-btn-sm hidden sm:inline-flex">
              Start a free month
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg lg:hidden"
              style={{ border: "1px solid var(--line-2)" }}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              aria-controls="lm-mobile-menu"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ── Desktop: the products panel ─────────────────────────────── */}
        <div
          id="lm-products-menu"
          className="lm-mega hidden lg:block"
          data-open={menu}
          inert={!menu}
          onPointerEnter={(e) => e.pointerType === "mouse" && open()}
          onPointerLeave={(e) => e.pointerType === "mouse" && close()}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(false);
          }}
        >
          <div className="border-y" style={{ background: "var(--panel)", borderColor: "var(--line)", boxShadow: "var(--shadow-lg)" }}>
            <div className="lm-container grid grid-cols-3 gap-10 py-9">
              {MENU.map(({ product: p, links }) => (
                <div key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group block" onClick={() => setMenu(false)}>
                    <span className="flex items-center gap-2">
                      <span className="lm-dot" style={{ background: p.accent }} />
                      <span className="lm-h3 text-[1.1rem] group-hover:text-[color:var(--blue)]">{p.name}</span>
                    </span>
                    <span className="mt-1.5 block text-sm" style={{ color: "var(--muted)" }}>
                      {p.tagline}
                    </span>
                    <span className="lm-tag mt-3">
                      {p.price.from && "from "}
                      {money(p.price.amount)} {p.price.unit}
                    </span>
                  </Link>
                  <ul className="mt-5 grid grid-cols-2 gap-x-4 border-t pt-4" style={{ borderColor: "var(--line)" }}>
                    {links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="lm-mega-item" onClick={() => setMenu(false)}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t" style={{ borderColor: "var(--line)", background: "var(--paper)" }}>
              <div className="lm-container flex items-center justify-between py-3.5 text-sm">
                <span style={{ color: "var(--muted)" }}>
                  Use one product, or all four on the same login.
                </span>
                <Link href="/#pricing" className="lm-link" onClick={() => setMenu(false)}>
                  See pricing <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile: accordion per product ────────────────────────────────── */}
      <div id="lm-mobile-menu" className="lm-collapse lg:hidden" data-open={mobile} inert={!mobile}>
        <div>
          <div
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b px-5 pb-6"
            style={{ background: "var(--panel)", borderColor: "var(--line)" }}
          >
            <p className="lm-caption pt-5 pb-2">Products</p>
            <ul>
              {MENU.map(({ product: p, links }) => {
                const isOpen = mobileProduct === p.slug;
                return (
                  <li key={p.slug} className="border-b" style={{ borderColor: "var(--line)" }}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3.5 text-left"
                      aria-expanded={isOpen}
                      onClick={() => setMobileProduct(isOpen ? null : p.slug)}
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        <span className="lm-dot" style={{ background: p.accent }} />
                        {p.name}
                      </span>
                      <ChevronDown
                        className="h-4 w-4 transition-transform duration-200"
                        style={{ transform: isOpen ? "rotate(180deg)" : "none", color: "var(--muted)" }}
                        aria-hidden
                      />
                    </button>
                    <div className="lm-collapse" data-open={isOpen} inert={!isOpen}>
                      <div>
                        <div className="pb-4 pl-5">
                          <Link href={`/products/${p.slug}`} className="lm-link text-sm">
                            Overview · {p.price.from && "from "}
                            {money(p.price.amount)} {p.price.unit}
                          </Link>
                          <ul className="mt-2 grid grid-cols-2 gap-x-4">
                            {links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} className="lm-mega-item py-1.5">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-2">
              {LINKS.map((l) => (
                <li key={l.name}>
                  <Link
                    href={l.href}
                    onClick={() => setMobile(false)}
                    className="block py-3 font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-2">
              <a href={SIGN_UP} className="lm-btn lm-btn-primary w-full">
                Start a free month
              </a>
              <a href={SIGN_IN} className="lm-btn lm-btn-ghost w-full">
                Log in
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
