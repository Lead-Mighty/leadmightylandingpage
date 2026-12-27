"use client";

import React from "react";
import { Camera, Check, ChevronLeft, ChevronRight, LoaderCircle, Plus, Search, Sparkles, Upload, X } from "lucide-react";
import { Btn, Chip, Field, Filter, fresh, Input, PageHead, Select, Stage, Toast, typed, useStory, Win } from "./kit";

/** An invented bill. GST is 9% of the food and the service charge. */
const FOOD = 7800;
const SERVICE = Math.round(FOOD * 0.1);
const GST = Math.round((FOOD + SERVICE) * 0.09);
const TOTAL = FOOD + SERVICE + GST;
const money = (cents: number) => (cents / 100).toFixed(2);
const PLACE = "The Corner Kitchen";
const RECEIPT_NO = "TK-20418";

const AT = {
  open: 700,
  upload: 2100,
  paper: 2350,
  read: 3300,
  done: 6100,
  date: 6300,
  type: 6900,
  place: 7500,
  scroll: 8300,
  total: 8700,
  gst: 9300,
  no: 9800,
  save: 11100,
  closed: 11450,
  row: 11700,
  submit: 13500,
  sent: 13850,
  approved: 16000,
};
const LENGTH = 19600;

/** A receipt is read by the AI, the app's own claim form fills itself, and the claim is submitted. */
export function ClaimsHero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { t, turning } = useStory(ref, LENGTH);
  const still = !Number.isFinite(t);
  // The finished frame is the form as the AI left it, beside the receipt.
  const open = still || (t >= AT.open && t < AT.closed);
  const paper = still || (t >= AT.paper && t < AT.closed);
  const reading = t >= AT.paper + 500 && t < AT.done;
  const done = t >= AT.done;
  const row = !still && t >= AT.row;
  const sent = t >= AT.sent;
  const approved = t >= AT.approved;
  const sweep = Math.min(1, Math.max(0, (t - AT.read) / (AT.done - AT.read - 300)));
  /** Whether the scan has passed a line of the receipt, by how far down it sits. */
  const seen = (y: number) => (still ? undefined : sweep > y ? "" : undefined);

  return (
    <Stage
      kind="claims"
      stageRef={ref}
      turning={turning}
      alt={`Drawn from the app: a sample receipt for $${money(TOTAL)} is scanned, and the AI fills in the claim form with the date, the claim type, the place, the total, the GST and the receipt number. The claim is saved, submitted and approved.`}
    >
      <Win url="hr.leadmighty.com/claims">
        <div className="lm-sh-page">
          <PageHead title="My claims" sub="Submit expenses and track reimbursement." />
          <div className="lm-sh-bar lm-sh-cl-bar">
            <span className="lm-sh-month">
              <Btn>
                <ChevronLeft />
              </Btn>
              January 2027
              <Btn>
                <ChevronRight />
              </Btn>
            </span>
            <span className="lm-sh-cl-actions">
              {row && !sent && (
                <Btn tone="green" t={t} at={AT.submit}>
                  Submit (1)
                </Btn>
              )}
              <Btn tone="primary" t={still ? undefined : t} at={AT.open - 100}>
                <Plus />
                New claim
              </Btn>
            </span>
          </div>
          <div className="lm-sh-bar">
            <span className="lm-sh-search">
              <Search />
              Search type / description
            </span>
            <Filter className="lm-sh-wide">All claim types</Filter>
            <Filter className="lm-sh-wide">All status</Filter>
          </div>
          <div className="lm-sh-table lm-sh-cl">
            <div className="lm-sh-tr lm-sh-th">
              <span>Type</span>
              <span>Amount</span>
              <span>Date</span>
              <span>Status</span>
            </div>
            <div className="lm-sh-grow" data-on={row || undefined}>
              <div>
                <p className="lm-sh-group">
                  <b>{sent ? "January 2027 · Submission 2" : "Not yet submitted"}</b> · 1 claim
                  <span>${money(TOTAL)}</span>
                </p>
                <ClaimRow type="Meals" note={PLACE} cents={TOTAL} date="14-01-2027" hot={fresh(t, AT.row, 1200)}>
                  {approved ? <Chip tone="approved">Approved</Chip> : sent ? <Chip tone="pending">Pending</Chip> : <Chip tone="draft">Draft</Chip>}
                </ClaimRow>
              </div>
            </div>
            <p className="lm-sh-group">
              <b>January 2027 · Submission 1</b> · 2 claims
              <span>$55.30</span>
            </p>
            <ClaimRow type="Travel" note="Taxi to a client" cents={2340} date="06-01-2027">
              <Chip tone="approved">Approved</Chip>
            </ClaimRow>
            <ClaimRow type="Office Purchases" note="Printer paper" cents={3190} date="08-01-2027">
              <Chip tone="approved">Approved</Chip>
            </ClaimRow>
          </div>
        </div>

        <div className="lm-sh-veil" data-on={open || undefined} />
        <div className="lm-sh-dialog lm-sh-cl-dialog" data-on={open || undefined}>
          <X className="lm-sh-x" />
          <div className="lm-sh-scroll" data-down={(!still && t >= AT.scroll) || undefined}>
            <div>
              <p className="lm-sh-dialog-title">New claim</p>
              <p className="lm-sh-dialog-sub">Saved as a draft. Review your month’s claims, then tap “Submit” to send them for approval.</p>
              <div className="lm-sh-scan" data-done={done || undefined}>
                <span>
                  <i>{done ? <Check /> : reading ? <LoaderCircle className="lm-sh-spin" /> : <Sparkles />}</i>
                  {done ? "Filled in from your receipt" : reading ? (t < AT.read ? "Uploading the receipt…" : "Reading the receipt…") : "AI analyse receipt"}
                </span>
                <span>
                  <Btn tone={done ? "outline" : "primary"}>
                    <Camera />
                    Photo
                  </Btn>
                  <Btn t={still ? undefined : t} at={AT.upload}>
                    <Upload />
                    {done ? "Scan another" : "Upload"}
                  </Btn>
                </span>
              </div>
              <div className="lm-sh-two lm-sh-stack">
                <Field label="Transaction date" required>
                  <Input date value={t >= AT.date ? "14/01/2027" : "18/01/2027"} hot={fresh(t, AT.date)} />
                </Field>
                <Field label="Claim batch" required>
                  <Select wide value="January 2027" aside="· this month" />
                </Field>
              </div>
              <Field label="Claim type" required>
                <Select value={t >= AT.type ? "Meals" : ""} placeholder="Select claim type" hot={fresh(t, AT.type)} />
              </Field>
              <Field label="Description">
                <Input value={typed(PLACE, t, AT.place, 30)} placeholder="Ex. Entertainment for client" hot={fresh(t, AT.place)} />
              </Field>
              <div className="lm-sh-grow" data-on={t >= AT.type + 150 || undefined}>
                <div>
                  <div className="lm-sh-limits">
                    <b>Meals</b>
                    <p>Meals incurred while working late or travelling for business. Alcohol is not reimbursable.</p>
                    <span>
                      Yearly · 2027 <em>$0.00 / No limit</em>
                    </span>
                    <span>
                      Monthly · January 2027 <em>$0.00 / $200.00</em>
                    </span>
                    <span data-total>
                      Balance available to claim <em>$200.00</em>
                    </span>
                  </div>
                </div>
              </div>
              <Field label="Total amount (SGD)" required>
                <Input prefix="SGD" value={t >= AT.total ? money(TOTAL) : ""} placeholder="0.00" hot={fresh(t, AT.total)} />
              </Field>
              <div className="lm-sh-two">
                <Field label="Tax amount">
                  <Input value={t >= AT.gst ? money(GST) : ""} placeholder="0.00" hot={fresh(t, AT.gst)} />
                </Field>
                <Field label="Receipt No">
                  <Input value={t >= AT.no ? RECEIPT_NO : ""} placeholder="Optional" hot={fresh(t, AT.no)} />
                </Field>
              </div>
              <div className="lm-sh-foot lm-sh-cl-foot">
                <Btn tone="ghost-red">Cancel claim</Btn>
                <Btn>Close</Btn>
                <Btn tone="primary" className="lm-sh-foot-main" t={still ? undefined : t} at={AT.save}>
                  Save draft
                </Btn>
              </div>
            </div>
          </div>
        </div>

        <Toast show={!still && t >= AT.closed + 100 && t < AT.closed + 1700}>Draft saved</Toast>
        <Toast show={!still && t >= AT.sent + 100 && t < AT.sent + 2000}>Submitted 1 claim for approval</Toast>
      </Win>

      <div className="lm-sh-paper" data-on={paper || undefined} data-read={done || undefined}>
        <div>
          <p className="lm-sh-paper-name">{PLACE}</p>
          <p className="lm-sh-paper-sub">Sample receipt</p>
          <p data-seen={seen(0.2)}>
            <span>14 Jan 2027, 12:48</span>
          </p>
          <p data-seen={seen(0.27)}>
            <span>Receipt {RECEIPT_NO}</span>
          </p>
          <hr />
          <p>
            <span>4 × Set lunch</span>
            <span>{money(FOOD)}</span>
          </p>
          <p>
            <span>Service charge 10%</span>
            <span>{money(SERVICE)}</span>
          </p>
          <p data-seen={seen(0.58)}>
            <span>GST 9%</span>
            <span>{money(GST)}</span>
          </p>
          <hr />
          <p className="lm-sh-paper-total" data-seen={seen(0.74)}>
            <span>Total</span>
            <span>${money(TOTAL)}</span>
          </p>
          <p className="lm-sh-paper-sub">Thank you, see you again</p>
          {t >= AT.read && t < AT.done && <i className="lm-sh-beam" style={{ top: `${sweep * 100}%` }} />}
        </div>
      </div>
    </Stage>
  );
}

function ClaimRow({ type, note, cents, date, hot, children }: { type: string; note: string; cents: number; date: string; hot?: boolean; children: React.ReactNode }) {
  return (
    <div className="lm-sh-tr" data-hot={hot || undefined}>
      <span className="lm-sh-claim">
        {type}
        <small>{note}</small>
      </span>
      <span>SGD {money(cents)}</span>
      <span className="lm-sh-date">{date}</span>
      <span>{children}</span>
    </div>
  );
}
