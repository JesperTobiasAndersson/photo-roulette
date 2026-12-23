import type { GameId } from "../../games/catalog";
import type { Guide } from "../types";
import { guide as charades } from "./charades";
import { guide as chicago } from "./chicago";
import { guide as closestWins } from "./closest-wins";
import { guide as copycat } from "./copycat";
import { guide as imposter } from "./imposter";
import { guide as mafia } from "./mafia";
import { guide as memematch } from "./memematch";
import { guide as mostLikely } from "./most-likely";
import { guide as musicQuiz } from "./music-quiz";
import { guide as quiz2026 } from "./quiz-2026";
import { guide as trivia } from "./trivia";

/** Every guide, in the order they are listed on /guide. */
export const GUIDES: Guide[] = [quiz2026, copycat, imposter, mafia, mostLikely, closestWins, charades, memematch, chicago, trivia, musicQuiz];

export const guideHref = (guide: Guide) => `/guide/${guide.slug}`;
export const guideForGame = (gameId: GameId) => GUIDES.find((guide) => guide.gameId === gameId) ?? null;
