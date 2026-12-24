// Builds the demo for GitHub Pages into ./site: the pages of demo/ with the family's header and footer and the page
// frame, the family's stylesheet, Tobiishi's own, the page's script and the compiled library beside it.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "tobiishi";
const ALT =
  "Tobiishi: three peg solitaire boards drawn as SVG, the English cross in stone, a hexagon in wood and a heart in glass.";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='68' font-size='34' text-anchor='middle' fill='%23f3efe4'%3E飛び石%3C/text%3E%3C/svg%3E";

const HEADER = {
  en: {
    name: "Tobiishi 飛び石",
    what: "Peg solitaire",
    description: "Jump a stone over its neighbour, on nine boards.",
  },
  ja: {
    name: "飛び石 Tobiishi",
    what: "ペグ・ソリティア",
    description: "隣の石を飛び越えて遊ぶパズルです。盤は9種類あります。",
  },
};
const BUILDER_HEADER = {
  en: {
    name: "Tobiishi 飛び石",
    what: "Embed builder",
    description: "Choose a board and copy the code for your page.",
  },
  ja: {
    name: "飛び石 Tobiishi",
    what: "埋め込みコードの作成",
    description: "盤を選んで、ページに入れるコードをコピーできます。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Tobiishi draws its own boards and stones (MIT)."],
      ja: ["盤と石は Tobiishi 独自の絵です（MIT）。"],
    },
    { href: "https://github.com/johnmorrisdotca/tobiishi/blob/main/LICENSE" },
  );
const filled = (html, frame) => html.replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frame[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site/demo", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
cpSync("README.md", "site/README.md");
cpSync("LICENSE", "site/LICENSE");
cpSync(familyCssPath(), "site/family.css");

const parts = {
  "<!--family:head-->": familyHead({
    id,
    title: "Tobiishi 飛び石 — Peg solitaire",
    description:
      "Peg solitaire on nine boards, with configurable stones and seeded solvable challenges. Free and open source, in English and Japanese.",
  }),
  "<!-- family:thumbnail -->": thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  "<!-- family:header -->": familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  "<!-- family:unreviewed -->": familyUnreviewed({ id }),
  "<!-- family:footer -->": familyFooter({ id }),
  "<!-- family:script -->": `<script>${FAMILY_SCRIPT}</script>`,
};
let page = readFileSync("demo/index.html", "utf8");
for (const [mark, part] of Object.entries(parts)) {
  if (!page.includes(mark)) throw new Error(`demo/index.html has no ${mark}`);
  page = page.replace(mark, () => part);
}
writeFileSync("site/index.html", filled(page, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Tobiishi", icon: ICON }));

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Tobiishi 飛び石 — Peg solitaire · Embed builder",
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
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  filled(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() },
  ),
);
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);

// The embed page carries the small credit line.
cpSync("demo/embed", "site/embed", { recursive: true });
writeFileSync(
  "site/embed/index.html",
  filled(readFileSync("demo/embed/index.html", "utf8"), {
    credits: pageCreditsHtml(
      { en: ["Boards from the Tobiishi package (MIT)."], ja: ["Tobiishi パッケージの盤です（MIT）。"] },
      { href: "https://johnmorrisdotca.github.io/tobiishi/", embed: true },
    ),
  }),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: {
    contents: ["page-frame", "view-controls"]
      .map((part) => `import "@johnmorrisdotca/kazoku-ui/${part}/define";`)
      .join(""),
    resolveDir: process.cwd(),
  },
  outfile: "site/page-frame.js",
});
// "Put it in your page": Kazoku UI's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/demo/embed-panel.js", allowOverwrite: true });
