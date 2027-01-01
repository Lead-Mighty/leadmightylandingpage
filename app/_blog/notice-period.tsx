import React from "react";
import { DataTable } from "../_components/page-parts";
import { NoticeCounter } from "./notice-counter";
import { A, Sum, Wide } from "./parts";

export function NoticePeriod() {
  return (
    <>
      <p>
        Someone has resigned. There’s a short silence, everybody is very nice about it, and then you both open your calendars and get different last days. It’s usually out by one,
        and it’s usually because nobody was sure whether today counts. It does.
      </p>

      <h2>Notice period calculator</h2>
      <Wide>
        <NoticeCounter />
      </Wide>
      <p>
        The day notice is given is day one. Weekends, rest days and public holidays all count. A month runs to the day before the same date, so a month’s notice given on 15 July ends
        on 14 August.
      </p>
      <p>
        The end of January is where it gets strange. In MOM’s own example, a month’s notice given on 29 January 2025 ends on 28 February. So does one given on the 30th, the 31st,
        or 1 February. It’s the one time of year when putting off a resignation for three days costs nothing.
      </p>

      <h2>If the contract doesn’t say</h2>
      <p>The contract comes first, and the notice has to be the same length for both of you. If there’s nothing in writing, the Employment Act fills the gap.</p>
      <Wide>
        <DataTable
          caption="Notice periods under the Employment Act when the contract is silent"
          head={["Length of service", "Notice"]}
          rows={[
            ["Under 26 weeks", "1 day"],
            ["26 weeks to under 2 years", "1 week"],
            ["2 years to under 5 years", "2 weeks"],
            ["5 years or more", "4 weeks"],
          ]}
        />
      </Wide>

      <h2>Taking leave, or trading it</h2>
      <p>People say “I’ll clear my leave” and mean one of two things. They pay differently, so ask which.</p>
      <p>
        <b>Taking it.</b> They go on leave during the notice period. The last day stays where it was, and they’re paid up to it.
      </p>
      <p>
        <b>Trading it.</b> They use the leave to cover the end of the notice and go early. The last day moves forward, pay stops there, and the leave they used isn’t paid out.
      </p>
      <p>
        Someone with a new job waiting will want to trade. Someone without one should take it, and be paid to lie on a beach and think about their next move. Both need the employer’s
        agreement.
      </p>
      <p>Whatever is left gets paid out at the gross rate, based on the last salary. It needs CPF. Someone dismissed for misconduct loses it.</p>
      <Sum
        title="Five days of unused leave, on $4,000 a month and a five-day week"
        lines={[
          ["One day's gross pay", "$4,000 × 12 ÷ 260 = $184.62"],
          ["Days left", "× 5"],
        ]}
        total={["Paid out, before CPF", "$923.08"]}
      />

      <h2>MCs, reservist, and other plot twists</h2>
      <ul>
        <li>
          <b>Sick leave</b> counts as notice. The last day doesn’t move, and you can’t ask them to make it up.
        </li>
        <li>
          <b>Reservist</b> doesn’t count. The notice gets longer by the same number of days.
        </li>
        <li>
          <b>Leaving without serving it</b> means paying the other side the salary for the days not served. There’s no CPF on that payment.
        </li>
        <li>
          <b>Agreeing to skip it</b> is allowed. Put it in writing, even if you’re friends. Especially if you’re friends.
        </li>
        <li>
          <b>Refusing the resignation</b> isn’t an option. We cover that in <A to="/blog/can-employer-reject-leave-mc-resignation">can the boss say no</A>.
        </li>
      </ul>

      <h2>When the last salary is due</h2>
      <Wide>
        <DataTable
          caption="When final salary must be paid in Singapore"
          head={["How they left", "Pay them by"]}
          rows={[
            ["Resigned and served notice", "The last day of work"],
            ["Resigned without serving it", "7 days after the last day"],
            ["You ended the contract", "The last day, or 3 working days after if you can't"],
            ["Dismissed for misconduct", "The last day, or 3 working days after if you can't"],
          ]}
        />
      </Wide>
      <p>
        If they’re a foreign employee, hold the money first and file for tax clearance with IRAS. Tell them you’re doing it. Otherwise it looks exactly like not being paid.
      </p>
      <p>
        For the leave they’ve earned up to that day, our <A to="/resources/annual-leave-calculator">annual leave calculator</A> counts the completed months for you. Then put the last day
        and the unused leave into <A to="/resources/pro-rated-salary-calculator">the pro-rated salary calculator</A>, and it gives you the final pay before CPF.
      </p>
    </>
  );
}
