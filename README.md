<p align="center"><a href="https://johnmorrisdotca.github.io/tobiishi/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/thumbnail.png" alt="Tobiishi: three peg solitaire boards drawn as SVG, the English cross in stone, a hexagon in wood and a heart in glass." width="1200"></picture></a></p>

<h1 align="center">Tobiishi <sub>飛び石</sub> — Peg solitaire</h1>

<p align="center"><strong>Peg solitaire on classic boards and playful shapes.</strong><br>
Nine outlines, custom rectangles, seeded solvable challenges and accessible English/Japanese play. No runtime dependencies.</p>

<p align="center"><strong>定番の盤や楽しい形の盤で遊べるペグ・ソリティアです。</strong><br>9 種類の形と自分で作れる長方形の盤があり、シードから解ける問題を作れます。英語と日本語で遊べて、アクセシビリティにも配慮しています。実行時の依存関係はありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/tobiishi/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/tobiishi/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tobiishi"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/tobiishi?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No runtime dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/tobiishi/docs/api/main/index.html"><img alt="7.8 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-7.8%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tobiishi#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/tobiishi/"><strong>Play a board →</strong></a> · <a href="https://johnmorrisdotca.github.io/tobiishi/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/tobiishi/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/tobiishi/api.html">API reference</a> · <a href="docs/API.md">API guide</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: Tobiishi's header with its language chooser and cloth swatches, the short goal challenge menus beside the board settings, and the English cross on green felt with one jump made, thirty-one pegs left and the goal hole at the centre ringed with a dotted line" width="600">
</picture>
<br><em>The demo on a desk: the English cross after its first jump, thirty-one pegs left.</em>
<br><em>パソコンでのデモです。イギリス盤で最初の一手を打ち、石が 31 個残っています。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the heart board on green felt with thirteen stones left and one hole ringed as the goal, and the four buttons 戻す, やり直す, 新しい問題 and ヒント under it" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでは、日本語で、端末のライトまたはダーク表示に合わせて遊べます。</em>
</td>
</tr>
</table>

Peg solitaire for JavaScript and TypeScript. Jump one peg over another into an
empty hole. Remove the jumped peg. Leave one peg in the dotted goal hole.

JavaScript と TypeScript 向けのペグ・ソリティアです。石を一つ飛び越えて、空いた穴に移します。飛び越えた石は取り除きます。点線で囲まれたゴールの穴に石を一つ残します。

A pure immutable engine, custom boards, SVG drawing, and English/Japanese play.
Zero runtime dependencies. Node 22+ for development; modern browsers for play.
The Japanese name means stepping stones; it is a project name rather than a
claim about the game's historical Japanese name.

状態を書き換えない純粋なエンジン、自分で作れる盤、SVG 描画を備え、英語と日本語で遊べます。実行時の依存関係はありません。開発には Node 22 以降、プレイには新しいブラウザーが必要です。日本語の名前は庭や水辺などの飛び石を指し、このゲームの昔からの日本語名という意味ではありません。

## In 30 seconds / 30 秒で始める

```sh
npm install @johnmorrisdotca/tobiishi
```

```ts
import { classicEnglish, isGameSolved, jumpAt, legalJumps, pegCount } from "@johnmorrisdotca/tobiishi";

let { game } = classicEnglish();           // the traditional 33-hole cross, the centre empty
console.log(pegCount(game), legalJumps(game).length);   // 32 pegs, 4 jumps to choose from
const jump = legalJumps(game)[0]!;
game = jumpAt(game, jump.from, jump.to);   // a new game; the old one is untouched
console.log(pegCount(game), isGameSolved(game));        // 31 false
```

Or in a page, with nothing else to set up:

ウェブページで使う場合は、次の記述だけで始められます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="triangle" language="en" material="wood"></tobiishi-game>
```

The player takes the board, the jumps, Undo, Restart, a new challenge and a hint, and speaks English, Japanese or French. The same game from a script, in a page you already have:

プレイヤー（ゲーム画面の部品）は盤の表示と石の移動、「戻す」「やり直す」「新しい問題」「ヒント」を受け持ち、英語、日本語、フランス語に対応しています。すでにあるページにスクリプトから同じゲームを置くには、次のようにします。

```ts no-run
import { mount } from "@johnmorrisdotca/tobiishi/play";

