"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useT } from "../_i18n/client";

/**
 * Cards that sit in a grid on wider screens and become one swipeable row on a
 * phone, with a mark per card showing which one is in view. `className` sets
 * the grid from `md` up; below it `.lm-swipe` lays the row out.
 */
export function SwipeRow({
  as: Tag = "div",
  label,
  className,
  children,
}: {
  as?: "div" | "ul";
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  // `label` comes in English ("AI features") and is shown in the page's language.
  const { t } = useT();
  const row = React.useRef<HTMLElement>(null);
  const [active, setActive] = React.useState(0);
  const count = React.Children.count(children);

  React.useEffect(() => {
    const el = row.current;
    if (!el) return;
    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const start = cards[0]?.offsetLeft ?? 0;
      let best = 0;
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft - start - el.scrollLeft) < Math.abs(cards[best].offsetLeft - start - el.scrollLeft)) best = i;
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = row.current;
    const cards = el ? (Array.from(el.children) as HTMLElement[]) : [];
    if (!el || !cards[i]) return;
    el.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <Tag ref={row as never} className={cn("lm-swipe", className)}>
        {children}
      </Tag>
      <div className="lm-swipe-marks md:hidden" role="group" aria-label={t(label)}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={t("Show {n} of {count}", { n: i + 1, count })}
            aria-current={i === active}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </>
  );
}
