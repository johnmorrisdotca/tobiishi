# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.7.0] - 2026-12-29

### Changed

- The embed builder shows the limits for width and spoken labels. Open is available with whole pixels and a label of up to 200 characters. / 埋め込みコードの作成画面で、幅と読み上げる名前の制限を表示します。幅が整数のピクセル数で、名前が200文字以内なら、ゲームを開けます。

- The embed builder puts Copy code, Copy a link to this puzzle and Start again together below all nine tabs. You can open the game with your choices and read the guide in English or Japanese. / 埋め込みコードの作成画面では、9つのどのタブでも、下に「コードをコピー」「このパズルへのリンクをコピー」「最初からやり直す」をまとめて表示します。選んだ設定でゲームを開いたり、ガイドを英語か日本語で読んだりできます。

## [0.6.2] - 2026-12-28

### Fixed

- Replacing the game as Play it out starts leaves the new game ready to play. Keyboard focus moves to Pause when Step back is unavailable. / 「自動で最後まで」が始まるときにゲームを入れ替えても、新しいゲームをそのまま遊べます。「1手戻る」が使えないときは、キーボードのフォーカスが「一時停止」に移ります。
- The player reports the view shown by the 3D board. Changing the element's camera options now turns the board in place. / プレーヤーから、立体の盤に表示中の視点を取得できます。要素の視点の設定を変えると、その場で盤が回ります。

## [0.6.1] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [0.6.0] - 2026-12-24

### Added

- A 3D board: `view: "3d"` in the player, `view="3d"` on the element, and `draw3d` in the new `./3d` entry, which returns SVG text and needs no page. Drag to turn and tilt it, or use Shift and the arrow keys. The flat drawing is still the default, and the player loads the 3D code only when it is asked for.
- A result when a game ends: the jumps made and whether help was used, or the pegs left when no jump remains.
- Play it out: the player finds a way to finish and plays it, with pause, step forward and back, speed and stop. It says when the goal cannot be reached and offers to go back, and says when its search ran out. A game finished this way counts as helped.
- `PLAY_WORDS` in `./play`: the words of these controls in English, Japanese and French.
- The demo, the builder and the embed code offer the flat or 3D view. The demo has controls for the angle, tilt and zoom, and turns the board by itself on request.
- The demo has "Put it in your page": choose a board, a material and a size, see the result and copy the code for HTML, an ES module, React, Vue or an iframe.
- A tested guide to using the package in your own project, and Japanese versions of every guide.

### Changed

- While a result shows, the player's Play again, New challenge and Undo take the place of the other buttons.
- The demo, the builder and the embed page carry the family's page header and credit line, from Kazoku UI.

### Fixed

- The line under the board is a whole sentence in Japanese (「32 個の石が残っています。」), with a Japanese full stop. `STRINGS` now holds the sentence's full stop in every language.
- The builder's preview shows the game's buttons in readable colours.

## [0.5.1] - 2026-12-23

### Fixed

- Buttons, tabs and other controls are no longer selected as text when they are pressed or dragged.

## [0.5.0] - 2026-12-22

### Added

- Search the nine built-in boards and 81 named goal challenges by kind in English, Japanese and French, with tag filters and counts. With the tags and their words, the main entry grows from 4.0 kB to 7.8 kB minified and gzipped.

### Changed

- Use the published Kazoku UI Biome config and pnpm's dependency age and install-script policy. Run all unit tests with Vitest and enforce source coverage floors.
- The README is in English and Japanese, the longer sections have moved to guides in both languages, and the package keywords are filled in.
- Check the demo, builder, embed and documentation with axe and committed Playwright screenshots. Improve secondary text contrast, give the iframe a main landmark and heading, and preserve keyboard focus after selecting a hole.

## [0.4.0] - 2026-12-06

### Added

- French: the player's words (`STRINGS.fr`), the board and material names in its menus, and the challenge packs' titles and goal names, chosen by `language: "fr"` or `lang="fr"` (any `fr-*` tag; `ja-*` tags now count as Japanese too). The board, material and "custom board" names that were written inline in the player are now in `STRINGS` in all three languages. New review lists `docs/strings-ja.md` and `docs/strings-fr.md`, held by `test/strings.test.mjs`, which also checks every language has every key. The builder and embed page offer French.

- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [0.3.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). TypeScript targets ES2022 and refuses switch fallthrough and unmarked overrides.

## [0.3.0] - 2026-10-14

The game is a custom element with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The board, the rules, the solver and saved games are unchanged.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.
- Add the shared embed builder, validated iframe route, reflected settings and custom-tag helpers. Preserve the existing language/just-board aliases and game-shaped change event; events now cross shadow roots with JSON-safe detail. Add native player presentation updates so language, material and device theme changes keep progress.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- CI installs WebKit as well as Chromium for the demo's browser tests, which run in both.
- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep complete resource catalogues on the documentation entry index and the active resource beside core navigation; render valid default imports in HTML and Markdown.
- Preview and browser-test ports now default to 6901, with PORT/TEST_PORT overrides.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [0.2.3] - 2026-10-06

Nothing that was exported has changed.

### Changed

- The README takes the family's one layout, fully: a hero picture of the demo on a desk and on a phone in light and dark, a picture of every board and of the selected peg, the three materials and the short goal challenges, an Examples section of thirteen runnable examples, an Accessibility section, and the API summary with a link to the guide. Its pictures are in `docs/images` (WebP, light and dark) and are retaken with `pnpm screenshots:readme`; they are not in the tarball, and `pnpm test:package` fails if one is.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a CI job of its own, and `pnpm check` holds the README to the family's lint (sections in order, a language on every fence, pictures with alt text, widths and captions, no marketing words).
- The README said the element could be given `seed="today"`. The package never reads the date: a challenge of the day is `seed="2026-10-06"`, written by the page. The README now says so.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Tobiishi, held to the master in johnmorrisdotca/.github by `test/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.
- The demo's page titles read `Tobiishi · pitch`, like the rest of the family's.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [0.2.2] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/tobiishi@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.
- The README has the family's sections in the family's order (In 30 seconds, Features, Use it in your project, API, Theming, Limits, Browser support, Languages, Roadmap, Architecture, Where it comes from, Changes), the family list sits under "Where it comes from", and a test holds it to them.
- ESLint joins the checks, as in the other packages (`pnpm lint` is part of `pnpm check`), the scripts run through `pnpm` rather than `npm run`, `pnpm test:demo` builds the demo and runs the browser tests, and Playwright is 1.63.

## [0.2.1] - 2026-10-05

- A started challenge no longer says its number of jumps twice ("Hard · 9 jumps · 9 jumps").
- The pack, difficulty and target-hole selects are styled like the board and piece settings.
- One CI workflow, not two, runs on a push to main and on a pull request; the release's notes are the changelog's section.
- The demo, its README family list and its tests are the family's own: the shared header, footer and list of twenty-two, written from one template.
- Complete package presentation: desktop and phone screenshots, badges, demo/API links, targeted keywords and linked MIT licence.
- Source-derived API reference and public API comments, contribution/security files, and a package presentation gate.

## [0.2.0] - 2026-10-05

- Nine named board packs with three target holes and three short, witnessed challenge lengths per pack: 81 solvable starts.
- English/Japanese target-hole selection and device-local progress for named challenge runs.

## [0.1.0] - 2026-10-04

First release candidate: immutable peg solitaire engine, nine board shapes,
seeded proof-carrying challenges, heart/star/hexagon outlines and configurable rectangles, bounded solver, SVG materials, accessible
English/Japanese play, custom element, save/replay validation, and demo.

