import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Device, Shot } from "./products";

/**
 * The Plate — this site's signature device.
 *
 * Every screenshot is hung as a numbered plate on the drawing board, in the
 * chrome of the screen the product actually runs on: a browser for the HRMS,
 * a phone for Fall In, a mounted display for MenuMatch. The caption rail
 * underneath carries the plate number and the module name, the way a technical
 * drawing is annotated.
 */
export function Plate({
  shot,
  device,
  hue,
  plateNo,
  url,
  priority = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className,
  captionless = false,
}: {
  shot: Shot;
  device: Device;
  hue: string;
  /** e.g. "LM-01 · 04" — printed at the head of the caption rail. */
  plateNo?: string;
  /** Address shown in the browser chrome. */
  url?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  captionless?: boolean;
}) {
  const img = (
    <Image
      src={shot.src}
      alt={shot.label}
      width={shot.w}
      height={shot.h}
      sizes={sizes}
      priority={priority}
      className="lm-plate-shot"
    />
  );

  return (
    <figure
      className={cn("lm-plate", className)}
      style={{ "--h": hue } as React.CSSProperties}
    >
      {device === "browser" && (
        <div className="lm-plate-browser">
          <div className="lm-plate-bar">
            <span className="lm-plate-dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span className="lm-plate-url">{url ?? "hr.leadmighty.com"}</span>
            <span className="lm-plate-dots opacity-0" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </div>
          {img}
        </div>
      )}

      {device === "phone" && (
        <div className="lm-plate-phone">
          <span className="lm-plate-phone-notch" aria-hidden />
          <div className="lm-plate-phone-screen">{img}</div>
        </div>
      )}

      {device === "display" && (
        <div className="lm-plate-display">
          <div className="lm-plate-display-screen">{img}</div>
        </div>
      )}

      {!captionless && (
        <figcaption className="lm-plate-cap">
          {plateNo && <span className="lm-plate-cap-no">{plateNo}</span>}
          <span className="lm-plate-cap-rule" aria-hidden />
          <span>{shot.label}</span>
        </figcaption>
      )}
    </figure>
  );
}
