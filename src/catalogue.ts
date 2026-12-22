import { latticeForShape } from "./board-tags.js";
import { type Board, type Shape, SHAPES } from "./board.js";
import { DIFFICULTY_JUMPS, tagsForChallenge } from "./challenge-tags.js";
import { type ChallengeDifficulty, type GoalHole, TOBIISHI_CHALLENGE_PACKS } from "./challenges.js";
import { type Language, STRINGS } from "./strings.js";
import { TAG_SEARCH_TERMS, type TobiishiTagId } from "./tags.data.js";

type LocalizedNames = Readonly<Record<Language, string>>;
type Tagged = Readonly<{ tags: readonly TobiishiTagId[] }>;
type TagQuery = Readonly<{ text?: string; tag?: TobiishiTagId | readonly TobiishiTagId[] }>;

/** A built-in board's names, lattice and tags. Use its shape with `boardOf`.
 *
 * @example
 * ```ts
 * import { findBoards } from "@johnmorrisdotca/tobiishi";
 * import type { BoardListing } from "@johnmorrisdotca/tobiishi";
 *
 * const board: BoardListing = findBoards()[0]!;
 * console.log(board.names.en);
 * ```
 */
export type BoardListing = Tagged &
  Readonly<{
    shape: Shape;
    names: LocalizedNames;
    lattice: Board["lattice"];
  }>;

/** A named challenge's catalogue metadata. Its pack, goal and difficulty select the playable puzzle.
 *
 * @example
 * ```ts
 * import { findChallenges, generateTobiishiChallenge } from "@johnmorrisdotca/tobiishi";
 * import type { ChallengeListing } from "@johnmorrisdotca/tobiishi";
 *
 * const match: ChallengeListing = findChallenges({ tag: "centre-goal" })[0]!;
 * console.log(generateTobiishiChallenge(match.pack, match.goal.id, match.difficulty).answer.length);
 * ```
 */
export type ChallengeListing = Tagged &
  Readonly<{
    id: string;
    pack: Shape;
    title: LocalizedNames;
    goal: GoalHole;
    difficulty: ChallengeDifficulty;
    jumps: number;
  }>;

function normalize(text: string): string {
  const folded = text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replace(/[ァ-ヶ]/gu, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60));
  return folded.match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu)?.join(" ") ?? "";
}

const tagTerms = new Map(TAG_SEARCH_TERMS.map(([id, terms]) => [id, terms.map(normalize)]));

function indexRecord<T extends Tagged>(record: T, fields: readonly string[]) {
  const names = fields.map(normalize);
  return {
    record,
    names,
    nameWords: new Set(names.flatMap((field) => field.split(" "))),
    tagWords: new Set(record.tags.flatMap((id) => tagTerms.get(id)!.flatMap((term) => term.split(" ")))),
  };
}

const BOARDS = SHAPES.map((shape) => {
  const key = `shape_${shape}` as const;
  const names = Object.freeze({ en: STRINGS.en[key], ja: STRINGS.ja[key], fr: STRINGS.fr[key] });
  const board = Object.freeze({
    shape,
    names,
    lattice: latticeForShape(shape),
    tags: TOBIISHI_CHALLENGE_PACKS[shape].tags,
  });
  return indexRecord<BoardListing>(board, [shape, ...Object.values(names)]);
});

const difficulties = Object.keys(DIFFICULTY_JUMPS) as ChallengeDifficulty[];
const CHALLENGES = BOARDS.flatMap(({ record: board }) => {
  const pack = TOBIISHI_CHALLENGE_PACKS[board.shape];
  return pack.goals.flatMap((goal, goalIndex) =>
    difficulties.map((difficulty) => {
      const record = Object.freeze({
        id: `${board.shape}:${goal.id}:${difficulty}`,
        pack: board.shape,
        title: pack.title,
        goal,
        difficulty,
        jumps: DIFFICULTY_JUMPS[difficulty],
        tags: tagsForChallenge(pack, goal, difficulty),
      });
      return {
        goalIndex,
        ...indexRecord<ChallengeListing>(record, [
          record.id,
          board.shape,
          goal.id,
          difficulty,
          ...Object.values(pack.title),
          ...Object.values(goal.names),
          ...Object.values(board.names),
        ]),
      };
    }),
  );
  // Within equal text matches, show different packs before another goal or length on the same board.
}).sort((a, b) => a.goalIndex - b.goalIndex || a.record.jumps - b.record.jumps);

