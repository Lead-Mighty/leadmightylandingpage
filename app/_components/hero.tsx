"use client";

import { ArrowRight } from "lucide-react";
import { Dollar } from "./dollar";
import { HeroScene } from "./hero-scene";
import { HERO_VIDEO, HERO_VIDEO_ZH, SIGN_UP, TRIAL_DAYS, TRIAL_SEATS } from "./site-data";
import { VideoButton } from "./video-button";
import { useT } from "../_i18n/client";

export function Hero() {
  const { t, rich, lp, locale } = useT();
  return (
    <section className="lm-hero lm-hero-home relative overflow-hidden pt-[5.5rem] pb-14 md:pt-36 md:pb-28">
      <div className="lm-container grid items-center gap-8 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-8">
        <div className="lm-rise">
          <p className="lm-pill">
            <span className="lm-pill-dot" aria-hidden />
            {t("AI-Powered Business Systems")}
          </p>

          {/* On a phone the headline is sized so "For Your Business" holds one
              line at any width: three lines, always broken in the same places. */}
          {locale === "en" ? (
            <h1 className="lm-display mt-5 text-[clamp(2.1rem,calc(12vw_-_0.25rem),2.6rem)] md:mt-7 md:text-[clamp(2.6rem,4.95vw,4.5rem)]">
              Mighty Systems <br className="md:hidden" />
              For Your Business{" "}
              <br></br>
              <span className="whitespace-nowrap">
                From <Dollar />
              </span>
            </h1>
          ) : (
            // The English breaks its three lines by hand; Chinese has two,
            // the second carrying the price.
            <h1 className="lm-display mt-5 text-[clamp(2.1rem,calc(11vw_-_0.25rem),2.6rem)] md:mt-7 md:text-[clamp(2.6rem,4.95vw,4.5rem)]">
              {t("Mighty Systems For Your Business")}
              <br />
              <span className="whitespace-nowrap">{rich("From {price}", { price: <Dollar /> })}</span>
            </h1>
          )}

          <p className="lm-lead mt-5 max-w-md md:mt-7">
            {t("HR with AI built in, plus accounting, a help desk and a CRM. Made in Singapore.")}
          </p>

          <div id="hero-cta" className="mt-7 flex flex-wrap items-center gap-3 md:mt-9">
            <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary max-md:flex-1 max-md:py-3.5">
              {t("Get started")} <ArrowRight className="h-4 w-4" />
            </a>
            <VideoButton video={locale === "en" ? HERO_VIDEO : HERO_VIDEO_ZH} autoOpen className="max-md:flex-1 max-md:py-3.5" />
          </div>
          <p className="lm-hero-note mt-3 text-sm max-md:text-center md:mt-4">
            {t("{days} days free, for up to {seats} people. We set it up for you.", { days: TRIAL_DAYS, seats: TRIAL_SEATS })}
          </p>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
