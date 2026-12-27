import React from "react";
import { A, Sum } from "./parts";

export function ThirteenthMonth() {
  return (
    <>
      <p>
        For eleven months of the year, AWS is something your developers complain about. In December it goes back to meaning the Annual Wage Supplement, or the 13th month, and everyone is a
        lot more interested.
      </p>

      <h2>It’s compulsory if you promised it</h2>
      <p>
        No law in Singapore makes a company pay a 13th month. MOM leaves it to the employment contract, or the collective agreement if there’s a union. So before you ask what the
        rule is, open the contract. If it says there’s an AWS, there’s an AWS.
      </p>
      <p>
        AWS and a bonus are different things, though both arrive around the same time and get spent at the same places. AWS is one payment a year on top of the annual wage, and it stops at
        one month’s salary, unless your company has been paying AWS since before 26 August 1988. If it has, congratulations on your filing. A bonus is a reward, for the person’s
        work or the company’s year, and you decide its size.
      </p>
      <p>
        In a very bad year, MOM says you may negotiate a lower AWS. The word is negotiate. Telling people on the 23rd that it isn’t coming doesn’t count.
      </p>

      <h2>Yes, CPF comes off it</h2>
      <p>
        AWS and bonuses need CPF at the same rates as salary. For most people that means a fifth of it goes to their own CPF, and you add 17% on top. Tell them the figure they’ll see
        in the bank. It’s a kinder surprise in November than in December.
      </p>
      <Sum
        title="One month's AWS for someone on $5,000 a month, aged 55 or below"
        lines={[
          ["AWS", "$5,000.00"],
          ["Their CPF, 20%", "−$1,000.00"],
          ["Your CPF on top, 17%", "$850.00"],
        ]}
        total={["Arrives in the bank", "$4,000.00"]}
      />
      <p>
        Higher salaries work differently, because CPF stops at $102,000 of wages a year. Someone on $9,000 a month pays CPF on $8,000 of it, which uses up $96,000 by December. Only $6,000
        of the AWS is left to charge.
      </p>
      <Sum
        title="One month's AWS for someone on $9,000 a month, aged 55 or below"
        lines={[
          ["AWS", "$9,000.00"],
          ["The part that needs CPF", "$6,000.00"],
          ["Their CPF, 20% of that part", "−$1,200.00"],
          ["Your CPF on top, 17%", "$1,020.00"],
        ]}
        total={["Arrives in the bank", "$7,800.00"]}
      />
      <p>
        Both sums assume the same salary all year. For anyone else, put the salary and the bonus into <A to="/resources/cpf-calculator">our CPF calculator</A> and it will do this for you.
      </p>

      <h2>What about someone who joined in August?</h2>
      <p>
        Or someone who resigns in November, three weeks before payday. MOM’s answer to both is the same: look at the contract. Whether it’s pro-rated, and whether you have to be
        there on the day, is for the two of you to have written down.
      </p>
      <p>Most contracts we’d worry about say “13th month bonus” and nothing else. Add the missing sentence. Something like this, changed to whatever is true for you:</p>
      <blockquote>
        The Annual Wage Supplement is one month’s basic salary, pro-rated by completed months of service in the calendar year. It is paid with December’s salary to employees who
        are in service on the date of payment.
      </blockquote>
      <p>That’s a starting point, so have someone who knows employment law look at it. It’ll still be cheaper than the meeting you’d have without it.</p>

      <h2>Before you press pay</h2>
      <ul>
        <li>Put it on the payslip as its own line. MOM lists bonuses among the items a payslip must show.</li>
        <li>Call it by the right name. If it’s a one-off thank-you, writing “AWS” will have people expecting another next year.</li>
        <li>Pay the CPF with the rest of the month’s. It’s due on the last day of the month, and late payment costs 1.5% a month.</li>
      </ul>
      <p>
        <A to="/payroll-software">Our payroll</A> keeps count of the yearly ceiling for each person, so December works like any other month. Except that everyone’s happier to hear from
        you.
      </p>
    </>
  );
}
