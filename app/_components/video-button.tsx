"use client";

import React from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";

// Set once the film has opened by itself, so it does that once per visit
// (this tab), not every time someone comes back to the home page.
const SEEN_KEY = "lm:film-seen";

// The YouTube player's states, as its IFrame API numbers them.
const ENDED = 0;
const PLAYING = 1;
const PAUSED = 2;
const BUFFERING = 3;

type Video = { youtubeId: string; title: string };

/**
 * "Watch video": plays a YouTube video in a pop-up over the page.
 *
 * A native <dialog> opened with showModal(), so it sits in the top layer above
 * the fixed nav and Esc closes it. The player exists only while it's open:
 * closing unmounts it, which is what stops the sound. A click on the dimmed
 * backdrop closes it too.
 *
 * With `autoOpen` it also opens by itself shortly after the page loads, once
 * per visit. Browsers only autoplay a muted video without a click, so that
 * one starts muted and asks for sound. Not under automation: the regression
 * suite drives this page and a modal would sit on every click it makes.
 */
export function VideoButton({ video, className, autoOpen = false }: { video: Video; className?: string; autoOpen?: boolean }) {
  const dialog = React.useRef<HTMLDialogElement | null>(null);
  // null is closed; `muted` is how the film starts.
  const [open, setOpen] = React.useState<{ muted: boolean } | null>(null);

  React.useEffect(() => {
    if (!autoOpen || navigator.webdriver) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setOpen((o) => o ?? { muted: true });
    }, 600);
    return () => window.clearTimeout(t);
  }, [autoOpen]);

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
      <button type="button" onClick={() => setOpen({ muted: false })} className={cn("lm-btn lm-btn-ghost", className)}>
        <Play className="h-4 w-4 fill-current" aria-hidden /> Watch video
      </button>
      <dialog
        ref={dialog}
        className="lm-video"
        aria-label={video.title}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && (
          <div className="lm-video-box">
            <button type="button" onClick={() => setOpen(null)} aria-label="Close video" className="lm-video-close">
              <X className="h-5 w-5" />
            </button>
            <FilmPlayer video={video} startMuted={open.muted} />
          </div>
        )}
      </dialog>
    </>
  );
}

/**
 * The film in a player of our own: YouTube's embed underneath with its
 * controls off, and our cover, controls and end card on top.
 *
 * The frame never takes the pointer (CSS), so YouTube's hover title, share
 * and "Watch on YouTube" never appear; every press goes to our layer and
 * reaches the player through the IFrame API's postMessage protocol, as the
 * guides' theater does. What YouTube still draws by itself (see `useFilm`)
 * stays under our cover, a frosted pane, or the end card.
 */
