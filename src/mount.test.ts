// @vitest-environment happy-dom
import { afterEach, expect, test, vi } from "vitest";
import { classicEnglish, gameFromCode, makeBoard, newGame, solve } from "./index.js";
import { mount } from "./play-entry.js";

const board = makeBoard("Three holes", [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 2, y: 0 },
]);

afterEach(() => document.body.replaceChildren());

test("a hint, jump and undo each publish a replayable game", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const game = newGame(board, [true, true, false], 2);
  const onChange = vi.fn();
  const player = mount(host, { game, onChange });
  const cell = (i: number) => host.querySelector<HTMLButtonElement>(`button[data-cell="${i}"]`)!;
  const action = (name: string) => host.querySelector<HTMLButtonElement>(`[data-action="${name}"]`)!;

  expect(action("undo").disabled).toBe(true);
  cell(0).focus();
  cell(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
  expect(document.activeElement).toBe(cell(2));
  expect(cell(2).tabIndex).toBe(0);
  expect(cell(0).tabIndex).toBe(-1);
  cell(0).focus();
  cell(0).click();
  expect(document.activeElement).toBe(cell(0));
  expect(cell(2).classList.contains("legal")).toBe(true);
  cell(0).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  expect(cell(2).classList.contains("legal")).toBe(false);
  expect(onChange).not.toHaveBeenCalled();

  action("hint").click();
  expect(player.getGame().helped).toBe(true);
  expect(cell(0).getAttribute("aria-pressed")).toBe("true");
  cell(2).click();
  expect(host.querySelector('[role="status"]')?.firstElementChild?.textContent).toBe("Solved — one peg remains!");
  // The result stands where the hint and the rest were.
  expect(action("hint")).toBeNull();
  expect(host.querySelectorAll('[data-action="new"]')).toHaveLength(1);
  action("undo").click();
  expect(player.getGame().pegs).toEqual(game.pegs);
  expect(player.getGame().helped).toBe(true);
  action("restart").click();
  expect(player.getGame()).toEqual(game);

  expect(onChange).toHaveBeenCalledTimes(4);
  expect(onChange.mock.calls.map(([, code]) => gameFromCode(code)?.history.length)).toEqual([0, 1, 0, 0]);
  for (const [state, code] of onChange.mock.calls) expect(gameFromCode(code)).toEqual(state);
  player.destroy();
  expect(host.childElementCount).toBe(0);
});

test("an impossible goal leaves the game untouched and a new challenge has a solution", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const game = newGame(board, [true, true, false], 0);
  const onChange = vi.fn();
  const player = mount(host, { game, seed: "three holes", challengeJumps: 1, onChange });

  host.querySelector<HTMLButtonElement>('[data-action="hint"]')!.click();
  expect(host.querySelector('[role="status"]')?.textContent).toContain("This position cannot reach the goal.");
  expect(player.getGame()).toBe(game);
  expect(onChange).not.toHaveBeenCalled();

  host.querySelector<HTMLButtonElement>('[data-action="new"]')!.click();
  expect(onChange).toHaveBeenCalledOnce();
  expect(solve(player.getGame())).toMatchObject({ status: "solved", jumps: [expect.any(Object)] });
});

test("presentation changes keep the current game and unmount clears the external settings", () => {
  const host = document.createElement("div");
  const settingsHost = document.createElement("aside");
  document.body.append(host, settingsHost);
  const onChange = vi.fn();
  const player = mount(host, { settingsHost, onChange });
  const game = classicEnglish().game;

  player.setGame(game);
  player.set({ language: "ja", material: "wood" });
  expect(host.querySelector("h2")?.textContent).toBe("ペグ・ソリティア");
  expect(settingsHost.querySelector<HTMLSelectElement>('[data-action="material"]')?.value).toBe("wood");
  expect(player.getGame()).toBe(game);
  expect(onChange).toHaveBeenCalledOnce();

  player.set({ justBoard: true });
  expect(host.querySelector("h2")).toBeNull();
  expect(host.querySelector(".board")).not.toBeNull();
  expect(settingsHost.childElementCount).toBe(0);
  player.set({ justBoard: false });
  expect(settingsHost.querySelectorAll("select")).toHaveLength(2);
  player.destroy();
  expect(settingsHost.childElementCount).toBe(0);
  expect(host.childElementCount).toBe(0);
});
