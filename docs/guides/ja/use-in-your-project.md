---
title: 自分のプロジェクトで使う
section: how-to
order: 6
description: script タグ、iframe、Vite、React、Vue、TypeScript、Node の使い方を、テスト済みのコピーできる例で紹介します。
---

下の例はどれもリポジトリにあるファイルです。変更を取り込む前に、配布用にまとめたパッケージで実際に動かして確かめているので、そのままコピーして使えます。

## script タグで使う

CDN のモジュールを一つ読み込むと、どのページでもタグが使えます。`@0` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tobiishi from jsDelivr</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="english" material="stone" size="medium"></tobiishi-game>
```

## iframe

スクリプトを使えないページ向けです。枠の中では何も保存しません。高さは、この盤と操作ボタン、クレジットの行が入る大きさです。縦長の盤には、もっと高い枠が必要です。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tobiishi in a frame</title>
<iframe src="https://johnmorrisdotca.github.io/tobiishi/embed/?shape=english&amp;material=stone&amp;size=medium" title="Tobiishi peg solitaire" width="480" height="860" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

パッケージをインストールし、次の二つのファイルを同じ場所に置いて `vite` を実行します。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tobiishi with Vite</title>
<div id="board"></div>
<script type="module" src="./main.ts"></script>
```

```ts no-run
import "@johnmorrisdotca/tobiishi/element/define";

const game = document.createElement("tobiishi-game");
for (const [name, value] of Object.entries({
  shape: "english",
  material: "stone",
  size: "medium",
}))
  game.setAttribute(name, value);
document.querySelector("#board")!.append(game);
```

## React

コンポーネントと、それを表示する入り口のファイルです。ページには `<div id="board"></div>` を置き、`main.tsx` を読み込みます。

```tsx
import "@johnmorrisdotca/tobiishi/element/define";
import { createElement } from "react";

export function Board() {
  return createElement("tobiishi-game", {
    shape: "english",
    material: "stone",
    size: "medium",
  });
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Board } from "./Board";

createRoot(document.querySelector("#board")!).render(<Board />);
```

## Vue

```ts no-run
import "@johnmorrisdotca/tobiishi/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("tobiishi-game", {
    shape: "english",
    material: "stone",
    size: "medium",
  }),
}).mount("#board");
```

## TypeScript と Node

型はパッケージに含まれています。石を動かすことも、盤を描くことも、ページなしでできます。

```ts no-run
import { classicEnglish, jumpAt, legalJumps } from "@johnmorrisdotca/tobiishi";

const { game } = classicEnglish();
const jump = legalJumps(game)[0]!;
const next = jumpAt(game, jump.from, jump.to);
console.log(game.pegs.filter(Boolean).length, next.pegs.filter(Boolean).length);
```

```js no-run
import { classicEnglish } from "@johnmorrisdotca/tobiishi";
import { draw } from "@johnmorrisdotca/tobiishi/draw";

console.log(draw(classicEnglish().game).startsWith("<svg"));
```
