"use client";

import React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "../_i18n/client";
import type { T } from "../_i18n/core";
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
function toMessage(v: FormValues, website: boolean, t: T["t"]) {
  // In the visitor's language: a Chinese page sends a Chinese message.
  const line = (label: string, value?: string) =>
    value?.trim() ? t("*{label}:* {value}", { label: t(label), value: value.trim() }) : null;
  return [
    website ? t("Hi Lead Mighty, I'd like a website for my business.") : t("Hi Lead Mighty, I'd like to get started."),
    "",
    line("Name", v.name),
    line("Company", v.company),
    website ? null : line("People", v.people),
    // The value is the English option; the message names it as the form showed it.
    website ? null : line("Start with", v.product && t(v.product)),
    line(website ? "About my business" : "How we run HR today", v.message),
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}

// What happens after someone gets in touch, in order: a line each.
const STEPS = [
  "Message us on WhatsApp",
  "Set up within {days} working days",
  "Bring your staff list, AI maps it in",
];

/**
 * Where every "Get started" button lands. Sending the form opens WhatsApp
 * with the details typed in; nothing is stored. On the websites page it asks
 * about a website instead, with no steps.
 */
export function ContactSection({ forWebsite = false }: { forWebsite?: boolean }) {
  const { t, rich } = useT();
  const whatsapp = whatsappTo(t("Hi Lead Mighty, I'd like to know more about your software."));
  const whatsappWebsite = whatsappTo(t("Hi Lead Mighty, I'd like a website for my business."));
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
    const url = whatsappTo(toMessage(values, website, t));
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
    msg && <p className="mt-1.5 text-xs" style={{ color: "#c2341b" }}>{t(msg)}</p>;

  return (
    <section id="contact" className="lm-section lm-rule">
      {/* From 1024px one card: the photo card down the left, the form and the
          ways to reach us on the right. Below that, one column: card,
          WhatsApp, links, then the form. */}
      <div className="lm-container">
        <div className="lm-contact-grid">
        <div className="lm-contact-intro">
          <div className="lm-contact-photo">
            {/* A stock photo (public/people/CREDITS.md): never named or captioned. */}
            <Image
              src="/people/team-laptop.jpg"
              alt={t("Two colleagues smiling over a laptop in a bright office")}
              fill
              sizes="(min-width: 1024px) 25.25rem, 28rem"
              className="object-cover object-[52%_25%]"
            />
          </div>
          <div className="lm-contact-intro-text">
            {forWebsite ? (
              <>
                <h2 className="lm-h2">{t("Tell us about your business")}</h2>
                <p className="mt-3 leading-relaxed">{t("We'll reply within one working day with a quote.")}</p>
              </>
            ) : (
              <>
                <h2 className="lm-h2">{t("Get started")}</h2>
                <p className="mt-3 leading-relaxed">
                  {t("Try Lead Mighty free for {days} days, for up to {seats} people. We reply within a working day.", {
                    days: TRIAL_DAYS,
                    seats: TRIAL_SEATS,
                  })}
                </p>
                <ol className="mt-5 grid gap-2.5">
                  {STEPS.map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-[0.95rem]">
                      <span className="lm-step-num" aria-hidden>
                        {i + 1}
                      </span>
                      {t(step, { days: SETUP_DAYS })}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </div>

        {/* On a phone WhatsApp leads, and the form waits behind a button. */}
        <a href={forWebsite ? whatsappWebsite : whatsapp} target="_blank" rel="noopener noreferrer" className="lm-wa md:hidden">
          <span className="lm-wa-icon">
            <WhatsAppIcon className="h-6 w-6" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.95rem] font-semibold">{t("Chat with us on WhatsApp")}</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-sm" style={{ color: "var(--ink-2)" }}>
              <span className="lm-dot lm-pulse" style={{ background: "#25d366" }} />
              {CONTACT.phone}
            </span>
          </span>
          <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: "var(--muted)" }} />
        </a>

        <div className="lm-contact-links">
          <a
            href={forWebsite ? whatsappWebsite : whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="lm-contact-link max-md:hidden"
          >
            <span className="contents" style={{ color: "#25d366" }}>
              <WhatsAppIcon />
            </span>
            {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="lm-contact-link">
            <Mail style={{ color: "var(--blue)" }} />
            {CONTACT.email}
          </a>
          <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="lm-contact-link lm-contact-icon sm:ml-auto" aria-label={`Instagram ${CONTACT.instagram.handle}`}>
            <InstagramIcon />
          </a>
          <a href={CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className="lm-contact-link lm-contact-icon" aria-label={`TikTok ${CONTACT.tiktok.handle}`}>
            <TikTokIcon />
          </a>
        </div>

        <button
          type="button"
          className="lm-btn lm-btn-ghost w-full whitespace-normal text-center md:hidden"
          aria-expanded={formOpen}
          aria-controls="lm-contact-form"
          hidden={formOpen}
          onClick={() => {
            focusForm.current = true;
            setFormOpen(true);
          }}
        >
          <MessageCircle className="h-4 w-4" /> {t("Or fill in a short form first")}
        </button>

        <div id="lm-contact-form" className={cn("lm-card lm-contact-form p-6 md:p-8", !formOpen && "max-md:hidden")}>
          {sent ? (
            <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
              <span className="lm-wa-icon">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <h3 className="lm-h3 mt-4">{t("Your message is ready in WhatsApp")}</h3>
              <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--muted)" }}>
                {t("Press send there, and we'll reply within one working day.")}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                <a href={sent} target="_blank" rel="noopener noreferrer" className="lm-link">
                  {t("Open WhatsApp again")} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button type="button" onClick={() => setSent(null)} className="lm-link">
                  {t("Start over")}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={label}>{t("Name")}</label>
                  <input id="c-name" autoComplete="name" className={field} style={fieldStyle} {...register("name")} />
                  {error(errors.name?.message)}
                </div>
                <div>
                  <label htmlFor="c-company" className={label}>
                    {t("Company")} <span style={{ color: "var(--muted)", fontWeight: 400 }}>{t("(optional)")}</span>
                  </label>
                  <input id="c-company" autoComplete="organization" className={field} style={fieldStyle} {...register("company")} />
                </div>
              </div>
              <div className={cn("grid gap-5", !website && "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]")}>
                {!website && (
                  <div>
                    <label htmlFor="c-people" className={label}>
                      {t("How many people?")} <span style={{ color: "var(--muted)", fontWeight: 400 }}>{t("(optional)")}</span>
                    </label>
                    <input id="c-people" type="number" inputMode="numeric" min={1} placeholder="25" className={field} style={fieldStyle} {...register("people")} />
                  </div>
                )}
                <div>
                  <label htmlFor="c-product" className={label}>{t("Start with")}</label>
                  <select id="c-product" className={field} style={fieldStyle} {...register("product")}>
                    {PRODUCTS.map((p) => (
                      <option key={p.slug} value={p.name}>{t(p.name)}</option>
                    ))}
                    <option value={WEBSITE_ENQUIRY}>{t(WEBSITE_ENQUIRY)}</option>
                    <option value="More than one product">{t("More than one product")}</option>
                    <option value="Enterprise">{t("Enterprise")}</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-message" className={label}>
                  {t(website ? "Tell us about your business" : "How do you run HR today?")}{" "}
                  <span style={{ color: "var(--muted)", fontWeight: 400 }}>{t("(optional)")}</span>
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  className={`${field} resize-none`}
                  style={fieldStyle}
                  placeholder={t(
                    website
                      ? "What you sell, and what the site should do: a menu, opening hours, a way to order."
                      : "We're 40 people, running leave and claims on spreadsheets and payroll through our accountant.",
                  )}
                  {...register("message")}
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button type="submit" className="lm-btn lm-btn-primary w-full sm:w-auto">
                  <WhatsAppIcon className="h-4 w-4" /> {t("Send on WhatsApp")}
                </button>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {rich("Opens WhatsApp with your details typed in. By sending you agree to our {link}.", {
                    link: (
                      <a href={LEGAL.privacy} className="underline hover:text-[color:var(--ink)]">
                        {t("privacy policy")}
                      </a>
                    ),
                  })}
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
