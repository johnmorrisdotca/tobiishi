---
title: Player accessibility / プレイヤーのアクセシビリティ
section: explanation
order: 21
description: How the player communicates the board and its state through sight, touch, and sound. / 盤とゲームの状態を、画面表示、タッチ操作、読み上げでどう伝えるかを説明します。
---

## Accessibility / アクセシビリティ

- **Every hole is a button.** Each hole is a real `button` with a label that says what is in it and where: "Peg 3, 4", "Empty hole 3, 4", and ", goal" on the goal hole, in the player's language. The chosen peg is `aria-pressed`. The drawing itself is hidden from a screen reader, so the buttons are what it hears.

  **すべての穴はボタンです。** 各穴は実際の `button` で、「石 3, 4」「空いた穴 3, 4」のように中身と場所をプレイヤーの言語で知らせます。ゴールの穴には「、ゴール」が付きます。選んだ石には `aria-pressed` が付きます。スクリーンリーダーには描画そのものを隠し、ボタンを読み上げるようにしています。
- **The keyboard.** Tab goes into the board once, to one hole; the arrow keys then move through the holes in reading order (right and down go to the next, left and up to the previous, wrapping round at the ends); Enter or Space chooses a peg and then the hole it jumps to; Escape clears the choice. There is no drag.

  **キーボード。** Tab で盤の一つの穴に入り、その後は矢印キーで読み順に穴を移動します。右と下は次へ、左と上は前へ進み、端まで来ると反対の端に移ります。Enter または Space で石を選び、次に移動先の穴を選びます。Escape で選択を解除します。ドラッグはしません。
- **The state is spoken.** The line under the board is a `role="status"` live region (`aria-live="polite"`): it says how many pegs are left, "Jump made.", when the game is solved and when no jump remains, so each change is heard without moving focus. The hint's answer is spoken there too.

  **状態を読み上げます。** 盤の下の行は `role="status"` のライブリージョン（`aria-live="polite"`）です。残りの石の数、「石を動かしました。」、クリアしたこと、動かせる石がなくなったことを知らせるので、フォーカスを移さず変化を聞けます。ヒントの手もここで読み上げます。
- **Colour is not the only cue.** The goal is a dotted ring and the chosen peg a solid one, and a hole's label says what is in it. The holes a chosen peg can reach are outlined, but a screen reader is not told which they are: it can try a hole, and a jump that is not legal does nothing.

  **色以外にも目印があります。** ゴールには点線の輪、選んだ石には実線の輪が付き、穴のラベルは中身を知らせます。選んだ石が移動できる穴には輪郭が付きますが、その穴がどこかはスクリーンリーダーに伝わりません。穴を選んで試すことはでき、ルールに合わない手では何も起きません。
- **Contrast.** On the `stone` board a peg is 13.9:1 against the board and the accent ring 4.8:1. The `wood` and `glass` pegs are 2.5:1 and 2.9:1 against their boards, under the 3:1 that WCAG 2.2 asks of a graphic, so `stone` is the default and the material to use where that matters.

  **コントラスト。**`stone` の盤では盤に対して石が 13.9:1、強調の輪が 4.8:1 です。`wood` と `glass` の石はそれぞれの盤に対して 2.5:1 と 2.9:1 で、WCAG 2.2 が図に求める 3:1 を下回ります。そのため、既定の素材は `stone` で、コントラストが重要な場面にも `stone` を使ってください。
- **Touch targets.** Buttons and menus are at least 44 px high. A hole is a button about 10% of the board's width: 64 px on the English cross at the player's full width of 600 px, but about 28 px on a phone on a board nine holes across (the heart, the wide board), which is under the 44 px that is the usual minimum. The buttons of two neighbouring holes do not overlap, but the gap between them is only a fifth of a hole's width, so on a phone a tap can land on the wrong hole. It is a known shortfall.

  **タップできる範囲。** ボタンとメニューの高さは 44 px 以上です。穴のボタンは盤の幅の約 10% です。プレイヤーが最大幅の 600 px のとき、イギリス盤の穴は 64 px ですが、スマートフォンで横に穴が 9 個あるハート盤や横長盤では約 28 px となり、一般的な最小寸法の 44 px を下回ります。隣り合う穴のボタンは重なりませんが、間隔は穴の幅の 5 分の 1 しかありません。そのためスマートフォンでは別の穴を押してしまうことがあります。これは分かっている課題です。
- **Reduced motion.** Nothing in the drawing or the player moves, so `prefers-reduced-motion` has nothing to change.

  **動きを抑える設定。** 描画やプレイヤーに動く部分はないため、`prefers-reduced-motion` で変わるものはありません。
- **Language.** The player's words are English, Japanese and French, chosen by `language` (or the element's or page's `lang`, any `ja-*` or `fr-*` tag); set the host page's `lang` to match. The challenge packs' titles and goal names are in all three. Every word is listed beside its English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md), made and held by `test/strings.test.mjs`; **the Japanese and French are not yet reviewed by a native reader.** The demo page switches between English and Japanese; its builder and embed page also offer French.

  **言語。** プレイヤーの文言は英語、日本語、フランス語に対応し、`language`、または要素やページの `lang`（`ja-*` や `fr-*` も可）で選べます。組み込み先のページの `lang` も合わせてください。パック名とゴール名も三つの言語で用意しています。[docs/strings-ja.md](../strings-ja.md) と [docs/strings-fr.md](../strings-fr.md) にはすべての文言が英語と並んでおり、`test/strings.test.mjs` で生成、照合しています。**日本語とフランス語は、まだそれぞれの言語を母語とする方の確認を受けていません。** デモは英語と日本語を切り替えられ、ビルダーと埋め込みページではフランス語も選べます。