function FilmPlayer({ video, startMuted }: { video: Video; startMuted: boolean }) {
  const box = React.useRef<HTMLDivElement | null>(null);
  const frame = React.useRef<HTMLIFrameElement | null>(null);
  const film = useFilm(frame, video.youtubeId, startMuted);
  const { state, ready, warming, time, duration, muted, command } = film;
  const [soundAsked, setSoundAsked] = React.useState(false);
  const [awake, setAwake] = React.useState(true);
  const [full, setFull] = React.useState(false);
  const [canFull, setCanFull] = React.useState(false);
  const [stalledLoad, setStalledLoad] = React.useState(-1);
  const idle = React.useRef<number | undefined>(undefined);

  // Buffering is playing that hasn't caught up: it keeps the pause button.
  const playing = ready && (state === PLAYING || state === BUFFERING);
  const ended = ready && state === ENDED;
  // A player that hasn't started a few seconds after loading was refused
  // autoplay (iOS in low-power mode refuses even a muted one): offer a play
  // button where the spinner was.
  const stalled = !film.started && stalledLoad === film.load;
  React.useEffect(() => {
    if (film.started) return;
    const t = window.setTimeout(() => setStalledLoad(film.load), 6000);
    return () => window.clearTimeout(t);
  }, [film.started, film.load]);

  // The controls step aside while it plays and nobody moves; any movement,
  // a pause or the end brings them back.
  const wake = React.useCallback(() => {
    setAwake(true);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setAwake(false), 2500);
  }, []);
  React.useEffect(() => () => window.clearTimeout(idle.current), []);

  React.useEffect(() => {
    const d = document as Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element | null };
    setCanFull(Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled));
    const onChange = () => setFull(Boolean(d.fullscreenElement || d.webkitFullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const toggle = () => {
    if (ended) film.restart(0);
    else if (playing || warming) film.pause();
    else command("playVideo");
    wake();
  };
  const toggleSound = () => {
    film.setMuted(!muted);
    setSoundAsked(true);
    wake();
  };
  const seek = (at: number) => {
    film.seek(at);
    wake();
  };
  const toggleFull = () => {
    const d = document as Document & { webkitExitFullscreen?: () => void; webkitFullscreenElement?: Element | null };
    const el = box.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.());
    else if (el) (el.requestFullscreen?.() ?? el.webkitRequestFullscreen?.());
  };

  const onKey = (e: React.KeyboardEvent) => {
    const onControl = e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement;
    if ((e.key === " " || e.key === "k") && !onControl) toggle();
    else if (e.key === "m") toggleSound();
    else if (e.key === "f" && canFull) toggleFull();
    else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !onControl) seek(time + (e.key === "ArrowLeft" ? -5 : 5));
    else return;
    e.preventDefault();
  };

  const showControls = ready && !ended && (awake || !playing);
  const frosted = ready && !ended && (warming || state === PAUSED || state === BUFFERING);

  return (
    <div
      ref={box}
      className={cn("lm-video-frame lm-film", !showControls && playing && "lm-film-idle")}
      onPointerMove={wake}
      onKeyDown={onKey}
    >
      <iframe
        key={film.load}
        ref={frame}
        src={film.src}
        title={video.title}
        tabIndex={-1}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
      />

      {/* The whole picture is the play/pause button, as on any video. */}
      <button
        type="button"
        className="lm-film-surface"
        aria-label={playing || warming ? "Pause" : "Play"}
        onClick={toggle}
        onDoubleClick={canFull ? toggleFull : undefined}
      >
        {frosted && (
          <span className="lm-film-paused" aria-hidden>
            {state === PAUSED && !warming ? (
              <span className="lm-film-big">
                <Play className="h-7 w-7 translate-x-0.5 fill-current" />
              </span>
            ) : (
              <span className="lm-film-spinner" />
            )}
          </span>
        )}
      </button>

      {(!ready || ended) && (
        <div className={cn("lm-film-cover", ended && "lm-film-cover-end")}>
          {/* The thumbnail before the first start and at the end; a seek
              restarts the player behind a plain cover. */}
          {(film.load === 0 || ended) && (
            // eslint-disable-next-line @next/next/no-img-element -- a remote thumbnail, already sized by YouTube
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
              alt=""
              decoding="async"
              // A new upload may not have its large thumbnail yet.
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.includes("hqdefault")) img.src = img.src.replace("maxresdefault", "hqdefault");
              }}
            />
          )}
          {ended ? (
            <button type="button" className="lm-film-again" onClick={toggle}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Watch again
            </button>
          ) : stalled ? (
            <button type="button" className="lm-film-big" aria-label="Play" onClick={() => command("playVideo")}>
              <Play className="h-7 w-7 translate-x-0.5 fill-current" />
            </button>
          ) : (
            <span className="lm-film-spinner" role="status" aria-label="Loading video" />
          )}
        </div>
      )}

      {ready && !ended && muted && startMuted && !soundAsked && (
        <button type="button" className="lm-film-sound" onClick={toggleSound}>
          <VolumeX className="h-4 w-4" aria-hidden /> Turn sound on
        </button>
      )}

      <div className="lm-film-bar" data-shown={showControls || undefined}>
        <button type="button" className="lm-film-btn" onClick={toggle} aria-label={playing || warming ? "Pause" : "Play"}>
          {playing || warming ? <Pause className="h-[18px] w-[18px] fill-current" /> : <Play className="h-[18px] w-[18px] fill-current" />}
        </button>
        <input
          type="range"
          className="lm-film-seek"
          aria-label="Seek"
          min={0}
          max={duration || 1}
          step={0.1}
          value={Math.min(time, duration || 1)}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ "--p": `${duration ? (Math.min(time, duration) / duration) * 100 : 0}%` } as React.CSSProperties}
        />
        <span className="lm-film-time lm-num">
          {clock(time)} / {clock(duration)}
        </span>
        <button type="button" className="lm-film-btn" onClick={toggleSound} aria-label={muted ? "Unmute" : "Mute"}>
          {muted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
        </button>
        {canFull && (
          <button type="button" className="lm-film-btn" onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"}>
            {full ? <Minimize className="h-[18px] w-[18px]" /> : <Maximize className="h-[18px] w-[18px]" />}
          </button>
        )}
      </div>
    </div>
  );
}

