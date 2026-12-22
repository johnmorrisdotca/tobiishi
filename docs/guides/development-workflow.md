---
title: Development workflow / 開発の手順
section: how-to
order: 22
description: Install dependencies, check the package and preview the demo. / 依存関係のインストール、パッケージの確認、デモの表示を行います。
---

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check            # Biome, types, build, Vitest coverage, packed package and presentation
pnpm test:coverage    # run Vitest and write the coverage report to coverage/
pnpm test:package     # build, pack as npm does, install and import every entry
pnpm test:readme      # run every example in this README against the built package
pnpm docs:check       # typecheck and run public API and guide examples
pnpm docs:site        # build the documentation and its local search
TEST_PORT=8926 pnpm test:demo   # Playwright flows, screenshots and axe checks
pnpm screenshots:readme   # build the demo and retake the README's pictures in docs/images
PORT=8925 pnpm demo   # build and serve the demo and docs
```

Biome checks code style against the published Kazoku UI settings. The Vitest floors for lines,
branches, functions and statements are in `vitest.config.js` and may only rise.
Check that the requested port is free with `lsof -iTCP:<port> -sTCP:LISTEN` and use the assigned
port in a worktree. The browser CI job uses the matching Playwright Linux image for desktop
Chromium screenshot baselines. To refresh them there, pass `--update-snapshots=all --project chromium-desk`
to the browser command.

公開されている Kazoku UI の設定でコードの書き方を確認します。行、分岐、関数、文のカバレッジの下限は `vitest.config.js` にあり、引き上げることだけができます。`lsof -iTCP:<port> -sTCP:LISTEN` で使うポートが空いていることを確かめ、ワークツリーでは割り当てられたポートを使ってください。ブラウザーを使う CI ジョブでは、パソコン版 Chromium のスクリーンショットの基準画像に対応する Linux イメージを使います。そこで基準画像を更新するときは、ブラウザーのコマンドに `--update-snapshots=all --project chromium-desk` を渡します。

開発時は `pnpm check` で Biome、型、ビルド、Vitest のカバレッジ下限、配布用パッケージを確認できます。
`TEST_PORT=8926 pnpm test:demo` で Playwright の動作確認、スクリーンショット比較、axe のアクセシビリティ検査を実行します。

[Public demo](https://johnmorrisdotca.github.io/tobiishi/). The demo reuses the byte-identical `family.css` and
`family-template.mjs` of the family: shared header, footer, language
pills, cloth swatches and Help switch, and it links the repository, the npm package and the source-derived API reference.
Keyboard: Tab into the board, arrow keys move focus through holes in reading order, Enter and Space select, Escape
clears the selection. Empty destinations for the selected peg are outlined. Mouse
and touch share the same controls; the interface has no drag requirement.

[公開デモ](https://johnmorrisdotca.github.io/tobiishi/)では、関連パッケージで中身が 1 バイトも違わない `family.css` と `family-template.mjs` を再利用しています。ヘッダー、フッター、言語切り替えボタン、布地の色見本、ヘルプの切り替えは共通です。リポジトリ、npm パッケージ、ソースから作った API リファレンスにもリンクしています。キーボードでは Tab で盤に入り、矢印キーで読み順に穴へフォーカスを移します。Enter と Space で選択し、Escape で選択を解除します。選んだ石が移動できる空いた穴には輪郭が付きます。マウスとタッチは同じ操作部品を使い、ドラッグは不要です。

The pictures in this README are in `docs/images`, taken from the built demo by `scripts/readme-pictures.mjs` on one machine, and retaken only when the look changes. They are shown by address, are not in the tarball, and `pnpm test:package` fails if one is.

README の画像は `docs/images` にあります。一台の端末で、ビルド済みのデモを `scripts/readme-pictures.mjs` で撮影し、見た目が変わったときだけ撮り直します。画像は URL で表示し、配布用アーカイブには含めません。画像が含まれていると `pnpm test:package` は失敗します。
