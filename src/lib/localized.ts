import { usePathname } from "expo-router";
import { GUIDES, guideHref } from "../content/guides";
import { GAMES } from "../games/catalog";
import { isSwedishPath } from "./swedishPath";

// Public pages exist at two addresses: English at /page and Swedish at /sv/page (so search
// engines can index both). In-game screens have one address and follow the player's language.

export { isSwedishPath, stripSwedish } from "./swedishPath";

const TWINS = new Set<string>([
  "/",
  "/about",
  "/guide",
  "/party-games",
  "/quiz-games",
  "/social-deduction-games",
  ...Object.values(GAMES).map((game) => game.href),
  ...GUIDES.map(guideHref),
]);

/** Whether the (English) path also has a Swedish address. */
export const hasSwedishTwin = (path: string) => TWINS.has(path.split("?")[0]);

export const swedishHref = (path: string) => (path === "/" ? "/sv" : `/sv${path}`);

/** Keeps links on the Swedish addresses while the visitor is on a Swedish address. */
export function useLocalizedHref() {
  const swedish = isSwedishPath(usePathname());
  return (href: string) => (swedish && hasSwedishTwin(href) ? swedishHref(href) : href);
}