// How long YouTube keeps its title, channel, share button, "More videos" and
// logo over a film that has just started, resumed or been seeked (measured
// 2026-12-26: about 3.5 s of playing; a pause doesn't run it down), and how
// slowly the film runs meanwhile.
const WARM_MS = 3800;
const WARM_RATE = 0.25;

/**
 * The player's side of the conversation: which load of the player this is,
 * its state, position and length, our sound setting, and `command`.
 *
 * Every start, resume and seek is "warmed": YouTube draws its title, logo
 * and buttons over the film for a few seconds whatever the embed settings
 * say, so for those seconds the film runs muted at a quarter speed under
 * our cover, then comes back at full speed with the sound as it was. A
 * change of speed doesn't bring the overlay back. About a second of film
 * passes meanwhile, which a seek makes up by starting a second early.
 *
 * A seek is also a fresh load starting at the new second rather than a
 * `seekTo`, which shows the overlay again on top of a stale frame. Dragging or
 * stepping only moves the display; the reload waits until the hand stops.
 * The player always loads muted (so it may start without a click) and takes
 * the sound setting once warm.
 */
function useFilm(frame: React.RefObject<HTMLIFrameElement | null>, youtubeId: string, startMuted: boolean) {
  const [load, setLoad] = React.useState({ n: 0, at: 0 });
  const [state, setState] = React.useState(-1);
  const [started, setStarted] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  const [warming, setWarming] = React.useState(false);
  const [time, setTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [muted, setMutedState] = React.useState(startMuted);
  const mutedRef = React.useRef(startMuted);
  const warmingRef = React.useRef(false);
  // Playing since the last warm: set on warming, cleared by a pause or the end.
  const live = React.useRef(false);
  // While a seek waits for its reload, the old player's position is ignored.
  const holding = React.useRef(false);
  const warmTimer = React.useRef<number | undefined>(undefined);
  const seekTimer = React.useRef<number | undefined>(undefined);
  const src = React.useMemo(() => playerSrc(youtubeId, load.at), [youtubeId, load]);

  const command = React.useCallback(
    (func: string, args: unknown[] = []) =>
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), PLAYER_ORIGIN),
    [frame],
  );

  // Captions off. YouTube switches them on whenever the film is muted, which
  // the warm-up does every time, and has no parameter to keep them off
  // (cc_load_policy can only force them on), so while a player loads, and
  // after every mute, keep asking it to unload its captions module.
  const captionTimers = React.useRef<number[]>([]);
  const quietCaptions = React.useCallback(() => {
    captionTimers.current.forEach((id) => window.clearTimeout(id));
    captionTimers.current = [0, 400, 1200, 2500].map((ms) => window.setTimeout(() => command("unloadModule", ["captions"]), ms));
  }, [command]);
  React.useEffect(() => {
    let tries = 0;
    const ask = window.setInterval(() => {
      if (++tries > 16) return window.clearInterval(ask);
      command("unloadModule", ["captions"]);
    }, 500);
    return () => window.clearInterval(ask);
  }, [command, load]);

  const endWarm = React.useCallback(() => {
    window.clearTimeout(warmTimer.current);
    if (!warmingRef.current) return;
    warmingRef.current = false;
    setWarming(false);
    setReady(true);
    command("setPlaybackRate", [1]);
    if (!mutedRef.current) command("unMute");
    quietCaptions();
  }, [command, quietCaptions]);

  const warm = React.useCallback(() => {
    warmingRef.current = true;
    setWarming(true);
    command("mute");
    command("setPlaybackRate", [WARM_RATE]);
    window.clearTimeout(warmTimer.current);
    warmTimer.current = window.setTimeout(endWarm, WARM_MS);
  }, [command, endWarm]);

  // The player only starts reporting once told someone is listening, and may
  // not be ready for that at first, so that is repeated until it answers.
  React.useEffect(() => {
    let heard = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PLAYER_ORIGIN || e.source !== frame.current?.contentWindow) return;
      let data: { event?: string; info?: unknown };
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      heard = true;
      // A reload after a seek doesn't always autoplay (seen 2026-12-26: the
      // second player sat unstarted), so every player is told to play once
      // it's ready. It's muted, so no browser refuses that.
      if (data?.event === "onReady") command("playVideo");
      const info = data?.info;
      const playerState =
        data?.event === "onStateChange" && typeof info === "number"
          ? info
          : (info as { playerState?: unknown } | null)?.playerState;
      if (typeof playerState === "number") {
        setState(playerState);
        if (playerState === PLAYING) {
          setStarted(true);
          if (!live.current) {
            live.current = true;
            warm();
          }
        } else if (playerState === PAUSED || playerState === ENDED) {
          live.current = false;
          endWarm();
        }
      }
      if (!info || typeof info !== "object") return;
      const i = info as { currentTime?: unknown; duration?: unknown };
      if (typeof i.currentTime === "number" && !holding.current) setTime(i.currentTime);
      if (typeof i.duration === "number" && i.duration > 0) setDuration(i.duration);
    };
    window.addEventListener("message", onMessage);
    let tries = 0;
    const ask = window.setInterval(() => {
      if (heard || ++tries > 25) return window.clearInterval(ask);
      frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: youtubeId, channel: "widget" }), PLAYER_ORIGIN);
    }, 400);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(ask);
    };
  }, [frame, youtubeId, load, command, warm, endWarm]);


  React.useEffect(
    () => () => {
      window.clearTimeout(warmTimer.current);
      window.clearTimeout(seekTimer.current);
      captionTimers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const restart = (at: number) => {
    window.clearTimeout(seekTimer.current);
    window.clearTimeout(warmTimer.current);
    warmingRef.current = false;
    live.current = false;
    holding.current = false;
    setWarming(false);
    setState(-1);
    setStarted(false);
    setReady(false);
    setTime(at);
    setLoad((l) => ({ n: l.n + 1, at: Math.max(0, at - WARM_MS * WARM_RATE / 1000) }));
  };

  const seek = (at: number) => {
    const to = Math.max(0, Math.min(at, duration ? duration - 1 : at));
    holding.current = true;
    setTime(to);
    window.clearTimeout(seekTimer.current);
    seekTimer.current = window.setTimeout(() => restart(to), 350);
  };

  const pause = () => {
    endWarm();
    command("pauseVideo");
  };

  const setMuted = (m: boolean) => {
    mutedRef.current = m;
    setMutedState(m);
    if (warmingRef.current) return;
    command(m ? "mute" : "unMute");
    if (m) quietCaptions();
  };

  return { load: load.n, src, state, started, ready, warming, time, duration, muted, setMuted, command, seek, restart, pause };
}

/**
 * The embed address: muted (so it may start without a click), playing at
 * once and inline from `start`, with YouTube's own controls, keyboard,
 * full-screen button and annotations off, and taking postMessage commands.
 */
function playerSrc(youtubeId: string, start: number): string {
  const q = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    disablekb: "1",
    fs: "0",
    iv_load_policy: "3",
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
    origin: window.location.origin,
  });
  if (start >= 1) q.set("start", String(Math.floor(start)));
  return `${PLAYER_ORIGIN}/embed/${youtubeId}?${q}`;
}

/** 83 → "1:23". */
function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
