// @vitest-environment happy-dom
import { afterEach, expect, test, vi } from "vitest";
import "./element-define.js";
import type { TobiishiGame } from "./element.js";
import { makeBoard, newGame } from "./index.js";
import { mount } from "./play-entry.js";

const board = makeBoard("Three holes", [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 2, y: 0 },
]);
const start = () => newGame(board, [true, true, false], 2);

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

function open(options: Parameters<typeof mount>[1] = {}) {
  const host = document.createElement("div");
  document.body.append(host);
  const player = mount(host, { game: start(), ...options });
  const find = <T extends Element = HTMLButtonElement>(selector: string) => host.querySelector<T>(selector)!;
  const action = (name: string) => find(`[data-action="${name}"]`);
  const cell = (i: number) => find(`button[data-cell="${i}"]`);
  return { host, player, find, action, cell };
}
const solid = (host: Element) => vi.waitFor(() => expect(host.querySelector("svg[data-view='3d']")).not.toBeNull());

test("winning shows the result beside its buttons, and playing again starts over", () => {
  const { host, player, find, action, cell } = open();
  expect(action("playout")).not.toBeNull();
  cell(0).click();
  cell(2).click();
  expect(find(".status").textContent).toContain("Solved");
  expect(find(".tray").textContent).toContain("1 jump · without help");
  expect(host.querySelector(".finish-ring")).not.toBeNull();
  action("again").click();
  expect(player.getGame().history).toHaveLength(0);
  expect(host.querySelector(".finish-ring")).toBeNull();
  cell(0).click();
  cell(2).click();
  action("new").click();
  expect(action("playout")).not.toBeNull();
});

test("a stuck game counts the pegs left and offers undo and restart", () => {
  const stuck = makeBoard("Four", [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 3, y: 0 },
  ]);
  const { player, find, action, cell } = open({ game: newGame(stuck, [true, true, false, false]), language: "ja" });
  cell(0).click();
  cell(2).click();
  expect(find(".tray").textContent).toContain("手助けなし");
  player.setGame(newGame(stuck, [true, false, false, true]));
  expect(find(".tray").textContent).toContain("石が2個残りました");
  expect(action("undo").disabled).toBe(true);
  action("restart").click();
});

test("play it out from the player, and a tap takes the game back", () => {
  vi.useFakeTimers();
  const { player, action, cell, find } = open();
  action("playout").click();
  vi.advanceTimersByTime(0);
  expect(action("pause")).not.toBeNull();
  cell(1).click();
  expect(action("playout")).not.toBeNull();
  expect(player.getGame().history).toHaveLength(0);
  action("playout").click();
  vi.runAllTimers();
  expect(find(".tray").textContent).toContain("with help");
});

test("replacing the game when help is marked stops playback", () => {
  vi.useFakeTimers();
  const next = start();
  const { player, action } = open({
    game: undefined,
    onChange: (game) => {
      if (game.helped) player.setGame(next);
    },
  });
  action("playout").click();
  expect(player.getGame()).toBe(next);
  expect(action("playout")).not.toBeNull();
  expect(action("pause")).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});

test("starting playback with no moves yet focuses Pause", () => {
  vi.useFakeTimers();
  const { action } = open({ game: undefined });
  action("playout").focus();
  action("playout").click();
  expect(action("step-back").disabled).toBe(true);
  expect(document.activeElement).toBe(action("pause"));
});

test("the initial camera reports the view drawn when the 3D board loads", async () => {
  const { host, player } = open({ view: "3d", camera: { yaw: 180, tilt: 90 } });
  await solid(host);
  expect(player.getCamera()).toEqual({ yaw: -180, tilt: 60, zoom: 1, panX: 0, panY: 0 });
});

