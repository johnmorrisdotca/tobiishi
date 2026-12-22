import { boardOf, type Shape } from "./board.js";
import { tagsForBoard } from "./board-tags.js";
import { DIFFICULTY_JUMPS, tagsForChallenge } from "./challenge-tags.js";
import { type Challenge, challengeOf } from "./generate.js";
import type { TobiishiTagId } from "./tags.data.js";

/** Requested witness length category; this is not a measured human rating.
 *
 * @example
 * ```ts
 * import type { ChallengeDifficulty } from "@johnmorrisdotca/tobiishi";
 *
 * const value: ChallengeDifficulty = "easy";
 * console.log(value);
 * ```
 */
export type ChallengeDifficulty = "easy" | "medium" | "hard";
/** Named goal hole and its localized menu labels.
 *
 * @example
 * ```ts
 * import type { GoalHole } from "@johnmorrisdotca/tobiishi";
 * import { TOBIISHI_CHALLENGE_PACKS } from "@johnmorrisdotca/tobiishi";
 *
 * const value: GoalHole = TOBIISHI_CHALLENGE_PACKS.english.goals[0];
 * console.log(value);
 * ```
 */
export type GoalHole = Readonly<{
  id: string;
  names: Readonly<Record<"en" | "ja" | "fr", string>>;
  x: number;
  y: number;
}>;
/** Curated goal choices for one supported board shape.
 *
 * @example
 * ```ts
 * import type { ChallengePack } from "@johnmorrisdotca/tobiishi";
 * import { TOBIISHI_CHALLENGE_PACKS } from "@johnmorrisdotca/tobiishi";
 *
 * const value: ChallengePack = TOBIISHI_CHALLENGE_PACKS.english;
 * console.log(value);
 * ```
 */
export type ChallengePack = Readonly<{
  title: Readonly<Record<"en" | "ja" | "fr", string>>;
  shape: Shape;
  goals: readonly GoalHole[];
  tags: readonly TobiishiTagId[];
}>;
/** Generated puzzle augmented with its pack, goal, and requested length category.
 *
 * @example
 * ```ts
 * import type { GoalChallenge } from "@johnmorrisdotca/tobiishi";
 * import { generateTobiishiChallenge } from "@johnmorrisdotca/tobiishi";
 *
 * const value: GoalChallenge = generateTobiishiChallenge("english","centre","easy");
 * console.log(value);
 * ```
 */
export type GoalChallenge = Challenge &
  Readonly<{
    pack: Shape;
    packTitle: string;
    difficulty: ChallengeDifficulty;
    goal: GoalHole;
    tags: readonly TobiishiTagId[];
  }>;

const goal = (id: string, en: string, ja: string, fr: string, x: number, y: number): GoalHole => ({
  id,
  names: { en, ja, fr },
  x,
  y,
});

/** Named challenge pack metadata; each goal is a distinct hole with a legal witness.
 *
 * @example
 * ```ts
 * import { TOBIISHI_CHALLENGE_PACKS } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(Object.keys(TOBIISHI_CHALLENGE_PACKS));
 * ```
 */
