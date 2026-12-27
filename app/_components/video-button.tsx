"use client";

import React from "react";
import { Play, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "../_i18n/client";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";

// Set once a film has opened by itself, so it does that once per visit (this
// tab), not every time someone comes back to the home page. Each language has
// its own film, so each counts for itself.
const seenKey = (id: string) => `lm:film-seen:${id}`;

type Video = { youtubeId: string; title: string };

/**
 * "Watch video": plays a YouTube video in a pop-up over the page.
 *
 * A native <dialog> opened with showModal(), so it sits in the top layer above
 * the fixed nav and Esc closes it. The iframe exists only while it's open:
 * closing unmounts it, which is what stops the sound. A click on the dimmed
 * backdrop closes it too.
 *
 * With `autoOpen` it also opens by itself shortly after the page loads, once
 * per visit. Browsers only autoplay a muted video without a click, so that
 * one starts muted and offers "Turn sound on". Not under automation: the
 * regression suite drives this page and a modal would sit on every click.
 */
export function VideoButton({ video, className, autoOpen = false }: { video: Video; className?: string; autoOpen?: boolean }) {
  // `t` is taken already: the auto-open timer below.
  const { t: tr } = useT();
  const dialog = React.useRef<HTMLDialogElement | null>(null);
  const frame = React.useRef<HTMLIFrameElement | null>(null);
  // null is closed; `muted` is how the film starts.
  const [open, setOpen] = React.useState<{ muted: boolean } | null>(null);
  const [muted, setMuted] = React.useState(false);

  React.useEffect(() => {
    if (!autoOpen || navigator.webdriver) return;
    try {
      if (sessionStorage.getItem(seenKey(video.youtubeId))) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => {
      try {
        sessionStorage.setItem(seenKey(video.youtubeId), "1");
      } catch {}
      setMuted(true);
      setOpen((o) => o ?? { muted: true });
    }, 600);
    return () => window.clearTimeout(t);
  }, [autoOpen, video.youtubeId]);

  const command = React.useCallback(
    (func: string, args: unknown[] = []) =>
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), PLAYER_ORIGIN),
    [],
  );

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
      command("unloadModule", ["captions"]);
    }, 500);
    return () => window.clearInterval(ask);
  }, [open, command]);

  // A film that opened muted listens for its sound: "Turn sound on" goes away
  // once it's on, whether from that button or the player's own.
  React.useEffect(() => {
    if (!open?.muted) return;
    let heard = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PLAYER_ORIGIN || e.source !== frame.current?.contentWindow) return;
      heard = true;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (typeof data?.info?.muted === "boolean") setMuted(data.info.muted);
      } catch {}
    };
    window.addEventListener("message", onMessage);
    let tries = 0;
    const ask = window.setInterval(() => {
      if (heard || ++tries > 25) return window.clearInterval(ask);
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", channel: "widget" }), PLAYER_ORIGIN);
    }, 400);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(ask);
    };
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
      <button
        type="button"
        onClick={() => {
          setMuted(false);
          setOpen({ muted: false });
        }}
        className={cn("lm-btn lm-btn-ghost", className)}
      >
        <Play className="h-4 w-4 fill-current" aria-hidden /> {tr("Watch video")}
      </button>
      <dialog
        ref={dialog}
        className="lm-video"
        aria-label={tr(video.title)}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && (
          <div className="lm-video-box">
            <button type="button" onClick={() => setOpen(null)} aria-label={tr("Close video")} className="lm-video-close">
              <X className="h-5 w-5" />
            </button>
            {open.muted && muted && (
              <button
                type="button"
                className="lm-video-sound"
                onClick={() => {
                  command("unMute");
                  setMuted(false);
                }}
              >
                <VolumeX className="h-4 w-4" aria-hidden /> {tr("Turn sound on")}
              </button>
            )}
            <div className="lm-video-frame">
              <iframe
                ref={frame}
                src={playerSrc(video.youtubeId, open.muted)}
                title={tr(video.title)}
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
function playerSrc(youtubeId: string, muted: boolean): string {
  const q = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
    origin: window.location.origin,
  });
  if (muted) q.set("mute", "1");
  return `${PLAYER_ORIGIN}/embed/${youtubeId}?${q}`;
}
