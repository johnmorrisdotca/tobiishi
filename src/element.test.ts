// @vitest-environment happy-dom
import { afterEach, expect, test, vi } from "vitest";
import { defineTobiishi, TobiishiGame } from "./element-define.js";
import { classicEnglish, gameFromCode, jumpAt } from "./index.js";

afterEach(() => {
  document.body.replaceChildren();
  document.documentElement.lang = "";
});

test("a host can supply a saved game before connection and retain it through presentation changes", () => {
  const tag = "tobiishi-saved-test";
  defineTobiishi(tag);
  defineTobiishi(tag);
  const element = document.createElement(tag) as TobiishiGame;
  const { game, answer } = classicEnglish();
  const move = answer[0]!;
  const saved = jumpAt(game, move.from, move.to);
  const loaded = vi.fn<(event: CustomEvent) => void>();
  element.addEventListener("tobiishi-load", loaded as EventListener);
  element.setGame(saved);
  element.style.width = "80%";
  element.setAttribute("aria-label", "Article puzzle");
  element.label = "Saved puzzle";
  element.size = "small";
  document.body.append(element);
  const player = element.player;

  expect(element).toBeInstanceOf(TobiishiGame);
  expect(loaded).toHaveBeenCalledOnce();
  const { detail, bubbles, composed } = loaded.mock.calls[0]![0];
  expect(bubbles && composed).toBe(true);
  expect(detail.game).toEqual(saved);
  expect(gameFromCode(detail.code)).toEqual(saved);
  expect(element.style.width).toBe("320px");
  expect(element.getAttribute("aria-label")).toBe("Saved puzzle");

  element.size = null;
  element.label = null;
  element.theme = "dark";
  element.lang = "ja";
  expect(element.style.width).toBe("80%");
  expect(element.getAttribute("aria-label")).toBe("Article puzzle");
  expect(element.getAttribute("role")).toBeNull();
  expect(element.querySelector("h2")?.textContent).toBe("ペグ・ソリティア");
  expect(element.player).toBe(player);
  expect(element.getGame()).toBe(saved);
  expect(loaded).toHaveBeenCalledOnce();
  element.remove();
  expect(element.player).toBeNull();
});

test("an invalid challenge reports a localized error and recovers when corrected", () => {
  const element = document.createElement("tobiishi-game") as TobiishiGame;
  const failed = vi.fn();
  const loaded = vi.fn();
  element.addEventListener("tobiishi-error", failed);
  element.addEventListener("tobiishi-load", loaded);
  element.language = "ja";
  element.shape = "triangle";
  element.seed = "festival";
  element.challengeJumps = 0;
  document.body.append(element);

  const message = "チャレンジの長さは1〜100の整数で指定してください。";
  expect(element.querySelector('[role="status"]')?.textContent).toBe(message);
  expect(element.getGame()).toBeNull();
  expect(failed).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail: { message } }));
  expect(loaded).not.toHaveBeenCalled();

  element.challengeJumps = 3;
  expect(element.getGame()?.start.filter(Boolean)).toHaveLength(4);
  expect(element.querySelector("svg")).not.toBeNull();
  expect(loaded).toHaveBeenCalledOnce();
});
