import Image from "next/image";
import { cn } from "@/lib/utils";

const MARK = "/brand/leadmighty-mark.png";
const LOCKUP = "/brand/leadmighty-lockup.png";

/** The M mark on its own — for tight spaces and product badges. */
export function LeadMightyMark({ className }: { className?: string }) {
  return (
    <Image
      src={MARK}
      alt=""
      width={438}
      height={507}
      className={cn("h-7 w-auto", className)}
      aria-hidden
      priority
    />
  );
}

/** The full horizontal lockup — nav, footer, anywhere the company signs its name. */
export function LeadMightyLockup({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={LOCKUP}
      alt="LeadMighty"
      width={960}
      height={292}
      className={cn("h-8 w-auto", className)}
      priority={priority}
    />
  );
}

/**
 * A product badge: the mark on a plain tile, plus the product name. The mark
 * keeps its own electric blue in every product — the company signs all three.
 * A product's accent shows up around it instead (plate number, status, rules),
 * which is why the tile here stays deliberately neutral.
 */
export function ProductBadge({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const tile = { sm: "h-8 w-8", md: "h-11 w-11", lg: "h-14 w-14" }[size];
  const mark = { sm: "h-3.5", md: "h-5", lg: "h-6" }[size];
  const text = { sm: "text-sm", md: "text-lg", lg: "text-2xl" }[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn("grid flex-none place-items-center rounded-xl", tile)}
        style={{
          background: "var(--lm-panel)",
          border: "1px solid var(--lm-line)",
          boxShadow: "var(--lm-shadow)",
        }}
      >
        <LeadMightyMark className={cn(mark, "w-auto")} />
      </span>
      <span className={cn("lm-display lm-display--tight", text)}>{name}</span>
    </div>
  );
}
