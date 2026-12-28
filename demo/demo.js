import { boundsOf } from "../dist/draw.js";
import { gameCode, gameFromCode, generateTobiishiChallenge, restart, TOBIISHI_CHALLENGE_PACKS } from "../dist/index.js";
import { mount } from "../dist/play-entry.js";
import { mountPanel } from "./embed-panel.js";

const WORDS = {
  en: {
    pageDocs: "Docs",
    pageApi: "API",
    settings: "Your board",
    gameTitle: "Peg Solitaire",
    instructions: "Jump over a neighbouring peg into an empty hole. Leave one peg at the marked goal.",
    pitch: "Peg solitaire: jump a stone over its neighbour, and leave just one.",
    name: "Tobiishi means stepping stones.",
    nameLink: "The name",
    readme: "Readme",
    foot: "Nine boards · Three stone materials · Keyboard and touch",
    release: "Open source · @johnmorrisdotca/tobiishi",
    boardView: "Board view",
    viewFlat: "Flat",
    viewSolid: "3D",
    challengePacks: "Short goal challenges",
    boardPack: "Board pack",
    difficulty: "Difficulty",
    goalHole: "Target hole",
    playGoal: "Play this challenge",
    easy: "Easy · 3 jumps",
    medium: "Medium · 6 jumps",
    hard: "Hard · 9 jumps",
    challengeStarted: "{pack} · {goal} · {difficulty}. A complete answer is built into the hint.",
    challengeSaved: "Challenge progress is saved on this device.",
    freePlay: "Free play. Choose a board below or start a goal challenge.",
    howGoal: "The goal",
    howGoalText: "Take away every peg but one. In a challenge, the last peg must end in the marked hole.",
    howJump: "A jump",
    howJumpText:
      "Choose a peg, then an empty hole two steps away with a peg between them. Your peg lands there and the peg it jumped over is taken off.",
    howHelp: "Stuck?",
    howHelpText: "Undo takes back a jump, Hint shows the next one, and Play it out finishes the board for you.",
    howEnd: "The end",
    howEndText: "The game is over when no peg can jump. The fewer pegs left, the better.",
    howChallenge: "Short challenges",
    howChallengeText: "Pick a board pack, how hard it is and a target hole. Each one can be solved in 3, 6 or 9 jumps.",
    embedTitle: "Put it in your page",
    embedText: "Choose a board and a look, then copy the code for your page.",
    boardShape: "Board shape",
    material: "Material",
    displaySize: "Size",
    shape_english: "English cross",
    shape_triangle: "Triangle",
    shape_european: "European board",
    shape_diamond: "Diamond",
    shape_heart: "Heart",
    shape_star: "Star",
    shape_hexagon: "Hexagon",
    shape_wide: "Wide",
    shape_tall: "Tall",
    material_stone: "Stone",
    material_wood: "Wood",
    material_glass: "Glass",
    size_small: "Small",
    size_medium: "Medium",
    size_large: "Large",
  },
  ja: {
    pageDocs: "ドキュメント",
    pageApi: "API",
    settings: "盤を選ぶ",
    gameTitle: "ペグ・ソリティア",
    instructions: "隣の石を飛び越え、空いた穴へ。目印の穴に石を1つ残します。",
    pitch: "隣の石を飛び越え、最後に石を1つ残すペグ・ソリティア。",
    name: "飛び石。石から石へ進む名前です。",
    nameLink: "名前について",
    readme: "説明書",
    foot: "9種類の盤・3種類の石・キーボードとタッチ操作",
    release: "オープンソース · @johnmorrisdotca/tobiishi",
    boardView: "盤の見え方",
    viewFlat: "平面",
    viewSolid: "立体",
    challengePacks: "ゴール付きの短い問題",
    boardPack: "盤のパック",
    difficulty: "難易度",
    goalHole: "ゴールの穴",
    playGoal: "この問題を始める",
    easy: "やさしい · 3手",
    medium: "ふつう · 6手",
    hard: "むずかしい · 9手",
    challengeStarted: "{pack} · {goal} · {difficulty}。ヒントには完成までの手順が入っています。",
    challengeSaved: "問題の進行をこの端末に保存しました。",
    freePlay: "自由に遊ぶモードです。下から盤を選ぶか、ゴール付きの問題を始めます。",
    howGoal: "目標",
    howGoalText: "石を取っていき、最後の1つだけを残します。問題では、最後の石を目印の穴に残します。",
    howJump: "飛び越え方",
    howJumpText:
      "石を選び、となりの石の向こうにある空いた穴を選びます。石がそこへ移り、飛び越えられた石は盤から取れます。",
    howHelp: "困ったとき",
    howHelpText:
      "「戻す」で1手前に戻り、「ヒント」で次の手がわかります。「自動で最後まで」を押すと、残りを自動で進めます。",
    howEnd: "終わり方",
    howEndText: "飛び越えられる石がなくなると終わりです。残った石が少ないほど、よい結果です。",
    howChallenge: "短い問題",
    howChallengeText: "盤のパック、難易度、ゴールの穴を選びます。どの問題も3手、6手、9手のどれかで解けます。",
    embedTitle: "自分のページに入れる",
    embedText: "盤と見た目を選んで、ページ用のコードをコピーできます。",
    boardShape: "盤の形",
    material: "素材",
    displaySize: "表示の大きさ",
    shape_english: "イギリス盤",
    shape_triangle: "三角盤",
    shape_european: "ヨーロッパ盤",
    shape_diamond: "ひし形盤",
    shape_heart: "ハート盤",
    shape_star: "星形盤",
    shape_hexagon: "六角盤",
    shape_wide: "横長盤",
    shape_tall: "縦長盤",
    material_stone: "石",
    material_wood: "木",
    material_glass: "ガラス",
    size_small: "小",
    size_medium: "中",
    size_large: "大",
  },
};
const SAVE_KEY = "tobiishi-progress-v1";
const params = new URLSearchParams(location.search);
const select = (id) => document.getElementById(id);
const gameHost = select("game");
const status = select("challenge-status");
const packSelector = select("challenge-pack");
const goalSelector = select("goal-hole");
const difficultySelector = select("challenge-difficulty");
let player;
let activeChallenge = null;
let languageState;
let preferredMaterial = "stone";
const VIEW_KEY = "tobiishi-view";
const HOME_TILT = 35;
let view = params.get("view");
if (!["flat", "3d"].includes(view)) {
  try {
    view = localStorage.getItem(VIEW_KEY);
  } catch {
    view = null;
  }
}
if (view !== "3d") view = "flat";
let camera = { yaw: 0, tilt: HOME_TILT, zoom: 1, panX: 0, panY: 0 };
const turn = select("turn");
const turnFrame = select("turn-frame");

