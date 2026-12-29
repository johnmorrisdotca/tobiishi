import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const status = (page) => page.locator("#game").getByRole("status");

async function shortChallenge(page) {
  await page.goto("/?view=3d");
  await expect(page.locator('#game svg[data-view="3d"]')).toBeVisible();
  await page.locator("#challenge-pack").selectOption("wide");
  await page.locator("#challenge-difficulty").selectOption("easy");
  await page.locator("#goal-hole").selectOption("north");
  await page.getByRole("button", { name: "Play this challenge", exact: true }).click();
  return page.evaluate(async () => {
    const api = await import("/dist/index.js");
    return api.generateTobiishiChallenge("wide", "north", "easy").answer;
  });
}

test("a short challenge is played to the end on the 3D board", async ({ page, hasTouch }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const answer = await shortChallenge(page);
  const press = (cell) => {
    const hole = page.locator(`#game .cell[data-cell="${cell}"]`);
    return hasTouch ? hole.tap() : hole.click();
  };
  const positions = () =>
    page.locator("#game").evaluate((game) => {
      const board = game.querySelector(".board");
      const tray = game.querySelector(".tray");
      return [board.offsetTop, board.offsetHeight, tray.offsetTop];
    });
  for (const jump of answer.slice(0, -1)) {
    await press(jump.from);
    await press(jump.to);
  }
  const last = answer.at(-1);
  await press(last.from);
  const before = await positions();
  await press(last.to);
  await expect(status(page)).toContainText("Solved");
  expect(await positions()).toEqual(before);
  await expect(page.locator("#game .tray")).toContainText(`${answer.length} jumps · without help`);
  for (const name of ["Play again", "New challenge", "Undo"])
    await expect(page.locator("#game").getByRole("button", { name, exact: true })).toHaveCount(1);
  await page.locator("#game").getByRole("button", { name: "Play again", exact: true }).click();
  await expect(status(page)).not.toContainText("Solved");
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("the board turns while the game plays itself out", async ({ page }) => {
  await page.goto("/?view=3d");
  const board = page.locator("#game .board");
  await expect(board.locator('svg[data-view="3d"]')).toBeVisible();
  const hole = page.locator('#game .cell[data-cell="0"]');
  const before = await hole.getAttribute("style");
  await page.locator('#game [data-action="playout"]').click();
  await page.locator('#game [data-action="speed-2"]').click();
  await board.scrollIntoViewIfNeeded();
  const box = await board.boundingBox();
  await page.mouse.move(box.x + 12, box.y + 12);
  await page.mouse.down();
  await page.mouse.move(box.x + 132, box.y + 12, { steps: 6 });
  await page.mouse.up();
  await expect(hole).not.toHaveAttribute("style", before);
  await expect(page.locator('#game [data-action="pause"]')).toBeVisible();
  await expect(status(page)).toContainText("Solved", { timeout: 40000 });
  await expect(page.locator("#game .tray")).toContainText("with help");
});

for (const scheme of ["light", "dark"]) {
  test(`the 3D board passes automated accessibility checks in ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.goto("/?view=3d");
    await expect(page.locator('#game svg[data-view="3d"]')).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).options({ iframes: false }).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, elements: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}

test("with reduced motion a jump is drawn in place at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const [jump] = await shortChallenge(page);
  await page.locator(`#game .cell[data-cell="${jump.from}"]`).click();
  await page.locator(`#game .cell[data-cell="${jump.to}"]`).click();
  const stones = await page.evaluate(
    ({ from, over, to }) => [from, over, to].map((cell) => !!document.querySelector(`#game [data-stone="${cell}"]`)),
    jump,
  );
  expect(stones).toEqual([false, false, true]);
});

test("the board and its buttons are on the first screen, and stay put between flat and 3D", async ({
  page,
  isMobile,
}) => {
  const size = isMobile ? { width: 390, height: 844 } : { width: 1280, height: 860 };
  await page.setViewportSize(size);
  await page.goto("/");
  const boxes = () =>
    page.evaluate(() => {
      const board = document.querySelector("#game .board");
      const buttons = [...document.querySelectorAll("#game .tray button")].map((b) => b.getBoundingClientRect());
      return {
        board: [board.offsetTop, board.offsetHeight],
        top: Math.min(...buttons.map((b) => b.top)),
        bottom: Math.max(...buttons.map((b) => b.bottom)),
      };
    });
  await expect(page.locator("#game .tray button").first()).toBeVisible();
  const flat = await boxes();
  expect(flat.bottom).toBeLessThanOrEqual(size.height);
  await page.locator('#view-choice [data-value="3d"]').click();
  await expect(page.locator('#game svg[data-view="3d"]')).toBeVisible();
  expect(await boxes()).toEqual(flat);
  await page.locator('#game [data-action="playout"]').click();
  await expect(page.locator('#game [data-action="pause"]')).toBeVisible();
  expect((await boxes()).top).toBe(flat.top);
});

test("with reduced motion the board is not offered to turn by itself", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?view=3d");
  await expect(page.locator('#turn [data-b="fit"]')).toBeVisible();
  await expect(page.locator('#turn [data-b="play"]')).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator('#turn [data-b="play"]')).toBeVisible();
});
