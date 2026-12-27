import React from "react";
import { DataTable } from "../_components/page-parts";
import { A, Wide } from "./parts";

export function FreePayroll() {
  return (
    <>
      <p>
        We sell payroll software, so you’d expect us to say that the free kind is a trap. It’s mostly just small. If you pay four people or fewer, you can do this properly for nothing,
        and there are two ways to go about it.
      </p>

      <h2>With software: Singroll</h2>
      <p>
        Of the price pages we read in December 2026, Singroll’s was the only one with a plan that stays free. It’s for companies with fewer than five employees. It works out the pay, makes the CPF
        submission and sends IR8A to IRAS, and it pays for itself with advertisements.
      </p>
      <p>
        It doesn’t make a bank file, let you change how the payslip looks, or come with online support. Two more things are easy to miss. People who have left still count towards the four. And
        when you hire a fifth person, the price goes from nothing to $25 a month.
      </p>
      <p>You may read elsewhere that Talenox has a free plan too. Its price page now offers a 30-day trial, and paid plans after that.</p>

      <h2>Without software: the long way</h2>
      <p>For one or two people on a steady salary, this is an evening a month at first, and less once you’ve done it twice.</p>
      <ul>
        <li>
          Work out both shares of the CPF with <A to="/resources/cpf-calculator">our calculator</A>. No account needed.
        </li>
        <li>
          Fill in <A to="/resources/itemised-payslip-template">the payslip template</A>. It has every item MOM asks for, as an Excel file or a page you can print.
        </li>
        <li>Pay the salary by bank transfer.</li>
        <li>Pay the CPF through CPF EZPay, the CPF Board’s own service. It remembers your employees and does the sum again, which is a handy check on yours.</li>
        <li>
          In the new year, type the <A to="/resources/how-to-submit-ir8a">IR8A figures</A> into myTax Portal.
        </li>
      </ul>
      <p>
        If you’ve never done one, we wrote out <A to="/blog/how-to-do-payroll-in-singapore">a first payroll from start to finish</A>, on a real salary and with the part month everyone gets
        wrong.
      </p>

      <h2>Free for a month</h2>
      <p>
        A trial isn’t free payroll. It’s one free month to find out if the software gets your people right, so pick a month with something awkward in it. This is what comes after it, for five people
        and payroll alone.
      </p>
      <Wide>
        <DataTable
          caption="Free trials, and the monthly price for five people afterwards"
          head={["", "Free for", "Then, a month"]}
          rows={[
            ["Payboy", "7 days", "$19.08, GST included"],
            ["SimplePay", "30 days", "$20"],
            ["HReasily", "14 days", "$21.50"],
            ["Talenox", "30 days", "$21.80, GST included"],
            ["Lead Mighty (us)", "30 days, up to 30 people", "$25, with two more functions"],
          ]}
        />
      </Wide>
      <p>
        Other sizes, and four more vendors, are in <A to="/blog/payroll-software-singapore-comparison">the full comparison</A>.
      </p>

      <h2>What free costs you</h2>
      <p>
        Time, mostly. Say payroll by hand takes two hours a month. At five people, $20 of software buys those hours back at $10 each, and it’s hard to find anyone who’ll do payroll for $10 an
        hour. You’re currently one of them.
      </p>
      <p>
        The other cost is a mistake. Late CPF is charged interest at 1.5% a month, and IRAS says a late IR8A can mean a fine of up to $5,000. Software forgets the date less often than people do.
      </p>

      <h2>Five is the number to remember</h2>
      <p>
        At five employees the free plan ends, and IR8A has to go to IRAS electronically whether or not anybody has written to you about it. It’s also about when someone asks for unpaid leave in
        the same month that someone else joins. If you’re at four and hiring, choose the software now, while there are four people to move and not forty.
      </p>
    </>
  );
}
