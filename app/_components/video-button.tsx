"use client";

import React from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";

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
  const frame = React.useRef<HTMLIFrameElement | null>(null);
  const [open, setOpen] = React.useState(false);

  // Captions off. YouTube switches them on when it autoplays muted, and has
  // no parameter to keep them off (cc_load_policy can only force them on), so
  // while the player loads, keep asking it to unload its captions module
  // through the IFrame API's postMessage protocol. Anyone who wants them can
  // still press CC once it's playing.
  React.useEffect(() => {
    if (!open) return;
    let tries = 0;
    const ask = window.setInterval(() => {
      if (++tries > 16) return window.clearInterval(ask);
      frame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "unloadModule", args: ["captions"] }),
        PLAYER_ORIGIN,
      );
    }, 500);
    return () => window.clearInterval(ask);
  }, [open]);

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
                ref={frame}
                src={playerSrc(video.youtubeId)}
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

/** The embed address: playing at once, inline, and taking postMessage commands. */
function playerSrc(youtubeId: string): string {
  const q = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
    origin: window.location.origin,
  });
  return `${PLAYER_ORIGIN}/embed/${youtubeId}?${q}`;
}
