import { expect, test } from "@playwright/test";

test("the builder keeps its choices, nine tabs and three actions", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    globalThis.copied = [];
    Object.defineProperty(navigator, "clipboard", { value: { writeText: (text) => globalThis.copied.push(text) } });
  });
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const copy = panel.locator('[part="copy"]');
  const link = panel.getByTestId("bld-link");
  const reset = panel.getByTestId("bld-reset");
  await expect(copy).toHaveText("コードをコピー");
  await expect(link).toHaveText("このパズルへのリンクをコピー");
  await expect(reset).toHaveText("最初からやり直す");
  await expect(panel.locator('[part="note"]')).toContainText("初期値");
  await expect(panel.locator('[part="credit-link"]')).toHaveText("盤と石は Tobiishi 独自の絵です（MIT）。");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/guides/embed-and-mount.html");
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(page.locator("#bld-makers [data-maker]")).toHaveCount(1);
  await expect(page.locator("#bld-groups .family-bld-option")).toHaveCount(11);
  await expect(page.locator("#opt-shape option")).toHaveCount(9);
  await page.locator("#opt-shape").selectOption("heart");
  await expect(page.locator("#bld-stage tobiishi-game")).toHaveAttribute("shape", "heart");
  const unset = page.locator('#opt-lang [data-value=""]');
  await unset.click();
  await expect(unset).toHaveAttribute("aria-pressed", "true");
  const address = "embed/?shape=heart&seed=tobiishi&size=medium&lang=ja";
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", address);
  const formats = [
    ["element", "<tobiishi-game"],
    ["iframe", "<iframe"],
    ["module", "document.createElement"],
    ["react", "React 19"],
    ["vue", "<script setup>"],
    ["svelte", "<script>"],
    ["angular", "@Component"],
    ["html", "<tobiishi-game"],
    ["url", address],
  ];
  await expect(panel.getByRole("tab")).toHaveCount(formats.length);
  const copied = [];
  for (const [format, example] of formats) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(code).toContainText(example);
    if (format === "iframe") await expect(code).toContainText(address.replaceAll("&", "&amp;"));
    await expect(code).toContainText("heart");
    copied.push(await code.textContent());
    await copy.click();
  }
  await link.click();
  await expect(page.getByTestId("bld-copied")).toHaveText("リンクをコピーしました");
  const writes = await page.evaluate(() => globalThis.copied);
  expect(writes).toEqual([...copied, page.url()]);
  const reopened = await page.context().newPage();
  await reopened.goto(writes.at(-1));
  await expect(reopened.locator("#bld-stage tobiishi-game")).toHaveAttribute("shape", "heart");
  await expect(reopened.locator('[data-kind="url"]')).toHaveAttribute("aria-selected", "true");
  await expect(reopened.locator('[part="code"]')).toContainText(address);
  await reopened.close();
  await reset.click();
  await expect(page.locator("#opt-shape")).toHaveValue("english");
  await expect(code).toContainText("shape=english");
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
test("Open requires whole pixels and a label of at most 200 characters", async ({ page }) => {
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const open = panel.locator('[part="open"]');
  const code = panel.locator('[part="code"]');
  const game = page.locator("#bld-stage tobiishi-game");
  await expect(open).toBeVisible();
  await page.locator("#opt-width").fill("250.5");
  await expect(game).toHaveAttribute("width", "250.5");
  await expect(code).toContainText('width="250.5"');
  await expect(open).toBeHidden();
  await expect(panel.locator('[part="copy"]')).toBeEnabled();
  await page.locator("#opt-width").fill("250");
  await expect(open).toHaveAttribute("href", /width=250&/);
  const label = "a".repeat(200);
  await page.locator("#opt-label").fill(label);
  await expect(open).toHaveAttribute("href", new RegExp(`label=${label}$`));
  await page.locator("#opt-label").fill(`${label}b`);
  await expect(game).toHaveAttribute("aria-label", `${label}b`);
  await expect(code).toContainText(`label="${label}b"`);
  await expect(open).toBeHidden();
  await expect(panel.locator('[part="copy"]')).toBeEnabled();
  await page.locator("#opt-label").fill("");
  await expect(open).toHaveAttribute("href", /width=250&/);
});
test("the builder disables Copy and Open when the challenge length is invalid", async ({ page }) => {
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const copy = panel.locator('[part="copy"]');
  const open = panel.locator('[part="open"]');
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/guides/embed-and-mount.html");
  await expect(panel.locator('[part="credit-link"]')).toHaveText("Tobiishi draws its own boards and stones (MIT).");
  const writes = await page.evaluate(() => {
    const values = [];
    Object.defineProperty(navigator, "clipboard", { value: { writeText: (text) => values.push(text) } });
    const length = document.getElementById("opt-challenge-jumps");
    length.value = "2.5";
    length.dispatchEvent(new Event("input"));
    document.getElementById("bld-embed").shadowRoot.querySelector("[part=copy]").click();
    return values;
  });
  expect(writes).toEqual([]);
  await expect(page.getByTestId("bld-note")).toContainText("whole challenge length");
  await expect(copy).toBeDisabled();
  await expect(open).toBeHidden();
  await page.locator("#opt-challenge-jumps").fill("4");
  await expect(copy).toBeEnabled();
  await expect(open).toHaveAttribute("href", /challenge-jumps=4/);
  await expect(panel.locator('[part="code"]')).toContainText('challenge-jumps="4"');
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
  const panel = page.getByTestId("bld-embed");
  await panel.locator('[data-kind="iframe"]').click();
  const code = (await panel.locator('[part="code"]').textContent())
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
