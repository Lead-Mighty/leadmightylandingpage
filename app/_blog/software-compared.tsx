import React from "react";
import { DataTable } from "../_components/page-parts";
import { A, Wide } from "./parts";
import { SoftwarePrices } from "./software-prices";

export function SoftwareCompared() {
  return (
    <>
      <p>
        Ask what payroll software costs in Singapore and you’ll usually be offered a demo. Some vendors do print their prices, so on 28 December 2026 we read nine of those pages and
        worked out the monthly bill for the same company each time.
      </p>
      <p>
        One of the nine is ours, which is a good reason to be suspicious of this article. So the pages are all linked at the end, and you can change the company to yours and check.
      </p>

      <h2>What would you pay?</h2>
      <Wide>
        <SoftwarePrices />
      </Wide>
      <p>
        For ten people with payroll, leave and claims, Singroll comes to $25 a month, SimplePay to $40 and Lead Mighty to $50. If the monthly bill is all you’re choosing on, two of
        them beat us. The rest of this is about what else is in the bill.
      </p>

      <h2>The small print that moves the price</h2>
      <Wide>
        <DataTable
          className="lm-post-smallprint"
          caption="What each price page says besides the price"
          head={["", "Before you compare"]}
          rows={[
            ["Singroll", "One price for the company, by size. People who have left still count. The free and $5 plans don’t make a bank file."],
            ["SimplePay", "One plan with everything in it: $12 for the first three people, $4 for each one after that, and $3 each from the 26th."],
            ["Lead Mighty", "$5 a person is payroll and any two other functions. A third one moves you to the $7 package. Billed yearly, with no set-up fee and no minimum."],
            ["HReasily", "Classic is payroll and leave. Claims and attendance come with Pro, or as add-ons without a printed price."],
            ["Payboy", "$3.50 for each person who uses a module that month. Its calculator fills in four people in ten for leave and for claims, so we left that alone."],
            ["BrioHR", "You pay at least $70 a month, however few of you there are."],
            ["Talenox", "You pay for at least five people. The price is for paying yearly; month by month it’s $8.72 a person instead of $7.63."],
            ["Swingvy", "You pay for at least five people, yearly, and there’s a one-time set-up fee the page doesn’t put a figure on."],
            ["Employment Hero", "At least $120 a month, or $160 with attendance. It looks dear at ten people and a good deal less so at thirty."],
          ]}
        />
      </Wide>
      <p>
        Talenox and Payboy print their prices with GST in them. Ours are before any tax, and the other pages don’t say, so ask. Nine per cent on a year is about a month’s bill.
      </p>

      <h2>What they all do, and what they don’t</h2>
      <p>
        All nine are on IRAS’s list of payroll software for 2026 income, so any of them can send IR8A for you. Look closer if you give people benefits in kind or shares: Swingvy is
        listed for IR8A only, and SimplePay for IR8A and Appendix 8A but not 8B.
      </p>
      <p>
        HReasily, Payboy and Talenox are also marked as ready for One-Stop Payroll, which lets the software send your monthly CPF and your answers to MOM’s surveys as well. The other six
        aren’t, and we’re one of the six. With ours you upload the CPF file yourself.
      </p>
      <p>
        Then ask about your bank, by name. We make salary files for DBS, UOB and Standard Chartered. If you’re with another bank, ask us before you sign up for anything, and ask
        everybody else too.
      </p>

      <h2>Which one suits you?</h2>
      <ul>
        <li>
          <b>Four people or fewer.</b> Singroll’s free plan, if you can live with advertisements. We’ve written about <A to="/blog/free-payroll-software-singapore">what free gets you</A>.
        </li>
        <li>
          <b>Payroll and leave, and that’s it.</b> SimplePay, or HReasily Classic. From three people up, both cost less than we do.
        </li>
        <li>
          <b>People on shifts.</b> Tick attendance before you compare, because the order changes. Then ask each one to show you a roster with a swapped shift in it.
        </li>
        <li>
          <b>Payroll today, and claims, appraisals or accounting later.</b> This is the case for us. Staff photograph a receipt and AI fills in the claim, it’s paid with the salary, and
          the books, the help desk and the CRM are on the same login.
        </li>
      </ul>

      <h2>The ones that ask you to call</h2>
      <p>
        JustLogin works by quotation. QuickHR prints one figure, from $2 a person a month with a grant, and quotes for the rest. There’s a way to see a price anyway. Both are on
        the government’s pre-approved list, and it prints their packages: a year for up to ten people is $2,900 with QuickHR and $3,040 with JustLogin, with set-up and training, before
        any grant. We did <A to="/blog/psg-edge-grant-hr-software-singapore">the sums on that grant</A> as well.
      </p>

      <h2>Five things to try in the demo</h2>
      <ul>
        <li>Add someone who joins on the 18th. Ask to see how the part month was worked out.</li>
        <li>Give someone a 55th birthday this month, and look at their CPF for the next.</li>
        <li>Approve a day of no-pay leave after the payroll was prepared, and see whether it notices.</li>
        <li>Make the bank file for your own bank, and open it.</li>
        <li>Leave. Ask how you’d get your payslips and records out, because you have to keep them either way.</li>
      </ul>
      <p>If the answer to any of these is “our team will get back to you”, you’ve learnt something. That goes for us too.</p>
      <p>
        <A to="/payroll-software">Our payroll</A> is free for 30 days for up to 30 people. That’s long enough to run a real month beside whatever you use now and see if the two agree.
      </p>
    </>
  );
}
