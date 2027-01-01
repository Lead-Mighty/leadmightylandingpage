import type { Dictionary } from "../core";
import { COMMON } from "./common";
import { SITE_DATA } from "./site-data";
import { PRICING } from "./pricing";
import { EXPLORER } from "./explorer";
import { SCREENS } from "./screens";
import { SECTIONS } from "./sections";
import { SUITE } from "./suite";

/*
 * Traditional Chinese for Hong Kong: its wording, and its dollars. A list price
 * is written as a token, `{$49}`, never as a figure: see `t` in ../core.tsx
 * (the owner's choices, 2026-12-27).
 * One file per part of the site, so two changes to different sections do not
 * touch the same file. ../README.md has the glossary.
 */
const PARTS: Record<string, Dictionary> = { COMMON, SITE_DATA, PRICING, EXPLORER, SCREENS, SECTIONS, SUITE };

function merge(parts: Record<string, Dictionary>): Dictionary {
  const out: Dictionary = {};
  const from: Record<string, string> = {};
  for (const [part, dict] of Object.entries(parts)) {
    for (const [en, zh] of Object.entries(dict)) {
      // The same English in two parts must read the same in both.
      if (en in out && out[en] !== zh && typeof window === "undefined") {
        console.warn(`[i18n] hk: ${JSON.stringify(en)} is ${JSON.stringify(out[en])} in ${from[en]} but ${JSON.stringify(zh)} in ${part}`);
      }
      out[en] = zh;
      from[en] = part;
    }
  }
  return out;
}

export const HK: Dictionary = merge(PARTS);
