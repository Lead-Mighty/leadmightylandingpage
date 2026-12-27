import React from "react";
import { DataTable } from "../_components/page-parts";
import { A, Wide } from "./parts";

export function EdgeGrant() {
  return (
    <>
      <p>
        If a brochure offers you 50% off HR software under the PSG, it’s an old brochure. Enterprise Singapore’s Productivity Solutions Grant stopped on 29 September 2026, and the EDGE Grant took
        over the next day. The 50% survived the move.
      </p>
      <p>
        We should tell you where we stand. Lead Mighty isn’t on the pre-approved list, so nobody will pay half of our bill. You may read the rest of this as sour grapes. It has sums in
        it, though, and you can check those.
      </p>

      <h2>What it pays for</h2>
      <ul>
        <li>Half the cost of a pre-approved HR system for an SME, up to $10,000. A larger company gets 30%, up to $6,000.</li>
        <li>The first twelve months of the software. The packages also carry set-up and training, and the grant estimate beside each one covers the whole package.</li>
        <li>Not the GST.</li>
        <li>Companies registered and operating in Singapore, with at least 30% of the ownership held by citizens or PRs.</li>
        <li>One go at each solution. If you’ve already had a grant for it, you can’t have another.</li>
      </ul>
      <p>Other agencies still run a PSG of their own for some sectors, so if a trade association sent you here, check which one it means.</p>

      <h2>The order matters</h2>
      <p>
        You choose a package from the list, get a quotation that matches it exactly, and apply on the Business Grants Portal with Corppass. Enterprise Singapore says to expect an answer in about a
        week. Only then do you pay. Put down a deposit first, even a small one to hold a price, and that project no longer qualifies.
      </p>
      <p>The money comes last. You pay the full bill, use the software, send in your claim, and are paid back. So plan for the whole price leaving your account, not half of it.</p>

      <h2>What half comes to, for ten people</h2>
      <p>
        These are the smallest packages on the government’s list from five vendors, beside what the vendor’s own price page comes to for ten people over a year with payroll, leave, claims and
        attendance. We read both on 28 December 2026.
      </p>
      <Wide>
        <DataTable
          caption="Pre-approved packages before and after the grant, and the public price for ten people"
          head={["Package", "Before", "After the grant", "Public price, a year"]}
          rows={[
            ["Swingvy, 10 people", "$1,520", "$760", "$1,326 and a set-up fee"],
            ["BrioHR, up to 15", "$2,620", "$1,310", "$840"],
            ["HReasily, 10 people", "$2,640", "$1,320", "$720"],
            ["QuickHR, up to 10", "$2,900", "$1,450", "Ask them"],
            ["JustLogin, up to 10", "$3,040", "$1,520", "Ask them"],
            ["Lead Mighty, 10 people", "No grant", "No grant", "$840"],
          ]}
        />
      </Wide>
      <p>
        Look at HReasily. After the grant its package costs you $1,320, and the public price for the year is $720. Nothing odd is going on: $1,200 of the package is set-up and
        training, which the price page leaves out. If you need that help, you’re getting it at half price. If you don’t, you’re paying $600 more to receive a grant.
      </p>
      <p>Swingvy goes the other way. Its package after the grant is well under its public price, so if Swingvy is the one you’d pick anyway, go and fill in the form.</p>

      <h2>When it’s worth it</h2>
      <ul>
        <li>There are more of you. For 50 people, QuickHR’s package is $8,900 and the grant takes $4,450 off it. That’s worth an afternoon with Corppass.</li>
        <li>You want someone to move your records in, set up the leave rules and train people, and you’d have paid for that.</li>
        <li>You’d choose the same software if there were no grant at all.</li>
      </ul>
      <p>
        That last one does most of the work. HR software stays for years and the grant pays for one of them. Before you sign, ask for the price of year two in writing, because that’s the
        price you’re really agreeing to.
      </p>

      <h2>And without a grant</h2>
      <p>
        With us, ten people cost $600 a year for payroll, leave and claims, or $840 with attendance and one more function. We set it up for you at no charge, and there’s no form. You can
        put that next to eight other price lists in <A to="/blog/payroll-software-singapore-comparison">our comparison</A>, where two of them are cheaper than ours.
      </p>
    </>
  );
}
