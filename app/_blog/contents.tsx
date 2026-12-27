"use client";

import React from "react";
import type { Heading } from "./outline";

/** The post's headings beside the text, with the one being read marked. */
export function Contents({ headings }: { headings: Heading[] }) {
  const [now, setNow] = React.useState<string | undefined>(headings[0]?.id);

  React.useEffect(() => {
    const read = () => {
      const passed = headings.filter((h) => (document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setNow((passed.at(-1) ?? headings[0])?.id);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [headings]);

  return (
    <ol className="lm-post-toc">
      {headings.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} aria-current={h.id === now ? "location" : undefined}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}
