---
title: 盤とエンジン
section: explanation
order: 20
description: 標準の盤、名前付きの目標、カタログの探し方、エンジンの使用例です。
---

## 盤

- **イギリス盤。** 定番の 33 穴の盤で、中央を空けて始め、中央で終えます。
- **三角盤。** 定番の三角のマス目に 15 個の穴があります。頂点を空けて始め、どの穴で終えてもかまいません。6 方向に飛べます。
- **ヨーロッパ盤。** 37 穴の盤です。シードから作った問題で、最後の穴が指定されています。
- **ひし形盤。** 25 穴の小さな盤で、シードから作った問題を遊べます。
- **ハート盤。** 四角いマス目に 40 個の穴があります。石を一部だけ置いた問題を生成します。
- **星形盤。** 四角いマス目に 49 個の穴があります。石を一部だけ置いた問題を生成します。
- **六角盤。** 三角のマス目に 37 個の穴があり、6 方向に飛べます。石を一部だけ置いた問題を生成します。
- **横長盤。** 9 × 5 の長方形です。石を一部だけ置いた問題を生成します。
- **縦長盤。** 5 × 9 の長方形です。石を一部だけ置いた問題を生成します。

`rectangleBoard(width, height)` で四角いマス目の別の長方形を作れます。一辺は 3 穴以上 32 穴以下、合計は 128 穴以下です。戻り値を `generate` に渡し、できた問題をプレイヤーに渡します。`makeBoard` では整数座標で形を自由に指定でき、SVG の範囲もその形に合います。

定番の二つの初期配置を除き、石一つの配置から逆向きに手をたどって作った、一部の穴だけに石がある状態から始めます。それぞれの問題には独立して再生できる解答が付いています。昔からある、穴を一つだけ空けた初期配置をすべて再現できるという意味ではありません。特にヨーロッパ盤で、中央を空けて始めて中央に石を一つ残す問題は、縦横だけに飛ぶ通常のルールでは解けません。指定する問題の手数は上限です。逆向きに手をたどれなくなった場合は、同じ条件なら結果が変わらない 160 回の試行のうち、最も長いものを返します。実際の長さは `answer.length` で確認してください。

### ゴール付きの短い問題のパック

デモには、標準の盤の形ごとに名前付きのパックが一つずつ、全部で 9 パックあります。各パックに三つの異なるゴールの穴と、3 手、6 手、9 手の短い問題があります。始める前に、盤のパック、むずかしさ、ゴールの穴を選びます。81 通りのどれにも、条件が同じなら変わらない固有の初期配置と、ルールに沿った最後までの解答があります。標準の「ヒント」はその手順に従います。ここでのむずかしさは解答の手数を表すもので、解くのに必要な腕前を示すものではありません。選んだパック、ゴール、むずかしさ、現在のゲーム、ヒントを使ったかどうかは端末に保存されます。問題の URL を共有すると、その名前付きの問題を最初から開けます。

```ts
import { generateTobiishiChallenge } from '@johnmorrisdotca/tobiishi';

const challenge = generateTobiishiChallenge('wide', 'north', 'medium');
// challenge.game.target names the North lane; challenge.answer has six legal jumps.
```

パックの定義は `src/challenges.ts` にあります。テストではすべての解答を再生し、最後の石が選んだ穴に残ることを確かめています。

### 種類で盤や問題を探す

`findBoards` は標準の 9 種類の盤を探します。`findChallenges` はパック名、ゴール名、むずかしさ、タグで 81 通りの名前付きの目標問題を探します。どちらも英語、日本語、フランス語のタグ ID、名前、検索語を受け付けます。結果の `tags` にある ID の表示名には `TAGS` を使えます。上位のタグから引き継いだ分類にも表示名があります。

```ts
import { facets, findBoards, findChallenges } from "@johnmorrisdotca/tobiishi";

console.log(findBoards({ text: "triangular board" }).map(({ shape }) => shape)); // [ 'triangle' ]
const matches = findChallenges({ text: "centre finish", difficulty: "easy" });
console.log(facets(matches).tags["centre-goal"]); // 8
```

`tag` の絞り込みには ID 一つか、どれか一つに当てはまればよい ID の一覧を渡せます。検索語やほかの条件と組み合わせられます。`short-solve` タグは 3 手の問題を示します。見つけた問題を遊ぶには、その `pack`、`goal.id`、`difficulty` を `generateTobiishiChallenge` に渡します。`findBoards()` の結果や絞り込んだ結果を `facets` に渡すと、タグごとの件数が分かります。引数がなければ名前付きの目標問題を数えます。

