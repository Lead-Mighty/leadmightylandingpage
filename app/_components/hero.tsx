import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Dollar } from "./dollar";
import { HeroScene } from "./hero-scene";
import { SIGN_UP, TRIAL_DAYS, TRIAL_SEATS } from "./site-data";

export function Hero() {
  return (
    <section className="lm-hero relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="lm-container grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-8">
        <div className="lm-rise">
          <Link href="#hrms" className="lm-chip">
            <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--violet)" }} />
            New: an AI assistant in Lead Mighty HRMS
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <h1 className="lm-display mt-7 text-[clamp(2.6rem,4.95vw,4.5rem)]">
            Mighty Systems For Your Business{" "}
            <br></br>
            <span className="whitespace-nowrap">
              From <Dollar />
            </span>
          </h1>

          <p className="lm-lead mt-7 max-w-md">
            HR with AI built in, plus accounting and a help desk. Made in Singapore.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={SIGN_UP} className="lm-btn lm-btn-primary">
              Start a free month <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="#products" className="lm-btn lm-btn-ghost">
              See the products
            </Link>
          </div>
          <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>
            {TRIAL_DAYS} days free, for up to {TRIAL_SEATS} people.
          </p>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
