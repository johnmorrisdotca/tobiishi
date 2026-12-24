---
title: 開発の手順
section: how-to
order: 22
description: 依存関係のインストール、パッケージの確認、デモの表示を行います。
---

## 開発

```sh
pnpm install --frozen-lockfile
pnpm check            # Biome, types, build, Vitest coverage, packed package and presentation
pnpm test:coverage    # run Vitest and write the coverage report to coverage/
pnpm test:package     # build, pack as npm does, install and import every entry
pnpm test:readme      # run the README's and the guides' examples against the built package
pnpm docs:check       # typecheck and run public API and guide examples
pnpm docs:site        # build the documentation and its local search
TEST_PORT=8926 pnpm test:demo   # Playwright flows, screenshots and axe checks
pnpm screenshots:readme   # build the demo and retake the README's pictures in docs/images
PORT=8925 pnpm demo   # build and serve the demo and docs
```

公開されている Kazoku UI の設定でコードの書き方を確認します。行、分岐、関数、文のカバレッジの下限は `vitest.config.js` にあり、引き上げることだけができます。`lsof -iTCP:<port> -sTCP:LISTEN` で使うポートが空いていることを確かめ、ワークツリーでは割り当てられたポートを使ってください。ブラウザーを使う CI ジョブでは、パソコン版 Chromium のスクリーンショットの基準画像に対応する Linux イメージを使います。そこで基準画像を更新するときは、ブラウザーのコマンドに `--update-snapshots=all --project chromium-desk` を渡します。

[公開デモ](https://johnmorrisdotca.github.io/tobiishi/)のヘッダー、フッター、スタイル、言語切り替え、布地の色見本、ヘルプの切り替えは、Kazoku UI の共通の部品です。リポジトリ、npm パッケージ、ソースから作った API リファレンスにもリンクしています。キーボードでは Tab で盤に入り、矢印キーで読み順に穴へフォーカスを移します。Enter と Space で選択し、Escape で選択を解除します。選んだ石が移動できる空いた穴には輪郭が付きます。マウスとタッチは同じ操作部品を使い、ドラッグは不要です。

README の画像は `docs/images` にあります。一台の端末で、ビルド済みのデモを `scripts/readme-pictures.mjs` で撮影し、見た目が変わったときだけ撮り直します。画像は URL で表示し、配布用アーカイブには含めません。画像が含まれていると `pnpm test:package` は失敗します。
