---
title: Integration recipes / 組み込みの使用例
section: how-to
order: 21
description: Run the engine on a server, embed the player, or listen to board events. / サーバーでエンジンを動かす方法、プレイヤーを埋め込む方法、盤のイベントを受け取る方法です。
---

## 1. The engine on a server / 1. サーバーでエンジンを使う

Every function takes a game and returns a new one; an illegal jump returns the game it was given. Nothing here touches a page, so a server or a worker can import it.

```ts
import { classicEnglish, gameCode, gameFromCode, isGameSolved, jumpAt } from "@johnmorrisdotca/tobiishi";

const { game, answer } = classicEnglish();    // the position, and a complete answer in 31 jumps
let played = game;
for (const jump of answer) played = jumpAt(played, jump.from, jump.to);
console.log(isGameSolved(played));                        // true
console.log(gameFromCode(gameCode(played))?.history.length);   // 31: a save is replayed, not trusted
```

## 2. One tag, no bundler / 2. タグ一つで使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="hexagon" seed="2026-10-06" language="ja" material="glass"></tobiishi-game>
<script>
  document.querySelector("tobiishi-game").addEventListener("tobiishi-change", (event) => console.log(event.detail.history.length));
</script>
```

## Embed builder and reflected settings / 埋め込みビルダーと設定の反映

[Build a peg-solitaire embed](https://johnmorrisdotca.github.io/tobiishi/builder.html), preview the board and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. It reads no storage. New `size` is small/medium/large (320/480/640px), with optional pixel `width`, auto/light/dark `theme`, spoken `label` and canonical `lang`. The existing `language` and `just-board` aliases remain; `controls="false"` prefers the board-only presentation, and all booleans accept off/false/no/0.

Every attribute reflects to a property (`justBoard`, `challengeJumps` for hyphenated names). `player`, `game`, `getGame()` and `setGame()` expose the native player; `options` accepts games, witnesses, custom palettes, an external settings host and the original callback. Language/material/theme changes preserve the player, selected puzzle and progress. The native `Player` also has `set({ language, material, theme, justBoard })` for presentation updates. An explicit `challenge-jumps` starts a seeded challenge (capped to the board); absent, classic English/triangle starts stay classic. See [the embed guide](../embeds.md), including the compatible `defineTobiishi` and custom-tag `defineGame` registration helpers.

## Listen to the board / 盤のイベントを受け取る

```ts no-run
import "@johnmorrisdotca/tobiishi/element/define";

const board = document.createElement("tobiishi-game");
board.setAttribute("shape", "star");
board.setAttribute("seed", "2026-10-06");
board.addEventListener("tobiishi-change", (event) => {
  const game = (event as CustomEvent).detail;   // the new immutable game
  console.log(game.history.length, game.pegs.filter(Boolean).length);
});
document.body.append(board);
```
