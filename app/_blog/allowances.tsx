import React from "react";
import { AllowanceList } from "./allowance-list";
import { A, Picture, Wide } from "./parts";

export function Allowances() {
  return (
    <>
      <p>
        The CPF Board keeps a nine-page list of things a company might pay someone, and whether each one needs CPF. It was updated in January 2026 and it still has a line for pagers. We find
        that comforting. Whatever you’re paying people for, somebody there has thought about it.
      </p>

      <h2>One question sorts most of it</h2>
      <p>
        Did this person spend their own money on the company’s business, and are you giving that money back? If so, it’s a reimbursement, and there’s no CPF on it. It
        can’t be more than they spent.
      </p>
      <p>
        If you’d pay it even in a month when nobody left the office, it’s an allowance. An allowance is wages with a nicer name, and wages need CPF.
      </p>
      <p>
        So $150 a month for transport needs CPF. The $14.80 taxi to see a client on Tuesday, with the receipt, doesn’t. The same person can have both on one payslip.
      </p>

      <Picture src="/blog/bishan-mrt.jpg" alt="Commuters on the platform at Bishan MRT station" w={1800} h={1125} caption="Bishan station. A fixed amount each month for this needs CPF" />

      <h2>Look yours up</h2>
      <p>These are the ones people ask about most, from the CPF Board’s list. We’ve left out the pagers.</p>
      <Wide>
        <AllowanceList />
      </Wide>

      <h2>The ones that catch people out</h2>
      <p>
        <b>Ang bao.</b> Cash given to staff in a festive season needs CPF. A hamper doesn’t. Your staff may have views on which they’d prefer.
      </p>
      <p>
        <b>The dinner and dance.</b> Lucky draw cash has nothing to do with work, so there’s no CPF. The cash prize for top salesperson, handed over ten minutes later on the same
        stage, needs it.
      </p>
      <p>
        <b>Dinner.</b> Pay someone back for a meal because they stayed late, and there’s no CPF. Give them $200 a month for meals, and there is.
      </p>
      <p>
        <b>Leave and notice.</b> When someone goes, you might pay them for unused leave and for notice they didn’t serve. The first needs CPF. The second doesn’t. They’ll
        be next to each other on the last payslip, looking like twins. There’s more on that in <A to="/blog/notice-period-singapore">our post on notice periods</A>.
      </p>
      <p>
        <b>Haircuts.</b> Yes, a grooming allowance needs CPF. They really did think of everything.
      </p>

      <h2>What it costs, either way</h2>
      <p>
        On a $150 transport allowance for someone aged 55 or below, your share is $25.50 a month and theirs is $30, as long as they’re under the $8,000 monthly ceiling. Skipping it
        costs more: interest is 1.5% a month with a minimum of $5, and it runs from the day after the money was due.
      </p>
      <p>If you find you’ve left an allowance out for a while, tell the CPF Board before an employee’s statement does.</p>

      <h2>Keep the two in different places</h2>
      <p>
        The simplest way to get this right is to stop mixing them. Allowances go through payroll, where CPF is worked out. Expenses go through claims, where there’s a receipt. If
        something has no receipt and turns up every month at the same amount, it’s an allowance, whatever the form says.
      </p>
      <p>
        That’s how ours is split as well: staff send in receipts through <A to="/expense-claims-software">claims</A>, fixed allowances sit in <A to="/payroll-software">payroll</A>, and
        both reach the same payslip.
      </p>
    </>
  );
}
