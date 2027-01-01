import React from "react";
import { DataTable } from "../_components/page-parts";
import { A, Picture, Sum, Wide } from "./parts";

export function SaturdayHoliday() {
  return (
    <>
      <p>
        Three public holidays fall on a Saturday in 2027: the first day of Chinese New Year, Labour Day and Christmas. So three times this year, somebody will stop at HR’s desk and
        ask, very casually, whether they get a day for that. They do.
      </p>

      <h2>Why Saturday is the awkward one</h2>
      <p>
        If your people work Monday to Friday, their Sunday is a rest day and their Saturday is only a day they don’t work. It sounds like the same thing. It isn’t, and the
        holiday rules treat the two differently.
      </p>
      <p>
        A holiday on the rest day moves by itself, so the next working day becomes the holiday. A holiday on a Saturday stays where it is, and you have to do something about it: give
        another day off, or pay one extra day at the gross rate. MOM says the employer may decide which.
      </p>
      <Sum
        title="One day's gross pay, on $4,000 a month and a five-day week"
        lines={[
          ["A year's pay", "$4,000 × 12 = $48,000"],
          ["Working days in a year", "52 × 5 = 260"],
        ]}
        total={["One day", "$184.62"]}
      />

      <h2>The three Saturdays in 2027</h2>
      <Wide>
        <DataTable
          caption="Public holidays on a Saturday in Singapore in 2027"
          head={["Date", "Holiday", "A day you could give instead"]}
          rows={[
            ["Sat 6 February", "Chinese New Year", "Fri 5 February, the day of the reunion dinner"],
            ["Sat 1 May", "Labour Day", "Fri 30 April, for a long weekend"],
            ["Sat 25 December", "Christmas Day", "Fri 24 December, when nobody was going to do much anyway"],
          ]}
        />
      </Wide>
      <p>
        Chinese New Year is the one that gets missed. The second day is a Sunday, so everyone gets Monday 8 February off, and it feels as if the matter is settled. But that
        Monday is for the Sunday. You still owe them for the Saturday.
      </p>

      <h2>When the week isn’t Monday to Friday</h2>
      <p>Shops, clinics and kitchens have it harder. What someone gets depends on what that date was in their own week.</p>
      <Picture src="/blog/hawker-centre.jpg" alt="A busy hawker centre in Singapore at mealtime" w={1800} h={1200} caption="Somebody’s Saturday is somebody else’s busiest shift" />
      <Wide>
        <DataTable
          caption="What an employee gets when a public holiday falls on different days of their week"
          head={["For this person, the holiday is", "What they get"]}
          rows={[
            ["A normal working day", "The day off, with pay"],
            ["A day they don't work", "Another day off, or one extra day's gross pay"],
            ["Their rest day", "The next working day off, with pay"],
            ["A normal working day, and they work it", "One extra day's basic pay, or another day off if you both agree"],
            ["A day they don't work, and you call them in", "Overtime for the hours, plus a day off or a day's gross pay"],
          ]}
        />
      </Wide>
      <p>
        This also means Monday 8 February isn’t a holiday for everybody. MOM gives it to people whose rest day is that Sunday. If someone’s rest day is Tuesday, their holiday
        was the Sunday, and if they worked it, they’re owed for that.
      </p>

      <h2>The day or the money?</h2>
      <p>
        We’d give the day. It doesn’t add to the month’s payroll, you can put it where work is slow, and nobody has ever framed a payslip with an extra $184.62 on it. For
        a small team it’s even simpler to pick one date and close together, which is what the last column of the table above is for.
      </p>
      <p>Money makes more sense when you can’t spare the person. Either way, two things save you trouble:</p>
      <ul>
        <li>Do the same for everyone in the same position.</li>
        <li>Announce it in January. All three dates are already known, so you can answer the question before it gets to your desk.</li>
      </ul>
      <p>
        For a six-day week, <A to="/resources/public-holidays-singapore">the list of 2027’s public holidays</A> shows what each one gives you. And if you’d like the leave that goes with
        them, we worked out <A to="/blog/long-weekends-2027-singapore">the long weekends</A> too.
      </p>
    </>
  );
}
