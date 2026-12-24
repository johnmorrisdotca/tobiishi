---
title: 組み込みの使用例
section: how-to
order: 21
description: サーバーでエンジンを動かす方法、プレイヤーを埋め込む方法、盤のイベントを受け取る方法です。
---

## 1. サーバーでエンジンを使う

どの関数もゲームを受け取り、新しいゲームを返します。ルールに合わない手なら、渡されたゲームをそのまま返します。ページには触れないので、サーバーやワーカーから読み込めます。

```ts
import { classicEnglish, gameCode, gameFromCode, isGameSolved, jumpAt } from "@johnmorrisdotca/tobiishi";

const { game, answer } = classicEnglish();    // the position, and a complete answer in 31 jumps
let played = game;
for (const jump of answer) played = jumpAt(played, jump.from, jump.to);
console.log(isGameSolved(played));                        // true
console.log(gameFromCode(gameCode(played))?.history.length);   // 31: a save is replayed, not trusted
```

## 2. バンドラーなしでタグ一つで使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tobiishi@0/dist/element-define.js"></script>
<tobiishi-game shape="hexagon" seed="2026-10-06" language="ja" material="glass"></tobiishi-game>
<script>
  document.querySelector("tobiishi-game").addEventListener("tobiishi-change", (event) => console.log(event.detail.history.length));
</script>
```

## 3. バンドラーとフレームワークで使う

ブラウザーで動くコードで `import "@johnmorrisdotca/tobiishi/element/define"` を一度実行すると、`<tobiishi-game>` をほかのタグと同じように使えます。ページ自体の DOM に描くので、そのページの CSS が効きます。石を動かすと従来どおり `tobiishi-change` イベントが発生し、ゲームの形をした `detail` が付きます。現在は JSON に変換できるスナップショットで、イベントはシャドウルートを越えて伝わります。`tobiishi-load` は起動を、`tobiishi-error` は入力エラーを知らせます。定義用のモジュールはサーバーでも安全に読み込めますが、そこでは何も登録しません。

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

サーバーで描画するフレームワークでは、クライアントコンポーネントから定義用のモジュールを読み込み、ブラウザー側でタグを定義します。タグを使わず、エフェクト内で `@johnmorrisdotca/tobiishi/play` の `mount(element, options)` を呼ぶこともできます。戻り値には `destroy()` があるので、フレームワークの後片付けで呼び出してください。

```ts no-run
import { mount } from '@johnmorrisdotca/tobiishi/play';
const player = mount(document.querySelector('#game')!, {
  shape: 'english', language: 'en', material: 'stone',
  onChange(game, code) { localStorage.setItem('tobiishi', code); }
});
// player.getGame(), player.setGame(game), player.destroy()
```

`game` は初期配置を上書きします。`challenge` にはゲームと解答の証明が入っているので、その解答に沿ったヒントをすぐに出せます。`shape`、`seed`、`language`、`material`（`stone`、`wood`、`glass`）、一部だけ指定した `theme`、`challengeJumps`、`justBoard` を設定できます。「新しい問題」は、イギリス盤や三角盤も含め、選んだ盤に解けることが確かめられた新しい問題を作ります。指定する手数は既定で 12 手です。盤だけを表示する場合も状態表示は残ります。組み込み先の操作ボタンから `undo` や `restart` の結果、または新しいゲームを `setGame` に渡せます。エンジンは自動保存や利用状況の送信を行いません。デモは選んだパックと現在のゲームをその端末のローカルストレージに保存します。

React などのフレームワークでは、専用アダプターを追加せず、そのまま API を使えます。エフェクト内で参照先にマウントし、後片付けには `player.destroy` を返します。状態と言語は組み込み先から明示的に更新するか、マウントし直してください。

## 埋め込みビルダーと設定の反映

[ペグ・ソリティアの埋め込みを作る](https://johnmorrisdotca.github.io/tobiishi/builder.html)ページでは、盤をプレビューし、カスタム要素、iframe、モジュール、各フレームワーク、HTML、URL の形式でコードをコピーできます。保存領域を読み取りません。新しい `size` には small、medium、large（320、480、640 px）があり、ピクセル単位の `width`、auto、light、dark の `theme`、読み上げられる `label`、正式な指定名の `lang` も使えます。従来の別名 `language` と `just-board` は引き続き使えます。`controls="false"` は盤だけの表示を優先します。真偽値にはいずれも off、false、no、0 を指定できます。

どの属性もプロパティに反映されます。ハイフン付きの名前に対応するのは `justBoard` や `challengeJumps` です。`player`、`game`、`getGame()`、`setGame()` から標準のプレイヤーを扱えます。`options` にはゲーム、解答、独自の配色、設定を置く外部の要素、元のコールバックを渡せます。言語、素材、テーマを変えても、プレイヤー、選んだ問題、途中経過は保たれます。標準の `Player` には表示を更新する `set({ language, material, theme, justBoard })` もあります。`challenge-jumps` を明示すると、盤に応じた上限でシードから問題を始めます。指定しなければ、イギリス盤と三角盤の定番の初期配置はそのままです。互換性を保つ `defineTobiishi` と、タグ名を指定して登録する `defineGame` についても、[埋め込みガイド](../../embeds.md)をご覧ください。

## 盤のイベントを受け取る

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
