"use client";

import React from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PLAYER = "https://www.youtube-nocookie.com/embed";

/**
 * "Watch video": plays a YouTube video in a pop-up over the page.
 *
 * A native <dialog> opened with showModal(), so it sits in the top layer above
 * the fixed nav and Esc closes it. The iframe exists only while it's open:
 * closing unmounts it, which is what stops the sound. A click on the dimmed
 * backdrop closes it too.
 */
export function VideoButton({ video, className }: { video: { youtubeId: string; title: string }; className?: string }) {
  const dialog = React.useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    // The page behind shouldn't scroll under the player.
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn("lm-btn lm-btn-ghost", className)}>
        <Play className="h-4 w-4 fill-current" aria-hidden /> Watch video
      </button>
      <dialog
        ref={dialog}
        className="lm-video"
        aria-label={video.title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        {open && (
          <div className="lm-video-box">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close video" className="lm-video-close">
              <X className="h-5 w-5" />
            </button>
            <div className="lm-video-frame">
              <iframe
                src={`${PLAYER}/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
