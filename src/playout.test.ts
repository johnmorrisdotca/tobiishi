// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  type Challenge,
  challengeOf,
  type Game,
  isGameSolved,
  jumpAt,
  legalJumps,
  makeBoard,
  newGame,
  solve,
  undo,
} from "./index.js";
import { createPlayout, provedRest } from "./playout.js";
import { createSearch } from "./search.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function player(start: Game, challenge: Challenge, hidden = () => false) {
  let game = start;
  const playout = createPlayout({
    game: () => game,
    challenge: () => challenge,
    apply: (next) => {
      game = next;
    },
    changed: () => undefined,
    hidden,
  });
  return { playout, game: () => game };
}
const line = (name: string, pegs: boolean[], target: number) =>
  newGame(
    makeBoard(
      name,
      pegs.map((_, x) => ({ x, y: 0 })),
    ),
    pegs,
    target,
  );

test("from the start it plays the challenge's own answer, and counts as helped", () => {
  const challenge = challengeOf("english", "play", 5);
  const { playout, game } = player(challenge.game, challenge);
  playout.start();
  expect(playout.state()).toBe("playing");
  expect(game().helped).toBe(true);
  vi.runAllTimers();
  expect(playout.state()).toBe("idle");
  expect(game().history).toEqual(challenge.answer);
  expect(isGameSolved(game())).toBe(true);
});

test("off the answer's path it searches, and finishes from where the board is", () => {
  const challenge = challengeOf("triangle", "off", 6);
  const other = { ...challenge, answer: [] };
  expect(provedRest(challenge.game, other)).toBeNull();
  const { playout, game } = player(challenge.game, other);
  playout.start();
  expect(playout.state()).toBe("searching");
  vi.runAllTimers();
  expect(isGameSolved(game())).toBe(true);
});

test("pause, one step on, one step back and speed", () => {
  const challenge = challengeOf("english", "steps", 4);
  const { playout, game } = player(challenge.game, challenge);
  playout.back();
  playout.forward();
  playout.resume();
  playout.pause();
  expect(game().history).toHaveLength(0);
  playout.start();
  playout.back();
  playout.pause();
  playout.forward();
  playout.forward();
  expect(game().history).toHaveLength(2);
  playout.back();
  expect(game().history).toHaveLength(1);
  playout.setSpeed(2);
  expect(playout.speed()).toBe(2);
  playout.resume();
  playout.setSpeed(0.5);
  vi.advanceTimersByTime(700);
  expect(game().history).toHaveLength(1);
  vi.runAllTimers();
  expect(isGameSolved(game())).toBe(true);
});

test("a hidden page pauses the play-out, and stop gives the game back", () => {
  const challenge = challengeOf("english", "hidden", 4);
  const { playout, game } = player(challenge.game, challenge, () => true);
  playout.start();
  vi.runAllTimers();
  expect(playout.state()).toBe("paused");
  playout.stop();
  expect(playout.state()).toBe("idle");
  expect(game().history).toHaveLength(0);
});

test("where the goal cannot be reached it says so and goes back to where it still can", () => {
  // The first seeded challenge with a jump that throws the game away.
  const dead = (game: Game) => legalJumps(game).find((j) => solve(jumpAt(game, j.from, j.to)).status === "impossible");
  const start = Array.from({ length: 50 }, (_, i) => challengeOf("triangle", `fork-${i}`, 5).game).find(dead)!;
  const wrong = dead(start)!;
  const challenge: Challenge = { game: start, answer: [], seed: "fork" };
  const { playout, game } = player(jumpAt(start, wrong.from, wrong.to), challenge);
  playout.start();
  vi.runAllTimers();
  expect(playout.state()).toBe("cannot");
  playout.goBack();
  vi.runAllTimers();
  expect(playout.state()).toBe("idle");
  expect(game().history).toHaveLength(0);
  expect(game().helped).toBe(true);
});

test("it says when no earlier position can be won either", () => {
  const start = line("lost", [true, true, false, false, true], 2);
  const moved = jumpAt(start, 0, 2);
  const { playout, game } = player(moved, { game: start, answer: [], seed: "lost" });
  playout.goBack();
  vi.runAllTimers();
  expect(playout.state()).toBe("no-way-back");
  expect(game()).toBe(moved);
  expect(undo(moved).history).toHaveLength(0);
});

test("a search can be cancelled part way, and nothing moves", () => {
  // Nine independent jumps give more than 400 positions to try.
  const start = line(
    "cancel",
    Array.from({ length: 45 }, (_, i) => i % 5 < 2),
    2,
  );
  const { playout, game } = player(start, { game: start, answer: [], seed: "cancel" });
  playout.start();
  const clock = vi.spyOn(Date, "now").mockReturnValueOnce(0).mockReturnValueOnce(12);
  vi.advanceTimersToNextTimer();
  clock.mockRestore();
  expect(playout.state()).toBe("searching");
  expect(vi.getTimerCount()).toBe(1);
  playout.stop();
  expect(vi.getTimerCount()).toBe(0);
  expect(playout.state()).toBe("idle");
  expect(game()).toBe(start);
});

test("the sliced search agrees with solve, and a spent budget is a limit and never a proof", () => {
  for (const seed of ["a", "b", "c"]) {
    const { game } = challengeOf("triangle", seed, 7);
    const run = createSearch(game, 100000);
    let found = run(1);
    while (!found) found = run(1);
    expect(found).toEqual(solve(game, 100000));
    expect(run(1)).toBe(found);
  }
  const hard = challengeOf("english", "limit", 24).game;
  expect(createSearch(hard, 3)(1000)!.status).toBe("limit");
  const done = line("done", [false, true], 1);
  expect(createSearch(done, 10)(10)!.status).toBe("solved");
  expect(createSearch(line("stuck", [true, false, true], 0), 10)(10)!.status).toBe("impossible");
});
