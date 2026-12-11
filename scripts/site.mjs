// Builds the demo for GitHub Pages into ./site: the page, written here from the family's shared head, header and
// footer, with the family's stylesheet, Tobiishi's own, the page's script and the compiled library beside it.
// The same page is written to demo/index.html (not tracked) for `pnpm demo`, which serves the repository root.
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { API_CSS, apiPage } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "tobiishi";
const ALT =
  "Tobiishi: three peg solitaire boards drawn as SVG, the English cross in stone, a hexagon in wood and a heart in glass.";
const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='68' font-size='34' text-anchor='middle' fill='%23f3efe4'%3E飛び石%3C/text%3E%3C/svg%3E";
const head = familyHead({
  id,
  title: "Tobiishi 飛び石 — Peg solitaire",
  description:
    "Peg solitaire on nine boards, with configurable stones and seeded solvable challenges. Free and open source, in English and Japanese.",
});
const page = `<!doctype html><html lang="en"><head>${head}${thumbnailHead(JSON.parse(await readFile("package.json", "utf8")), { alt: ALT })}<link rel="icon" href="${icon}"><link rel="stylesheet" href="demo/family.css"><link rel="stylesheet" href="demo/contrast.css"><link rel="stylesheet" href="demo/tobiishi.css"></head><body><main>${familyHeader(
  {
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  },
)}<div class="layout"><aside><h2 data-say="settings"></h2><section class="challenge-pack fam-row" data-help-en="Pick a board pack, how hard it is and the hole the last peg must end in, then play that challenge." data-help-ja="盤のパック、むずかしさ、最後の石を残す穴を選んで、その問題を始めます。"><h3 data-say="challengePacks"></h3><label><span data-say="boardPack"></span><select id="challenge-pack"></select></label><label><span data-say="difficulty"></span><select id="challenge-difficulty"><option value="easy" data-say="easy"></option><option value="medium" data-say="medium"></option><option value="hard" data-say="hard"></option></select></label><label><span data-say="goalHole"></span><select id="goal-hole"></select></label><button class="fam-button" id="play-goal" type="button" data-say="playGoal"></button><p id="challenge-status" aria-live="polite"></p></section><div id="settings"></div><p data-say="instructions"></p></aside><section class="fam-felt game-screen" aria-label="Peg solitaire"><div class="panel-head"><h2 data-say="gameTitle"></h2></div><div id="game"></div></section></div>${familyUnreviewed({ id })}${familyFooter({ id })}</main><script>${FAMILY_SCRIPT}</script><script type="module" src="demo/demo.js"></script></body></html>`;
await writeFile("demo/index.html", page);

await mkdir("site", { recursive: true });
await cp("demo", "site/demo", { recursive: true });
await cp("dist", "site/dist", { recursive: true });
await cp("README.md", "site/README.md");
await cp("LICENSE", "site/LICENSE");
await writeFile("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");

const [familyStyle, contrast] = await Promise.all([
  readFile("demo/family.css", "utf8"),
  readFile("demo/contrast.css", "utf8"),
]);
await writeFile("site/family.css", `${familyStyle}\n${contrast}`);
await writeFile("site/api.css", API_CSS);
await writeFile("site/api.html", apiPage({ id, name: "Tobiishi", icon }));

await writeFile(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Tobiishi 飛び石 — Peg solitaire",
    description: "Choose a peg-solitaire board, seed and look, preview it and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
await writeFile(
  "site/builder.html",
  (await readFile("demo/builder.html", "utf8")).replace(
    /<!-- family:([A-Za-z]+) -->/g,
    (_match, key) => builderParts[key],
  ),
);
await cp("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) await cp(`demo/${file}`, `site/${file}`);
