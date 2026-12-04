import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Dollar } from "./dollar";
import { HeroScene } from "./hero-scene";
import { SIGN_UP, TRIAL_DAYS, TRIAL_SEATS } from "./site-data";

export function Hero() {
  return (
    <section className="lm-hero relative overflow-hidden pt-[5.5rem] pb-14 md:pt-36 md:pb-28">
      <div className="lm-container grid items-center gap-8 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-8">
        <div className="lm-rise">
          <Link href="#hrms" className="lm-chip">
            <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--violet)" }} />
            <span className="md:hidden">New: an AI assistant in the HRMS</span>
            <span className="hidden md:inline">New: an AI assistant in Lead Mighty HRMS</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* On a phone the headline is sized so "For Your Business" holds one
              line at any width: three lines, always broken in the same places. */}
          <h1 className="lm-display mt-5 text-[clamp(2.1rem,calc(12vw_-_0.25rem),2.6rem)] md:mt-7 md:text-[clamp(2.6rem,4.95vw,4.5rem)]">
            Mighty Systems <br className="md:hidden" />
            For Your Business{" "}
            <br></br>
            <span className="whitespace-nowrap">
              From <Dollar />
            </span>
          </h1>

          <p className="lm-lead mt-5 max-w-md md:mt-7">
            HR with AI built in, plus accounting and a help desk. Made in Singapore.
          </p>

          <div id="hero-cta" className="mt-7 flex flex-wrap items-center gap-3 md:mt-9">
            <a href={SIGN_UP} className="lm-btn lm-btn-primary max-md:w-full max-md:py-3.5">
              Start a free month <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="#products" className="lm-btn lm-btn-ghost max-md:hidden">
              See the products
            </Link>
          </div>
          <p className="mt-3 text-sm max-md:text-center md:mt-4" style={{ color: "var(--muted)" }}>
            {TRIAL_DAYS} days free, for up to {TRIAL_SEATS} people.
          </p>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