### エンジン

```ts
import { classicEnglish, jumpAt, legalJumps, undo,
  gameCode, gameFromCode, isGameSolved, solve,
  makeBoard, newGame, generate } from '@johnmorrisdotca/tobiishi';
let game = classicEnglish().game;
const jump = legalJumps(game)[0]!;
game = jumpAt(game, jump.from, jump.to);
game = undo(game);
const restored = gameFromCode(gameCode(game));
const result = solve(game, 100000); // solved | impossible | limit
```

各穴は整数の `(x,y)` 座標で表します。四角いマス目の盤では縦と横に飛べます。三角のマス目の盤では `(1,1)` と `(-1,-1)` の方向にも飛べ、描画には正三角形のマス目を使います。一手で飛び越えるのは、盤にある穴一つだけです。`makeBoard(name, cells, lattice)` は盤の形を検証し、変更できない状態にします。`newGame(board, booleanPegs, target)` は石の配置をコピーし、変更できない状態にします。ゴールが `null` なら最後の石はどの穴に残ってもかまいません。手を打つたびに新しいゲームが返り、ルールに合わない手では元の参照が返ります。保存形式のバージョン 1 は盤を作り直し、ルールに沿った手を再生します。不正な履歴は受け付けません。保存データは得点の正しさを証明せず、不正を防ぐ仕組みでもありません。`game.helped` が `true` になるのは、標準のプレイヤーが解答に沿ったヒントを示したときだけです。石を動かしたり、手を戻したり、保存から復元したりしても値は残り、やり直しや新しい問題で元に戻ります。ヒントは `onChange` を呼び出します。組み込み先はこの値を保存し、ヒントを使ったときの得点の付け方を独自に決められます。古いバージョン 1 の保存データに `helped` がなければ、`false` として復元します。組み込み先で解答に沿ったヒントを出す場合は、`markHelped(game)` と `player.setGame` を明示的に呼び出せます。

`solve` は同期的に、上限付きで探索します。石が多い配置では上限に達することがあるので、探索回数を多く取る場合はワーカーを使ってください。`limit` は解けないという判定ではありません。最適な解や解が一つだけであることも保証しません。

### 描画とカスタム要素

```ts
import { classicEnglish } from '@johnmorrisdotca/tobiishi';
import { draw } from '@johnmorrisdotca/tobiishi/draw';
const game = classicEnglish().game;
const svg = draw(game, { material: 'wood', title: 'My board' });
```

```html
<script type="module">
  import '@johnmorrisdotca/tobiishi/element/define';
</script>
<tobiishi-game shape="triangle" seed="2026-10-06" language="ja"></tobiishi-game>
```

または `/element` から `defineTobiishi` を読み込み、タグ名を明示して登録できます。要素は `tobiishi-change` イベントを送り、`detail` に変更できないゲームを含めます。属性を変えると新しいプレイヤーが起動します。標準のマウントはそれぞれ独立した DOM を持ち、個別に片付けられます。コアと描画の読み込み口は DOM に触れないため、サーバーでの描画やワーカーでも安全に読み込めます。

`mount(host, { settingsHost })` を使うと、デモでフェルトの盤の横に置いているように、盤と石の設定を別の要素に置けます。操作ボタンは盤のそばに残ります。

`seed` には任意の文字列を渡せます。同じ文字列なら同じ問題になります。シードを読むのは、生成した問題で始まる盤だけです。イギリス盤と三角盤はシードに関係なく定番の配置から始まります。パッケージは日付を読まないので、日替わり問題にするには、ページ側で `seed="2026-10-06"` のように指定します。

## 制限

- 長方形の盤は一辺につき 3 個以上 32 個以下、全体で 128 個以下の穴を持てます。
- `solve` は上限付きで同期的に探索し、`solved`、`impossible`、`limit` のいずれかを返します。`limit` は解けないという意味ではありません。石が多い配置はワーカーで探索してください。
- 最適な解や解が一つだけであることは保証しません。保存データは得点の正しさを証明せず、不正を防ぐ仕組みでもありません。
- 定番の二つの初期配置（イギリス盤と三角盤）を除き、石一つの配置から逆向きに作った、一部の穴だけに石がある状態から始めます。指定する問題の手数は上限です。実際の長さは `answer.length` で確認できます。
- 盤には最大 128 個の穴があり、名前は 100 文字までです。座標は -100 から 100 までの整数です。
- 50,000 文字を超える保存データや、128 手以上を含む保存データは受け付けません。

