---
title: Play on a 3D board
section: how-to
order: 23
description: Show the board as a solid you can turn, in the player, the element or as SVG text.
---

## Ask for the 3D view

The flat drawing is the default. Ask for `view: "3d"` in the player, or set `view="3d"` on the element.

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

The player loads the 3D code only when a 3D board is first asked for. The game, its saved code and its buttons are the same in both views, and changing the view keeps the game.

## Turn it

- With a mouse or a pen, drag the board to turn and tilt it. A short press still plays.
- With a finger, drag across to turn it. A drag up or down scrolls the page.
- With the keyboard, Shift and an arrow key turns or tilts. The arrow keys alone move between holes, as the board looks now.

The eye never goes below the board: tilt stays from 0 to 60 degrees, and zoom from 0.6 to 2. `camera` sets the view and `onView` is told when a drag or a key changes it. The player draws no view buttons of its own, so add your own if your page needs them; this is also how a phone user tilts the board.

Frames are drawn only while a stone or the view moves. With reduced motion on, stones change place without a jump.

## Draw one as SVG text

`draw3d` needs no page, so it also works on a server. It takes a game and a view and returns an SVG string.

```ts
import { classicTriangle } from "@johnmorrisdotca/tobiishi";
import { draw3d, spotsOf3d } from "@johnmorrisdotca/tobiishi/3d";

const game = classicTriangle().game;
const view = { yaw: 30, tilt: 40 };
const svg = draw3d(game, { view, material: "wood", title: "Triangle lesson" });
console.log(svg.startsWith("<svg"), spotsOf3d(game, view).length);
```

The drawing has the same box as the flat one from `draw`, so swapping them moves nothing on the page. `spotsOf3d` says where each hole is in that box, for your own hit areas.
