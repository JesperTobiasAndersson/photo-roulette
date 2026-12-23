import type { GameId } from "../games/catalog";

type Localized<T> = { en: T; sv: T };

/** One block of a guide page, rendered in order under its section heading. */
export type GuideBlock =
  | { kind: "p"; text: Localized<string> }
  | { kind: "list"; ordered?: boolean; items: Localized<string[]> };

export type GuideSection = { heading: Localized<string>; blocks: GuideBlock[] };

/** A long-form guide to one game: rules, tips, variants and common questions. */
export type Guide = {
  /** URL slug: /guide/<slug> and /sv/guide/<slug>. */
  slug: string;
  gameId: GameId;
  title: Localized<string>;
  /** 140–160 characters, used as the search-result description. */
  description: Localized<string>;
  /** One or two sentences under the title. */
  intro: Localized<string>;
  sections: GuideSection[];
  faq: { q: Localized<string>; a: Localized<string> }[];
};
