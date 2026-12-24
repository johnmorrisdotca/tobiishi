import { expect, test } from "@playwright/test";
import { snippet, USUAL } from "../../demo/snippets.js";

const speak = async (page, lang) => {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`kazoku-language-picker button[data-v="${lang}"]`).click();
  await page.keyboard.press("Escape");
};

test("Put it in your page follows the choices and the language, and shows the board", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const panel = page.locator("#embed-panel");
  await expect(panel.locator("pre")).toContainText(snippet("html", USUAL).split("\n")[1]);
  await page.getByTestId("embed-shape").getByRole("button", { name: "Tall", exact: true }).click();
  await expect(panel.locator("pre")).toContainText('shape="tall"');
  await expect(page.frameLocator('[data-testid="embed-preview"]').locator(".cell")).toHaveCount(45);
  await speak(page, "ja");
  await expect(page.locator("#embed-title")).toHaveText("自分のページに入れる");
  await expect(panel.locator("pre")).toContainText('lang="ja"');
  await expect(page.locator('header [data-say="pageApi"]')).toHaveText("API");
  expect(errors).toEqual([]);
});

for (const path of ["/", "/builder.html"]) {
  test(`${path} keeps the header and the board where they are in both languages`, async ({ page }) => {
    await page.goto(path);
    const box = () =>
      page.evaluate(() => [
        Math.round(document.querySelector("header").getBoundingClientRect().height),
        Math.round(document.querySelector(".layout, .family-bld-layout").getBoundingClientRect().top),
      ]);
    const english = await box();
    await speak(page, "ja");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(await box()).toEqual(english);
  });
}

test("every page says what it is and where its pictures come from", async ({ page }) => {
  for (const path of ["/", "/builder.html", "/embed/"]) {
    await page.goto(path);
    await expect(page.locator("kazoku-page-credits")).toBeVisible();
  }
});
