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
import { LEGAL, SECURITY_FACTS } from "./site-data";

type FactKey = (typeof SECURITY_FACTS)[number]["key"];

/** Each safeguard's icon and colour: a firewall for isolation, a lock for encryption. */
const FACT_ICONS: Record<FactKey, { Icon: LucideIcon; color: string }> = {
  isolation: { Icon: BrickWallFire, color: "#c2410c" },
  permissions: { Icon: KeyRound, color: "#a16207" },
  encryption: { Icon: LockKeyhole, color: "var(--green)" },
  backups: { Icon: DatabaseBackup, color: "var(--blue)" },
  audit: { Icon: FileClock, color: "#4338ca" },
  pdpa: { Icon: Scale, color: "#0e7490" },
  staff: { Icon: Fingerprint, color: "var(--rose)" },
  deployment: { Icon: ServerCog, color: "#334155" },
};

/**
 * The question a small company asks before handing over its data: is it safe?
 * Each line comes from the legal security page, with an icon in its own
 * colour, four across on a wide screen so the whole section fits one laptop
 * screen.
 */
export function TrustSection() {
  return (
    <section id="trust" className="lm-rule py-14 md:py-16" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <h2 className="lm-h2 lm-reveal">Your data, kept private</h2>

        <ul className="lm-reveal mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_FACTS.map((f) => (
            <li key={f.key}>
              <FactIcon fact={f.key} />
              <h3 className="mt-3.5 text-[0.98rem] font-semibold leading-snug">{f.name}</h3>
              <p className="mt-1 text-[0.9rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                {f.line}
              </p>
            </li>
          ))}
        </ul>

        <a href={LEGAL.security} className="lm-link lm-reveal mt-8 py-1">
          Read how we protect your data <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function FactIcon({ fact }: { fact: FactKey }) {
  const { Icon, color } = FACT_ICONS[fact];
  return (
    <span className="lm-fact-icon" style={{ ["--ic" as string]: color }} aria-hidden>
      <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.9} />
    </span>
  );
}
