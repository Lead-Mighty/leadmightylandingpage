import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "./brand";
import { CONTACT, APP_URL, LEGAL, PRODUCTS, SIGN_IN, SIGN_UP, WEBSITE_PRICE, money } from "./site-data";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./brand-icons";

export function SiteFooter() {
  return (
    <footer className="lm-ink">
      <div className="lm-container py-14 md:py-20">
        <div className="flex flex-col gap-8 border-b pb-12 md:flex-row md:pb-16 md:items-end md:justify-between" style={{ borderColor: "var(--line)" }}>
          <h2 className="lm-h2 max-w-xl">Start with one module. Add the rest when you need them.</h2>
          <div className="flex flex-wrap gap-3">
            <a href={SIGN_UP} className="lm-btn lm-btn-primary">
              Get a free month <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/#contact"
              className="lm-btn border text-white hover:border-white"
              style={{ borderColor: "var(--line-2)" }}
            >
              Talk to us
            </Link>
          </div>
        </div>

        {/* Two columns of links on a phone; the long contact column takes a full row. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-12 md:pt-14">
          <div className="col-span-2 md:col-span-1">
            <Logo white className="h-6" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              HR, accounting, help desk and CRM software, and websites we build and host. Made and supported in Singapore.
            </p>
          </div>

          <FooterCol title="Products">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-white">
                  {p.short}
                </Link>
                <span className="lm-num ml-2 text-xs" style={{ color: "var(--muted)" }}>
                  {p.price.from && "from "}
                  {money(p.price.amount)}
                </span>
              </li>
            ))}
            <li>
              <Link href="/websites" className="hover:text-white">
                Websites
              </Link>
              <span className="lm-num ml-2 text-xs" style={{ color: "var(--muted)" }}>
                from {money(WEBSITE_PRICE)} a year
              </span>
            </li>
          </FooterCol>

          <FooterCol title="Company">
            <li><Link href="/#pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/#why" className="hover:text-white">Why Lead Mighty</Link></li>
            <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
          </FooterCol>

          <FooterCol title="Customers" className="col-span-2 md:col-span-1">
            <li><a href={SIGN_IN} className="hover:text-white">Log in</a></li>
            <li><a href={`${APP_URL}/guides`} className="hover:text-white">Video guides</a></li>
            <li><a href={`${APP_URL}/support`} className="hover:text-white">Support</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>
            <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {CONTACT.phone}</a></li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 md:mt-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: "var(--muted)" }}>
            <p>© {new Date().getFullYear()} Lead Mighty. Prices in Singapore dollars.</p>
            <a href={LEGAL.privacy} className="hover:text-white">Privacy</a>
            <a href={LEGAL.terms} className="hover:text-white">Terms</a>
            <a href={LEGAL.security} className="hover:text-white">Security</a>
          </div>
          <div className="flex gap-2">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label="WhatsApp">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label={`Instagram ${CONTACT.instagram.handle}`}>
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label={`TikTok ${CONTACT.tiktok.handle}`}>
              <TikTokIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-white">
        {title}
      </h3>
      <ul className="mt-4 grid gap-2.5 text-sm" style={{ color: "var(--ink-2)" }}>
        {children}
      </ul>
    </div>
  );
}
