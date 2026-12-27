"use client";

import {
  ArrowRight,
  BrickWallFire,
  DatabaseBackup,
  FileClock,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Scale,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { LEGAL, SECURITY_FACTS } from "./site-data";
import { useT } from "../_i18n/client";

type FactKey = (typeof SECURITY_FACTS)[number]["key"];

/** Each safeguard's icon: a firewall for isolation, a lock for encryption. */
const FACT_ICONS: Record<FactKey, LucideIcon> = {
  isolation: BrickWallFire,
  permissions: KeyRound,
  encryption: LockKeyhole,
  backups: DatabaseBackup,
  audit: FileClock,
  pdpa: Scale,
  staff: Fingerprint,
  deployment: ServerCog,
};

/**
 * The question a small company asks before handing over its data: is it safe?
 * Each line comes from the legal security page, with an icon apiece, in two
 * columns beside a photo of people at work (a stock photo: see
 * public/people/CREDITS.md), so the whole section still fits one laptop
 * screen. On a phone the photo leads.
 */
export function TrustSection() {
  const { t } = useT();
  return (
    <section id="trust" className="lm-rule py-14 md:py-16" style={{ background: "var(--panel)" }}>
      <div className="lm-container grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="lm-photo lm-reveal aspect-[3/2] lg:aspect-auto lg:min-h-[30rem]">
          <Image
            src="/people/team-notebook.jpg"
            alt={t("Three colleagues with ID lanyards smiling over a notebook")}
            fill
            sizes="(min-width: 1024px) 30rem, 100vw"
            className="object-cover object-[62%_center]"
          />
        </figure>

        <div className="self-center">
          <h2 className="lm-h2 lm-reveal">{t("Your data, kept private")}</h2>

          <ul className="lm-reveal mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {SECURITY_FACTS.map((f) => (
              <li key={f.key} className="flex gap-3.5">
                <FactIcon fact={f.key} />
                <div className="min-w-0">
                  <h3 className="text-[0.98rem] font-semibold leading-snug">{t(f.name)}</h3>
                  <p className="mt-1 text-[0.9rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {t(f.line)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <a href={LEGAL.security} className="lm-link lm-reveal mt-8 py-1">
            {t("Read how we protect your data")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function FactIcon({ fact }: { fact: FactKey }) {
  const Icon = FACT_ICONS[fact];
  return (
    <span className="lm-fact-icon" aria-hidden>
      <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.75} />
    </span>
  );
}
