import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const views = [
  { name: "demo", path: "/", ready: "#game .board" },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage svg" },
  { name: "embed", path: "/embed/", ready: "tobiishi-game .board" },
  { name: "docs", path: "/docs/", ready: "h1" },
];

test.use({ colorScheme: "light", locale: "en-US", reducedMotion: "reduce" });

for (const { name, path, ready } of views) {
  test(`${name} meets automated accessibility checks`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    // The demo's preview frame is the embed page, checked on its own below: inside the demo its landmarks count twice.
    const { violations } = await new AxeBuilder({ page }).options({ iframes: false }).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, elements: nodes.map(({ target }) => target) }))).toEqual([]);
  });

  test(`${name} matches its screenshot`, async ({ page }, info) => {
    test.skip(
      process.platform !== "linux" || process.arch !== "x64" || info.project.name !== "chromium-desk",
      "Screenshot baselines use desktop Chromium on x64 Linux.",
    );
    await page.setViewportSize({ width: 1280, height: 1000 });
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled", scale: "css" });
  });
}
