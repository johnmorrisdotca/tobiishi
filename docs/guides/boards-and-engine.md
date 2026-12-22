---
title: Boards and engine / 盤とエンジン
section: explanation
order: 20
description: Built-in boards, named goals, ways to search the catalogue, and engine recipes. / 標準の盤、名前付きの目標、カタログの探し方、エンジンの使用例です。
---

## Boards / 盤

- **English cross:** the traditional 33-hole board, empty centre, finish at centre.
- **Triangle:** the classic 15-hole triangular lattice, empty apex; finish in any hole. Six jump directions.
- **European:** a 37-hole board; seeded challenges with a specified final hole.
- **Diamond:** a compact 25-hole board; seeded challenges.
- **Heart:** a 40-hole heart outline on a square lattice; generated partial challenges.
- **Star:** a 49-hole star outline on a square lattice; generated partial challenges.
- **Hexagon:** a 37-hole hexagonal outline on a triangular lattice; six jump directions and generated partial challenges.
- **Wide:** a 9 × 5 rectangle; generated partial challenges.
- **Tall:** a 5 × 9 rectangle; generated partial challenges.

`rectangleBoard(width, height)` supplies other square-lattice rectangles (at least
3 holes per side, at most 32 per side and 128 holes overall). Pass its result to
`generate` and supply the returned challenge to the player. `makeBoard` also
supports custom integer-coordinate outlines; the SVG bounds follow their geometry.

All modes other than the two classic starts begin with a partial board, generated backward from
one peg. Each includes an independently replayable answer. They do **not** claim
to reproduce every traditional single-vacancy start. In particular, the European
centre-vacancy/centre-finish problem is impossible under ordinary orthogonal rules.
A requested challenge length is a maximum; if backward growth stalls, the best
of 160 deterministic attempts is returned. Inspect `answer.length` for actual length.

### Short goal challenge packs / 短い目標問題のパック

The demo also has nine named board packs, one for each built-in shape. Each pack
offers three distinct target holes and three short levels: 3, 6, or 9 jumps.
Choose the board pack, difficulty, and target hole before starting. Every one of
the 81 combinations has a deterministic original starting layout and a complete
legal witness sequence; the built-in Hint follows that witness. Difficulty here
means the length of the witness, not a claim about solving skill. Challenge saves
keep the selected pack, goal, difficulty, current game and assisted flag on the
device. Sharing the challenge URL restores the named starting challenge.

```ts
import { generateTobiishiChallenge } from '@johnmorrisdotca/tobiishi';

const challenge = generateTobiishiChallenge('wide', 'north', 'medium');
// challenge.game.target names the North lane; challenge.answer has six legal jumps.
```

The pack definitions are in `src/challenges.ts`; tests replay every witness and
check that its final peg occupies the selected hole.

### Find boards and challenges by kind / 種類で盤や問題を探す

`findBoards` searches the nine built-in outlines. `findChallenges` searches the
81 named goal challenges by pack title, goal name, difficulty and tag.
Both accept tag IDs, names and search words in English, Japanese and French.
Use `TAGS` to label the IDs in a result's `tags` list, including broader tags
it inherits.

```ts
import { facets, findBoards, findChallenges } from "@johnmorrisdotca/tobiishi";

console.log(findBoards({ text: "triangular board" }).map(({ shape }) => shape)); // [ 'triangle' ]
const matches = findChallenges({ text: "centre finish", difficulty: "easy" });
console.log(facets(matches).tags["centre-goal"]); // 8
```

A `tag` filter accepts one ID or a list that matches any of its IDs. It combines
with the text and other filters. The short-solve tag marks the three-jump
challenges. To play a match, pass its `pack`, `goal.id` and `difficulty` to
`generateTobiishiChallenge`. Pass `findBoards()` or filtered results to `facets`
to count their tags. With no argument it counts the named challenges.

### The engine / エンジン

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

Cells are integer `(x,y)` coordinates. Square boards use horizontal/vertical
jumps. Triangular boards also permit `(1,1)` and `(-1,-1)`; drawing maps these
to an equilateral lattice. A jump crosses exactly one existing hole.
`makeBoard(name, cells, lattice)` creates validated frozen geometry;
`newGame(board, booleanPegs, target)` copies and freezes pieces. Null target
accepts any last hole. Every successful move produces a new game; illegal moves
return the original reference. Save format version 1 rebuilds the board and
replays legal moves, rejecting an invalid history. Saves do not authenticate
scores and are not an anti-cheat protocol. `game.helped` becomes true only when
the built-in player shows a proved hint, survives moves, undo and saved-game
restoration, and resets on restart or a new challenge. The hint emits `onChange`
so a host can persist this field and apply its assisted-scoring policy. Legacy
version-1 saves without `helped` restore as false. Hosts supplying their own
proved hints can call `markHelped(game)` and `player.setGame` explicitly.

`solve` is synchronous and bounded. Large positions can reach the limit and
should be solved in a worker for generous budgets. `limit` is not an assertion
that a position is impossible. No optimality or unique-solution claim is made.

### Draw and custom element / 描画とカスタム要素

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

Or import `defineTobiishi` from `/element` and register an explicit tag.
The element dispatches `tobiishi-change` with the immutable game in `detail`.
Changing its attributes starts a new player. Each vanilla mount owns its DOM
and can be cleaned up independently. The core and draw entries do not access
the DOM, so server rendering and workers can import them safely.

`mount(host, { settingsHost })` optionally places the board and piece settings in a separate host, as the demo does beside its felt panel; the action controls remain with the board.