function findRecords<T extends Tagged>(entries: readonly ReturnType<typeof indexRecord<T>>[], query: TagQuery): T[] {
  const text = normalize(query.text ?? "");
  if (!text && query.text?.trim()) return [];
  const words = text.split(" ");
  const tags = typeof query.tag === "string" ? [query.tag] : query.tag;
  const exactTags = [...tagTerms].filter(([, terms]) => terms.includes(text)).map(([id]) => id);
  return entries
    .flatMap(({ record, names, nameWords, tagWords }) => {
      if (tags?.length && !tags.some((id) => record.tags.includes(id))) return [];
      if (!text || names.includes(text)) return [{ record, rank: 0 }];
      // A vocabulary phrase names a kind directly. For example, a shaped board
      // on a triangular lattice is only triangular if it has that outline tag.
      if (exactTags.length) return exactTags.some((id) => record.tags.includes(id)) ? [{ record, rank: 2 }] : [];
      if (words.every((word) => nameWords.has(word))) return [{ record, rank: 1 }];
      return words.every((word) => nameWords.has(word) || tagWords.has(word)) ? [{ record, rank: 2 }] : [];
    })
    .sort((a, b) => a.rank - b.rank)
    .map(({ record }) => record);
}

/** Find built-in boards by localized name, shape or tag.
 *
 * @param query - Optional text, shape, lattice and tag filters. A list of tags matches any of its IDs.
 * @returns Matching boards, with exact names and codes first.
 * @example
 * ```ts
 * import { findBoards } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(findBoards({ text: "triangular board" }).map((board) => board.shape));
 * ```
 */
export function findBoards(
  query: TagQuery & Readonly<{ shape?: Shape; lattice?: Board["lattice"] }> = {},
): BoardListing[] {
  return findRecords(
    BOARDS.filter(
      ({ record }) =>
        (!query.shape || record.shape === query.shape) && (!query.lattice || record.lattice === query.lattice),
    ),
    query,
  );
}

/** Find named goal challenges without generating their starting positions.
 *
 * @param query - Optional text, pack, goal, difficulty and tag filters. A list of tags matches any of its IDs.
 * @returns Matching challenge metadata, with exact names and codes first.
 * @example
 * ```ts
 * import { findChallenges } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(findChallenges({ text: "centre finish", difficulty: "easy" }).length);
 * ```
 */
export function findChallenges(
  query: TagQuery & Readonly<{ pack?: Shape; goal?: string; difficulty?: ChallengeDifficulty }> = {},
): ChallengeListing[] {
  return findRecords(
    CHALLENGES.filter(
      ({ record }) =>
        (!query.pack || record.pack === query.pack) &&
        (!query.goal || record.goal.id === query.goal) &&
        (!query.difficulty || record.difficulty === query.difficulty),
    ),
    query,
  );
}

/** Count each record once per tag, including inherited tags.
 *
 * @param records - Boards or challenges to count. Defaults to all named challenges.
 * @returns Counts by tag ID, omitting tags with no matching records.
 * @example
 * ```ts
 * import { facets, findBoards } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(facets(findBoards()).tags["triangular-lattice"]);
 * ```
 */
export function facets(records: readonly Tagged[] = CHALLENGES.map(({ record }) => record)): {
  tags: Partial<Record<TobiishiTagId, number>>;
} {
  const tags: Partial<Record<TobiishiTagId, number>> = {};
  for (const record of records) {
    for (const id of new Set(record.tags)) tags[id] = (tags[id] ?? 0) + 1;
  }
  return { tags };
}
