"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Screen } from "./screen";
import type { Shot } from "./site-data";
import { useT } from "../_i18n/client";

/**
 * A module from both sides: the admin screen in a window, and the employee's
 * own form floating over its corner. Each is cut to a fixed height so the pair
 * takes the room of one screenshot, not two.
 */
export function ShotPair({
  admin,
  app,
  url,
  className,
  tags = ["Admin", "Employee"],
}: {
  admin: Shot;
  app: Shot;
  url?: string;
  className?: string;
  tags?: [string, string];
}) {
  const { t, pic } = useT();
  const own = pic(app);
  return (
    <div className={cn("lm-pair", className)}>
      <div className="lm-pair-admin">
        <span className="lm-pair-tag">{t(tags[0])}</span>
        <Screen shot={admin} url={url} className="lm-screen-peek" sizes="(min-width: 1024px) 46rem, 100vw" />
      </div>
      <figure className="lm-pair-app">
        <span className="lm-pair-tag">{t(tags[1])}</span>
        <div className="lm-pair-app-frame">
          <Image src={own.src} alt={own.alt} width={own.w} height={own.h} sizes="(min-width: 1024px) 20rem, 60vw" className="block h-auto w-full" />
        </div>
      </figure>
    </div>
  );
}