test("the 3D view draws, plays the same, moves focus by the screen and turns", async () => {
  const onView = vi.fn();
  const { host, player, find, cell } = open({ view: "3d", onView });
  await solid(host);
  expect(find(".board").dataset.view).toBe("3d");
  cell(0).focus();
  cell(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  expect(document.activeElement).toBe(cell(1));
  // Turned half way round, the same key goes the other way along the row.
  player.set({ camera: { yaw: 180 } });
  cell(1).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  expect(document.activeElement).toBe(cell(0));
  expect(player.getCamera().yaw).toBe(-180);
  cell(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", shiftKey: true, bubbles: true }));
  expect(onView).toHaveBeenLastCalledWith(expect.objectContaining({ yaw: -165 }));
  cell(0).click();
  cell(2).click();
  expect(player.getGame().history).toHaveLength(1);
  player.set({ view: "flat" });
  expect(host.querySelector("svg[data-view='3d']")).toBeNull();
  expect(cell(0).style.zIndex).toBe("");
});

test("a drag turns the board and is not a tap", async () => {
  const onView = vi.fn();
  const { host, player, find, cell } = open({ view: "3d", onView });
  await solid(host);
  const pointer = (type: string, x: number, y: number, pointerType = "mouse") =>
    cell(0).dispatchEvent(
      new PointerEvent(type, { bubbles: true, button: 0, pointerId: 1, clientX: x, clientY: y, pointerType }),
    );
  pointer("pointerdown", 10, 10);
  pointer("pointermove", 12, 11);
  expect(onView).not.toHaveBeenCalled();
  pointer("pointermove", 110, -20);
  expect(find(".board").dataset.dragging).toBe("true");
  pointer("pointerup", 110, -20);
  cell(0).click();
  expect(cell(0).getAttribute("aria-pressed")).toBe("false");
  expect(player.getCamera().yaw).toBeGreaterThan(0);
  expect(player.getCamera().tilt).toBeGreaterThan(35);
  // A finger moving down the page scrolls it.
  onView.mockClear();
  pointer("pointerdown", 10, 10, "touch");
  pointer("pointermove", 12, 90, "touch");
  pointer("pointercancel", 12, 90, "touch");
  expect(onView).not.toHaveBeenCalled();
});

test("only the two stones of a jump are redrawn while one is in the air, and a zoomed board is clipped", async () => {
  const { host, player, find, cell } = open({ view: "3d" });
  await solid(host);
  player.set({ camera: { zoom: 1.5 } });
  await vi.waitFor(() => expect(find(".board").hasAttribute("data-zoomed")).toBe(true));
  cell(0).click();
  cell(2).click();
  const hole = find<SVGElement>("svg ellipse");
  const flying = () => find<SVGElement>('[data-stone="0"] circle').getAttribute("cx");
  const from = flying();
  await vi.waitFor(() => expect(flying()).not.toBe(from));
  expect(hole.isConnected).toBe(true);
  await vi.waitFor(() => expect(host.querySelector('[data-stone="1"]')).toBeNull(), { timeout: 2000 });
  expect(player.getGame().history).toHaveLength(1);
});

test("the element takes view=3d and goes back to flat", async () => {
  const element = document.createElement("tobiishi-game") as TobiishiGame;
  element.setAttribute("view", "3d");
  document.body.append(element);
  await solid(element);
  expect(element.view).toBe("3d");
  element.view = "flat";
  expect(element.querySelector("svg[data-view='3d']")).toBeNull();
});

test("camera options turn a connected element and a language change keeps the player's turn", async () => {
  const element = document.createElement("tobiishi-game") as TobiishiGame;
  element.options = { view: "3d" };
  document.body.append(element);
  await solid(element);
  const player = element.player!;
  const hole = element.querySelector<HTMLButtonElement>('[data-cell="0"]')!;
  const before = hole.style.left;
  element.options = { view: "3d", camera: { yaw: 90 } };
  expect(element.player).toBe(player);
  expect(player.getCamera().yaw).toBe(90);
  await vi.waitFor(() => expect(hole.style.left).not.toBe(before));
  hole.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", shiftKey: true, bubbles: true }));
  element.language = "fr";
  expect(player.getCamera().yaw).toBe(105);
});

test("the messages under the buttons are said once, by the status line alone", () => {
  const stuck = makeBoard("Four", [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 3, y: 0 },
  ]);
  const { host, player, find } = open({ game: newGame(stuck, [true, false, false, true]) });
  const live = host.querySelectorAll("[role='status'], [aria-live]");
  expect(live).toHaveLength(1);
  const status = live[0]!;
  expect(status.getAttribute("aria-live")).toBe("polite");
  expect(status.textContent!.split("2 pegs left.")).toHaveLength(2);
  expect(find(".tray p").getAttribute("aria-hidden")).toBe("true");
  const nodes = [...status.querySelectorAll("span")].map((span) => span.firstChild);
  player.set({ material: "wood" });
  expect([...status.querySelectorAll("span")].map((span) => span.firstChild)).toEqual(nodes);
});

test("searching and an unreachable goal are both said by the status line", () => {
  vi.useFakeTimers();
  const { player, action, find } = open({ game: newGame(board, [true, true, false], 0), language: "fr" });
  action("playout").click();
  expect(find(".status").textContent).toContain("Recherche d'une solution");
  vi.runAllTimers();
  expect(find(".status").textContent).toContain("Impossible d'atteindre le trou d'arrivée");
  expect(player.getGame().history).toHaveLength(0);
});

test("the French speed buttons use a comma", () => {
  vi.useFakeTimers();
  const { action } = open({ language: "fr" });
  action("playout").click();
  vi.advanceTimersByTime(0);
  expect(action("speed-0.5").textContent).toBe("0,5×");
});
