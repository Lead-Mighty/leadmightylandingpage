import Image from "next/image";
import { cn } from "@/lib/utils";

// The Rising Bars logo, from the logo kit in the HRMS repo. The company
// lockup is the kit's horizontal lockup without the "HRMS" line: with no HRMS
// baseline left to stand on, the mark sits on the wordmark's baseline instead,
// at about 1.3x its cap height.

/** "Lead Mighty" with the mark — nav and anywhere the company signs its name. */
export function Logo({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    <Image
      src={white ? "/brand/lead-mighty-white.svg" : "/brand/lead-mighty.svg"}
      alt="Lead Mighty"
      width={776}
      height={132}
      priority
      unoptimized
      className={cn("h-7 w-auto", className)}
    />
  );
}

