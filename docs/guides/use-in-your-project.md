---
title: Use it in your project
section: how-to
order: 6
description: A script tag, an iframe, Vite, React, Vue, TypeScript and Node, each as a tested example to copy.
---

Each example below is a file of the repository that is run against the packed package before a change is merged, so it can be copied as it is.

## A script tag

One module from a CDN adds the tag to any page. The `@0` is the major version.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tobiishi from jsDelivr</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="english" material="stone" size="medium"></tobiishi-game>
```

## iframe

For a page that allows no scripts. The frame stores nothing. Its height fits this board, the buttons and the credit line; a taller board needs a taller frame.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tobiishi in a frame</title>
<iframe src="https://johnmorrisdotca.github.io/tobiishi/embed/?shape=english&amp;material=stone&amp;size=medium" title="Tobiishi peg solitaire" width="480" height="860" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

Install the package, then keep these two files side by side and run `vite`.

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

The component and the entry that mounts it. The page holds `<div id="board"></div>` and loads `main.tsx`.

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

## TypeScript and Node

The package has its own types. Playing a move and drawing a board need no page.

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