## 使用例

### 打てる手を調べて打ち、戻す

`legalJumps` は打てる手をすべて返します。各手は盤の穴のインデックスで、動かす石、飛び越える石、着地する穴を表します。ルールに合わない手を指定すると、元のゲームがそのまま返ります。

```ts
import { classicEnglish, jumpAt, legalJumps, restart, undo } from "@johnmorrisdotca/tobiishi";

const { game } = classicEnglish();
console.log(legalJumps(game));        // [ { from: 4, over: 9, to: 16 }, { from: 14, over: 15, to: 16 }, … ]: four ways into the centre
const after = jumpAt(game, 4, 16);
console.log(after.history.length, after.pegs[16], after.pegs[9]); // 1 true false
console.log(jumpAt(after, 4, 16) === after);   // true: that jump is no longer legal, so nothing changes
console.log(undo(after).history.length, restart(after).history.length); // 0 0
```

### ゲームを保存して再開する

保存データは形式のバージョンが付いた短い文字列です。手を再生して配置を復元します。ルール上たどり着けない配置を示す文字列は `null` を返して受け付けず、得点を保存データから読み取ることはありません。

```ts
import { classicEnglish, gameCode, gameFromCode, jumpAt } from "@johnmorrisdotca/tobiishi";

let { game } = classicEnglish();
game = jumpAt(game, 4, 16);
const code = gameCode(game);
console.log(code.length, code.slice(0, 40)); // 745 {"v":1,"board":{"name":"english","cells":
const back = gameFromCode(code);
console.log(back?.history.length, back?.pegs.filter(Boolean).length); // 1 31
console.log(gameFromCode('{"v":1,"moves":[[0,1]]}')); // null
```

### 回数に上限を設けて解答を探す

`solve` は深さ優先で、上限付きの探索を行います。`limit` は「探索が終わっていない」という意味で、「解けない」という判定ではありません。上限を上げるか、ワーカーで探索してください。

```ts
import { classicTriangle, solve } from "@johnmorrisdotca/tobiishi";

const { game } = classicTriangle();
const found = solve(game, 100000);
console.log(found.status, found.jumps.length, found.visited); // solved 13 115
console.log(solve(game, 5).status);   // limit: five nodes were not enough to say
```

### 名前付きの目標問題

9 パックそれぞれに三つのゴールと三つの手数（3 手、6 手、9 手）があり、全部で 81 問です。どの問題にも最後までの解答があります。

```ts
import { TOBIISHI_CHALLENGE_PACKS, generateTobiishiChallenge } from "@johnmorrisdotca/tobiishi";

console.log(Object.keys(TOBIISHI_CHALLENGE_PACKS).length);   // 9
const challenge = generateTobiishiChallenge("wide", "north", "medium");
console.log(challenge.packTitle, challenge.goal.names.ja, challenge.answer.length); // Long Table 北の列 6
console.log(challenge.game.board.cells[challenge.game.target!]);   // { x: 4, y: 1 }: the North lane
```

### 自分の盤を作る

`rectangleBoard` は四角いマス目で一辺 3 穴から 32 穴、合計 128 穴以下の好きな長方形を作ります。`makeBoard` には整数座標の穴を自由に渡せます。飛び方は `"square"` または `"triangle"` で指定します。

```ts
import { legalJumps, makeBoard, newGame, rectangleBoard, solve } from "@johnmorrisdotca/tobiishi";

console.log(rectangleBoard(4, 4).cells.length, rectangleBoard(4, 4).jumps.length); // 16 32
const row = makeBoard("row", [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }]);
const game = newGame(row, [true, true, false, false], 3);   // two pegs; the last must end in hole 3
console.log(legalJumps(game));   // [ { from: 0, over: 1, to: 2 } ]
console.log(solve(game).status); // impossible: one jump leaves a peg in hole 2, not 3
```

### ヒントを使ったことを記録する

標準の「ヒント」を使うと、ゲームに `helped` が付きます。石を動かす、戻す、保存する、復元する操作では値が残り、やり直すか新しい問題を始めると消えます。組み込み先が独自にヒントを出す場合にも設定できます。

```ts
import { classicEnglish, gameCode, gameFromCode, markHelped, restart } from "@johnmorrisdotca/tobiishi";

const helped = markHelped(classicEnglish().game);
console.log(helped.helped, gameFromCode(gameCode(helped))?.helped, restart(helped).helped); // true true false
```
