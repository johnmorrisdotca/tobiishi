import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { MATERIALS } from "./dist/draw.js";
import { TOBIISHI_EMBED_OPTION_KEYS, TobiishiGame } from "./dist/element.js";
import { SHAPES, VERSION } from "./dist/index.js";
import "./dist/element-define.js";
import { BUILDER_CREDITS, FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a peg-solitaire board, seed and look, preview it and copy the embed code.",
    name: "Tobiishi means stepping stones in Japanese.",
    nameLink: "About the name",
    foot: "The setup is in the link. No play or personal data is stored.",
    toGallery: "The peg-solitaire boards",
    makerGame: "A peg-solitaire game",
    makerGameSays: "Jump pegs on classic or seeded shaped boards.",
    copyLink: "Copy a link to this puzzle",
    badJumps: "Choose a whole challenge length from 1 to 100.",
    badSeed: "Use a seed of at most 200 characters, without control characters.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "盤、シード、見た目を選んで、埋め込みコードをコピーできます。",
    name: "「飛び石」は、間を空けて並べた石のことです。",
    nameLink: "名前について",
    foot: "設定はリンクに入ります。プレイや個人情報は保存しません。",
    toGallery: "ペグ・ソリティアの盤",
    makerGame: "ペグ・ソリティア",
    makerGameSays: "昔ながらの盤や、シードで作るさまざまな形の盤で石を飛び越えます。",
    copyLink: "このパズルへのリンクをコピー",
    badJumps: "チャレンジの長さは1〜100の整数で指定してください。",
    badSeed: "シードは200文字以内で、制御文字を含めずに指定してください。",
  },
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "game",
  names: {
    game: id,
    ...({
      shape: "shape",
      seed: "seed",
      material: "material",
      view: "view",
      lang: "language",
      controls: "justBoard",
      "challenge-jumps": "challengeJumps",
    }[id]
      ? {
          mount: {
            shape: "shape",
            seed: "seed",
            material: "material",
            view: "view",
            lang: "language",
            controls: "justBoard",
            "challenge-jumps": "challengeJumps",
          }[id],
        }
      : {}),
  },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const shapeNames = {
  en: {
    english: "English cross",
    triangle: "Triangle",
    european: "European board",
    diamond: "Diamond",
    heart: "Heart",
    star: "Star",
    hexagon: "Hexagon",
    wide: "Wide",
    tall: "Tall",
  },
  ja: {
    english: "イギリス盤",
    triangle: "三角盤",
    european: "ヨーロッパ盤",
    diamond: "ひし形盤",
    heart: "ハート盤",
    star: "星形盤",
    hexagon: "六角盤",
    wide: "横長盤",
    tall: "縦長盤",
  },
};
const options = [
  row(
    "shape",
    "choice",
    ["Board shape", "A classic or shaped board."],
    ["盤の形", "昔ながらの盤や、さまざまな形の盤を選びます。"],
    { default: "english", choices: SHAPES, control: "select", choiceLabels: shapeNames },
  ),
  row(
    "seed",
    "text",
    ["Challenge seed", "Shapes and new challenges use this seed; the classic starts stay classic."],
    ["チャレンジのシード", "形の違う盤と新しい問題に使います。昔ながらの盤の初期配置は変わりません。"],
    { default: "tobiishi" },
  ),
  row(
    "challenge-jumps",
    "number",
    ["Challenge length", "An explicit length starts a seeded challenge; capped to the board's holes."],
    ["チャレンジの長さ", "指定すると、シードから作った問題で始めます。盤の穴の数が上限です。"],
    { range: { min: 1, max: 100, step: 1 } },
  ),
  row("material", "choice", ["Material", "Stone, wood or glass."], ["素材", "石、木、ガラスを選びます。"], {
    default: "stone",
    choices: MATERIALS,
    choiceLabels: { ja: { stone: "石", wood: "木", glass: "ガラス" } },
  }),
  row(
    "view",
    "choice",
    ["Board view", "Flat, or a solid board you can turn."],
    ["盤の見え方", "平らな盤か、回して見られる立体の盤を選びます。"],
    {
      default: "flat",
      choices: ["flat", "3d"],
      choiceLabels: { en: { flat: "Flat", "3d": "3D" }, ja: { flat: "平面", "3d": "立体" } },
    },
  ),
  row(
    "controls",
    "boolean",
    ["Controls", "Show the game's settings and action buttons."],
    ["操作ボタン", "ゲームの設定と操作ボタンを表示します。"],
    { default: true },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
    choiceLabels: { ja: { small: "小", medium: "中", large: "大" } },
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent. The embed page requires whole pixels."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。埋め込みページでは整数で指定してください。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    {
      default: "auto",
      choices: ["auto", "light", "dark"],
      choiceLabels: { ja: { auto: "自動", light: "明るい", dark: "暗い" } },
    },
  ),
  row(
    "lang",
    "choice",
    ["Language", "Controls and spoken holes."],
    ["読み上げる言語", "操作ボタンと穴の読み上げに使います。"],
    { choices: ["en", "ja", "fr"], choiceLabels: { ja: { en: "英語", ja: "日本語", fr: "フランス語" } } },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label. The embed page accepts up to 200 characters."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。埋め込みページでは200文字までです。"],
  ),
];
const leftOut = {
  "game.language": "Compatible alias for lang.",
  "game.just-board": "Compatible alias for controls=false.",
  "mount.game": "Trusted structured games belong to host options.",
  "mount.challenge": "Custom witnesses belong to host options.",
  "mount.theme": "Custom palette values belong to options; the theme attribute selects auto/light/dark.",
  "mount.settingsHost": "An external settings element belongs to host options.",
  "mount.onChange": "The original persistence callback belongs to options; native events carry the game.",
  "mount.camera": "Where the 3D view looks from at the start belongs to host options; dragging changes it.",
  "mount.onView": "A callback for the view, for host options.",
};
let mounted;
const page = globalThis.familyLanguage({
  id: "tobiishi",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
function problem(settings) {
  const seed = String(settings.seed ?? "tobiishi");
  if (seed.length > 200 || [...seed].some((char) => char.charCodeAt(0) < 32)) return "badSeed";
  const jumps = settings["challenge-jumps"];
  return jumps === undefined || (Number.isInteger(Number(jumps)) && Number(jumps) >= 1 && Number(jumps) <= 100)
    ? null
    : "badJumps";
}
const panel = document.getElementById("bld-embed");
const copy = panel.shadowRoot.querySelector("[part=copy]");
// A click can finish a pending edit and disable Copy before the panel writes to the clipboard.
copy.addEventListener(
  "click",
  (event) => {
    if (copy.disabled) event.stopImmediatePropagation();
  },
  true,
);
const builder = familyEmbedBuilder({
  id: "tobiishi",
  packageName: "@johnmorrisdotca/tobiishi",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/tobiishi/",
  title: "Tobiishi · peg solitaire",
  titleJa: "飛び石の埋め込み",
  credits: ({ lang }) => [{ text: BUILDER_CREDITS[lang], href: BUILDER_CREDITS.href }],
  options,
  leftOut,
  groups: { game: { en: "The peg puzzle", ja: "パズルの設定" } },
  makers: {
    game: {
      names: "game",
      element: "game",
      tag: "tobiishi-game",
      embed: "embed/",
      required: ["shape", "seed", "size"],
      description: "makerGameSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) =>
        Math.max(
          heights[key(settings)] ?? 0,
          (Number(settings.width) || { small: 320, medium: 480, large: 640 }[settings.size ?? "medium"]) * 1.9 +
            (settings.controls === false ? 100 : 420),
        ),
    },
  },
  code: ({ maker, format, settings }) => {
    copy.disabled = problem(settings) !== null;
    if (copy.disabled) {
      panel.openHref = "";
      return null;
    }
    const frame = { ...settings, lang: settings.lang ?? page.lang };
    const canOpen =
      (settings.width === undefined || Number.isInteger(settings.width)) && (settings.label?.length ?? 0) <= 200;
    panel.openHref = canOpen ? builder.embedAddress(options, frame, maker) : "";
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, frame);
    return undefined;
  },
});
builder.validateCoverage({ game: TobiishiGame.observedAttributes, mount: TOBIISHI_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { game: { shape: "english", seed: "tobiishi", size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    if (problem(settings) !== null) {
      note.textContent = say(problem(settings));
      return {
        destroy() {
          // An invalid preview never mounts a player.
        },
      };
    }
    const game = globalThis.document.createElement("tobiishi-game");
    for (const [name, value] of attrs) game.setAttribute(name, value);
    const measure = () => {
      heights[key(settings)] = Math.ceil(game.getBoundingClientRect().height) + 220;
      mounted?.refreshCode();
    };
    game.addEventListener("tobiishi-load", measure);
    stage.append(game);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(game);
    return {
      destroy() {
        observer.disconnect();
        game.remove();
      },
    };
  },
});

function docsLink() {
  panel.docsHref = page.lang === "ja" ? "docs/ja/guides/embed-and-mount.html" : "docs/guides/embed-and-mount.html";
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink();
