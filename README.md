<p align="center"><a href="https://johnmorrisdotca.github.io/tobiishi/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/thumbnail.png" alt="Tobiishi: three peg solitaire boards drawn as SVG, the English cross in stone, a hexagon in wood and a heart in glass." width="1200"></picture></a></p>

<h1 align="center">Tobiishi <sub>飛び石</sub> — Peg solitaire</h1>

<p align="center"><strong>Peg solitaire on classic boards and playful shapes.</strong><br>
Nine outlines, custom rectangles, seeded solvable challenges and accessible English/Japanese play. No runtime dependencies.</p>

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
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the heart board on green felt with thirteen stones left and one hole ringed as the goal, and the four buttons 戻す, やり直す, 新しい問題 and ヒント under it" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

Peg solitaire for JavaScript and TypeScript. Jump one peg over another into an
empty hole. Remove the jumped peg. Leave one peg in the dotted goal hole.

A pure immutable engine, custom boards, SVG drawing, and English/Japanese play.
Zero runtime dependencies. Node 22+ for development; modern browsers for play.
The Japanese name means stepping stones; it is a project name rather than a
claim about the game's historical Japanese name.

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

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="triangle" language="en" material="wood"></tobiishi-game>
```

The player takes the board, the jumps, Undo, Restart, a new challenge and a hint, and speaks English, Japanese or French. The same game from a script, in a page you already have:

```ts no-run
import { mount } from "@johnmorrisdotca/tobiishi/play";