function populatePacks(language) {
  const selected = packSelector.value;
  packSelector.replaceChildren(
    ...Object.entries(TOBIISHI_CHALLENGE_PACKS).map(([key, pack]) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = pack.title[language];
      return option;
    }),
  );
  if (selected && TOBIISHI_CHALLENGE_PACKS[selected]) packSelector.value = selected;
  populateGoals(language);
}

function populateGoals(language) {
  const pack = TOBIISHI_CHALLENGE_PACKS[packSelector.value];
  if (!pack) return;
  const selected = goalSelector.value;
  goalSelector.replaceChildren(
    ...pack.goals.map((goal) => {
      const option = document.createElement("option");
      option.value = goal.id;
      option.textContent = `${goal.names[language]} · ${String.fromCharCode(97 + goal.x)}${goal.y + 1}`;
      return option;
    }),
  );
  if (pack.goals.some((goal) => goal.id === selected)) goalSelector.value = selected;
}

function selectedChallenge() {
  return generateTobiishiChallenge(packSelector.value, goalSelector.value, difficultySelector.value);
}

function saveProgress(next) {
  const matchesStart = activeChallenge && gameCode(restart(next)) === gameCode(restart(activeChallenge.game));
  if (activeChallenge && !matchesStart) {
    activeChallenge = null;
    status.textContent = WORDS[languageState.lang].freePlay;
  }
  const material = select("settings").querySelector('[data-action="material"]')?.value ?? preferredMaterial;
  preferredMaterial = material;
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        progress: gameCode(next),
        challenge: activeChallenge
          ? { pack: activeChallenge.pack, goal: activeChallenge.goal.id, difficulty: activeChallenge.difficulty }
          : null,
        material,
        language: languageState.lang,
      }),
    );
  } catch {
    /* Browser storage is optional. */
  }
  gameHost.dataset.helped = String(next.helped);
  const box = boundsOf(next);
  gameHost.style.setProperty("--ratio", String(box.width / box.height));
}

function show(language, game, challenge = activeChallenge) {
  const material = select("settings").querySelector('[data-action="material"]')?.value ?? preferredMaterial;
  preferredMaterial = material;
  player?.destroy();
  activeChallenge = challenge;
  player = mount(gameHost, {
    language,
    settingsHost: select("settings"),
    ...(challenge ? { challenge, shape: challenge.game.board.name } : {}),
    ...(game ? { game } : {}),
    material,
    view,
    camera,
    onView: (next) => {
      camera = next;
      turn.set({ yaw: next.yaw, tilt: next.tilt - HOME_TILT });
    },
    onChange: saveProgress,
  });
  saveProgress(player.getGame());
  familyHelp.refresh();
}

function playSelectedChallenge() {
  try {
    const challenge = selectedChallenge();
    const words = WORDS[languageState.lang];
    status.textContent = words.challengeStarted
      .replace("{pack}", TOBIISHI_CHALLENGE_PACKS[challenge.pack].title[languageState.lang])
      .replace("{goal}", challenge.goal.names[languageState.lang])
      .replace("{difficulty}", words[challenge.difficulty]);
    show(languageState.lang, challenge.game, challenge);
    const query = new URLSearchParams({
      pack: challenge.pack,
      goal: challenge.goal.id,
      difficulty: challenge.difficulty,
      lang: languageState.lang,
      ...(view === "3d" ? { view } : {}),
    });
    history.replaceState(history.state, "", `${location.pathname}?${query}`);
  } catch {
    status.textContent = WORDS[languageState.lang].freePlay;
  }
}

