"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useT } from "../_i18n/client";

// The Rising Bars logo, from the logo kit in the HRMS repo. The company
// lockup is the kit's horizontal lockup without the "HRMS" line: with no HRMS
// baseline left to stand on, the mark sits on the wordmark's baseline instead,
// at about 1.3x its cap height.
// In Chinese the company is 領先 (the owner's name for it, 2026-12-27): the
// same mark with 領先 beside it, on the same baseline and at the same height
// (lead-mighty-zh*.svg: the logo kit's lm-zh-horizontal in this frame,
// scripts/brand-zh/build.mjs).

/** "Lead Mighty" with the mark — nav and anywhere the company signs its name. */
export function Logo({ className, white = false }: { className?: string; white?: boolean }) {
  const { locale } = useT();
  const zh = locale === "zh-hant";
  const name = zh ? "lead-mighty-zh" : "lead-mighty";
  return (
    <Image
      src={`/brand/${name}${white ? "-white" : ""}.svg`}
      alt={zh ? "領先" : "Lead Mighty"}
      width={zh ? 332 : 776}
      height={132}
      priority
      unoptimized
      className={cn("h-7 w-auto", className)}
    />
  );
}