const player = mount(document.querySelector("#game")!, { shape: "english", language: "en", material: "stone" });
// player.getGame(), player.setGame(game), player.destroy()
```

## Who it is for / こんな方に

- **Puzzle sites and apps** that need a playable board and an immutable rules engine: the position, the jump, Undo, a saved-game code and a check that a position is solved, as plain functions with no DOM.
- **Teachers and learners** exploring jumps, board geometry and solvability: nine outlines on a square lattice and a triangular one, a bounded solver and challenges whose answers can be replayed.
- **Players** who enjoy the classic cross, the triangle, hearts, stars and short goal challenges, in English, Japanese or French, by touch, mouse or keyboard.
- **Anyone who needs a board of their own**: `makeBoard` takes any set of integer holes, and the player and the drawing follow its geometry.

## Features / 特長

- **Nine boards**, from the English cross and the triangle to a heart, a star and a hexagon, and any rectangle you ask for, each with its jumps, undo and a saved-game code. See [Boards](#boards).
- **Seeded challenges that can be solved**, grown backward from one peg, each carrying an answer that is replayed; and nine named packs of short goal challenges, 81 in all. See [Short goal challenge packs](#short-goal-challenge-packs).
- **A bounded solver**, hints along a proved answer, and a `helped` mark so a host can score assisted play apart. See [The engine](#the-engine).
- **SVG drawing** in three materials (`stone`, `wood`, `glass`), and a player for touch, mouse and keyboard, in English, Japanese and French. See [Draw and custom element](#draw-and-custom-element) and [Accessibility](#accessibility).
- **A pure, immutable engine** and a custom element, with no DOM in the core, so servers and workers can import it.
- **Zero runtime dependencies.**

### What's in it / 盤と遊び方

Each picture is a real board, drawn by the package, taken from [the demo](https://johnmorrisdotca.github.io/tobiishi/) with `pnpm screenshots:readme`, in light and dark. A dotted ring is the goal hole; a solid ring is the peg you have chosen.

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/english-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/english-desk-light.webp" alt="The English cross: a plus-shaped board of thirty-three round holes on cream, the centre hole empty and ringed with a dotted line as the goal, and thirty-two black pegs in the others" width="250">
</picture>
<br><em><strong>English cross.</strong> The traditional 33 holes, the centre empty; finish at the centre.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/triangle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/triangle-desk-light.webp" alt="The triangle board: fifteen holes in five rows of one to five, the apex hole empty and fourteen black pegs, drawn on an equilateral lattice" width="250">
</picture>
<br><em><strong>Triangle.</strong> Fifteen holes, six jump directions, the apex empty; finish in any hole.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/european-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/european-desk-light.webp" alt="A European board challenge: a cross with its four corners rounded in, thirty-seven holes in all, a handful of pegs left scattered across it and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>European.</strong> Thirty-seven holes; a seeded challenge to finish at a marked hole.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/diamond-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/diamond-desk-light.webp" alt="A diamond-shaped board of twenty-five holes in rows of one, three, five, seven, five, three and one, with a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Diamond.</strong> A compact 25-hole board; a seeded challenge.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/heart-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/heart-desk-light.webp" alt="A heart-shaped board of forty holes with two lobes at the top and a point at the bottom, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Heart.</strong> A 40-hole heart outline on a square lattice; generated partial challenges.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/star-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/star-desk-light.webp" alt="A star-shaped board of forty-nine holes on a square lattice with a point at the top and two legs at the bottom, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Star.</strong> A 49-hole star outline on a square lattice; generated partial challenges.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hexagon-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/hexagon-desk-light.webp" alt="A hexagonal board of thirty-seven holes on a triangular lattice with offset rows, a scatter of pegs and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Hexagon.</strong> Thirty-seven holes, six jump directions, generated partial challenges.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wide-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wide-desk-light.webp" alt="A wide rectangular board nine holes across and five down, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Wide.</strong> A 9 × 5 rectangle; generated partial challenges.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/tall-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/tall-desk-light.webp" alt="A tall rectangular board five holes across and nine down, a few pegs placed and one hole ringed as the goal" width="250">
</picture>
<br><em><strong>Tall.</strong> A 5 × 9 rectangle; generated partial challenges.</em>
</td>
</tr>
</table>

The pieces come in three materials, and the player shows what you can do with a peg and a challenge.

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wood-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/wood-desk-light.webp" alt="The hexagon board with orange-brown wooden pegs on a tan wooden board with a darker rim" width="250">
</picture>
<br><em><strong>Wood.</strong> A warm board and brown pegs.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/glass-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/glass-desk-light.webp" alt="The hexagon board with teal glass pegs on a pale board" width="250">
</picture>
<br><em><strong>Glass.</strong> A pale board and teal pegs.</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/selected-peg-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/selected-peg-desk-light.webp" alt="The English cross after a peg has been chosen: that peg is circled in red and the empty holes it can jump into are outlined" width="250">
</picture>
<br><em><strong>A chosen peg.</strong> Its empty destinations are outlined; there is no dragging.</em>
</td>
</tr>
</table>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/challenge-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tobiishi/main/docs/images/challenge-desk-light.webp" alt="The demo with a short goal challenge started: the Heart Steps pack, medium difficulty and the north lobe as the target hole chosen in the left column, and the heart board with seven pegs left and the goal ringed" width="640">
</picture>
<br><em>A short goal challenge: pack, difficulty and target hole chosen, then played.</em>
</p>

## Use it in your project / プロジェクトで使う

Tobiishi is three things, each usable without the others: **the engine** (boards, jumps, saves, challenges and the solver, as pure functions with no DOM), **the drawing** (a board as SVG text) and **the player** (one function call or one tag). The table under [API](#entry-points) says which entry holds which.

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

### 3. A bundler, and a framework / 3. バンドラーとフレームワークで使う

`import "@johnmorrisdotca/tobiishi/element/define"` once, in code that runs in the browser, and `<tobiishi-game>` is a tag like any other. It draws in the page's own DOM, so the page's CSS reaches it. Moves keep the `tobiishi-change` event and its game-shaped detail, now a JSON-safe snapshot that bubbles across shadow roots. `tobiishi-load` reports startup and `tobiishi-error` shows input errors. The define entry can also be imported safely on a server, where it registers nothing.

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

```ts no-check
// Angular: a standalone component with CUSTOM_ELEMENTS_SCHEMA
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/tobiishi/element/define";

