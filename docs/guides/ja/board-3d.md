---
title: 立体の盤で遊ぶ
section: how-to
order: 23
description: 盤を、回して見られる立体で表示します。プレイヤー、要素、SVG文字列で使えます。
---

## 立体表示を選ぶ

何も指定しなければ平面の表示です。プレイヤーでは `view: "3d"` を指定し、要素では `view="3d"` を付けます。

```html
<tobiishi-game view="3d" material="glass"></tobiishi-game>
```

```ts
import { mount } from "@johnmorrisdotca/tobiishi/play";

if (typeof document !== "undefined") {
  const player = mount(document.createElement("div"), { view: "3d", camera: { yaw: 20, tilt: 40 } });
  console.log(player.getCamera());
  player.set({ view: "flat" });
  player.destroy();
}
```

立体表示のコードは、初めて立体の盤を使うときに読み込みます。ゲーム、保存コード、ボタンはどちらの表示でも同じで、表示を切り替えてもゲームは続きます。

## 盤を回す

- マウスやペンでは、盤をドラッグして向きと傾きを変えます。短く押すと、これまで通り石を動かせます。
- 指の場合は、横にドラッグすると盤が回ります。上下にドラッグすると、ページがスクロールします。
- キーボードでは、Shiftキーを押しながら矢印キーを押すと、向きと傾きが変わります。矢印キーだけを押すと、画面での見え方に合わせて、穴から穴へ移動します。

視点は盤の下には回りません。傾きは0度から60度、拡大は0.6倍から2倍です。`camera` で視点を指定します。ドラッグやキーで視点が変わると、`onView` が呼ばれます。プレイヤーには視点を変えるボタンがないので、必要な場合はページ側に用意してください。スマートフォンで傾きを変える場合も、用意したボタンを使います。

画面を描き直すのは、石か視点が動いている間だけです。動きを減らす設定がオンの場合、石は飛び越えるアニメーションなしで移動します。

## SVG文字列として描く

`draw3d` はページがなくても動くので、サーバーでも使えます。ゲームと視点を渡すと、SVGの文字列を返します。

```ts
import { classicTriangle } from "@johnmorrisdotca/tobiishi";
import { draw3d, spotsOf3d } from "@johnmorrisdotca/tobiishi/3d";

const game = classicTriangle().game;
const view = { yaw: 30, tilt: 40 };
const svg = draw3d(game, { view, material: "wood", title: "Triangle lesson" });
console.log(svg.startsWith("<svg"), spotsOf3d(game, view).length);
```

描画の枠は `draw` の平面表示と同じ大きさなので、切り替えてもページのレイアウトはずれません。`spotsOf3d` は各穴が枠のどこにあるかを返すので、タップやクリックに反応する範囲を自分で作るときに使えます。
