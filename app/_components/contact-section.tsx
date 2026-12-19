"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./brand-icons";
import { CONTACT, PRODUCTS, WEBSITE_ENQUIRY } from "./site-data";

const schema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().optional(),
  product: z.string().optional(),
  message: z.string().min(10, "Add a sentence or two so we know where to start."),
});
type FormValues = z.infer<typeof schema>;

export function ContactSection() {
  const [done, setDone] = React.useState(false);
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
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { product: PRODUCTS[0].name },
  });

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

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Something went wrong. Try again.");
      }
      setDone(true);
      reset();
      toast.success("Message sent. We'll reply within one business day.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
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
      <div className="lm-container grid gap-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="lm-h2 mt-4">Tell us how you run things today.</h2>
          <p className="lm-lead mt-5">
            We&apos;ll tell you plainly which modules fit, help you move your data across, and set
            up a demo if you want one.
          </p>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="lm-wa mt-8">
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

          <ul className="mt-6 grid gap-3 text-sm font-medium">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2.5 hover:text-[color:var(--blue)]">
                <Mail className="h-4 w-4" style={{ color: "var(--blue)" }} />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2.5 hover:text-[color:var(--blue)]">
                <Phone className="h-4 w-4" style={{ color: "var(--blue)" }} />
                {CONTACT.phone}
              </a>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-2.5">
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
          <Mail className="h-4 w-4" /> Prefer email? Send us a message
        </button>

        <div id="lm-contact-form" className={cn("lm-card p-6 md:p-8", !formOpen && "max-md:hidden")}>
          {done ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-9 w-9" style={{ color: "var(--blue)" }} />
              <h3 className="lm-h3 mt-4">Message sent</h3>
              <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--muted)" }}>
                Someone from the team will reply within one business day.
              </p>
              <button type="button" onClick={() => setDone(false)} className="lm-link mt-6 text-sm">
                Send another message
              </button>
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
                  <label htmlFor="c-email" className={label}>Work email</label>
                  <input id="c-email" type="email" autoComplete="email" className={field} style={fieldStyle} {...register("email")} />
                  {error(errors.email?.message)}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-company" className={label}>
                    Company <span style={{ color: "var(--muted)", fontWeight: 400 }}>(optional)</span>
                  </label>
                  <input id="c-company" autoComplete="organization" className={field} style={fieldStyle} {...register("company")} />
                </div>
                <div>
                  <label htmlFor="c-product" className={label}>Interested in</label>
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
                <label htmlFor="c-message" className={label}>What do you need help with?</label>
                <textarea
                  id="c-message"
                  rows={5}
                  className={`${field} resize-none`}
                  style={fieldStyle}
                  placeholder="We're 40 people, running leave and claims on spreadsheets and payroll through our accountant."
                  {...register("message")}
                />
                {error(errors.message?.message)}
              </div>
              <button type="submit" disabled={isSubmitting} className="lm-btn lm-btn-primary w-full disabled:opacity-70 sm:w-auto sm:justify-self-start">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending
                  </>
                ) : (
                  <>
                    Send message <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
