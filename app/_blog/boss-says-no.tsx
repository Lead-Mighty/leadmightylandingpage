import React from "react";
import { A, Wide } from "./parts";

type Verdict = "no" | "yes" | "depends";

const CASES: { ask: string; verdict: Verdict; word: string; why: React.ReactNode }[] = [
  {
    ask: "I'm resigning.",
    verdict: "no",
    word: "Can't refuse",
    why: "An employer can't reject a resignation, and stopping someone from leaving is an offence. What you can do is hold them to their notice.",
  },
  {
    ask: "I'm on MC today.",
    verdict: "no",
    word: "Can't refuse",
    why: (
      <>
        Sick leave has to be granted on an MC from any doctor or dentist registered in Singapore. They need three months with you to be paid for it, and they should tell you within 48
        hours. <A to="/resources/sick-leave-calculator">Count the paid days they have</A>.
      </>
    ),
  },
  {
    ask: "I went to my own clinic.",
    verdict: "depends",
    word: "The leave, no. The bill, yes",
    why: "You can have a panel of clinics, but you can't make people use it. You only have to pay the consultation fee if the MC came from a public clinic or hospital, or a doctor the company appointed.",
  },
  {
    ask: "You want me back before my MC ends?",
    verdict: "no",
    word: "They can say no",
    why: "If the MC says they're unfit for work, they're unfit for work. Even if it's only a small question, and even if it's only on WhatsApp.",
  },
  {
    ask: "Can I take leave next Friday?",
    verdict: "yes",
    word: "Can refuse the date",
    why: "MOM sets how many days of leave you must give. We couldn't find anything on its pages that says you must agree to the date. For staff covered by Part 4 of the Employment Act, unused leave has to carry over for another 12 months, so a string of refusals only moves the problem.",
  },
  {
    ask: "I need childcare leave on Thursday.",
    verdict: "depends",
    word: "Can, but be careful",
    why: (
      <>
        It needs approval, and work can be a reason to say no. But MOM takes a serious view of employers who refuse unreasonably, and some things can’t wait, such as an immunisation or
        school registration. It can’t be carried over or cashed in either. <A to="/resources/childcare-leave-calculator">See how many days a parent has</A>.
      </>
    ),
  },
  {
    ask: "Can I work from home on Wednesdays?",
    verdict: "yes",
    word: "Can, with a reason",
    why: "Since December 2024, a formal request needs an answer within two months, and a refusal needs a business reason, such as what it would cost or what customers need. \"We've always done it this way\" isn't one.",
  },
  {
    ask: "You want me to work on my rest day?",
    verdict: "no",
    word: "They can say no",
    why: "For staff covered by Part 4 of the Employment Act, you can't compel work on a rest day unless something exceptional has happened. A busy Sunday isn't exceptional. It's Sunday.",
  },
];

export function BossSaysNo() {
  return (
    <>
      <p>
        Most arguments at work are about dates. The rest are about who gets to decide them. We went through MOM’s pages and sorted eight common ones, and it should be useful from either
        side of the desk.
      </p>
      <h2>Eight requests, and who decides</h2>
      <Wide>
        <ul className="lm-post-cases">
          {CASES.map((c) => (
            <li key={c.ask}>
              <h3>“{c.ask}”</h3>
              <p className="lm-post-verdict" data-verdict={c.verdict}>
                {c.word}
              </p>
              <p>{c.why}</p>
            </li>
          ))}
        </ul>
      </Wide>
      <p>
        Part 4 covers workmen earning up to $4,500 a month and other staff earning up to $2,600, before allowances and overtime. Managers and executives aren’t in it. For them, look at
        the contract.
      </p>

      <h2>Allowed to say no, and good at it</h2>
      <p>Being allowed to refuse is the easy half. Three habits make it go down better:</p>
      <ul>
        <li>
          <b>Give the reason.</b> “Two others are away that day” is something a person can plan around. “Not approved” is something they show their friends.
        </li>
        <li>
          <b>Offer a date that works.</b> “The week after is clear” takes five words.
        </li>
        <li>
          <b>Answer quickly.</b> A fast no is much easier to forgive than a slow maybe, particularly when flights are involved.
        </li>
      </ul>

      <h2>And if you’re the one being told no</h2>
      <p>
        Ask for the reason and for another date, in writing, politely. If it’s sick leave, a resignation or your last salary, the law has already decided. MOM and the Tripartite Alliance
        for Dispute Management can help from there.
      </p>
      <p>
        One more that comes up a lot: clearing leave after you’ve resigned. That one does need approval, and it’s worth knowing <A to="/blog/notice-period-singapore">the difference
        between taking leave and trading it</A> before you ask.
      </p>
    </>
  );
}
