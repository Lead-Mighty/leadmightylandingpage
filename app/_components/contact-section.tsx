"use client";

import React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./brand-icons";
import { CONTACT, LEGAL, PRODUCTS, SETUP_DAYS, TRIAL_DAYS, TRIAL_SEATS, WEBSITE_ENQUIRY, whatsappTo } from "./site-data";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  company: z.string().optional(),
  product: z.string().optional(),
  people: z.string().optional(),
  message: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

/**
 * The form as a WhatsApp message: a greeting, then a line per field that was
 * filled in, labels in WhatsApp's *bold*.
 */
function toMessage(v: FormValues, website: boolean) {
  const line = (label: string, value?: string) => (value?.trim() ? `*${label}:* ${value.trim()}` : null);
  return [
    website ? "Hi Lead Mighty, I'd like a website for my business." : "Hi Lead Mighty, I'd like to get started.",
    "",
    line("Name", v.name),
    line("Company", v.company),
    website ? null : line("People", v.people),
    website ? null : line("Start with", v.product),
    line(website ? "About my business" : "How we run HR today", v.message),
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}

// What happens after someone gets in touch, in order: a line each.
const STEPS = [
  "Message us on WhatsApp",
  `Set up within ${SETUP_DAYS} working days`,
  "Bring your staff list, AI maps it in",
];

/**
 * Where every "Get started" button lands. Sending the form opens WhatsApp
 * with the details typed in; nothing is stored. On the websites page it asks
 * about a website instead, with no steps.
 */
export function ContactSection({ forWebsite = false }: { forWebsite?: boolean }) {
  // The chat the form last opened, so it can be opened again.
  const [sent, setSent] = React.useState<string | null>(null);
  // On a phone WhatsApp leads and the form waits behind a button; wider
  // screens always show it.
  const [formOpen, setFormOpen] = React.useState(false);
  const focusForm = React.useRef(false);

  // Opened by its button: put the cursor in the first field once it's shown.
  React.useEffect(() => {
    if (!formOpen || !focusForm.current) return;
    focusForm.current = false;
    document.getElementById("c-name")?.focus();
  }, [formOpen]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { product: forWebsite ? WEBSITE_ENQUIRY : PRODUCTS[0].name },
  });
  const website = watch("product") === WEBSITE_ENQUIRY;

  // Let product cards elsewhere on the page preselect a product here.
  React.useEffect(() => {
    const onSelect = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (!name) return;
      setValue("product", name);
      setFormOpen(true);
    };
    window.addEventListener("lm-select-product", onSelect);
    return () => window.removeEventListener("lm-select-product", onSelect);
  }, [setValue]);

  const onSubmit = (values: FormValues) => {
    const url = whatsappTo(toMessage(values, website));
    // A new tab where the browser allows one (WhatsApp Web on a computer, the
    // app on a phone); where a blocker says no, this tab goes instead.
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
    setSent(url);
    reset({ product: values.product });
  };

  const field = "w-full rounded-[10px] px-3.5 py-2.5 text-[0.95rem] outline-none transition-colors focus:border-[color:var(--blue)]";
  const fieldStyle: React.CSSProperties = {
    background: "var(--panel)",
    border: "1px solid var(--line-2)",
    color: "var(--ink)",
  };
  const label = "mb-1.5 block text-sm font-medium";
  const error = (msg?: string) =>
    msg && <p className="mt-1.5 text-xs" style={{ color: "#c2341b" }}>{msg}</p>;

  return (
    <section id="contact" className="lm-section lm-rule">
      <div className="lm-container grid gap-10 lg:grid-cols-[21rem_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div>
          {forWebsite ? (
            <>
              <h2 className="lm-h2">Tell us about your business</h2>
              <p className="lm-lead mt-3">We&apos;ll reply within one working day with a quote.</p>
            </>
          ) : (
            <>
              <h2 className="lm-h2">Get started</h2>
              <p className="lm-lead mt-3">
                Try Lead Mighty free for {TRIAL_DAYS} days, for up to {TRIAL_SEATS} people. We reply within a working day.
              </p>
              <ol className="mt-6 grid gap-3">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
                    <span className="lm-step-num" aria-hidden>
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </>
          )}

          {/* On a phone WhatsApp leads, and the form waits behind a button. */}
          <a href={forWebsite ? CONTACT.whatsappWebsite : CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="lm-wa mt-7 md:hidden">
            <span className="lm-wa-icon">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.95rem] font-semibold">Chat with us on WhatsApp</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-sm" style={{ color: "var(--ink-2)" }}>
                <span className="lm-dot lm-pulse" style={{ background: "#25d366" }} />
                {CONTACT.phone}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: "var(--muted)" }} />
          </a>

          <ul className="mt-7 grid gap-2.5 border-t pt-6 text-sm font-medium" style={{ borderColor: "var(--line-2)" }}>
            <li className="max-md:hidden">
              <a
                href={forWebsite ? CONTACT.whatsappWebsite : CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[color:var(--blue)]"
              >
                <span style={{ color: "#25d366" }}>
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                WhatsApp {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2.5 hover:text-[color:var(--blue)]">
                <Mail className="h-4 w-4" style={{ color: "var(--blue)" }} />
                {CONTACT.email}
              </a>
            </li>
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="lm-social" aria-label={`Instagram ${CONTACT.instagram.handle}`}>
              <InstagramIcon className="h-[18px] w-[18px]" />
              {CONTACT.instagram.handle}
            </a>
            <a href={CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className="lm-social" aria-label={`TikTok ${CONTACT.tiktok.handle}`}>
              <TikTokIcon className="h-[18px] w-[18px]" />
              {CONTACT.tiktok.handle}
            </a>
          </div>
        </div>

        <button
          type="button"
          className="lm-btn lm-btn-ghost -mt-4 w-full whitespace-normal text-center md:hidden"
          aria-expanded={formOpen}
          aria-controls="lm-contact-form"
          hidden={formOpen}
          onClick={() => {
            focusForm.current = true;
            setFormOpen(true);
          }}
        >
          <MessageCircle className="h-4 w-4" /> Or fill in a short form first
        </button>

        <div
          id="lm-contact-form"
          className={cn(
            "lm-card overflow-hidden md:grid md:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] lg:max-xl:block lg:self-start",
            !formOpen && "max-md:hidden",
          )}
        >
          {/* Someone to talk to, beside the form on a tablet and from 1280px;
              between those the form needs the width. A stock photo
              (public/people/CREDITS.md): never named or captioned. */}
          <div className="relative max-md:hidden lg:max-xl:hidden">
            <Image
              src="/people/support-headset.jpg"
              alt="A smiling support agent wearing a headset"
              fill
              sizes="16rem"
              className="object-cover object-[18%_center]"
            />
          </div>
          <div className="p-6 md:p-8">
          {sent ? (
            <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
              <span className="lm-wa-icon">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <h3 className="lm-h3 mt-4">Your message is ready in WhatsApp</h3>
              <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--muted)" }}>
                Press send there, and we&apos;ll reply within one working day.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                <a href={sent} target="_blank" rel="noopener noreferrer" className="lm-link">
                  Open WhatsApp again <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button type="button" onClick={() => setSent(null)} className="lm-link">
                  Start over
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={label}>Name</label>
                  <input id="c-name" autoComplete="name" className={field} style={fieldStyle} {...register("name")} />
                  {error(errors.name?.message)}
                </div>
                <div>
                  <label htmlFor="c-company" className={label}>
                    Company <span style={{ color: "var(--muted)", fontWeight: 400 }}>(optional)</span>
                  </label>
                  <input id="c-company" autoComplete="organization" className={field} style={fieldStyle} {...register("company")} />
                </div>
              </div>
              <div className={cn("grid gap-5", !website && "sm:grid-cols-2")}>
                {!website && (
                  <div>
                    <label htmlFor="c-people" className={label}>
                      How many people? <span style={{ color: "var(--muted)", fontWeight: 400 }}>(optional)</span>
                    </label>
                    <input id="c-people" type="number" inputMode="numeric" min={1} placeholder="25" className={field} style={fieldStyle} {...register("people")} />
                  </div>
                )}
                <div>
                  <label htmlFor="c-product" className={label}>Start with</label>
                  <select id="c-product" className={field} style={fieldStyle} {...register("product")}>
                    {PRODUCTS.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                    <option value={WEBSITE_ENQUIRY}>{WEBSITE_ENQUIRY}</option>
                    <option value="More than one product">More than one product</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-message" className={label}>
                  {website ? "Tell us about your business" : "How do you run HR today?"}{" "}
                  <span style={{ color: "var(--muted)", fontWeight: 400 }}>(optional)</span>
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  className={`${field} resize-none`}
                  style={fieldStyle}
                  placeholder={
                    website
                      ? "What you sell, and what the site should do: a menu, opening hours, a way to order."
                      : "We're 40 people, running leave and claims on spreadsheets and payroll through our accountant."
                  }
                  {...register("message")}
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button type="submit" className="lm-btn lm-btn-primary w-full sm:w-auto">
                  <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
                </button>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  Opens WhatsApp with your details typed in. By sending you agree to our{" "}
                  <a href={LEGAL.privacy} className="underline hover:text-[color:var(--ink)]">
                    privacy policy
                  </a>
                  .
                </p>
              </div>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
