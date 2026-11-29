/** "$1" with a marker stroke that draws itself in under it. */
export function Dollar() {
  return (
    <span className="lm-dollar">
      $1
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden>
        <path d="M6 28 C 50 12, 120 10, 194 18 M18 34 C 70 22, 130 22, 186 27" pathLength={1} />
      </svg>
    </span>
  );
}
