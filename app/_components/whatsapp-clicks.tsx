"use client";

import React from "react";
import { track } from "@vercel/analytics";

const LANDED = "lm-landed-on";

/** The first page of this visit: kept for the tab, gone when it closes. */
function landedOn() {
  try {
    const first = sessionStorage.getItem(LANDED);
    if (first) return first;
    sessionStorage.setItem(LANDED, window.location.pathname);
  } catch {
    // Storage switched off: this page is the best we know.
  }
  return window.location.pathname;
}

/**
 * Counts one press towards WhatsApp in Vercel Web Analytics, which adds the
 * page, the country and the kind of device itself. We send which button, and
 * the page the visit began on, because "Get started" takes everyone to the
 * home page first. Never what was typed, and never the link: the form's link
 * holds the message.
 *
 * It counts chats opened. Whether the message was then sent, only WhatsApp
 * knows.
 */
export function trackWhatsApp(button: string) {
  track("WhatsApp click", { button, landed_on: landedOn() });
}

/**
 * One listener for every WhatsApp link on the site, so a new link is counted
 * without extra code. `data-wa="..."` on the link names it in the report. The
 * contact form opens WhatsApp itself, and calls `trackWhatsApp` itself.
 */
export function WhatsAppClicks() {
  React.useEffect(() => {
    landedOn();
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (link) trackWhatsApp(link.dataset.wa ?? "Unnamed link");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