export const TOBIISHI_CHALLENGE_PACKS: Readonly<Record<Shape, ChallengePack>> = {
  english: {
    title: { en: "Crossroads", ja: "交差点", fr: "Carrefour" },
    shape: "english",
    tags: tagsForBoard("english"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 3, 3),
      goal("north", "North crossing", "北の交差点", "Croisement nord", 3, 2),
      goal("west", "West crossing", "西の交差点", "Croisement ouest", 2, 3),
    ],
  },
  triangle: {
    title: { en: "Three Peaks", ja: "三つの峰", fr: "Trois sommets" },
    shape: "triangle",
    tags: tagsForBoard("triangle"),
    goals: [
      goal("middle", "Middle row", "中央の段", "Rangée du milieu", 2, 2),
      goal("west", "West slope", "西の斜面", "Pente ouest", 1, 2),
      goal("east", "East slope", "東の斜面", "Pente est", 2, 3),
    ],
  },
  european: {
    title: { en: "European Crossings", ja: "ヨーロッパの交差点", fr: "Croisements européens" },
    shape: "european",
    tags: tagsForBoard("european"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 3, 3),
      goal("north", "North crossing", "北の交差点", "Croisement nord", 3, 2),
      goal("west", "West crossing", "西の交差点", "Croisement ouest", 2, 3),
    ],
  },
  diamond: {
    title: { en: "Diamond Routes", ja: "ひし形の道", fr: "Routes du losange" },
    shape: "diamond",
    tags: tagsForBoard("diamond"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 3, 3),
      goal("north", "North path", "北の道", "Chemin nord", 3, 2),
      goal("west", "West path", "西の道", "Chemin ouest", 2, 3),
    ],
  },
  heart: {
    title: { en: "Heart Steps", ja: "ハートの道", fr: "Sentiers du cœur" },
    shape: "heart",
    tags: tagsForBoard("heart"),
    goals: [
      goal("centre", "Heart centre", "ハートの中央", "Centre du cœur", 4, 3),
      goal("north", "North lobe", "北のふくらみ", "Lobe nord", 4, 2),
      goal("west", "West lobe", "西のふくらみ", "Lobe ouest", 3, 3),
    ],
  },
  star: {
    title: { en: "Star Points", ja: "星の先", fr: "Pointes de l'étoile" },
    shape: "star",
    tags: tagsForBoard("star"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 5, 4),
      goal("north", "North arm", "北の腕", "Bras nord", 5, 5),
      goal("south", "South arm", "南の腕", "Bras sud", 5, 3),
    ],
  },
  hexagon: {
    title: { en: "Hexagon Paths", ja: "六角形の道", fr: "Chemins hexagonaux" },
    shape: "hexagon",
    tags: tagsForBoard("hexagon"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 3, 3),
      goal("north", "North path", "北の道", "Chemin nord", 3, 2),
      goal("west", "West path", "西の道", "Chemin ouest", 2, 3),
    ],
  },
  wide: {
    title: { en: "Long Table", ja: "長いテーブル", fr: "Longue table" },
    shape: "wide",
    tags: tagsForBoard("wide"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 4, 2),
      goal("north", "North lane", "北の列", "Allée nord", 4, 1),
      goal("west", "West lane", "西の列", "Allée ouest", 3, 2),
    ],
  },
  tall: {
    title: { en: "Narrow Garden", ja: "細長い庭", fr: "Jardin étroit" },
    shape: "tall",
    tags: tagsForBoard("tall"),
    goals: [
      goal("centre", "Centre", "中央", "Centre", 2, 4),
      goal("north", "North lane", "北の列", "Allée nord", 2, 3),
      goal("west", "West lane", "西の列", "Allée ouest", 1, 4),
    ],
  },
};

/** Creates one fixed-goal puzzle with a complete, replayable legal answer.
 *
 * @param packKey - A supported native board/pack key.
 * @param goalId - One of this pack’s named goal identifiers.
 * @param difficulty - The requested easy, medium or hard witness-length category.
 * @returns Creates one fixed-goal puzzle with a complete, replayable legal answer.
 * @example
 * ```ts
 * import { generateTobiishiChallenge } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(generateTobiishiChallenge("english","centre","easy").answer.length);
 * ```
 */
export function generateTobiishiChallenge(
  packKey: Shape,
  goalId: string,
  difficulty: ChallengeDifficulty,
): GoalChallenge {
  const pack = Object.hasOwn(TOBIISHI_CHALLENGE_PACKS, packKey) ? TOBIISHI_CHALLENGE_PACKS[packKey] : undefined;
  const goalHole = pack?.goals.find((item) => item.id === goalId);
  if (!pack || !goalHole || !Object.hasOwn(DIFFICULTY_JUMPS, difficulty)) {
    throw new RangeError("Unknown Tobiishi challenge");
  }
  const board = boardOf(pack.shape);
  if (!board.cells.some((cell) => cell.x === goalHole.x && cell.y === goalHole.y)) {
    throw new RangeError("The challenge goal is not a hole on its board");
  }
  const jumps = DIFFICULTY_JUMPS[difficulty];
  const seed = `tobiishi-pack:${packKey}:${goalId}:${difficulty}`;
  const challenge = challengeOf(pack.shape, seed, jumps, goalHole);
  if (challenge.answer.length !== jumps) {
    throw new Error("This challenge did not reach its intended length");
  }
  return Object.freeze({
    ...challenge,
    pack: packKey,
    packTitle: pack.title.en,
    difficulty,
    goal: goalHole,
    tags: tagsForChallenge(pack, goalHole, difficulty),
  });
}
