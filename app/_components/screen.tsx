"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Shot } from "./site-data";
import { useT } from "../_i18n/client";

/** A real screenshot in a plain window frame. */
export function Screen({
  shot,
  url,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
}: {
  shot: Shot;
  url?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const { src, alt, w, h } = useT().pic(shot);
  return (
    <figure className={cn("lm-screen", className)}>
      <div className="lm-screen-bar" aria-hidden>
        <i />
        <i />
        <i />
        {url && <span>{url}</span>}
      </div>
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </figure>
  );
}
