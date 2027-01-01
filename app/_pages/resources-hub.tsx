import Image from "next/image";
import Link from "next/link";
import { hubJsonLd } from "../_components/seo";
import { RESOURCES, RESOURCE_LIST, type ResourceKey } from "../_components/site-pages";
import { MorePosts } from "./blog";
import { HUB_CRUMBS, NextStep, Shell } from "./tool-page";

/* The page that lists the free tools. Each card is a photograph of the tool,
   taken by scripts/capture-tools.mjs. English only. */

const GROUPS: { title: string; tools: { key: ResourceKey; blurb: string }[] }[] = [
  {
    title: "Pay",
    tools: [
      { key: "cpf", blurb: "Both shares of the CPF on a salary and a bonus, and where the money goes." },
      { key: "salary", blurb: "What reaches the bank after CPF, or the salary that gets someone there." },
      { key: "overtime", blurb: "Overtime, rest days and holidays worked, and whether the law asks for it." },
      { key: "partMonth", blurb: "A fair first or last salary, with unused leave paid out." },
      { key: "payslip", blurb: "Fill it in on the page and print it, or keep the Excel file." },
    ],
  },
  {
    title: "Leave and holidays",
    tools: [
      { key: "holidays", blurb: "All eleven, what each one gives you, and a file for your calendar." },
      { key: "leave", blurb: "Two dates in, days of leave out, counted by completed months." },
      { key: "childcare", blurb: "Six days, two, or the new 8, 10 and 12, for one parent." },
      { key: "maternity", blurb: "From the due date to the last day, and who pays for each week." },
      { key: "sick", blurb: "How many paid MC days someone has, from the day they joined." },
      { key: "workingDays", blurb: "Count between two dates, or count forward from one." },
    ],
  },
  {
    title: "What the company pays and files",
    tools: [
      { key: "levy", blurb: "The month’s levy by tier, and how many more people you may hire." },
      { key: "sdl", blurb: "One line a person, rounded the way the CPF Board rounds it." },
      { key: "ir8a", blurb: "Who has to send it, which appendix goes with it, and the two ways to submit." },
    ],
  },
];

export function ResourcesHub() {
  return (
    <Shell
      data={hubJsonLd(RESOURCE_LIST)}
      trail={HUB_CRUMBS}
      h1="Free HR and payroll tools for Singapore employers"
      lead="For the sums and forms that come round every month and every March. There's nothing to sign up for, and what you type stays in your browser."
      note="On the 2027 rules from MOM, the CPF Board, MSF and IRAS."
      opening={
        <div className="grid gap-14 md:gap-20">
          {GROUPS.map((g, n) => (
            <section key={g.title} aria-labelledby={`tools-${n}`}>
              <h2 id={`tools-${n}`} className="lm-h2 !text-[1.75rem]">
                {g.title}
              </h2>
              <ul className="lm-pg-hub">
                {g.tools.map(({ key, blurb }, i) => (
                  <li key={key}>
                    <Link href={RESOURCES[key].path}>
                      <span className="lm-pg-hub-shot">
                        <Image src={`/tools/${key}.png`} alt="" width={1400} height={824} priority={n === 0 && i < 3} sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" />
                      </span>
                      <h3 className="lm-h3">{RESOURCES[key].name}</h3>
                      <span className="mt-1.5 block" style={{ color: "var(--ink-2)" }}>
                        {blurb}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      }
    >
      <NextStep title="Or let the software do it" body="Payroll, leave, attendance and claims in one place. We set it up for you." product="payroll" />
      <div className="lm-post-white lm-rule">
        <MorePosts title="From the blog" />
      </div>
    </Shell>
  );
}
