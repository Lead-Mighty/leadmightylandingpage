import { FROM_PRICE, money } from "./site-data";

/** The starting price ("$5") with a marker stroke that draws itself in under it. */
export function Dollar() {
  return (
    <span className="lm-dollar">
      {money(FROM_PRICE)}
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden>
        <path d="M6 28 C 50 12, 120 10, 194 18 M18 34 C 70 22, 130 22, 186 27" pathLength={1} />
      </svg>
    </span>
  );
}

/** Any words with the same marker stroke, for headings that want one. */
export function Marker({ children }: { children: React.ReactNode }) {
  return (
    <span className="lm-dollar lm-marker">
      {children}
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden>
        <path d="M4 26 C 60 14, 140 12, 196 20 M14 33 C 80 24, 140 24, 190 28" pathLength={1} />
      </svg>
    </span>
  );
}
