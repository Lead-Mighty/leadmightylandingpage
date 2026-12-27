"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import { FROM_PRICE, SIGN_UP, whatsappTo } from "./site-data";
import { useT } from "../_i18n/client";

/**
 * Phones only: the sign-up button and WhatsApp, docked to the bottom of the
 * screen. It arrives once the hero's own button has scrolled away and leaves
 * at the contact section, where both are on the page already.
 */
export function MobileDock() {
  const { t, lp, price } = useT();
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const end = document.getElementById("contact");
    if (!hero || !end) return;
    let heroGone = false;
    let atEnd = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // Gone means scrolled past, not "not yet reached".
        if (e.target === hero) heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        else atEnd = e.isIntersecting || e.boundingClientRect.top < 0;
      }
      setShow(heroGone && !atEnd);
    });
    io.observe(hero);
    io.observe(end);
    return () => io.disconnect();
  }, []);

  return (
    <div className="lm-dock md:hidden" data-show={show} inert={!show} data-testid="mobile-dock">
      <p className="lm-dock-price">
        <span className="lm-num">{t("from {price}", { price: price(FROM_PRICE) })}</span>
        <span>{t("a person")}</span>
      </p>
      <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary min-w-0 flex-1">
        {t("Get started")} <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href={whatsappTo(t("Hi Lead Mighty, I'd like to know more about your software."))}
        target="_blank"
        rel="noopener noreferrer"
        data-wa="Phone dock"
        className="lm-dock-wa"
        aria-label={t("Chat with us on WhatsApp")}
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