@Component({
  selector: "app-board",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<tobiishi-game shape="star" language="en" (tobiishi-change)="changed($event)"></tobiishi-game>`,
})
export class Board {
  changed(event: Event) { console.log((event as CustomEvent).detail.history.length); }
}
```

In Next.js or any server-rendering framework, import the define entry from a client component, so the tag is defined in the browser. Or skip the tag and call `mount(element, options)` from `@johnmorrisdotca/tobiishi/play` in an effect: the handle it returns has `destroy()`, which a framework's cleanup should call.

```ts no-run
import { mount } from '@johnmorrisdotca/tobiishi/play';
const player = mount(document.querySelector('#game')!, {
  shape: 'english', language: 'en', material: 'stone',
  onChange(game, code) { localStorage.setItem('tobiishi', code); }
});
// player.getGame(), player.setGame(game), player.destroy()
```

A `game` overrides the initial position; a `challenge` supplies both game and
proof for instant hints along its answer. Configure `shape`, `seed`, `language`,
`material` (`stone`, `wood`, `glass`), partial `theme`, `challengeJumps`, or `justBoard`.
New challenge grows a fresh proved position on the selected board, including the
English and triangular shapes; its requested length defaults to twelve jumps. Just-board
mode retains the board and live status; host controls can call `setGame` with
`undo`, `restart`, or a new game. The engine has no automatic persistence or telemetry; the demo saves its selected pack and current game to local storage on this device.

React and other frameworks can use the vanilla API without an adapter dependency:
mount into a ref from an effect and return `player.destroy` as cleanup. Keep
state and language changes explicit through the host or recreate the mount.

## Examples / 使用例

Each example is a whole recipe: copy it, and it works. The ones that need no page are run against the built package (`pnpm test:readme`), so none is a guess, and their output is shown in a comment.

### A page with nothing else / 盤だけのページ

Save this as `board.html` and open it. One script, one tag, and a board to play, with the buttons, the words and a line under the board that says how many pegs are left.

```html
<!doctype html>
<meta charset="utf-8">
<title>Peg solitaire</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="heart" seed="garden" language="en" material="wood"></tobiishi-game>
```

### Play the classic game through / 定番の盤を最後まで解く

The English cross has a known answer in 31 jumps (Ernest Bergholt's 1912 solution, replayed here rather than trusted). Every jump is checked by the same `jumpAt` a player uses.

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

```ts
import { classicEnglish, jumpAt } from "@johnmorrisdotca/tobiishi";
import { draw } from "@johnmorrisdotca/tobiishi/draw";

const { game } = classicEnglish();
const svg = draw(jumpAt(game, 4, 16), { material: "wood", selected: 16, title: "After one jump" });
console.log(svg.length, svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 450"')); // 8058 true
```

### A look of your own / 見た目を変える

Pick a material and override any of its five colours (`board`, `hole`, `peg`, `edge`, `accent`).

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

Every export of every entry point is in the [complete API reference](https://johnmorrisdotca.github.io/tobiishi/api.html), built from the source signatures. The [API guide](docs/API.md) explains the engine, drawing, player and browser tag.

### Entry points / 読み込み口

| Entry | Purpose |
| --- | --- |
| `@johnmorrisdotca/tobiishi` | Boards, immutable play, challenges, solving and progress codes |
| `@johnmorrisdotca/tobiishi/draw` | SVG drawing and board geometry |
| `@johnmorrisdotca/tobiishi/play` | Touch, mouse and keyboard player |
| `@johnmorrisdotca/tobiishi/element` | Custom element class and registration function |
| `@johnmorrisdotca/tobiishi/element/define` | Browser-only automatic element registration |

### The calls to learn first / 最初に覚える関数

| Export | What it does |
| --- | --- |
| `classicEnglish()`, `classicTriangle()` | The two traditional starts, each with a complete answer |
| `challengeOf(shape, seed, jumps, goal)`, `generate(board, seed, jumps, goal)` | A seeded challenge grown backward from one peg, with its answer |
| `generateTobiishiChallenge(pack, goal, difficulty)` | One of the 81 named goal challenges |
| `boardOf(shape)`, `rectangleBoard(w, h)`, `makeBoard(name, cells, lattice)` | A built-in board, a rectangle, or a board of your own |
| `newGame(board, pegs, target)` | A validated position, with the hole the last peg must end in or `null` |
| `legalJumps(game)`, `jumpAt(game, from, to)`, `undo`, `restart` | Play, as pure functions |
| `isGameSolved`, `isGameStuck`, `pegCount` | What a position amounts to |
| `gameCode(game)`, `gameFromCode(code)` | A versioned save, rebuilt by replaying its jumps |
| `solve(game, maxNodes)` | A bounded search that answers `solved`, `impossible` or `limit` |
| `markHelped(game)` | Mark a run as assisted |
| `draw(game, options)` | The board as SVG text |
| `mount(host, options)` | The player, in one call |

## Guides / ガイド

| Guide / ガイド | Covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install and play a first game.<br>インストールして最初のゲームを遊びます。 |
| [Boards and engine / 盤とエンジン](docs/guides/boards-and-engine.md) | Boards, challenge packs, catalogue search and engine examples.<br>盤、問題のパック、カタログ検索、エンジンの使用例です。 |
| [Integration recipes / 組み込みの使用例](docs/guides/integration-recipes.md) | Server use, single-tag embeds, settings and events.<br>サーバーでの使い方、タグ一つでの埋め込み、設定、イベントを説明します。 |
| [Player accessibility / プレイヤーのアクセシビリティ](docs/guides/player-accessibility.md) | Keyboard, touch and screen reader use, contrast and languages.<br>キーボード、タッチ、スクリーンリーダーでの操作、コントラスト、対応言語を説明します。 |
| [Drawing and materials / 描画と素材](docs/guides/drawing-and-materials.md) | SVG output, materials and player styling.<br>SVG の出力、石の素材、プレイヤーの見た目を説明します。 |
| [Architecture / 仕組み](docs/guides/architecture.md) | How the engine, drawing and player fit together.<br>エンジン、描画、プレイヤーのつながりを説明します。 |
| [Development workflow / 開発の手順](docs/guides/development-workflow.md) | Local commands, browser checks and README screenshots.<br>ローカルのコマンド、ブラウザーでの確認、README のスクリーンショットを扱います。 |
| [All guides / ガイド一覧](https://johnmorrisdotca.github.io/tobiishi/docs/) | Moves, saves and replay, challenge generation, search, embeds, troubleshooting and upgrading.<br>石の動かし方、保存と再生、問題の生成と探索、埋め込み、困ったときの対処、更新方法を扱います。 |

## Theming / 見た目の設定

`material` is `stone`, `wood` or `glass`, and a partial `theme` (`board`, `hole`, `peg`, `edge`, `accent`) overrides any of its colours. The player's own controls read the page's custom properties `--ink`, `--surface`, `--rule`, `--accent` and `--font`, with the family's colours as the fallback, so one line of CSS on a parent restyles them. The stone board uses the family's ivory, ink and accent palette and a brass frame; wood and glass keep their own piece materials.

| Material | `board` | `hole` | `peg` | `edge` | `accent` |
| --- | --- | --- | --- | --- | --- |
| `stone` | `#f4efe4` | `#6b6f68` | `#1f2320` | `#141614` | `#b5452c` |
| `wood` | `#e2ba7a` | `#725640` | `#ab633a` | `#633b25` | `#b5452c` |
| `glass` | `#fbf8f1` | `#6b6f68` | `#579caa` | `#265865` | `#b5452c` |

| Custom property | What it colours | Fallback |
| --- | --- | --- |
| `--ink` | text and the buttons' text | `#1f2320` |
| `--surface` | the buttons and menus | `#fbf8f1` |
| `--rule` | their borders | `#ddd6c6` |
| `--accent` | the focus ring, the chosen peg and the jumps it can make | `#b5452c` |
| `--font` | the player's type | the system's own |

```css
tobiishi-game { --accent: #8a1c1c; --surface: #fffdf8; }
```

## Limits / 制限

- A rectangle has at least 3 holes per side, at most 32 per side and 128 holes overall.
- `solve` is synchronous and bounded: it answers `solved`, `impossible` or `limit`, and `limit` is not an assertion that a position is impossible. Solve large positions in a worker.
- No optimality or unique-solution claim is made, and a saved game does not authenticate a score: it is not an anti-cheat protocol.
- Apart from the two classic starts (the English cross and the triangle), a game begins from a generated partial position grown backward from one peg, and a requested challenge length is a maximum: inspect `answer.length` for the actual length.
- A board has at most 128 holes, and a name of at most 100 characters; a coordinate is an integer from -100 to 100.
- A saved game of more than 50,000 characters, or of more than 127 jumps, is refused.

## Accessibility / アクセシビリティ

See the [accessibility guide](docs/guides/player-accessibility.md) for keyboard and screen reader controls, contrast, touch targets, motion and language support.

キーボードやスクリーンリーダーでの操作、コントラスト、タップできる範囲、動き、対応言語については、[アクセシビリティガイド](docs/guides/player-accessibility.md)をご覧ください。

## Browser support / 対応ブラウザー

Any current browser with SVG, ES modules and custom elements: Chrome, Edge, Firefox and Safari, on a phone or a desk. The demo's browser tests run in Chromium. The core and draw entries need no DOM, and development needs Node 22 or later.

## Languages / 対応言語

The player speaks English, Japanese and French, chosen with the `language` option or attribute. The review lists put the words and tag names beside their English equivalents. Corrections are welcome as issues. [Japanese strings](docs/strings-ja.md) · [French strings](docs/strings-fr.md).

## Roadmap / 今後の予定

The engine, the nine boards, the packs and the player are in. Nothing else is promised for a date; ideas are welcome in the [issues](https://github.com/johnmorrisdotca/tobiishi/issues). What is deliberately not planned: a score or a leaderboard (a host keeps its own, and a save is not an anti-cheat protocol), and a rule other than the single orthogonal or triangular jump over one peg.

## Architecture / 仕組み

The immutable engine, generation, bounded search and player layers are explained in the [architecture guide](docs/guides/architecture.md), which preserves the complete source tree and original description.

## The name / 名前の由来

*Tobiishi* (飛び石) is Japanese for stepping stones: the stones set across a garden path or a stream so that you
cross by stepping from one to the next, read とびいし, said in four beats, *to-bi-i-shi*. It is 飛ぶ (*tobu*, to
jump) and 石 (*ishi*, stone), which is what you do here, jumping from stone to stone over the one between.
([Wiktionary: 飛び石](https://en.wiktionary.org/wiki/飛び石).)

## Where it comes from, and where it is used / 出典と使用事例

Peg solitaire is an old game whose rules are common property, and every board, drawing, challenge and word here is the package's own.

[Simon Tatham's Pegs](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/doc/pegs.html)
provides a useful benchmark for configurable boards and guaranteed solvability.
[George Bell's research](https://www.gibell.net/pegsolitaire/) and
[triangular boards](https://www.gibell.net/pegsolitaire/tindex.html) explain board
geometry, position classes, and the distinction between jumps and multi-jump moves.
The English witness is the mathematical move sequence of Ernest Bergholt's 1912
solution, also described by [Bell](https://www.gibell.net/pegsolitaire/English/index.html).
It is checked by replay, not treated as trusted executable code. No implementation,
artwork, or level collection from these projects has been copied.

Tobiishi was made for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began with.

### Used by / 使用事例

Nothing is listed yet. Using Tobiishi in something? Open an *Add my project* issue and we will add you.

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Tobiishi is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Tobiishi.** The demos of all thirty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

See the [development guide](docs/guides/development-workflow.md) for local commands, port assignments, browser checks and screenshots.

ローカルで実行するコマンド、ポートの割り当て、ブラウザーでの確認、スクリーンショットについては、[開発ガイド](docs/guides/development-workflow.md)をご覧ください。

## Contributing / 貢献するには

Bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/tobiishi/issues). See [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md) and the [Security policy](SECURITY.md).

## Changes / 変更履歴

Every release is written up in [CHANGELOG.md](./CHANGELOG.md). The latest release, 0.4.0, adds French to the player and the challenge packs.

## Licence / ライセンス

[MIT](LICENSE) · Copyright 2026 John Morris. The original board drawings and interface ship under the same licence.
