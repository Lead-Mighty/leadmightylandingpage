"use client";

import React from "react";

/**
 * Whether `ref` is on screen. The section's looping animations run only while
 * it is, so a card nobody is looking at isn't ticking away.
 */
export function useInView<T extends Element>(ref: React.RefObject<T | null>) {
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}
