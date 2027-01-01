"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SceneView, type Scene } from "./function-story";
import { useT } from "../_i18n/client";
import { SIGN_UP } from "./site-data";

/** What a tile opens: a function's name, its screens and what it includes. */
export type FnItem = {
  key: string;
  name: string;
  line: string;
  body: string;
  entails: readonly string[];
  Icon: React.ComponentType<{ className?: string }>;
  /** The tile's colour. */
  tone: string;
  scenes: Scene[];
  /** Where "More on …" goes. */
  more: string;
  /** Where "Get started" goes, when it isn't the HRMS sign-up. */
  signUp?: string;
};

const tone = (f: FnItem) => ({ "--tone": f.tone }) as React.CSSProperties;

/** The coloured tiles of a product's functions; one opens in the dialog. */
export function FunctionTiles({ items, label, onOpen, className }: { items: FnItem[]; label: string; onOpen: (i: number) => void; className?: string }) {
  const { t } = useT();
  return (
    <ul className={`lm-fn-grid ${className ?? ""}`} aria-label={label} data-tiles={items.length}>
      {items.map((f, i) => (
        <li key={f.key}>
          <button type="button" className="lm-fn" style={tone(f)} aria-haspopup="dialog" onClick={() => onOpen(i)}>
            <span className="lm-fn-tile" aria-hidden>
              <f.Icon />
            </span>
            <span className="lm-fn-name">{t(f.name)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * One function, almost full screen: a native <dialog> opened with
 * showModal(), so Esc and a click on the backdrop close it. The arrows (and
 * the arrow keys) step through the functions without closing.
 */
export function FunctionDialog({ items, index, onIndex }: { items: FnItem[]; index: number | null; onIndex: (i: number | null) => void }) {
  const { t, lp } = useT();
  const dialog = React.useRef<HTMLDialogElement | null>(null);
  const body = React.useRef<HTMLDivElement | null>(null);
  const f = index === null ? null : items[index];

  React.useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (f && !el.open) el.showModal();
    if (!f && el.open) el.close();
    document.documentElement.style.overflow = f ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [f]);

  // A new function starts at the top of its screens.
  React.useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [index]);

  const step = (d: number) => {
    if (index === null) return;
    onIndex((index + d + items.length) % items.length);
  };
  const prev = index === null ? null : items[(index - 1 + items.length) % items.length];
  const next = index === null ? null : items[(index + 1) % items.length];
  const Icon = f ? f.Icon : null;
  const scenes = f ? f.scenes : [];

  return (
    <dialog
      ref={dialog}
      className="lm-fn-dialog"
      aria-labelledby="fn-title"
      onClose={() => onIndex(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {f && Icon && prev && next && (
        <div className="lm-fn-sheet" style={tone(f)}>
          <header className="lm-fn-head">
            <span className="lm-fn-tile lm-fn-tile-sm" aria-hidden>
              <Icon />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="fn-title" className="lm-h3 text-[1.2rem] md:text-[1.35rem]">
                {t(f.name)}
              </h2>
              <p className="mt-0.5 truncate text-sm" style={{ color: "var(--ink-2)" }}>
                {t(f.line)}
              </p>
            </div>
            <div className="flex flex-none items-center gap-1">
              <button type="button" className="lm-fn-iconbtn" aria-label={t("Previous: {name}", { name: t(prev.name) })} onClick={() => step(-1)}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="lm-num w-16 text-center text-sm max-sm:hidden" style={{ color: "var(--muted)" }}>
                {index! + 1} / {items.length}
              </span>
              <button type="button" className="lm-fn-iconbtn" aria-label={t("Next: {name}", { name: t(next.name) })} onClick={() => step(1)}>
                <ChevronRight className="h-5 w-5" />
              </button>
              <button type="button" className="lm-fn-iconbtn ml-1" aria-label={t("Close")} onClick={() => onIndex(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div ref={body} className="lm-fn-body">
            {scenes.length > 0 && (
              <div className="lm-story">
                {scenes.map((scene, i) => (
                  <SceneView key={`${f.key}-${i}`} scene={scene} index={i} total={scenes.length} root={body} />
                ))}
              </div>
            )}
            <div className={`lm-story-end ${scenes.length ? "mt-16" : ""}`}>
              <div>
                <h3 className="lm-h3 text-[1.1rem]">{t("What {name} includes", { name: t(f.name) })}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {t(f.body)}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={lp(f.signUp ?? SIGN_UP)} className="lm-btn lm-btn-primary" onClick={() => onIndex(null)}>
                    {t("Get started")} <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link href={lp(f.more)} className="lm-link text-sm" onClick={() => onIndex(null)}>
                    {t("More on {name}", { name: t(f.name) })} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <ul className="grid content-start gap-2">
                {f.entails.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--ink-2)" }}>
                    <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: "var(--tone)" }} />
                    {t(e)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