const player = mount(document.querySelector("#game")!, { shape: "english", language: "en", material: "stone" });
// player.getGame(), player.setGame(game), player.destroy()
```

## Who it is for / こんな方に

- **Puzzle sites and apps** that need a playable board and an immutable rules engine: the position, the jump, Undo, a saved-game code and a check that a position is solved, as plain functions with no DOM.

  **パズルのサイトやアプリ**で、遊べる盤と状態を書き換えないルールエンジンが必要な方に向いています。石の配置、移動、取り消し、保存コード、クリア判定を DOM に触れない関数で扱えます。
- **Teachers and learners** exploring jumps, board geometry and solvability: nine outlines on a square lattice and a triangular one, a bounded solver and challenges whose answers can be replayed.

  **教える方や学ぶ方**は、石の飛び方や盤の形、問題が解けるかどうかを調べられます。四角と三角のマス目に並ぶ 9 種類の盤、上限付きの探索、解答を再生できる問題があります。
- **Players** who enjoy the classic cross, the triangle, hearts, stars and short goal challenges, in English, Japanese or French, by touch, mouse or keyboard.

  **遊ぶ方**は、定番の十字形や三角形、ハート形、星形の盤と短い目標問題を、英語、日本語、フランス語で楽しめます。タッチ、マウス、キーボードに対応しています。
- **Anyone who needs a board of their own**: `makeBoard` takes any set of integer holes, and the player and the drawing follow its geometry.

  **自分の盤が必要な方**は、任意の整数座標の穴を `makeBoard` に渡せます。プレイヤーと描画はその盤の形に合わせます。

## Features / 特長

- **Nine boards**, from the English cross and the triangle to a heart, a star and a hexagon, and any rectangle you ask for, each with its jumps, undo and a saved-game code. See [Boards](docs/guides/boards-and-engine.md#boards--盤).

  **9 種類の盤**があります。イギリス盤や三角盤から、ハート盤、星形盤、六角盤まで揃い、好きな長方形の盤も作れます。どの盤でも石を動かしたり、手を戻したり、ゲームをコードで保存したりできます。[盤](docs/guides/boards-and-engine.md#boards--盤)をご覧ください。
- **Seeded challenges that can be solved**, grown backward from one peg, each carrying an answer that is replayed; and nine named packs of short goal challenges, 81 in all. See [Short goal challenge packs](docs/guides/boards-and-engine.md#short-goal-challenge-packs--ゴール付きの短い問題のパック).

  **シードから解ける問題を作れます。** 石一つの配置から手を逆にたどって作り、それぞれに再生できる解答が付きます。名前付きのゴール付きの短い問題も 9 パック、全 81 問あります。[ゴール付きの短い問題のパック](docs/guides/boards-and-engine.md#short-goal-challenge-packs--ゴール付きの短い問題のパック)をご覧ください。
- **A bounded solver**, hints along a proved answer, and a `helped` mark so a host can score assisted play apart. See [The engine](docs/guides/boards-and-engine.md#the-engine--エンジン).

  **上限付きの探索**で解答を探し、ゴールまでの道筋が分かっている手をヒントにします。`helped` で、組み込み先はヒントを使ったプレイの得点を分けて扱えます。[エンジン](docs/guides/boards-and-engine.md#the-engine--エンジン)をご覧ください。
- **SVG drawing** in three materials (`stone`, `wood`, `glass`), and a player for touch, mouse and keyboard, in English, Japanese and French. See [Draw and custom element](docs/guides/boards-and-engine.md#draw-and-custom-element--描画とカスタム要素) and [Accessibility](#accessibility--アクセシビリティ).

  **SVG 描画**は 3 種類の素材（`stone`、`wood`、`glass`）に対応します。プレイヤーはタッチ、マウス、キーボードで操作でき、英語、日本語、フランス語に対応しています。[描画とカスタム要素](docs/guides/boards-and-engine.md#draw-and-custom-element--描画とカスタム要素)と[アクセシビリティ](#accessibility--アクセシビリティ)をご覧ください。
- **A 3D board you can turn** (`view: "3d"`, or `view="3d"` on the element): a solid board, round stones that jump, and a drag to turn and tilt it. The flat drawing stays the default. See [Play on a 3D board](docs/guides/board-3d.md).

  **回せる立体の盤**です（`view: "3d"`、要素では `view="3d"`）。厚みのある盤の上で丸い石が石を飛び越え、ドラッグで向きと傾きを変えられます。何も指定しなければ平面の表示です。[立体の盤で遊ぶ](docs/guides/ja/board-3d.md)をご覧ください。
- **A real finish, and Play it out**: a result when the game is won or stuck, and a button that finds a way to finish and plays it, with pause, steps and speed. See [Finish a game](docs/guides/play-it-out.md).

  **終わりの表示と自動再生**があります。解けたときや手がなくなったときは結果を表示します。「自動で最後まで」ボタンを押すと、解き方を探して再生します。再生中は一時停止でき、1手ずつ進めたり戻したり、速さを変えたりもできます。[ゲームの終わりと「自動で最後まで」](docs/guides/ja/play-it-out.md)をご覧ください。
- **A pure, immutable engine** and a custom element, with no DOM in the core, so servers and workers can import it.

  **状態を書き換えない純粋なエンジン**とカスタム要素があります。コアは DOM に触れないので、サーバーやワーカーから読み込めます。
- **Zero runtime dependencies.**

  **実行時の依存関係はありません。**

### What's in it / 盤と遊び方

Each picture is a real board, drawn by the package, taken from [the demo](https://johnmorrisdotca.github.io/tobiishi/) with `pnpm screenshots:readme`, in light and dark. A dotted ring is the goal hole; a solid ring is the peg you have chosen.

どの画像も、パッケージが実際に描いた盤です。[デモ](https://johnmorrisdotca.github.io/tobiishi/)のライト表示とダーク表示を `pnpm screenshots:readme` で撮影しています。点線の輪はゴールの穴、実線の輪は選んだ石です。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/english-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/english-desk-light.webp" alt="The English cross: a plus-shaped board of thirty-three round holes on cream, the centre hole empty and ringed with a dotted line as the goal, and thirty-two black pegs in the others" width="250">
</picture>
<br><em><strong>English cross.</strong> The traditional 33 holes, the centre empty; finish at the centre.</em>
<br><em><strong>イギリス盤。</strong>定番の 33 穴の盤です。中央を空けて始め、中央で終えます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/triangle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/triangle-desk-light.webp" alt="The triangle board: fifteen holes in five rows of one to five, the apex hole empty and fourteen black pegs, drawn on an equilateral lattice" width="250">
</picture>
<br><em><strong>Triangle.</strong> Fifteen holes, six jump directions, the apex empty; finish in any hole.</em>
<br><em><strong>三角盤。</strong>穴は 15 個で、6 方向に飛べます。頂点の穴を空けて始め、どの穴で終えてもかまいません。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/european-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/european-desk-light.webp" alt="A European board challenge: a cross with its four corners rounded in, thirty-seven holes in all, a handful of pegs left scattered across it and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>European.</strong> Thirty-seven holes; a seeded challenge to finish at a marked hole.</em>
<br><em><strong>ヨーロッパ盤。</strong>穴は 37 個です。シードから作った問題で、目印のある穴を目指します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/diamond-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/diamond-desk-light.webp" alt="A diamond-shaped board of twenty-five holes in rows of one, three, five, seven, five, three and one, with a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Diamond.</strong> A compact 25-hole board; a seeded challenge.</em>
<br><em><strong>ひし形盤。</strong>25 穴の小さな盤で、シードから作った問題です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/heart-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/heart-desk-light.webp" alt="A heart-shaped board of forty holes with two lobes at the top and a point at the bottom, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Heart.</strong> A 40-hole heart outline on a square lattice; generated partial challenges.</em>
<br><em><strong>ハート盤。</strong>四角いマス目に 40 個の穴があります。石を一部だけ置いた問題を生成します。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/star-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/star-desk-light.webp" alt="A star-shaped board of forty-nine holes on a square lattice with a point at the top and two legs at the bottom, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Star.</strong> A 49-hole star outline on a square lattice; generated partial challenges.</em>
<br><em><strong>星形盤。</strong>四角いマス目に 49 個の穴があります。石を一部だけ置いた問題を生成します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hexagon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hexagon-desk-light.webp" alt="A hexagonal board of thirty-seven holes on a triangular lattice with offset rows, a scatter of pegs and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Hexagon.</strong> Thirty-seven holes, six jump directions, generated partial challenges.</em>
<br><em><strong>六角盤。</strong>穴は 37 個で、6 方向に飛べます。石を一部だけ置いた問題を生成します。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wide-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wide-desk-light.webp" alt="A wide rectangular board nine holes across and five down, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Wide.</strong> A 9 × 5 rectangle; generated partial challenges.</em>
<br><em><strong>横長盤。</strong>9 × 5 の長方形です。石を一部だけ置いた問題を生成します。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/tall-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/tall-desk-light.webp" alt="A tall rectangular board five holes across and nine down, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Tall.</strong> A 5 × 9 rectangle; generated partial challenges.</em>
<br><em><strong>縦長盤。</strong>5 × 9 の長方形です。石を一部だけ置いた問題を生成します。</em>
</td>
</tr>
</table>

The pieces come in three materials, and the player shows what you can do with a peg and a challenge.

石には 3 種類の素材があります。下の画像では、プレイヤーで石や問題を使ってできることが分かります。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wood-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wood-desk-light.webp" alt="The hexagon board with orange-brown wooden pegs on a tan wooden board with a darker rim" width="250">
</picture>
<br><em><strong>Wood.</strong> A warm board and brown pegs.</em>
<br><em><strong>木。</strong>暖かみのある盤と茶色の石です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/glass-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/glass-desk-light.webp" alt="The hexagon board with teal glass pegs on a pale board" width="250">
</picture>
<br><em><strong>Glass.</strong> A pale board and teal pegs.</em>
<br><em><strong>ガラス。</strong>淡い色の盤と青緑の石です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/selected-peg-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/selected-peg-desk-light.webp" alt="The English cross after a peg has been chosen: that peg is circled in red and the empty holes it can jump into are outlined" width="250">
</picture>
<br><em><strong>A chosen peg.</strong> Its empty destinations are outlined; there is no dragging.</em>
<br><em><strong>選んだ石。</strong>移動できる空いた穴に輪郭が付きます。ドラッグはしません。</em>
</td>
</tr>
</table>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/challenge-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/challenge-desk-light.webp" alt="The demo with a short goal challenge started: the Heart Steps pack, medium difficulty and the north lobe as the target hole chosen in the left column, and the heart board with seven pegs left and the goal ringed" width="640">
</picture>
<br><em>A short goal challenge: pack, difficulty and target hole chosen, then played.</em>
<br><em>短い目標問題です。パック、むずかしさ、最後の石を残す穴を選んでから遊びます。</em>
</p>

#### In 3D / 立体の盤

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-stone-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-stone-desk-light.webp" alt="The English cross as a solid board seen from above and in front, with round dark stones in hollows and one jump made" width="250">
</picture>
<br><em><strong>Stone.</strong> A solid board with round stones; drag to turn it.</em>
<br><em><strong>石。</strong>厚みのある盤に丸い石を置きます。ドラッグで回せます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-wood-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-wood-desk-light.webp" alt="The same solid cross with warm wooden balls" width="250">
</picture>
<br><em><strong>Wood.</strong> Warm wooden balls.</em>
<br><em><strong>木。</strong>あたたかい色の木の玉です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-glass-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/solid-glass-desk-light.webp" alt="The same solid cross with glass marbles, the hollows visible through them" width="250">
</picture>
<br><em><strong>Glass.</strong> Marbles you can see the hollows through.</em>
<br><em><strong>ガラス。</strong>下の穴が透けて見える玉です。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

Tobiishi is three things, each usable without the others: **the engine** (boards, jumps, saves, challenges and the solver, as pure functions with no DOM), **the drawing** (a board as SVG text) and **the player** (one function call or one tag). The table under [API](#entry-points--読み込み口) says which entry holds which.

Tobiishi には、それぞれ単独で使える三つの部分があります。**エンジン**は、盤、石の移動、保存、問題、探索を DOM に触れない純粋関数で扱います。**描画**は盤を SVG の文字列にし、**プレイヤー**は関数を一度呼ぶかタグを一つ置くだけで使えます。[API の表](#entry-points--読み込み口)で、それぞれの読み込み先を確認できます。

Script tag, iframe, Vite, React, Vue, TypeScript and Node each have a tested example to copy in [Use it in your project](docs/guides/use-in-your-project.md).

script タグ、iframe、Vite、React、Vue、TypeScript、Node の使い方は、テスト済みの例と一緒に[自分のプロジェクトで使う](docs/guides/ja/use-in-your-project.md)にまとめています。

### Install under another name / 別の名前でインストール

```sh
npm install peg-solitaire@npm:@johnmorrisdotca/tobiishi
```

```ts no-check
import { classicTriangle, pegCount } from "peg-solitaire";
console.log(pegCount(classicTriangle().game));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/tobiishi
# or: pnpm add @johnmorrisdotca/tobiishi
# or: yarn add @johnmorrisdotca/tobiishi
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. For a page with no bundler, the same files are on a CDN: `https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js` defines the `<tobiishi-game>` tag.

