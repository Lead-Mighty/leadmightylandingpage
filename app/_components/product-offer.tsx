import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FROM_PRICE, SIGN_UP, TRIAL_DAYS, money } from "./site-data";
import { SOLUTIONS, type SolutionKey } from "./site-pages";

/* What to offer someone who came for an answer: the software that keeps giving
   it, beside the screen that does. At the end of every post and every tool. */

const OFFERS: Record<"payroll" | "leave" | "claims", { title: string; body: string; src: string; alt: string; w: number; h: number }> = {
  leave: {
    title: "Leave that keeps its own count",
    body: "Staff apply on their phone, you see who is already away, and public holidays stay out of the count.",
    src: "/blog/my-leave.png",
    alt: "Leave requests and the team's calendar in Lead Mighty",
    w: 1386,
    h: 640,
  },
  payroll: {
    title: "Payroll with the CPF already worked out",
    body: "Check the month, approve it, and the payslips, the bank file and the CPF file are ready.",
    src: "/blog/pay-run.png",
    alt: "A month's payroll in Lead Mighty, with each person's CPF and net pay",
    w: 2103,
    h: 931,
  },
  claims: {
    title: "Claims in one place, allowances in another",
    body: "Staff photograph the receipt and AI fills in the claim. Approved claims are paid with the salary, without CPF on them.",
    src: "/blog/claims-list.png",
    alt: "A list of expense claims in Lead Mighty, with their amounts and status",
    w: 1366,
    h: 588,
  },
};

export function ProductOffer({ product, title, body }: { product: SolutionKey; title?: string; body?: string }) {
  const offer = OFFERS[product as keyof typeof OFFERS];
  const page = SOLUTIONS[product];
  if (!offer) return null;
  return (
    <aside className="lm-pg-offer">
      <div>
        <h2>{title ?? offer.title}</h2>
        <p>{body ?? offer.body}</p>
        <p>
          From {money(FROM_PRICE)} per person a month, and free for the first {TRIAL_DAYS} days.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={SIGN_UP} className="lm-btn lm-btn-primary">
            Get started
          </a>
          <Link href={page.path} className="lm-link text-[0.95rem]">
            See {page.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div className="lm-pg-offer-screen">
        <Image src={offer.src} alt={offer.alt} width={offer.w} height={offer.h} sizes="(min-width: 900px) 48rem, 100vw" />
      </div>
    </aside>
  );
}
