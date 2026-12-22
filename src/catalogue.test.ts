import { expect, test } from "vitest";
import {
  boardOf,
  facets,
  findBoards,
  findChallenges,
  gameCode,
  gameFromCode,
  generateTobiishiChallenge,
  SHAPES,
  TAGS,
  TOBIISHI_CHALLENGE_PACKS,
  type TobiishiTagId,
} from "./index.js";
import { TAG_DEFINITIONS, TAG_SEARCH_TERMS } from "./tags.data.js";

test("the vocabulary has unique IDs, translations, readings, search terms and valid parents", () => {
  const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
  expect(byId.size).toBe(TAGS.length);
  expect(TAGS.map(({ id }) => id)).toEqual(TAG_DEFINITIONS.map(({ id }) => id));
  for (const tag of TAG_DEFINITIONS) {
    expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/u);
    expect(tag.reading).toMatch(/^[ぁ-ゖー]+$/u);
    for (const locale of ["en", "ja", "fr"] as const) {
      expect(tag[locale].trim()).not.toBe("");
      expect(tag.search[locale].length).toBeGreaterThan(0);
      expect(tag.search[locale].every((word) => word.trim())).toBe(true);
    }
    const visited = new Set([tag.id]);
    let parent: TobiishiTagId | undefined = "parent" in tag ? tag.parent : undefined;
    while (parent) {
      expect(visited.has(parent)).toBe(false);
      expect(byId.has(parent)).toBe(true);
      visited.add(parent);
      parent = byId.get(parent)?.parent;
    }
  }
});

test("all nine boards and 81 challenges carry sorted, unique tags including their parents", () => {
  const boards = findBoards();
  const challenges = findChallenges();
  const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
  expect(boards.map(({ shape }) => shape)).toEqual(SHAPES);
  expect(challenges).toHaveLength(81);
  expect(new Set(challenges.map(({ id }) => id)).size).toBe(81);
  for (const record of [...boards, ...challenges]) {
    expect(record.tags.length).toBeGreaterThan(0);
    expect(record.tags).toEqual([...new Set(record.tags)].sort());
    expect(Object.isFrozen(record.tags)).toBe(true);
    for (const id of record.tags) {
      const tag = byId.get(id);
      expect(tag).toBeDefined();
      if (tag?.parent) expect(record.tags).toContain(tag.parent);
    }
  }
  for (const board of boards) {
    expect(boardOf(board.shape).tags).toEqual(board.tags);
    expect(boardOf(board.shape).lattice).toBe(board.lattice);
    expect(TOBIISHI_CHALLENGE_PACKS[board.shape].tags).toEqual(board.tags);
  }
  const counts = facets().tags;
  for (const tag of TAGS) expect(counts[tag.id]).toBeGreaterThan(0);
});

test("catalogue records select the same named puzzles as the player", () => {
  const expectedCounts = { easy: 3, medium: 6, hard: 9 };
  for (const record of findChallenges()) {
    const challenge = generateTobiishiChallenge(record.pack, record.goal.id, record.difficulty);
    expect(challenge.goal).toEqual(record.goal);
    expect(challenge.tags).toEqual(record.tags);
    expect(record.tags).toEqual(expect.arrayContaining([...boardOf(record.pack).tags]));
    expect(record.tags).toContain(record.goal.id === "centre" ? "centre-goal" : "off-centre-goal");
    expect(record.tags.includes("short-solve")).toBe(record.difficulty === "easy");
    expect(record.jumps).toBe(expectedCounts[record.difficulty]);
    expect(challenge.answer).toHaveLength(record.jumps);
    expect(challenge.seed).toBe(`tobiishi-pack:${record.id}`);
    expect(gameFromCode(gameCode(challenge.game))).toEqual(challenge.game);
  }
});

test("the planned searches distinguish outlines, centred goals and short answers", () => {
  expect(findBoards({ text: "triangular board" }).map(({ shape }) => shape)).toEqual(["triangle"]);
  expect(findBoards({ text: "triangular-lattice" }).map(({ shape }) => shape)).toEqual(["triangle", "hexagon"]);
  expect(findChallenges({ text: "triangular board" })).toHaveLength(9);
  expect(findChallenges({ text: "centre finish" })).toEqual(findChallenges({ tag: "centre-goal" }));
  expect(findChallenges({ text: "center finish" })).toHaveLength(24);
  expect(findChallenges({ text: "短手数" })).toEqual(findChallenges({ difficulty: "easy" }));
  expect(findChallenges({ text: "短手数" })).toHaveLength(27);
});

test("every tag ID, name, reading and search term finds a record carrying that tag", () => {
  for (const [id, terms] of TAG_SEARCH_TERMS) {
    for (const text of terms) {
      expect(
        findChallenges({ text }).some(({ tags }) => tags.includes(id)),
        `${id}: ${text}`,
      ).toBe(true);
    }
  }
  expect(findBoards({ text: "サンカクバン" })).toEqual(findBoards({ shape: "triangle" }));
  expect(findChallenges({ text: "arrivee au centre" })).toHaveLength(24);
  expect(findChallenges({ text: "réseau triangulaire" })).toHaveLength(18);
  expect(findChallenges({ text: "tantesuu" })).toHaveLength(27);
});

test("exact names and IDs rank first, and tag results start with distinct packs", () => {
  expect(findChallenges({ text: "wide:north:medium" })[0]?.id).toBe("wide:north:medium");
  expect(findChallenges({ text: "北の道" }).map(({ pack }) => pack)).toContain("hexagon");
  expect(findChallenges({ text: "Centre" })).toEqual(findChallenges({ tag: "centre-goal" }));
  expect(findBoards({ text: "cross" }).map(({ shape }) => shape)).toEqual(["english", "european"]);
  const short = findChallenges({ tag: "short-solve" });
  expect(new Set(short.slice(0, 9).map(({ pack }) => pack)).size).toBe(9);
});

test("compound text and tag lists combine with the existing selectors and facet filters", () => {
  expect(findBoards({ text: "triangle", lattice: "square" })).toEqual([]);
  expect(findChallenges({ text: "heart centre finish", difficulty: "hard" }).map(({ id }) => id)).toEqual([
    "heart:centre:hard",
  ]);
  const results = findChallenges({ goal: "centre", difficulty: "easy", tag: ["wide-board", "tall-board"] });
  expect(results.map(({ id }) => id)).toEqual(["wide:centre:easy", "tall:centre:easy"]);
  expect(facets(results).tags).toEqual({
    "centre-goal": 2,
    easy: 2,
    "peg-solitaire": 2,
    "short-solve": 2,
    "square-lattice": 2,
    "tall-board": 1,
    "wide-board": 1,
  });
  expect(facets(findBoards({ tag: "shaped-board" })).tags["peg-solitaire"]).toBe(7);
  expect(findChallenges({ text: "crossroads 3 jumps", pack: "english" })).toHaveLength(3);
});

test("whitespace lists the catalogue and a made-up word matches nothing", () => {
  expect(findBoards({ text: "  " })).toEqual(findBoards());
  expect(findChallenges({ text: "" })).toEqual(findChallenges());
  expect(findBoards({ text: "flarblewick" })).toEqual([]);
  expect(findChallenges({ text: "flarblewick" })).toEqual([]);
  expect(findChallenges({ text: "???" })).toEqual([]);
  expect(facets([])).toEqual({ tags: {} });
});
