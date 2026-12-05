import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { TOBIISHI_CHALLENGE_PACKS } from "../dist/index.js";
import { STRINGS } from "../dist/play-entry.js";

const places = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("every language has every English line, and the challenge packs are named in each", () => {
  assert.deepEqual(Object.keys(STRINGS), ["en", "ja", "fr"]);
  for (const language of ["ja", "fr"]) {
    assert.deepEqual(Object.keys(STRINGS[language]), Object.keys(STRINGS.en), language);
    for (const key of Object.keys(STRINGS.en)) {
      assert.ok(STRINGS[language][key].trim() !== "", `${language}.${key}`);
      assert.deepEqual(places(STRINGS[language][key]), places(STRINGS.en[key]), `${language}.${key}`);
    }
  }
  for (const pack of Object.values(TOBIISHI_CHALLENGE_PACKS)) {
    assert.deepEqual(Object.keys(pack.title), ["en", "ja", "fr"]);
    for (const goal of pack.goals) assert.deepEqual(Object.keys(goal.names), ["en", "ja", "fr"]);
  }
});

for (const [code, name] of [
  ["ja", "Japanese"],
  ["fr", "French"],
]) {
  test(`docs/strings-${code}.md is the player's words, English beside ${name} (UPDATE_DOCS=1 pnpm test rewrites it)`, () => {
    const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
    const lines = [
      `# Tobiishi's words, in English and ${name}`,
      "",
      "Made from `src/strings.ts` and the challenge packs in `src/challenges.ts`; a test fails if the two differ, so this list is never out of date.",
      "",
      `**The ${name} has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please`,
      "open a *Fix a translation* issue with the string's name.",
      "",
      `| Name | English | ${name} |`,
      "| --- | --- | --- |",
      ...Object.keys(STRINGS.en).map(
        (key) => `| \`${key}\` | ${cell(STRINGS.en[key])} | ${cell(STRINGS[code][key])} |`,
      ),
      "",
      "## Challenge packs and their goals",
      "",
      `| Pack | English | ${name} |`,
      "| --- | --- | --- |",
    ];
    for (const [key, pack] of Object.entries(TOBIISHI_CHALLENGE_PACKS)) {
      lines.push(`| \`${key}\` | ${cell(pack.title.en)} | ${cell(pack.title[code])} |`);
      for (const goal of pack.goals)
        lines.push(`| \`${key}.${goal.id}\` | ${cell(goal.names.en)} | ${cell(goal.names[code])} |`);
    }
    const made = `${lines.join("\n")}\n`;
    const file = new URL(`../docs/strings-${code}.md`, import.meta.url);
    if (process.env.UPDATE_DOCS === "1") writeFileSync(file, made);
    assert.equal(readFileSync(file, "utf8"), made);
  });
}
