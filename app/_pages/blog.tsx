import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import "../pages.css";
import "../_blog/blog.css";
import { BODIES } from "../_blog/bodies";
import { Contents } from "../_blog/contents";
import { readPost } from "../_blog/outline";
import { AnswerSlip, Sources } from "../_blog/parts";
import { POSTS, POST_BY_SLUG, type Post } from "../_blog/posts";
import { LandingNav } from "../_components/landing-nav";
import { ProductOffer } from "../_components/product-offer";
import { JsonLd, blogJsonLd, postJsonLd, sitePageMetadata } from "../_components/seo";
import { SiteFooter } from "../_components/site-footer";
import { BLOG, RESOURCES } from "../_components/site-pages";

const DATE = new Intl.DateTimeFormat("en-SG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const date = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`));

/** A post's text, read once: what to print, its headings and its reading time. */
const READ = Object.fromEntries(Object.entries(BODIES).map(([slug, body]) => [slug, readPost(body())]));

function Meta({ post }: { post: Post }) {
  return (
    <span className="lm-post-meta">
      <span>{post.topic}</span>
      <time dateTime={post.updated}>{date(post.updated)}</time>
      <span>{READ[post.slug].minutes} min read</span>
    </span>
  );
}

function PostCard({ post, heading: Heading = "h2" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <Link href={post.path} className="lm-post-card">
      <span className="lm-post-photo">
        <Image src={post.photo.src} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" />
      </span>
      <Heading>{post.title}</Heading>
      <span className="lm-post-intro">{post.intro}</span>
      <Meta post={post} />
    </Link>
  );
}

/** Three posts in a row, under another post or under the free tools. */
export function MorePosts({ title, posts = POSTS.slice(0, 3) }: { title: string; posts?: Post[] }) {
  return (
    <section className="lm-container lm-post-next">
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="lm-h3">{title}</h2>
        <Link href={BLOG.path} className="lm-link flex-none text-[0.95rem]">
          All posts <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="lm-post-grid">
        {posts.map((p) => (
          <li key={p.path}>
            <PostCard post={p} heading="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogIndex() {
  const [lead, ...rest] = POSTS;
  return (
    <div className="lm-pg">
      <JsonLd data={blogJsonLd(POSTS)} />
      <LandingNav />
      <main className="lm-post-white">
        <div className="lm-container lm-post-index">
          <header>
            <h1 className="lm-display">The Lead Mighty blog</h1>
            <p className="lm-lead">Leave, pay and other things people argue about, for anyone who employs people in Singapore.</p>
          </header>
          <Link href={lead.path} className="lm-post-lead">
            <span className="lm-post-photo">
              <Image src={lead.photo.src} alt="" fill priority sizes="(min-width: 900px) 44rem, 100vw" />
            </span>
            <span className="lm-post-lead-text">
              <h2>{lead.title}</h2>
              <span className="lm-post-intro">{lead.intro}</span>
              <Meta post={lead} />
            </span>
          </Link>
          <ul className="lm-post-grid">
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function postMetadata(slug: string): Metadata {
  const post = POST_BY_SLUG[slug];
  return post ? sitePageMetadata(post) : {};
}

export function BlogPost({ slug }: { slug: string }) {
  const post = POST_BY_SLUG[slug];
  if (!post || !READ[slug]) notFound();
  const { body, headings } = READ[slug];
  const tool = RESOURCES[post.tool];
  const at = POSTS.indexOf(post);
  const more = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].slice(0, 3);
  const { photo } = post;
  return (
    <div className="lm-pg">
      <JsonLd data={postJsonLd(post)} />
      <LandingNav />
      <main className="lm-post-white">
        <article className="lm-container">
          <header className="lm-post-head">
            <div>
              {/* The title is right underneath, so it isn't repeated here; the structured data has it. */}
              <nav aria-label="Breadcrumb">
                <ol className="lm-pg-crumbs">
                  <li>
                    <Link href={BLOG.path}>{BLOG.name}</Link>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  </li>
                  <li>{post.topic}</li>
                </ol>
              </nav>
              <h1 className="lm-display">{post.title}</h1>
              <p className="lm-lead">{post.intro}</p>
              <div className="lm-post-by">
                <Image src="/lmlogosmall.png" alt="" width={40} height={40} />
                <p>
                  <b>Lead Mighty team</b>
                  <span>
                    <time dateTime={post.updated}>{date(post.updated)}</time> · {READ[slug].minutes} min read
                  </span>
                </p>
              </div>
            </div>
            <figure>
              <span className="lm-post-photo">
                <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 36rem, 100vw" />
              </span>
              {(photo.caption || photo.credit) && (
                <figcaption>
                  {photo.caption}
                  {photo.credit && (
                    <>
                      . Photo by{" "}
                      <a href={photo.credit.href} target="_blank" rel="noopener noreferrer">
                        {photo.credit.name}
                      </a>
                    </>
                  )}
                </figcaption>
              )}
            </figure>
          </header>

          <div className="lm-post-cols">
            <div className="lm-post">
              <AnswerSlip lines={post.answers} />
              <details className="lm-post-fold">
                <summary>In this article</summary>
                <Contents headings={headings} />
              </details>
              {body}
              <Sources items={post.sources} note={post.sourcesNote} />
            </div>
            <aside className="lm-post-side">
              <nav aria-label="In this article">
                <p className="lm-post-side-title">In this article</p>
                <Contents headings={headings} />
              </nav>
              <Link href={tool.path} className="lm-post-side-tool">
                <span>
                  <b>{tool.name}</b>
                  <span>{tool.line}</span>
                </span>
                <ArrowRight className="h-4 w-4 flex-none" aria-hidden />
              </Link>
            </aside>
          </div>
          <ProductOffer product={post.product} />
        </article>

        <MorePosts title="More from the blog" posts={more} />
      </main>
      <SiteFooter />
    </div>
  );
}