型定義を同梱しており、ES モジュールとしてのみ使えます。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでも CDN から同じファイルを読み込めます。`https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js` は `<tobiishi-game>` タグを定義します。

### Framework examples / フレームワークの使用例

See the [integration guide](docs/guides/integration-recipes.md) for registration, framework setup and player options.

要素の登録、フレームワークでの設定、プレイヤーのオプションについては、[組み込みガイド](docs/guides/integration-recipes.md)をご覧ください。

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/tobiishi/element/define";

export function Board({ shape, onChange }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => onChange(event.detail);
    board.current?.addEventListener("tobiishi-change", listen);
    return () => board.current?.removeEventListener("tobiishi-change", listen);
  }, [onChange]);
  return <tobiishi-game ref={board} shape={shape} language="en" />;
}
```

```vue
<!-- Vue 3: tell the compiler the tag is not a Vue component -->
<script setup>
import "@johnmorrisdotca/tobiishi/element/define";
defineProps({ shape: String });
</script>
<template>
  <tobiishi-game :shape="shape" language="en" @tobiishi-change="(event) => console.log(event.detail.history.length)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("tobiishi-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/tobiishi/element/define";
  let { shape = "english" } = $props();
  let board;
  $effect(() => {
    const listen = (event) => console.log(event.detail.history.length);
    board.addEventListener("tobiishi-change", listen);
    return () => board.removeEventListener("tobiishi-change", listen);
  });