The `seed` is any text, and the same text gives the same challenge. It is read only for the boards that begin from a generated challenge: the English cross and the triangle begin from their classic positions whatever the seed. The package never reads the date, so a challenge of the day is `seed="2026-10-06"`, written by the page.

## Limits / 制限

- A rectangle has at least 3 holes per side, at most 32 per side and 128 holes overall.
  長方形の盤は一辺につき 3 個以上 32 個以下、全体で 128 個以下の穴を持てます。
- `solve` is synchronous and bounded: it answers `solved`, `impossible` or `limit`, and `limit` is not an assertion that a position is impossible. Solve large positions in a worker.
  `solve` は上限付きで同期的に探索し、`solved`、`impossible`、`limit` のいずれかを返します。`limit` は解けないという意味ではありません。石が多い配置はワーカーで探索してください。
- No optimality or unique-solution claim is made, and a saved game does not authenticate a score: it is not an anti-cheat protocol.
  最適な解や解が一つだけであることは保証しません。保存データは得点の正しさを証明せず、不正を防ぐ仕組みでもありません。
- Apart from the two classic starts (the English cross and the triangle), a game begins from a generated partial position grown backward from one peg, and a requested challenge length is a maximum: inspect `answer.length` for the actual length.
  定番の二つの初期配置（イギリス盤と三角盤）を除き、石一つの配置から逆向きに作った、一部の穴だけに石がある状態から始めます。指定する問題の手数は上限です。実際の長さは `answer.length` で確認できます。
- A board has at most 128 holes, and a name of at most 100 characters; a coordinate is an integer from -100 to 100.
  盤には最大 128 個の穴があり、名前は 100 文字までです。座標は -100 から 100 までの整数です。
- A saved game of more than 50,000 characters, or of more than 127 jumps, is refused.
  50,000 文字を超える保存データや、128 手以上を含む保存データは受け付けません。

## Examples / 使用例

### See the jumps, take one, take it back / 打てる手を調べて打ち、戻す

`legalJumps` lists every jump as indexes into the board's holes: the peg it starts from, the peg it crosses and the hole it lands in. An illegal jump returns the very same game.

```ts
import { classicEnglish, jumpAt, legalJumps, restart, undo } from "@johnmorrisdotca/tobiishi";

const { game } = classicEnglish();
console.log(legalJumps(game));        // [ { from: 4, over: 9, to: 16 }, { from: 14, over: 15, to: 16 }, … ]: four ways into the centre
const after = jumpAt(game, 4, 16);
console.log(after.history.length, after.pegs[16], after.pegs[9]); // 1 true false
console.log(jumpAt(after, 4, 16) === after);   // true: that jump is no longer legal, so nothing changes
console.log(undo(after).history.length, restart(after).history.length); // 0 0
```

### Keep a game, and come back to it / ゲームを保存して再開する

A saved game is a short string, versioned, and it is rebuilt by replaying the jumps: a string that claims a position the rules cannot reach is refused with `null`, so a score is never read from a save.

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

### Ask the solver, within a budget / 回数に上限を設けて解答を探す

`solve` is a bounded depth-first search. `limit` means "did not finish", never "impossible"; give a larger budget, or run it in a worker.

```ts
import { classicTriangle, solve } from "@johnmorrisdotca/tobiishi";

const { game } = classicTriangle();
const found = solve(game, 100000);
console.log(found.status, found.jumps.length, found.visited); // solved 13 115
console.log(solve(game, 5).status);   // limit: five nodes were not enough to say
```

### A named goal challenge / 名前付きの目標問題

The nine packs have three goals each and three lengths (3, 6 or 9 jumps), 81 challenges, each with a complete answer.

```ts
import { TOBIISHI_CHALLENGE_PACKS, generateTobiishiChallenge } from "@johnmorrisdotca/tobiishi";

console.log(Object.keys(TOBIISHI_CHALLENGE_PACKS).length);   // 9
const challenge = generateTobiishiChallenge("wide", "north", "medium");
console.log(challenge.packTitle, challenge.goal.names.ja, challenge.answer.length); // Long Table 北の列 6
console.log(challenge.game.board.cells[challenge.game.target!]);   // { x: 4, y: 1 }: the North lane
```

### A board of your own / 自分の盤を作る

`rectangleBoard` makes any square-lattice rectangle from 3 to 32 holes a side (128 holes at most); `makeBoard` takes any set of integer holes, with `"square"` or `"triangle"` jumps.

```ts
import { legalJumps, makeBoard, newGame, rectangleBoard, solve } from "@johnmorrisdotca/tobiishi";

console.log(rectangleBoard(4, 4).cells.length, rectangleBoard(4, 4).jumps.length); // 16 32
const row = makeBoard("row", [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }]);
const game = newGame(row, [true, true, false, false], 3);   // two pegs; the last must end in hole 3
console.log(legalJumps(game));   // [ { from: 0, over: 1, to: 2 } ]
console.log(solve(game).status); // impossible: one jump leaves a peg in hole 2, not 3
```

### Mark an assisted run / ヒントを使ったことを記録する

The built-in hint marks the game `helped`, and the mark survives moves, Undo, saves and restores, and clears on Restart or a new challenge. A host can set it for hints of its own.

```ts
import { classicEnglish, gameCode, gameFromCode, markHelped, restart } from "@johnmorrisdotca/tobiishi";

const helped = markHelped(classicEnglish().game);
console.log(helped.helped, gameFromCode(gameCode(helped))?.helped, restart(helped).helped); // true true false
```
