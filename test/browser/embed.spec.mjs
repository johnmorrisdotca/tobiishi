import { expect, test } from "@playwright/test";

test("the shared builder covers every option and copies every host format", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  await page.locator('#bld-makers [data-maker="game"]').click();
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
test("native state and player identity survive properties and page language changes", async ({ page }) => {
  await page.goto("/embed/?shape=english&size=small");
  const game = page.locator("tobiishi-game");
  await expect(game.locator("svg")).toBeVisible();
  await game.evaluate(async (element) => {
    const { legalJumps, jumpAt } = await import("../dist/index.js");
    const before = element.game;
    const jump = legalJumps(before)[0];
    element.setGame(jumpAt(before, jump.from, jump.to));
    globalThis.beforePlayer = element.player;
    globalThis.beforeGame = element.game;
    element.material = "wood";
    element.theme = "dark";
    document.documentElement.lang = "ja";
  });
  await expect(game.locator("h2")).toHaveText("ペグ・ソリティア");
  const result = await game.evaluate((element) => ({
    player: element.player === globalThis.beforePlayer,
    game: element.game === globalThis.beforeGame,
    pegs: element.game.pegs.filter(Boolean).length,
    set: typeof element.player.set,
  }));
  expect(result).toEqual({ player: true, game: true, pegs: 31, set: "function" });
  await page.emulateMedia({ colorScheme: "dark" });
  await game.evaluate((element) => {
    element.theme = "auto";
  });
  expect(await game.evaluate((element) => element.game === globalThis.beforeGame)).toBe(true);
});
test("an explicit length generates a repeatable witnessed puzzle, and aliases remain", async ({ page }) => {
  await page.goto("/embed/?shape=heart&seed=42&challenge-jumps=4&language=ja&just-board=true&size=small");
  const game = page.locator("tobiishi-game");
  await expect(game.locator("svg")).toBeVisible();
  const before = await game.evaluate((element) => element.game);
  expect(before.pegs.filter(Boolean).length).toBeLessThanOrEqual(5);
  await expect(game.locator("h2")).toHaveCount(0);
  await expect(game).toHaveAttribute("language", "ja");
  await page.reload();
  await expect(game.locator("svg")).toBeVisible();
  expect(await game.evaluate((element) => element.game)).toEqual(before);
  await game.evaluate((element) => {
    element.controls = true;
  });
  await expect(game.locator("h2")).toBeVisible();
  await game.evaluate((element) => {
    element.justBoard = false;
    element.controls = null;
  });
  await expect(game.locator("h2")).toBeVisible();
});
test("custom tags emit the original game shape across shadow roots", async ({ page }) => {
  await page.goto("/embed/");
  await expect(page.locator("svg")).toBeVisible();
  const result = await page.evaluate(async () => {
    const { defineGame, defineTobiishi } = await import("../dist/element.js");
    const { legalJumps, jumpAt } = await import("../dist/index.js");
    defineGame("article-pegs");
    defineTobiishi("article-pegs");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const game = document.createElement("article-pegs");
    game.size = "small";
    shadow.append(game);
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "tobiishi-change",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    const jump = legalJumps(game.game)[0];
    game.setGame(jumpAt(game.game, jump.from, jump.to));
    return { event: await heard, style: shadow.querySelector("style[data-tobiishi-embed-style]") !== null };
  });
  expect(result.event).toMatchObject({
    composed: true,
    bubbles: true,
    detail: { history: [{ from: expect.any(Number), to: expect.any(Number), over: expect.any(Number) }] },
  });
  expect(result.event.detail.game).toBeUndefined();
  expect(result.style).toBe(true);
});
test("copied iframe forwards JSON detail and fits later taller board choices", async ({ page, baseURL }) => {
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())
    .replaceAll("https://johnmorrisdotca.github.io/tobiishi/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  await page.route(`${baseURL}/article.html`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("/article.html");
  await expect(page.frameLocator("iframe").locator("svg")).toBeVisible();
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "tobiishi-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().includes("/embed/"));
  await frame.locator("tobiishi-game").evaluate((element) => {
    element.shape = "tall";
  });
  await expect(page.frameLocator("iframe").locator("svg")).toBeVisible();
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= innerWidth &&
        localStorage.length === 0,
    ),
  ).toBe(true);
});
test("malformed query fields are ignored and labels are plain text", async ({ page }) => {
  await page.goto(
    "/embed/?shape=bad&challenge-jumps=-1&language=bad&theme=bad&width=Infinity&seed=bad%0Aseed&label=%3Cimg%3E&controls=off",
  );
  const game = page.locator("tobiishi-game");
  await expect(game.locator("svg")).toBeVisible();
  await expect(game).toHaveAttribute("aria-label", "<img>");
  expect(await game.locator("img").count()).toBe(0);
  for (const name of ["shape", "challenge-jumps", "language", "theme", "width", "seed"])
    await expect(game).not.toHaveAttribute(name, /.*/);
  await expect(game.locator("h2")).toHaveCount(0);
});
