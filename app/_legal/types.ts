/** A run of a legal document's text. Data, so every document is set the same way. */
export type LegalBlock = { type: "p" | "h"; text: string } | { type: "list"; items: string[] };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDoc = {
  title: string;
  intro: string;
  /** Printed under the title. Move it only when the wording changes. */
  updated: string;
  sections: LegalSection[];
};
