import type { ChallengeDifficulty, ChallengePack, GoalHole } from "./challenges.js";
import { expandTags, type TobiishiTagId } from "./tags.data.js";

export const DIFFICULTY_JUMPS: Readonly<Record<ChallengeDifficulty, number>> = {
  easy: 3,
  medium: 6,
  hard: 9,
};

export function tagsForChallenge(
  pack: ChallengePack,
  goal: GoalHole,
  difficulty: ChallengeDifficulty,
): readonly TobiishiTagId[] {
  // The curated centre holes have their own ID. The five-row triangle has no exact centre hole.
  return expandTags([...pack.tags, goal.id === "centre" ? "centre-goal" : "off-centre-goal", difficulty]);
}
