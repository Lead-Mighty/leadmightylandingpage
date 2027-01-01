import React from "react";
import { HolidayBridge } from "../_components/holiday-bridge";
import { DataTable } from "../_components/page-parts";
import { BRIDGES, leaveRun } from "../_lib/leave";
import { A, Picture, Wide } from "./parts";

const D = new Intl.DateTimeFormat("en-SG", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const date = (iso: string) => D.format(new Date(`${iso}T00:00:00Z`)).replace(",", "");
const TAKE = ["Tue 9 to Fri 12 Feb", "Thu 11 and Fri 12 Mar", "Tue 18, Wed 19 and Fri 21 May", "Fri 29 Oct"];

export function LongWeekends() {
  return (
    <>
      <p>
        2027 is a mean year for public holidays. Three of them land on a Saturday, which is the calendar’s idea of a joke. But one week in May makes up for most of it, and if you
        only read one line of this, read this one: apply for 18, 19 and 21 May before your colleagues do.
      </p>

      <h2>The five long weekends that cost nothing</h2>
      <p>You don’t have to do anything for these. Nor does anybody else, so book the flights early.</p>
      <Wide>
        <DataTable
          caption="Long weekends in Singapore in 2027"
          head={["Holiday", "Days off", "Why"]}
          rows={[
            ["New Year's Day", "Fri 1 to Sun 3 Jan", "It's a Friday"],
            ["Chinese New Year", "Sat 6 to Mon 8 Feb", "The Sunday moves to Monday"],
            ["Good Friday", "Fri 26 to Sun 28 Mar", "The clue is in the name"],
            ["Hari Raya Haji", "Sat 15 to Mon 17 May", "It's a Monday"],
            ["National Day", "Sat 7 to Mon 9 Aug", "It's a Monday"],
          ]}
        />
      </Wide>

      <h2>The four worth spending leave on</h2>
      <p>These count from a Monday-to-Friday week. The days off include the weekends and holidays on either side.</p>
      <Wide>
        <DataTable
          caption="Best days to take leave in Singapore in 2027"
          head={["Holiday", "Take leave on", "You get"]}
          rows={BRIDGES.map((b, i) => {
            const r = leaveRun(b.from, b.to);
            return [
              b.name === "Vesak Day" ? "Hari Raya Haji and Vesak Day" : b.name,
              TAKE[i],
              <span key="d">
                <b>
                  {r.off} days off for {r.used}
                </b>
                <br />
                {/* None of the four crosses into another month, so it is said once. */}
                {date(r.from).replace(/ [A-Za-z]+$/, "")} to {date(r.to)}
              </span>,
            ];
          })}
        />
      </Wide>
      <p>
        May is the bargain. Hari Raya Haji is on Monday the 17th and Vesak Day is on Thursday the 20th, so there are only three working days in the whole week. Take them and you’re
        away for nine days.
      </p>
      <p>
        Chinese New Year costs four days for the same nine, because both holidays fall on the weekend. That’s one full round of visiting, plus enough time to recover from it.
        Deepavali is the quiet one: a Thursday, so one day of leave gets you four days off. Hari Raya Puasa is on a Wednesday, which means you can attach it to either weekend. If the
        Thursday and Friday are gone, take the Monday and Tuesday.
      </p>
      <p>Do all four and you’ve used ten days of leave for 27 days off.</p>

      <h2>Try your own dates</h2>
      <p>Press the first day of your leave, then the last. Weekends and public holidays are already in there.</p>
      <Wide>
        <div className="lm-post-bridge">
          <HolidayBridge />
        </div>
      </Wide>

      <h2>You’re owed something for the Saturdays</h2>
      <p>
        Saturday 6 February, Saturday 1 May and Saturday 25 December are all public holidays. If you work Monday to Friday, you get a day off or a day’s pay for each. That’s
        up to three more days, and people forget to ask. We wrote about <A to="/blog/public-holiday-on-saturday-singapore">how the Saturday rule works</A>. All eleven dates, and a file
        that puts them in your calendar, are on <A to="/resources/public-holidays-singapore">the public holidays page</A>.
      </p>

      <h2>If you’re the one approving it</h2>
      <p>Nobody mentions this when they make you a manager, but you may spend part of January refereeing one week in May. It goes better if you do four things before the requests arrive.</p>
      <ul>
        <li>
          <b>Say how you’ll choose.</b> First come, first served is fine. So is taking turns from last year. People can live with a rule they lost to. They remember a rule you made
          up on the day.
        </li>
        <li>
          <b>Say how many can be away at once,</b> for each team.
        </li>
        <li>
          <b>Let people see who’s already off</b> before they apply. Then they can argue with the calendar.
        </li>
        <li>
          <b>Say when you’ll answer.</b> “Let me check” is how somebody ends up holding a non-refundable ticket to Osaka.
        </li>
      </ul>
      <Picture
        screen
        src="/blog/team-calendar.png"
        alt="A month's calendar with each person's leave marked on the days they are away"
        w={1482}
        h={975}
        caption="The team calendar in Lead Mighty, with sample staff"
      />
      <p>
        A shared spreadsheet can do all of that. So can <A to="/leave-management-system">our leave system</A>, which shows who’s away and leaves public holidays out of the count by
        itself. It won’t break the news to the person who applied second. That part is still yours.
      </p>
    </>
  );
}