</script>
<tobiishi-game bind:this={board} shape={shape} language="en"></tobiishi-game>
```

## Examples / 使用例

Each example is a whole recipe: copy it, and it works. The ones that need no page are run against the built package (`pnpm test:readme`), so none is a guess, and their output is shown in a comment.

各使用例はそのままコピーして動かせます。ページを必要としない例はビルド済みのパッケージで確かめており（`pnpm test:readme`）、実行結果はコメントに載せています。

### A page with nothing else / 盤だけのページ

Save this as `board.html` and open it. One script, one tag, and a board to play, with the buttons, the words and a line under the board that says how many pegs are left.

`board.html` として保存し、開きます。スクリプト一つとタグ一つで、ボタン、案内の文、残りの石の数を知らせる行が付いた遊べる盤になります。

```html
<!doctype html>
<meta charset="utf-8">
<title>Peg solitaire</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="heart" seed="garden" language="en" material="wood"></tobiishi-game>
```

### Play the classic game through / 定番の盤を最後まで解く

The English cross has a known answer in 31 jumps (Ernest Bergholt's 1912 solution, replayed here rather than trusted). Every jump is checked by the same `jumpAt` a player uses.

イギリス盤には、31 手で解く解答が知られています（Ernest Bergholt が 1912 年に示した解法）。ここでは解答の正しさを前提にせず、実際に再生します。どの手も、プレイヤーが使うのと同じ `jumpAt` で確認します。

```ts
import { classicEnglish, isGameSolved, jumpAt, pegCount } from "@johnmorrisdotca/tobiishi";

