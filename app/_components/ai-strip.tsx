"use client";

import React from "react";
import { Check } from "lucide-react";
import { useT } from "../_i18n/client";
import { ImportDemo, ReceiptDemo, VoiceTaskDemo } from "./ai-demos";
import { SwipeRow } from "./swipe-row";
import { TalkingAvatar } from "./talking-avatar";
import { AI_FEATURES } from "./site-data";
import { useReducedMotion } from "./use-reduced-motion";

const DEMOS = { receipt: ReceiptDemo, "voice-task": VoiceTaskDemo, import: ImportDemo } as const;
const LOOP_MS = 7000;

/**
 * The HRMS's AI, one card per feature, each replaying while it's on screen.
 * Names only: the demo says what each one does.
 */
export function AiStrip() {
  const { t } = useT();
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [round, setRound] = React.useState(0);
  const [seen, setSeen] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!seen || reduced) return;
    const id = setInterval(() => setRound((r) => r + 1), LOOP_MS);
    return () => clearInterval(id);
  }, [seen, reduced]);

  return (
    <div ref={ref} className="mt-8 md:mt-10">
      <SwipeRow as="ul" label="AI features" className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {AI_FEATURES.map((f, i) => {
          const Demo = f.key === "assistant" ? null : DEMOS[f.key];
          return (
            <li key={f.key} className="lm-ai-tile lm-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="lm-ai-stage">
                {Demo ? (
                  seen && (
                    <div key={round} className="lm-beat w-full">
                      <Demo />
                    </div>
                  )
                ) : (
                  <AssistantDemo on={seen} />
                )}
              </div>
              <h3 className="px-4 py-3 text-[0.95rem] font-semibold">{t(f.name)}</h3>
            </li>
          );
        })}
      </SwipeRow>
    </div>
  );
}

// The assistant applying leave: you ask, she reads it back, you say yes, and
// it's filed. The read-back and the spoken yes are how the real one works
// before it writes anything.
const TALK = [
  { from: "you", text: "Apply annual leave for next Friday" },
  { from: "her", text: "Annual leave on Fri 9 Jan, 1 day. Shall I submit it?" },
  { from: "you", text: "Yes, submit" },
  { from: "done", text: "Leave applied" },
] as const;
const TALK_AT = [300, 2100, 4300, 5300];
const TALK_LOOP = 9000;

function AssistantDemo({ on }: { on: boolean }) {
  const { t } = useT();
  const reduced = useReducedMotion();
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    if (!on) return;
    if (reduced) {
      setStep(TALK.length);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    const round = () => {
      setStep(0);
      TALK_AT.forEach((ms, i) => timers.push(setTimeout(() => setStep(i + 1), ms)));
      timers.push(setTimeout(round, TALK_LOOP));
    };
    round();
    return () => timers.forEach(clearTimeout);
  }, [on, reduced]);

  const listening = step === 0 || step === 1 || step === 3;
  const talking = step === 2;
  // The latest three lines: the first question gives way to the result.
  const said = TALK.slice(0, step).map((m, i) => ({ ...m, i })).slice(-3);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center gap-2.5">
        <div className="relative flex-none">
          <TalkingAvatar talking={talking} className="h-11 w-11" />
          <span className="lm-ring" data-on={talking} aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold" style={{ color: "var(--ink)" }}>
            {t("Assistant")}
          </p>
          <p className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
            {step >= TALK.length ? (
              t("Done")
            ) : listening ? (
              <>
                <span className="lm-wave lm-wave-sm" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                {t("Listening")}
              </>
            ) : (
              t("Speaking")
            )}
          </p>
        </div>
      </div>
      {/* The newest at the bottom. */}
      <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden">
        {said.map((m) =>
          m.from === "done" ? (
            <div key={m.i} className="lm-beat flex items-center gap-2 rounded-xl px-3 py-2 text-[12px]" style={{ background: "var(--panel)", border: "1px solid var(--line)" }}>
              <span className="grid h-5 w-5 flex-none place-items-center rounded-full text-white" style={{ background: "var(--green)" }}>
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold" style={{ color: "var(--ink)" }}>{t(m.text)}</span>
                <span className="block text-[11px]" style={{ color: "var(--muted)" }}>{t("Annual leave · Fri 9 Jan · sent to Rachel")}</span>
              </span>
            </div>
          ) : (
            <p
              key={m.i}
              className="lm-beat max-w-[85%] rounded-2xl px-3 py-1.5 text-[12px] leading-snug"
              style={
                m.from === "you"
                  ? { alignSelf: "flex-end", background: "var(--violet)", color: "#fff", borderBottomRightRadius: 6 }
                  : { alignSelf: "flex-start", background: "var(--panel)", color: "var(--ink)", border: "1px solid var(--line)", borderBottomLeftRadius: 6 }
              }
            >
              {m.from === "you" ? t("“{text}”", { text: t(m.text) }) : t(m.text)}
            </p>
          ),
        )}
      </div>
    </div>
  );
}
