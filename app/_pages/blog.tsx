import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import "../pages.css";
import "../_blog/blog.css";
import { BODIES } from "../_blog/bodies";
import { AnswerSlip, Sources } from "../_blog/parts";
import { POSTS, POST_BY_SLUG } from "../_blog/posts";
import { LandingNav } from "../_components/landing-nav";
import { Crumbs } from "../_components/page-parts";
import { JsonLd, blogJsonLd, postJsonLd, sitePageMetadata } from "../_components/seo";
import { SiteFooter } from "../_components/site-footer";
import { BLOG, RESOURCES, SOLUTIONS } from "../_components/site-pages";

const DATE = new Intl.DateTimeFormat("en-SG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const date = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`));
const tone = (c: string) => ({ "--tone": c }) as React.CSSProperties;

/** 15 to 23 May 2027, the week the lead post is about: weekend, holiday or a day of leave. */
const MAY = [
  [15, "off"],
  [16, "off"],
  [17, "holiday"],
  [18, "leave"],
  [19, "leave"],
  [20, "holiday"],
  [21, "leave"],
  [22, "off"],
  [23, "off"],
] as const;

export function BlogIndex() {
  const [lead, ...rest] = POSTS;
  return (
    <div className="lm-pg" style={tone(lead.tone)}>
      <JsonLd data={blogJsonLd(POSTS)} />
      <LandingNav />
      <main>
        <section className="lm-pg-hero lm-pg-hero-tool">
          <div className="lm-container">
            <Crumbs trail={[{ name: "Home", path: "/" }, BLOG]} />
            <div className="lm-pg-tool-head">
              <h1 className="lm-display">Leave, pay and other things people argue about</h1>
              <p className="lm-lead mt-4 max-w-2xl">
                Straight answers for anyone who looks after people at work in Singapore, checked against MOM, the CPF Board and IRAS. With the odd joke, because it’s payroll.
              </p>
            </div>
            <Link href={lead.path} className="lm-post-lead">
              <span className="lm-post-lead-text">
                <h2 className="lm-h2">{lead.title}</h2>
                <span className="lm-lead mt-3 block">{lead.intro}</span>
                <span className="lm-link mt-6">
                  Read it <ArrowRight className="h-4 w-4" />
                </span>
              </span>
              <span className="lm-post-may" aria-hidden>
                <span>May 2027</span>
                <span>
                  {MAY.map(([d, kind]) => (
                    <i key={d} data-kind={kind}>
                      {d}
                    </i>
                  ))}
                </span>
                <span>
                  <b>3</b> days of leave, <b>9</b> days off
                </span>
              </span>
            </Link>
          </div>
        </section>
        <section className="lm-rule py-14 md:py-20" style={{ background: "var(--panel)" }}>
          <div className="lm-container">
            <ul className="lm-post-list">
              {rest.map((p) => (
                <li key={p.slug} style={tone(p.tone)}>
                  <Link href={p.path}>
                    <span className="min-w-0">
                      <h2 className="lm-h3 text-[clamp(1.3rem,2.2vw,1.6rem)]">{p.title}</h2>
                      <span className="mt-2 block" style={{ color: "var(--ink-2)" }}>
                        {p.intro}
                      </span>
                    </span>
                    <span className="lm-post-peek">
                      {p.answers.slice(0, 2).map(([q, a]) => (
                        <span key={q}>
                          <span>{q}</span>
                          <span className="lm-leader" aria-hidden />
                          <b>{a}</b>
                        </span>
                      ))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

/** The way back. The title is right underneath, so it isn't repeated here; the structured data has it. */
function BlogCrumbs() {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="lm-pg-crumbs">
        <li>
          <Link href="/">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        </li>
        <li>
          <Link href={BLOG.path}>{BLOG.name}</Link>
        </li>
      </ol>
    </nav>
  );
}

export function postMetadata(slug: string): Metadata {
  const post = POST_BY_SLUG[slug];
  return post ? sitePageMetadata(post) : {};
}

export function BlogPost({ slug }: { slug: string }) {
  const post = POST_BY_SLUG[slug];
  const Body = BODIES[slug];
  if (!post || !Body) notFound();
  const product = SOLUTIONS[post.product];
  const tool = RESOURCES[post.tool];
  const at = POSTS.indexOf(post);
  const more = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].slice(0, 3);
  return (
    <div className="lm-pg" style={tone(post.tone)}>
      <JsonLd data={postJsonLd(post)} />
      <LandingNav />
      <main>
        <article>
          <header className="lm-pg-hero lm-post-hero">
            <div className="lm-container">
              <BlogCrumbs />
              <div className="lm-post-top">
                <div>
                  <h1 className="lm-display">{post.title}</h1>
                  <p className="lm-post-by">
                    By the Lead Mighty team, <time dateTime={post.updated}>{date(post.updated)}</time>
                  </p>
                </div>
                <AnswerSlip lines={post.answers} />
              </div>
            </div>
          </header>
          <div className="lm-container">
            <div className="lm-post">
              <Body />
              <Sources items={post.sources} />
            </div>
          </div>
        </article>

        <section className="lm-rule py-16 md:py-20" style={{ background: "var(--panel)" }}>
          <div className="lm-container">
            <h2 className="lm-h3">Handy for this</h2>
            <ul className="lm-pg-more">
              {[tool, product].map((p) => (
                <li key={p.path}>
                  <Link href={p.path}>
                    <span className="min-w-0">
                      <span className="lm-h3 block text-[1.25rem]">{p.name}</span>
                      <span className="mt-1 block text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
                        {p.line}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 flex-none" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="lm-h3 mt-14">More from the blog</h2>
            <ul className="lm-pg-more">
              {more.map((p) => (
                <li key={p.path}>
                  <Link href={p.path}>
                    <span className="min-w-0">
                      <span className="block font-semibold">{p.title}</span>
                      <span className="mt-0.5 block text-sm" style={{ color: "var(--muted)" }}>
                        {p.intro}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 flex-none" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