const { game, answer } = classicEnglish();
let state = game;
for (const jump of answer) state = jumpAt(state, jump.from, jump.to);
console.log(answer.length, pegCount(state), isGameSolved(state)); // 31 1 true
console.log(state.history.length, state.target === state.pegs.findIndex(Boolean)); // 31 true: the last peg is in the centre
```

### A seeded challenge that can be solved / 解ける問題をシードから作る

`challengeOf` grows a position backward from one peg, so the jumps it returns are a proof that it can be solved. The same seed gives the same challenge on every machine. The package never reads the date: for a challenge of the day, pass the date as the seed.

`challengeOf` は石一つの配置から逆向きに手をたどって問題を作るので、返される手順が解けることの証明になります。同じシードなら、どの端末でも同じ問題になります。パッケージは日付を読み取らないので、日替わり問題には日付をシードとして渡してください。

```ts
import { challengeOf, isGameSolved, jumpAt, pegCount } from "@johnmorrisdotca/tobiishi";

const today = challengeOf("heart", "2026-10-06", 8);   // a heart board, eight jumps at most
console.log(pegCount(today.game), today.answer.length, today.seed); // 9 8 2026-10-06
let state = today.game;
for (const jump of today.answer) state = jumpAt(state, jump.from, jump.to);
console.log(isGameSolved(state));   // true: the answer reaches one peg in the goal hole
```

### Draw a board as SVG text / 盤を SVG の文字列で描く

`draw` returns a string with no page and no random ids, so a server can render a picture of any position, and the same position always gives the same text.

`draw` はページに触れず、ランダムな ID も使わずに文字列を返します。どの配置でもサーバーで画像を描くことができ、同じ配置からはいつも同じ文字列が得られます。

```ts
import { classicEnglish, jumpAt } from "@johnmorrisdotca/tobiishi";
import { draw } from "@johnmorrisdotca/tobiishi/draw";

