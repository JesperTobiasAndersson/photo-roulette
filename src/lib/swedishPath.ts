/** Public pages have a Swedish twin under /sv (see localized.ts). */
export const isSwedishPath = (pathname: string) => pathname === "/sv" || pathname.startsWith("/sv/");

/** "/sv/mafia" → "/mafia"; "/sv" → "/". */
export const stripSwedish = (pathname: string) => (isSwedishPath(pathname) ? pathname.slice(3) || "/" : pathname);
