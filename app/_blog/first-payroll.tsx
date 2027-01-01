import React from "react";
import { A, Sum } from "./parts";

export function FirstPayroll() {
  return (
    <>
      <p>
        You’ve hired someone. Well done. Now it’s the 28th, and you’re finding out that paying a person is harder than paying an invoice.
      </p>
      <p>
        We sell payroll software, and we think you should do the first one by hand anyway. For one person it’s a page of arithmetic, and afterwards you’ll know what any software is
        doing for you, including ours.
      </p>
      <p>
        We’ll use one person throughout: a Singapore citizen, 30 years old, on $3,500 a month.
      </p>

      <h2>1. Before the first payday</h2>
      <p>
        Register with the CPF Board as an employer. You get a CPF Submission Number, which you need before you can pay anyone’s contributions. Do this one early, because it’s not a
        nice thing to discover on the 31st. Give your new person their key employment terms in writing too: salary, hours, leave, notice.
      </p>

      <h2>2. Work out the pay</h2>
      <p>A full month is easy: $3,500. The first month usually isn’t full. MOM’s sum for part of a month is the gross pay, times the days worked, divided by the working days in that month.</p>
      <Sum
        title="Starting on Monday 18 January 2027, Monday to Friday"
        lines={[
          ["Working days in January, holidays included", "21"],
          ["Days from the 18th to the 31st", "10"],
          ["The sum", "$3,500 × 10 ÷ 21"],
        ]}
        total={["January's pay", "$1,666.67"]}
      />
      <p>
        For other dates, <A to="/resources/pro-rated-salary-calculator">the pro-rated salary calculator</A> counts the days and does the sum.
      </p>

      <h2>3. Take off their share, add yours</h2>
      <p>
        At 55 and below, 20% of the salary comes out for their CPF and you pay another 17% on top. There’s also the Skills Development Levy, which is yours alone: 0.25% of the salary, at
        least $2 and at most $11.25, with the cents dropped from the total.
      </p>
      <Sum
        title="A full month on $3,500"
        lines={[
          ["Salary", "$3,500.00"],
          ["Their CPF, 20%", "−$700.00"],
          ["Arrives in their bank", "$2,800.00"],
          ["Your CPF, 17%", "$595.00"],
          ["Skills Development Levy", "$8.00"],
        ]}
        total={["What the month costs you", "$4,103.00"]}
      />
      <p>
        Most people also give a few dollars to a community fund: CDAC, MBMF, SINDA or ECF. That comes out of their pay, goes in with the CPF, and depends on which fund and how much they earn.
        Look up the amount with <A to="/resources/sdl-calculator">the SDL and CDAC calculator</A>. For other ages and new PRs, <A to="/resources/cpf-calculator">the CPF calculator</A> has the
        rates.
      </p>

      <h2>4. Pay them, and show your working</h2>
      <p>
        Salary is due within seven days after the end of the month. The payslip goes with it, or within three working days. It has to be itemised, so “Salary, $2,800” on WhatsApp
        doesn’t pass, even with a thumbs up. We made <A to="/resources/itemised-payslip-template">a free payslip</A> with every item MOM asks for, and you can print it or keep the Excel
        file.
      </p>

      <h2>5. Pay the CPF</h2>
      <p>
        Send both shares and the levy to the CPF Board through CPF EZPay. It’s due on the last day of the month, and they start chasing if it isn’t there by the 14th of the next.
        Put the 14th in your calendar as the day you’re in trouble, and the last day of the month as the day you pay.
      </p>

      <h2>6. Once a year, tell IRAS</h2>
      <p>
        By 1 March, everyone you paid needs an IR8A for the year before. With fewer than five employees you can give it to them to file themselves, unless IRAS has told you to submit it.
        Here’s <A to="/resources/how-to-submit-ir8a">how IR8A works</A>.
      </p>

      <h2>When to stop doing it by hand</h2>
      <p>For one person on a flat salary, a spreadsheet is fine. We’d rather say so than sell you something. It stops being fine when:</p>
      <ul>
        <li>somebody works overtime, takes no-pay leave or joins on the 18th, and then two of those happen in the same month;</li>
        <li>somebody turns 55, and their CPF rate changes the month after the birthday, whether or not you were invited;</li>
        <li>you hire your fifth person, because from five employees IR8A has to go to IRAS electronically;</li>
        <li>you notice you’re doing it at eleven at night.</li>
      </ul>
      <p>
        When that day comes, <A to="/payroll-software">our payroll</A> takes over steps 2 to 6: it works out the pay,
        writes the payslips, makes the bank and CPF files and sends IR8A. It starts at $5 per person a month. You’ll be able to check it, because you’ve done it yourself. And if you’re shopping around, here’s{" "}
        <A to="/blog/payroll-software-singapore-comparison">what nine systems cost</A>, ours included.
      </p>
    </>
  );
}