packSelector.addEventListener("change", () => populateGoals(languageState.lang));
goalSelector.addEventListener("change", () => {
  status.textContent = "";
});
difficultySelector.addEventListener("change", () => {
  status.textContent = "";
});
select("play-goal").addEventListener("click", playSelectedChallenge);
select("settings").addEventListener("change", (event) => {
  if (event.target?.dataset.action === "material" && player) saveProgress(player.getGame());
});

function restore(language) {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
  } catch {
    saved = null;
  }
  if (["stone", "wood", "glass"].includes(saved?.material)) preferredMaterial = saved.material;
  const savedChallenge = saved?.challenge;
  const queryPack = params.get("pack");
  const pack = queryPack && queryPack in TOBIISHI_CHALLENGE_PACKS ? queryPack : savedChallenge?.pack;
  const goalId = params.get("goal") ?? savedChallenge?.goal;
  const difficulty = params.get("difficulty") ?? savedChallenge?.difficulty;
  if (pack && goalId && ["easy", "medium", "hard"].includes(difficulty)) {
    try {
      activeChallenge = generateTobiishiChallenge(pack, goalId, difficulty);
      packSelector.value = pack;
      populateGoals(language);
      goalSelector.value = goalId;
      difficultySelector.value = difficulty;
      const sameSavedChallenge =
        savedChallenge?.pack === pack && savedChallenge?.goal === goalId && savedChallenge?.difficulty === difficulty;
      const game = saved?.progress && (!params.has("pack") || sameSavedChallenge) ? gameFromCode(saved.progress) : null;
      status.textContent = WORDS[language].challengeSaved;
      show(language, game ?? activeChallenge.game, activeChallenge);
      return;
    } catch {
      activeChallenge = null;
    }
  }
  const game = !params.has("pack") && saved?.progress ? gameFromCode(saved.progress) : null;
  status.textContent = WORDS[language].freePlay;
  show(language, game ?? undefined, null);
}

/** The view controls work on a frame lying over the board: they learn its size for moving a zoomed board, and take no press from it. */
function frameBoard() {
  const board = gameHost.querySelector(".board");
  if (!board) return;
  Object.assign(turnFrame.style, {
    left: `${board.offsetLeft}px`,
    top: `${board.offsetTop}px`,
    width: `${board.offsetWidth}px`,
    height: `${board.offsetHeight}px`,
  });
}
new ResizeObserver(frameBoard).observe(gameHost);
turn.addEventListener("kazoku-viewchange", ({ detail }) => {
  if (view !== "3d" || !player) return;
  const board = gameHost.querySelector(".board");
  const unit = boundsOf(player.getGame()).width / (board?.clientWidth || 1);
  camera = {
    yaw: detail.yaw,
    tilt: HOME_TILT + detail.tilt,
    zoom: detail.zoom,
    panX: detail.panX * unit,
    panY: detail.panY * unit,
  };
  player.set({ camera });
});

function showView() {
  for (const button of select("view-choice").querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(button.dataset.value === view));
  select("turn-row").dataset.off = String(view !== "3d");
  if (view !== "3d") turn.pause?.();
}
for (const button of select("view-choice").querySelectorAll("button"))
  button.addEventListener("click", () => {
    view = button.dataset.value;
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      /* Browser storage is optional. */
    }
    showView();
    player.set({ view });
  });

languageState = familyLanguage({
  id: "tobiishi",
  words: WORDS,
  onChange: (language) => {
    docsLink(language);
    populatePacks(language);
    show(language, player?.getGame(), activeChallenge);
  },
});
populatePacks(languageState.lang);
if (params.has("pack") && params.get("pack") in TOBIISHI_CHALLENGE_PACKS) packSelector.value = params.get("pack");
populateGoals(languageState.lang);
if (params.has("goal")) goalSelector.value = params.get("goal");
if (params.has("difficulty")) difficultySelector.value = params.get("difficulty");
restore(languageState.lang);
showView();
/** With reduced motion the board is not offered to turn by itself. */
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
function followMotion() {
  const own = '[data-g="axes"], [data-g="pacing"], [data-b="play"], [data-b="pace-now"]';
  for (const part of turn.shadowRoot?.querySelectorAll(own) ?? [])
    part.style.display = lessMotion.matches ? "none" : "";
  if (lessMotion.matches) turn.pause?.();
}
lessMotion.addEventListener("change", followMotion);
customElements.whenDefined("kazoku-view-controls").then(() => {
  turn.view = turnFrame;
  followMotion();
  // The board never rolls, so the controls do not offer it.
  turn.shadowRoot?.querySelector('[data-b="axis-roll"]')?.style.setProperty("display", "none");
  frameBoard();
});
mountPanel();
window.tobiishi = { getGame: () => player.getGame() };

function docsLink(language) {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", language === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink(languageState.lang);
