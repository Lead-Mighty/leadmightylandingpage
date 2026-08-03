"use client";

import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LeadMightyLockup } from "./brand";
import { PRODUCTS } from "./products";

const LINKS = [
  ...PRODUCTS.map((p) => ({ name: p.name, href: `/products/${p.slug}` })),
  { name: "Why LeadMighty", href: "/#why" },
  { name: "Contact", href: "/#contact" },
];

export function LandingNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 md:px-5"
        style={{
          background: scrolled ? "color-mix(in oklab, #ffffff 84%, transparent)" : "transparent",
          border: `1px solid ${scrolled ? "var(--lm-line)" : "transparent"}`,
          boxShadow: scrolled ? "var(--lm-shadow)" : "none",
          backdropFilter: scrolled ? "blur(14px)" : "none",
        }}
      >
        <Link href="/" aria-label="LeadMighty home" className="flex items-center">
          <LeadMightyLockup className="h-11 w-auto md:h-14" priority />
        </Link>

        <ul className="hidden items-center gap-7 text-sm lg:flex">
          {LINKS.map((l) => (
            <li key={l.name}>
              <Link
                href={l.href}
                className="transition-colors duration-150 hover:!text-[color:var(--lm-ink)]"
                style={{ color: "var(--lm-muted)" }}
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          {/* Wrapped rather than using `hidden` on the button itself — .lm-btn
              sets display and would win the cascade over the utility. */}
          <div className="hidden md:block">
            <Link href="/#contact" className="lm-btn lm-btn-primary !px-4 !py-2 text-sm">
              Contact us
            </Link>
          </div>

          <button
            className="grid h-9 w-9 place-items-center rounded-lg lg:hidden"
            style={{ border: "1px solid var(--lm-line-2)", background: "var(--lm-panel)" }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-4 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "color-mix(in oklab, #ffffff 94%, transparent)",
              border: "1px solid var(--lm-line)",
              boxShadow: "var(--lm-shadow-lg)",
              backdropFilter: "blur(14px)",
            }}
          >
            <ul className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <li key={l.name}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm"
                    style={{ color: "var(--lm-ink)" }}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t pt-3" style={{ borderColor: "var(--lm-line)" }}>
              <Link href="/#contact" onClick={() => setOpen(false)} className="lm-btn lm-btn-primary w-full">
                Contact us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
