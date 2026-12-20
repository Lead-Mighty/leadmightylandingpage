import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import { CONTACT, CUSTOMERS, FOUNDER, LEGAL, PAYROLL_RESULT as RESULT, SECURITY_FACTS } from "./site-data";

const RESULT_LOGO = CUSTOMERS.find((c) => c.name === RESULT.customer)?.logo;

/**
 * The question a small company asks before handing over its payroll: is the
 * data safe, does it work for anyone like us, and who picks up. The security
 * lines come from the legal security page; the result is one customer's.
 */
export function TrustSection() {
  return (
    <section id="trust" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="lm-reveal max-w-2xl">
          <h2 className="lm-h2">Your payroll data, kept private.</h2>
          <p className="lm-lead mt-4">
            You&apos;re trusting us with salaries, identity documents and health-related leave. This is how we look after them.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
          <div className="lm-reveal">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {SECURITY_FACTS.map((f) => (
                <li key={f.name} className="border-t py-4" style={{ borderColor: "var(--line-2)" }}>
                  <h3 className="text-[0.98rem] font-semibold">{f.name}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {f.line}
                  </p>
                </li>
              ))}
            </ul>
            <a href={LEGAL.security} className="lm-link mt-3 py-2">
              Read how we protect your data <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lm-reveal grid content-start gap-4">
            <figure className="lm-trust-card">
              {RESULT_LOGO && (
                <Image src={RESULT_LOGO.src} alt={RESULT_LOGO.alt} width={RESULT_LOGO.w} height={RESULT_LOGO.h} className="h-7 w-auto" />
              )}
              <p className="lm-total mt-5 text-[clamp(2.1rem,3.4vw,2.75rem)] leading-none">
                {RESULT.hoursBefore} hours <span style={{ color: "var(--blue)" }}>→ {RESULT.hoursAfter} hour</span>
              </p>
              <figcaption className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                Payroll for {RESULT.customer}&apos;s {RESULT.people} employees used to take {RESULT.hoursBefore} hours every month.
                On Lead Mighty it takes one.
              </figcaption>
            </figure>

            <div className="lm-trust-card">
              <div className="flex items-center gap-4">
                <Image
                  src={FOUNDER.photo.src}
                  alt={FOUNDER.photo.alt}
                  width={FOUNDER.photo.w}
                  height={FOUNDER.photo.h}
                  sizes="72px"
                  className="h-[4.5rem] w-[4.5rem] flex-none rounded-full object-cover"
                />
                <div>
                  <h3 className="text-[1.05rem] font-semibold">You&apos;ll talk to {FOUNDER.first}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {FOUNDER.name}, {FOUNDER.role.toLowerCase()} of Lead Mighty. Message directly on WhatsApp or by email.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a href={FOUNDER.whatsapp} target="_blank" rel="noopener noreferrer" className="lm-btn lm-btn-ghost lm-btn-sm">
                  <span style={{ color: "#25d366" }}>
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  WhatsApp {FOUNDER.phone}
                </a>
                <a href={`mailto:${CONTACT.email}`} className="lm-btn lm-btn-ghost lm-btn-sm">
                  <Mail className="h-4 w-4" style={{ color: "var(--blue)" }} /> Email {FOUNDER.first}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
