---
title: Finish a game and play it out
section: how-to
order: 24
description: What the player shows when a game ends, and how Play it out finds and shows a way to finish.
---

## The end of a game

A game is solved when one peg is left, in the goal hole if the challenge names one. The last stone lifts and glows, and the result says how many jumps were made and whether help was used. The buttons become Play again, New challenge and Undo, so no button appears twice.

If no jump remains and the game is not solved, the player says how many pegs are left and offers Undo and Restart. The result, the search and messages such as an unreachable goal are each announced once to a screen reader, and with reduced motion on the stones do not jump and the glow does not move.

## Play it out

"Play it out" plays the rest of the game, one jump at a time.

- While you are still on the challenge's own answer, it follows that answer at once.
- Otherwise it searches for a way from your position. The search works in short slices, so the page stays usable, and it can be stopped.
- While it plays you can pause, step forward, step back, choose a speed or stop. Tapping the board or pressing Undo takes the game back.

The search has three possible answers. It finds a way and plays it. It finds that the goal cannot be reached, and offers to go back to the latest position that can still be won. Or it reaches its limit, and says that there may still be a way: a search that gave up is never reported as impossible.

A game that was played out, even in part, counts as finished with help. The mark is part of the saved game, so it stays after a reload.

```ts
import { mount } from "@johnmorrisdotca/tobiishi/play";

if (typeof document !== "undefined") {
  const host = document.createElement("div");
  const player = mount(host, { shape: "triangle" });
  host.querySelector<HTMLButtonElement>('[data-action="playout"]')?.click();
  console.log(player.getGame().helped);
  player.destroy();
}
```

The words of these controls are in `PLAY_WORDS`, in English, Japanese and French.
