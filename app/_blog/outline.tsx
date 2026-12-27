import React from "react";

/*
 * What a post's page needs to know about its text: the headings, for the list
 * of contents, and roughly how long it takes to read. Both are read from the
 * post itself, so a body stays plain JSX and nobody keeps a second list.
 */

export type Heading = { id: string; text: string };

const WORDS_A_MINUTE = 220;
/** Props that are addresses or settings, not words on the page. */
const NOT_TEXT = new Set(["href", "to", "src", "alt", "className", "style", "id", "sizes"]);

function wordsIn(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return `${node} `;
  if (Array.isArray(node)) return node.map(wordsIn).join("");
  if (React.isValidElement<Record<string, unknown>>(node)) {
    return Object.entries(node.props)
      .map(([key, value]) => (NOT_TEXT.has(key) ? "" : wordsIn(value)))
      .join("");
  }
  return "";
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A post's text with an address on each heading, those headings, and its reading time. */
export function readPost(body: React.ReactNode): { body: React.ReactNode; headings: Heading[]; minutes: number } {
  const parts = React.isValidElement<{ children?: React.ReactNode }>(body) && body.type === React.Fragment ? body.props.children : body;
  const headings: Heading[] = [];
  const marked = React.Children.map(parts, (part) => {
    if (!React.isValidElement<{ id?: string; children?: React.ReactNode }>(part) || part.type !== "h2") return part;
    const text = wordsIn(part.props.children).replace(/\s+/g, " ").trim();
    const id = slug(text);
    headings.push({ id, text });
    return React.cloneElement(part, { id });
  });
  const words = wordsIn(parts).split(/\s+/).filter(Boolean).length;
  return { body: marked, headings, minutes: Math.max(2, Math.round(words / WORDS_A_MINUTE)) };
}
