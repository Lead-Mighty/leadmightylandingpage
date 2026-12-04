import { RefreshCw } from "lucide-react";

// Each packet is a real hand-off in the code: the HRMS posts to the ledger,
// and the help desk reads who is on leave.
const TO_BOOKS = ["Pay runs", "Claims", "Payments"];
const TO_DESK = ["Who's on leave"];

/**
 * The three products as one system: HRMS in the middle, data flowing out to
 * Accounting and Help Desk. Horizontal on wide screens, vertical on phones;
 * the packets are CSS animations along each pipe, one at a time. A phone gets
 * the sentence without the diagram, which would take two screens to draw.
 */
export function SyncDiagram() {
  return (
    <div className="lm-reveal mt-14 md:mt-20">
      <div className="text-center">
        <p className="lm-eyebrow inline-flex items-center gap-2" style={{ color: "var(--violet)" }}>
          <RefreshCw className="lm-spin h-3.5 w-3.5" /> Always in sync
        </p>
        <h3 className="lm-h2 mt-3 text-[clamp(1.75rem,3vw,2.4rem)]">Enter it once. Every product knows.</h3>
        <p className="lm-lead mx-auto mt-3 max-w-lg">
          Payroll writes the books, claims post themselves, and calls skip people on leave. The moment it happens.
        </p>
      </div>

      <div className="lm-sync mt-12 max-md:hidden">
        <Node slug="help-desk" name="Help Desk" note="Routes calls around leave" />
        <Pipe dir="left" labels={TO_DESK} />
        <Node slug="hrms" name="HRMS" note="One login, one company record" hub />
        <Pipe dir="right" labels={TO_BOOKS} />
        <Node slug="accounting" name="Accounting" note="Journals posted for you" />
      </div>
    </div>
  );
}

function Node({ slug, name, note, hub = false }: { slug: string; name: string; note: string; hub?: boolean }) {
  return (
    <div className="lm-sync-node" data-hub={hub || undefined}>
      <p className="lm-product-name text-[clamp(1.6rem,2.3vw,2rem)]" data-product={slug}>
        {name}
      </p>
      <p className="mt-1.5 text-sm" style={{ color: "var(--ink-2)" }}>
        {note}
      </p>
    </div>
  );
}

/** A pipe from the hub, with labelled packets travelling along it. */
function Pipe({ dir, labels }: { dir: "left" | "right"; labels: string[] }) {
  return (
    <div className="lm-pipe" data-dir={dir} aria-hidden>
      <span className="lm-pipe-line" />
      {labels.map((l, i) => (
        <span
          key={l}
          className="lm-packet"
          data-queue={labels.length > 1 || undefined}
          style={{ animationDelay: `${i * 2.4}s`, animationDuration: `${2.4 * labels.length}s` }}
        >
          {l}
        </span>
      ))}
    </div>
  );
}
