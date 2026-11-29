"use client";

import React from "react";

/**
 * Fades `.lm-reveal` blocks up as they scroll into view. Content is only
 * hidden once this has run (`lm-js` on <html>), so nothing is lost without JS.
 */
export function RevealObserver() {
  React.useEffect(() => {
    document.documentElement.classList.add("lm-js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll(".lm-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
