// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the panel
// and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/tobiishi/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/tobiishi/element/define";
const TITLES = { en: "Tobiishi peg solitaire", ja: "飛び石のペグ・ソリティア" };

/** The frame's width and height at each size, in pixels: room for the tallest board and the buttons under it. */
export const WIDTHS = { small: 320, medium: 480, large: 640 };
export const HEIGHTS = { small: 900, medium: 1100, large: 1400 };

export const USUAL = { shape: "english", material: "stone", size: "medium", lang: "en" };

/** The game's attributes for these choices: the language is written only when it is not English. */
export function gameAttributes({ shape, material, size, lang }) {
  return { shape, material, size, ...(lang === "ja" ? { lang } : {}) };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  return `${base}embed/?${new URLSearchParams(gameAttributes(choices))}`;
}

const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(gameAttributes(choices))
    .map(([name, value]) => `${pad}${name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
<tobiishi-game ${Object.entries(gameAttributes(choices))
  .map(([name, value]) => `${name}="${escaped(value)}"`)
  .join(" ")}></tobiishi-game>`;

const module = (choices) => `import "${DEFINE}";

const game = document.createElement("tobiishi-game");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  game.setAttribute(name, value);
document.querySelector("#board")!.append(game);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Board() {
  return createElement("tobiishi-game", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `import "${DEFINE}";
import { createApp, h } from "vue";

createApp({
  render: () => h("tobiishi-game", {
${object(choices, "    ")}
  }),
}).mount("#board");`;

const iframe = (choices, base) =>
  `<iframe src="${escaped(embedAddress(choices, base))}" title="${TITLES[choices.lang]}" width="${WIDTHS[choices.size]}" height="${HEIGHTS[choices.size]}" style="border:0;max-width:100%" loading="lazy"></iframe>`;

const KINDS = { html, module, react, vue, iframe };

export const snippet = (kind, choices, base) => KINDS[kind](choices, base);
