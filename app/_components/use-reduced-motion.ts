"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Whether the visitor has asked for reduced motion.
 *
 * We read matchMedia ourselves rather than relying on the animation library's
 * hook, which was not reporting the preference in this app. Every animated
 * component gates on this, so "reduced" means the animation is skipped
 * entirely — never merely shortened, which would leave scroll-revealed content
 * stuck at opacity 0.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false, // server render: assume motion is fine, correct on hydration
  );
}