const { game } = classicEnglish();
const svg = draw(jumpAt(game, 4, 16), { material: "wood", selected: 16, title: "After one jump" });
console.log(svg.length, svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 450"')); // 8058 true
```

### A look of your own / 見た目を変える

Pick a material and override any of its five colours (`board`, `hole`, `peg`, `edge`, `accent`).

素材を選び、5 色（`board`、`hole`、`peg`、`edge`、`accent`）のうち好きな色を上書きします。

```ts
import { classicTriangle } from "@johnmorrisdotca/tobiishi";
import { MATERIALS, THEMES, draw } from "@johnmorrisdotca/tobiishi/draw";

const { game } = classicTriangle();
console.log(MATERIALS.join(", "), THEMES.glass.peg);   // stone, wood, glass #579caa
const svg = draw(game, { material: "stone", theme: { peg: "#2f5d4a", accent: "#8a1c1c" } });
console.log(svg.includes("#2f5d4a"), svg.includes("#8a1c1c"));   // true true
```

### Only the board, for a page of your own / 自分のページに盤だけを表示する

`justBoard` keeps the board and its status line and leaves the controls to the host, which drives the player with `setGame`.

`justBoard` は盤と状態表示を残し、操作は組み込み先に任せます。組み込み先は `setGame` でプレイヤーを操作します。

```ts no-run
import { classicEnglish, restart, undo } from "@johnmorrisdotca/tobiishi";
import { mount } from "@johnmorrisdotca/tobiishi/play";

const host = document.querySelector<HTMLElement>("#game")!;
const player = mount(host, { challenge: classicEnglish(), justBoard: true, language: "en" });
document.querySelector("#undo")!.addEventListener("click", () => player.setGame(undo(player.getGame())));
document.querySelector("#again")!.addEventListener("click", () => player.setGame(restart(player.getGame())));
```

## API / API の概要

The [documentation](https://johnmorrisdotca.github.io/tobiishi/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/tobiishi/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/tobiishi/docs/)には、英語と日本語のガイド、サイト内検索、動作を確認した使用例があります。[API 一覧](https://johnmorrisdotca.github.io/tobiishi/api.html)には、各エクスポートへのアンカーが残っています。

Every export of every entry point is in the [complete API reference](https://johnmorrisdotca.github.io/tobiishi/api.html), built from the source signatures. The [API guide](docs/API.md) explains the engine, drawing, player and browser tag.

どの読み込み口のエクスポートも、ソースのシグネチャから作った[完全な API リファレンス](https://johnmorrisdotca.github.io/tobiishi/api.html)に載っています。[API ガイド](docs/API.md)ではエンジン、描画、プレイヤー、ブラウザー用のタグを説明しています。

### Entry points / 読み込み口

| Entry / 読み込み口 | Purpose / 用途 |
| --- | --- |
| `@johnmorrisdotca/tobiishi` | Boards, immutable play, challenges, solving and progress codes<br>盤、元の状態を書き換えない操作、問題、探索、保存コード |
| `@johnmorrisdotca/tobiishi/draw` | SVG drawing and board geometry<br>SVG 描画と盤の形 |
| `@johnmorrisdotca/tobiishi/play` | Touch, mouse and keyboard player<br>タッチ、マウス、キーボードで遊べるプレイヤー |
| `@johnmorrisdotca/tobiishi/3d` | The 3D board as SVG text<br>立体の盤の SVG 文字列 |
| `@johnmorrisdotca/tobiishi/element` | Custom element class and registration function<br>カスタム要素のクラスと登録関数 |
| `@johnmorrisdotca/tobiishi/element/define` | Browser-only automatic element registration<br>ブラウザーだけで要素を自動登録 |

### The calls to learn first / 最初に覚える関数

| Export / エクスポート | What it does / できること |
| --- | --- |
| `classicEnglish()`, `classicTriangle()` | The two traditional starts, each with a complete answer<br>定番の二つの初期配置を、最後までの解答付きで返します。 |
| `challengeOf(shape, seed, jumps, goal)`, `generate(board, seed, jumps, goal)` | A seeded challenge grown backward from one peg, with its answer<br>石一つの配置から逆向きに手をたどり、シードから問題を解答付きで作ります。 |
| `generateTobiishiChallenge(pack, goal, difficulty)` | One of the 81 named goal challenges<br>81 通りの名前付きの目標問題から一つを返します。 |
| `boardOf(shape)`, `rectangleBoard(w, h)`, `makeBoard(name, cells, lattice)` | A built-in board, a rectangle, or a board of your own<br>標準の盤、長方形の盤、自分の盤を扱います。 |
| `newGame(board, pegs, target)` | A validated position, with the hole the last peg must end in or `null`<br>配置を検証します。最後の石を残す穴を指定し、どの穴でもよければ `null` を渡します。 |
| `legalJumps(game)`, `jumpAt(game, from, to)`, `undo`, `restart` | Play, as pure functions<br>純粋関数でプレイします。 |
| `isGameSolved`, `isGameStuck`, `pegCount` | What a position amounts to<br>クリアしたか、動ける手がないか、石がいくつあるかを調べます。 |
| `gameCode(game)`, `gameFromCode(code)` | A versioned save, rebuilt by replaying its jumps<br>形式のバージョンが付いた保存データを扱い、手を再生して配置を復元します。 |
| `solve(game, maxNodes)` | A bounded search that answers `solved`, `impossible` or `limit`<br>上限付きの探索で `solved`、`impossible`、`limit` のいずれかを返します。 |
| `markHelped(game)` | Mark a run as assisted<br>プレイ中にヒントを使ったことを記録します。 |
| `draw(game, options)` | The board as SVG text<br>盤を SVG の文字列にします。 |
| `mount(host, options)` | The player, in one call<br>一度の呼び出しでプレイヤーを設置します。 |
| `draw3d(game, options)` | The 3D board as SVG text, from any angle<br>好きな向きから見た立体の盤を SVG の文字列にします。 |

## Guides / ガイド

| Guide / ガイド | Covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install and play a first game.<br>インストールして最初のゲームを遊びます。 |
| [Boards and engine / 盤とエンジン](docs/guides/boards-and-engine.md) | Boards, challenge packs, catalogue search and engine examples.<br>盤、問題のパック、カタログ検索、エンジンの使用例です。 |
| [Integration recipes / 組み込みの使用例](docs/guides/integration-recipes.md) | Server use, single-tag embeds, settings and events.<br>サーバーでの使い方、タグ一つでの埋め込み、設定、イベントを説明します。 |
| [Player accessibility / プレイヤーのアクセシビリティ](docs/guides/player-accessibility.md) | Keyboard, touch and screen reader use, contrast and languages.<br>キーボード、タッチ、スクリーンリーダーでの操作、コントラスト、対応言語を説明します。 |
| [Drawing and materials / 描画と素材](docs/guides/drawing-and-materials.md) | SVG output, materials and player styling.<br>SVG の出力、石の素材、プレイヤーの見た目を説明します。 |
| [3D board / 立体の盤](docs/guides/board-3d.md) | The view, turning it, and drawing it yourself.<br>立体表示、盤の回し方、自分で描く方法を説明します。 |
| [Finishing and play-out / 終わりと自動再生](docs/guides/play-it-out.md) | The result, Play it out and what its search can answer.<br>結果の表示と、「自動で最後まで」の動きや探索結果を説明します。 |
| [Architecture / 仕組み](docs/guides/architecture.md) | How the engine, drawing and player fit together.<br>エンジン、描画、プレイヤーのつながりを説明します。 |
| [Development workflow / 開発の手順](docs/guides/development-workflow.md) | Local commands, browser checks and README screenshots.<br>ローカルのコマンド、ブラウザーでの確認、README のスクリーンショットを扱います。 |
| [All guides / ガイド一覧](https://johnmorrisdotca.github.io/tobiishi/docs/) | Moves, saves and replay, challenge generation, search, embeds, troubleshooting and upgrading.<br>石の動かし方、保存と再生、問題の生成と探索、埋め込み、困ったときの対処、更新方法を扱います。 |

## Theming / 見た目の設定

`material` is `stone`, `wood` or `glass`, and a partial `theme` (`board`, `hole`, `peg`, `edge`, `accent`) overrides any of its colours. The player's own controls read the page's custom properties `--ink`, `--surface`, `--rule`, `--accent` and `--font`, with the family's colours as the fallback, so one line of CSS on a parent restyles them. The stone board uses the family's ivory, ink and accent palette and a brass frame; wood and glass keep their own piece materials.

`material` は `stone`、`wood`、`glass` のいずれかです。`theme` で `board`、`hole`、`peg`、`edge`、`accent` のうち変えたい色だけを上書きできます。プレイヤー標準の操作部品はページのカスタムプロパティ `--ink`、`--surface`、`--rule`、`--accent`、`--font` を読み取り、指定がなければ関連パッケージ共通の色を使います。親要素に CSS を一行書くだけで見た目を変えられます。石の盤は共通の象牙色、インク色、強調色に真ちゅうの枠を合わせ、木やガラスの石はそれぞれの素材を保ちます。

| Material / 素材 | `board` / 盤 | `hole` / 穴 | `peg` / 石 | `edge` / 枠 | `accent` / 強調色 |
| --- | --- | --- | --- | --- | --- |
| `stone` | `#f4efe4` | `#6b6f68` | `#1f2320` | `#141614` | `#b5452c` |
| `wood` | `#e2ba7a` | `#725640` | `#ab633a` | `#633b25` | `#b5452c` |
| `glass` | `#fbf8f1` | `#6b6f68` | `#579caa` | `#265865` | `#b5452c` |

| Custom property / カスタムプロパティ | What it colours / 色を変える部分 | Fallback / 既定値 |
| --- | --- | --- |
| `--ink` | text and the buttons' text<br>本文とボタンの文字 | `#1f2320` |
| `--surface` | the buttons and menus<br>ボタンとメニュー | `#fbf8f1` |
| `--rule` | their borders<br>ボタンとメニューの枠線 | `#ddd6c6` |
| `--accent` | the focus ring, the chosen peg and the jumps it can make<br>フォーカスの輪、選んだ石、その石が移動できる穴 | `#b5452c` |
| `--font` | the player's type<br>プレイヤーの文字 | the system's own<br>システムの書体 |

```css
tobiishi-game { --accent: #8a1c1c; --surface: #fffdf8; }
```

## Limits / 制限

See [board sizes, search budgets and save limits](docs/guides/boards-and-engine.md#limits--制限).

[盤の大きさ、探索回数の上限、保存の制限](docs/guides/boards-and-engine.md#limits--制限)をご覧ください。

## Accessibility / アクセシビリティ

See the [accessibility guide](docs/guides/player-accessibility.md) for keyboard and screen reader controls, contrast, touch targets, motion and language support.

キーボードやスクリーンリーダーでの操作、コントラスト、タップできる範囲、動き、対応言語については、[アクセシビリティガイド](docs/guides/player-accessibility.md)をご覧ください。

## Browser support / 対応ブラウザー

Any current browser with SVG, ES modules and custom elements: Chrome, Edge, Firefox and Safari, on a phone or a desk. The demo's browser tests run in Chromium. The core and draw entries need no DOM, and development needs Node 22 or later.

SVG、ES モジュール、カスタム要素に対応した現行のブラウザーなら、スマートフォンでもパソコンでも動きます。Chrome、Edge、Firefox、Safari に対応しています。デモのブラウザーでの動作確認は Chromium で行っています。コアと描画の読み込み口は DOM を必要としません。開発には Node 22 以降が必要です。

## Languages / 対応言語

The player speaks English, Japanese and French, chosen with the `language` option or attribute. The review lists put the words and tag names beside their English equivalents. Corrections are welcome as issues. [Japanese strings](docs/strings-ja.md) · [French strings](docs/strings-fr.md).

プレイヤーは英語、日本語、フランス語に対応しており、`language` オプションまたは属性で選べます。翻訳確認用の一覧では、表示する言葉やタグ名を英語と並べています。訳の修正は issue でお知らせください。[日本語の文言](docs/strings-ja.md) · [フランス語の文言](docs/strings-fr.md)。

## Roadmap / 今後の予定

The engine, the nine boards, the packs and the player are in. Nothing else is promised for a date; ideas are welcome in the [issues](https://github.com/johnmorrisdotca/tobiishi/issues). What is deliberately not planned: a score or a leaderboard (a host keeps its own, and a save is not an anti-cheat protocol), and a rule other than the single orthogonal or triangular jump over one peg.

エンジン、9 種類の盤、問題のパック、プレイヤーは揃っています。このほかに時期を約束した予定はありませんが、[issue](https://github.com/johnmorrisdotca/tobiishi/issues)でアイデアを歓迎します。得点やランキングは予定していません。得点は組み込み先が管理し、保存データは不正を防ぐ仕組みではありません。また、四角や三角のマス目で一度に石を一つ飛び越える以外のルールも予定していません。

## Architecture / 仕組み

The immutable engine, generation, bounded search and player layers are explained in the [architecture guide](docs/guides/architecture.md).

状態を書き換えないエンジン、問題の生成、上限付きの探索、プレイヤーの各層については、[仕組みのガイド](docs/guides/architecture.md)をご覧ください。

<a name="the-name"></a>

## The name / 名前の由来

*Tobiishi* (飛び石) is Japanese for stepping stones: the stones set across a garden path or a stream so that you
cross by stepping from one to the next, read とびいし, said in four beats, *to-bi-i-shi*. It is 飛ぶ (*tobu*, to
jump) and 石 (*ishi*, stone), which is what you do here, jumping from stone to stone over the one between.
([Wiktionary: 飛び石](https://en.wiktionary.org/wiki/飛び石).)

*Tobiishi*（飛び石）は、庭の小道や小川を渡るため、一つずつ足を置けるように並べた石のことです。「とびいし」と読み、*to-bi-i-shi* の 4 拍です。「飛ぶ」（*tobu*）と「石」（*ishi*）を合わせた名前で、このゲームでも間の石を一つ飛び越えて次の穴へ進みます。（参考：[Wiktionary の「飛び石」](https://en.wiktionary.org/wiki/飛び石)）

## Where it comes from, and where it is used / 出典と使用事例

Peg solitaire is an old game whose rules are common property, and every board, drawing, challenge and word here is the package's own.

ペグ・ソリティアは昔からあるゲームで、ルールは誰でも使えます。ここにある盤、描画、問題、文言はすべてこのパッケージ独自のものです。

[Simon Tatham's Pegs](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/doc/pegs.html)
provides a useful benchmark for configurable boards and guaranteed solvability.
[George Bell's research](https://www.gibell.net/pegsolitaire/) and
[triangular boards](https://www.gibell.net/pegsolitaire/tindex.html) explain board
geometry, position classes, and the distinction between jumps and multi-jump moves.
The English witness is the mathematical move sequence of Ernest Bergholt's 1912
solution, also described by [Bell](https://www.gibell.net/pegsolitaire/English/index.html).
It is checked by replay, not treated as trusted executable code. No implementation,
artwork, or level collection from these projects has been copied.

[Simon Tatham の Pegs](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/doc/pegs.html)は、盤を自由に設定できることや、問題が必ず解けることの良い手本です。[George Bell の研究](https://www.gibell.net/pegsolitaire/)と[三角盤の解説](https://www.gibell.net/pegsolitaire/tindex.html)では、盤の形、配置の分類、一回のジャンプと続けて飛ぶ一手の違いを説明しています。イギリス盤の解答は、Ernest Bergholt が 1912 年に示した解法の手順で、[Bell の解説](https://www.gibell.net/pegsolitaire/English/index.html)にも載っています。正しいと決めつけず、手を再生して確かめます。これらのプロジェクトから実装、絵、問題集はコピーしていません。

Tobiishi was made for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began with.

Tobiishi は、ボードゲーム、パズル、カードゲーム、サイコロゲームを自分のペースで遊べるサイト [Itsutsu](https://itsutsu.com) のために作られました。*Itsutsu*（五つ）は日本語で 5 を表し、サイトの出発点となったゲーム、五目並べにちなんでいます。

### Used by / 使用事例

Nothing is listed yet. Using Tobiishi in something? Open an *Add my project* issue and we will add you.

まだ掲載している事例はありません。Tobiishi を使っているものがあれば、*Add my project* の issue を作ってください。ここに追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Tobiishi is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Tobiishi は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Tobiishi.** All the demos share one header and footer and link to each other.

**このパッケージは Tobiishi です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

See the [development guide](docs/guides/development-workflow.md) for local commands, port assignments, browser checks and screenshots.

ローカルで実行するコマンド、ポートの割り当て、ブラウザーでの確認、スクリーンショットについては、[開発ガイド](docs/guides/development-workflow.md)をご覧ください。

## Contributing / 貢献するには

Bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/tobiishi/issues). See [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md) and the [Security policy](SECURITY.md).

[issue](https://github.com/johnmorrisdotca/tobiishi/issues)で不具合報告やプルリクエストを歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md)、[行動規範](CODE_OF_CONDUCT.md)、[セキュリティポリシー](SECURITY.md)をご覧ください。

## Changes / 変更履歴

Every release is written up in [CHANGELOG.md](./CHANGELOG.md). The latest release, 0.6.1, updates the header, tabs, buttons and footer on the demo and documentation sites.

各リリースの内容は [CHANGELOG.md](./CHANGELOG.md) にまとめています。最新の 0.6.1 では、デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを新しくしました。

## Licence / ライセンス

[MIT](LICENSE) · Copyright 2026 John Morris. The original board drawings and interface ship under the same licence.

[MIT](LICENSE) ライセンスです（Copyright 2026 John Morris）。オリジナルの盤の描画とユーザーインターフェースも、同じライセンスで配布します。
