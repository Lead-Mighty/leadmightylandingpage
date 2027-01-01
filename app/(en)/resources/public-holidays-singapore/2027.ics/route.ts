import { HOLIDAYS_2027, addDays } from "../../../../_lib/leave";

/* The year's public holidays as a calendar file, from the same list the
   calculators use. Made once, when the site is built. */

export const dynamic = "force-static";

const plain = (iso: string) => iso.replaceAll("-", "");

export function GET() {
  const events = Object.entries(HOLIDAYS_2027).flatMap(([day, name]) => [
    "BEGIN:VEVENT",
    `UID:${day}-sg-holiday@leadmighty.com`,
    "DTSTAMP:20270101T000000Z",
    `DTSTART;VALUE=DATE:${plain(day)}`,
    `DTEND;VALUE=DATE:${plain(addDays(day, 1))}`,
    `SUMMARY:${name}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ]);
  const file = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lead Mighty//Singapore public holidays//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Singapore public holidays 2027", ...events, "END:VCALENDAR", ""].join("\r\n");
  return new Response(file, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="singapore-public-holidays-2027.ics"', "X-Robots-Tag": "noindex" },
  });
}
