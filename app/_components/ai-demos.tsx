import { Check, FileSpreadsheet, Mic, Sparkles } from "lucide-react";

/*
 * Small animated re-enactments of the HRMS's AI features. They are drawn, not
 * captured, because each one is a moment (a scan, a sentence, an import), and
 * a still screenshot can't show a moment. Every field shown is a field the
 * real feature fills in. Animations are CSS only and restart when the parent
 * remounts the card (give it a new `key`).
 */

function Field({ label, value, i }: { label: string; value: string; i: number }) {
  return (
    <div className="lm-ai-field" style={{ animationDelay: `${900 + i * 380}ms` }}>
      <span style={{ color: "var(--muted)" }}>{label}</span>
      <span className="font-medium" style={{ color: "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

function Badge({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="lm-ai-badge" style={{ animationDelay: `${delay}ms` }}>
      <Sparkles className="h-3 w-3" /> {children}
    </span>
  );
}

export function ReceiptDemo() {
  return (
    <div className="flex gap-3">
      <div className="lm-receipt" aria-hidden>
        <p className="text-center text-[8px] font-bold tracking-wide">KOPI &amp; CO</p>
        <p className="mt-0.5 text-center text-[6px]" style={{ color: "var(--muted)" }}>
          27 NOV 2026 · 12:41
        </p>
        <div className="mt-2 grid gap-1">
          {[60, 80, 50, 70].map((w, i) => (
            <span key={i} className="flex justify-between">
              <i style={{ width: `${w}%` }} />
              <i style={{ width: "18%" }} />
            </span>
          ))}
        </div>
        <p className="mt-2 flex justify-between border-t pt-1 text-[7px] font-bold" style={{ borderColor: "var(--line-2)" }}>
          <span>TOTAL</span>
          <span>$48.20</span>
        </p>
        <span className="lm-scan" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold">New claim</p>
        <div className="mt-2 grid gap-1">
          <Field i={0} label="Merchant" value="Kopi & Co" />
          <Field i={1} label="Date" value="27 Nov 2026" />
          <Field i={2} label="Amount" value="$48.20" />
          <Field i={3} label="Type" value="Meals" />
        </div>
        <Badge delay={2600}>Filled from the receipt</Badge>
      </div>
    </div>
  );
}

export function VoiceTaskDemo() {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="lm-mic">
          <Mic className="h-3.5 w-3.5" />
        </span>
        <span className="lm-wave" aria-hidden>
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${(i * 97) % 600}ms` }} />
          ))}
        </span>
      </div>
      <p className="lm-ai-quote mt-2.5 text-[11px] italic" style={{ color: "var(--ink-2)" }}>
        &ldquo;Remind Serena to send the November payslips by Friday.&rdquo;
      </p>
      <div className="lm-ai-task mt-2.5 rounded-lg border p-2.5" style={{ borderColor: "var(--line-2)", background: "var(--panel)" }}>
        <p className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="lm-tick-sm" />
          Send November payslips
        </p>
        <p className="mt-1.5 flex gap-3 text-[10px]" style={{ color: "var(--muted)" }}>
          <span>Serena Wong</span>
          <span>Due Fri, 4 Dec</span>
          <span>Payroll</span>
        </p>
      </div>
      <Badge delay={2700}>Task created from your voice</Badge>
    </div>
  );
}

const MAP = [
  ["Staff Name", "Full name"],
  ["NRIC", "ID number"],
  ["Join Dt", "Date joined"],
  ["AL Bal", "Leave balance"],
];

export function ImportDemo() {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold">
        <FileSpreadsheet className="h-4 w-4" style={{ color: "var(--green)" }} />
        staff-list-2025.xlsx
      </p>
      <div className="mt-2.5 grid gap-1">
        {MAP.map(([from, to], i) => (
          <div key={from} className="lm-ai-field" style={{ animationDelay: `${500 + i * 380}ms` }}>
            <span className="lm-mono text-[10px]" style={{ color: "var(--muted)" }}>
              {from}
            </span>
            <span className="flex items-center gap-1 font-medium" style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--muted-2)" }}>→</span> {to}
              <Check className="h-3 w-3" style={{ color: "var(--green)" }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-[10px]" style={{ color: "var(--muted)" }}>
          <span>Employees ready</span>
          <span className="lm-mono">112</span>
        </div>
        <div className="lm-bar mt-1">
          <i />
        </div>
      </div>
      <Badge delay={2600}>Columns mapped by AI</Badge>
    </div>
  );
}
