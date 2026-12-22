---
title: Player accessibility / プレイヤーのアクセシビリティ
section: explanation
order: 21
description: How the player communicates the board and its state through sight, touch, and sound. / 盤とゲームの状態を、画面表示、タッチ操作、読み上げでどう伝えるかを説明します。
---

## Accessibility / アクセシビリティ

- **Every hole is a button.** Each hole is a real `button` with a label that says what is in it and where: "Peg 3, 4", "Empty hole 3, 4", and ", goal" on the goal hole, in the player's language. The chosen peg is `aria-pressed`. The drawing itself is hidden from a screen reader, so the buttons are what it hears.
- **The keyboard.** Tab goes into the board once, to one hole; the arrow keys then move through the holes in reading order (right and down go to the next, left and up to the previous, wrapping round at the ends); Enter or Space chooses a peg and then the hole it jumps to; Escape clears the choice. There is no drag.
- **The state is spoken.** The line under the board is a `role="status"` live region (`aria-live="polite"`): it says how many pegs are left, "Jump made.", when the game is solved and when no jump remains, so each change is heard without moving focus. The hint's answer is spoken there too.
- **Colour is not the only cue.** The goal is a dotted ring and the chosen peg a solid one, and a hole's label says what is in it. The holes a chosen peg can reach are outlined, but a screen reader is not told which they are: it can try a hole, and a jump that is not legal does nothing.
- **Contrast.** On the `stone` board a peg is 13.9:1 against the board and the accent ring 4.8:1. The `wood` and `glass` pegs are 2.5:1 and 2.9:1 against their boards, under the 3:1 that WCAG 2.2 asks of a graphic, so `stone` is the default and the material to use where that matters.
- **Touch targets.** Buttons and menus are at least 44 px high. A hole is a button about 10% of the board's width: 64 px on the English cross at the player's full width of 600 px, but about 28 px on a phone on a board nine holes across (the heart, the wide board), which is under the 44 px that is the usual minimum. The buttons of two neighbouring holes do not overlap, but the gap between them is only a fifth of a hole's width, so on a phone a tap can land on the wrong hole. It is a known shortfall.
- **Reduced motion.** Nothing in the drawing or the player moves, so `prefers-reduced-motion` has nothing to change.
- **Language.** The player's words are English, Japanese and French, chosen by `language` (or the element's or page's `lang`, any `ja-*` or `fr-*` tag); set the host page's `lang` to match. The challenge packs' titles and goal names are in all three. Every word is listed beside its English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md), made and held by `test/strings.test.mjs`; **the Japanese and French are not yet reviewed by a native reader.** The demo page switches between English and Japanese; its builder and embed page also offer French.
