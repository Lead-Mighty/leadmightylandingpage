import Link from "next/link";
import { LeadMightyLockup } from "./brand";
import { PRODUCTS } from "./products";

export function SiteFooter() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--lm-line)" }}>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center">
              <LeadMightyLockup className="h-8 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed" style={{ color: "var(--lm-muted)" }}>
              A small team in Singapore building business software that ships.
              Three products in real use, and the next one on the board.
            </p>
          </div>

          <div>
            <h4 className="lm-eyebrow mb-4">Products</h4>
            <ul className="space-y-2.5">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--lm-muted)" }}
                  >
                    {p.name}
                    <span className="lm-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: p.hue }}>
                      {p.plate}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="lm-eyebrow mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm" style={{ color: "var(--lm-muted)" }}>
              <li><Link href="/#why">Why LeadMighty</Link></li>
              <li><Link href="/#products">The line</Link></li>
              <li><a href="https://hr.leadmighty.com">Open LeadMighty HRMS</a></li>
              <li><Link href="/#contact">Contact</Link></li>
              <li><a href="mailto:hello@leadmighty.com">hello@leadmighty.com</a></li>
            </ul>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: "var(--lm-line)", color: "var(--lm-muted-2)" }}
        >
          <p>© {new Date().getFullYear()} LeadMighty. All rights reserved.</p>
          <p className="lm-mono tracking-[0.14em] uppercase">
            {PRODUCTS.map((p) => p.plate).join(" · ")} — all live
          </p>
        </div>
      </div>
    </footer>
  );
}
