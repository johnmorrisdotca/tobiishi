# Tobiishi's words, in English and Japanese

Made from `src/strings.ts`, `src/play-words.ts`, the challenge packs in `src/challenges.ts` and the vocabulary in `src/tags.data.ts`; a test holds this list to the source.

**The Japanese has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name.

| Name | English | Japanese |
| --- | --- | --- |
| `title` | Peg Solitaire | ペグ・ソリティア |
| `instructions` | Choose a peg, then an empty hole two spaces away. Jump over one peg to remove it. Leave one peg; if a hole is marked, finish there. | 石を選び、2つ先の空いた穴を選びます。間の石を飛び越えると、その石が取り除かれます。石を1つ残しましょう。目印がある場合は、その穴で終えます。 |
| `newChallenge` | New challenge | 新しい問題 |
| `undo` | Undo | 戻す |
| `restart` | Restart | やり直す |
| `hint` | Hint | ヒント |
| `remaining` | pegs left. | 個の石が残っています。 |
| `won` | Solved — one peg remains! | 完成！石が1つ残りました。 |
| `stuck` | No jumps remain. Undo a move to try another path. | 動かせる石がありません。戻して別の道を試しましょう。 |
| `selected` | Selected | 選択中 |
| `peg` | Peg | 石 |
| `hole` | Empty hole | 空いた穴 |
| `target` | goal | ゴール |
| `limit` | No hint found within the search budget. | 探索回数の上限までにヒントが見つかりませんでした。 |
| `impossible` | This position cannot reach the goal. | この配置からはゴールに到達できません。 |
| `move` | Jump made. | 石を動かしました。 |
| `change` | Board | 盤 |
| `material` | Pieces | 石の素材 |
| `help` | Hints use a bounded search; they can take a moment on a full board. | ヒントには探索回数の上限があります。石が多い盤では少し時間がかかります。 |
| `shape_english` | English cross | イギリス盤 |
| `shape_triangle` | Triangle | 三角盤 |
| `shape_european` | European challenge | ヨーロッパ盤チャレンジ |
| `shape_diamond` | Diamond challenge | ひし形盤チャレンジ |
| `shape_heart` | Heart challenge | ハート盤チャレンジ |
| `shape_star` | Star challenge | 星形盤チャレンジ |
| `shape_hexagon` | Hexagon challenge | 六角盤チャレンジ |
| `shape_wide` | Wide challenge · 9 × 5 | 横長盤 · 9 × 5 |
| `shape_tall` | Tall challenge · 5 × 9 | 縦長盤 · 5 × 9 |
| `customBoard` | Custom board | 自分の盤 |
| `material_stone` | stone | 石 |
| `material_wood` | wood | 木 |
| `material_glass` | glass | ガラス |
| `playOut` | Play it out | 自動で最後まで |
| `pause` | Pause | 一時停止 |
| `resume` | Play | 再生 |
| `stepForward` | Step forward | 1手進む |
| `stepBack` | Step back | 1手戻る |
| `stop` | Stop | やめる |
| `speed` | Speed | 速さ |
| `searching` | Looking for a way to finish… | 最後までの手順を探しています… |
| `cancelSearch` | Stop searching | 探すのをやめる |
| `cannot` | The goal cannot be reached from here. | ここからはゴールできません。 |
| `goBack` | Go back to where it can still be won | まだ解ける所まで戻る |
| `ranOut` | The search ran out before it found a way. There may still be one. | 最後まで探しきれませんでした。まだ方法があるかもしれません。 |
| `noWayBack` | No earlier position can be won. | どこまで戻っても解けません。 |
| `solvedTitle` | Solved! | 完成！ |
| `oneJump` | 1 jump | 1手 |
| `jumps` | {n} jumps | {n}手 |
| `withHelp` | with help | 手助けあり |
| `withoutHelp` | without help | 手助けなし |
| `playAgain` | Play again | もう一度 |
| `oneLeft` | {n} peg left, and no jump remains. | 石が{n}個残りました。もう飛べません。 |
| `left` | {n} pegs left, and no jump remains. | 石が{n}個残りました。もう飛べません。 |

## Challenge packs and their goals

| Pack | English | Japanese |
| --- | --- | --- |
| `english` | Crossroads | 交差点 |
| `english.centre` | Centre | 中央 |
| `english.north` | North crossing | 北の交差点 |
| `english.west` | West crossing | 西の交差点 |
| `triangle` | Three Peaks | 三つの峰 |
| `triangle.middle` | Middle row | 中央の段 |
| `triangle.west` | West slope | 西の斜面 |
| `triangle.east` | East slope | 東の斜面 |
| `european` | European Crossings | ヨーロッパの交差点 |
| `european.centre` | Centre | 中央 |
| `european.north` | North crossing | 北の交差点 |
| `european.west` | West crossing | 西の交差点 |
| `diamond` | Diamond Routes | ひし形の道 |
| `diamond.centre` | Centre | 中央 |
| `diamond.north` | North path | 北の道 |
| `diamond.west` | West path | 西の道 |
| `heart` | Heart Steps | ハートの道 |
| `heart.centre` | Heart centre | ハートの中央 |
| `heart.north` | North lobe | 北のふくらみ |
| `heart.west` | West lobe | 西のふくらみ |
| `star` | Star Points | 星の先 |
| `star.centre` | Centre | 中央 |
| `star.north` | North arm | 北の腕 |
| `star.south` | South arm | 南の腕 |
| `hexagon` | Hexagon Paths | 六角形の道 |
| `hexagon.centre` | Centre | 中央 |
| `hexagon.north` | North path | 北の道 |
| `hexagon.west` | West path | 西の道 |
| `wide` | Long Table | 長いテーブル |
| `wide.centre` | Centre | 中央 |
| `wide.north` | North lane | 北の列 |
| `wide.west` | West lane | 西の列 |
| `tall` | Narrow Garden | 細長い庭 |
| `tall.centre` | Centre | 中央 |
| `tall.north` | North lane | 北の列 |
| `tall.west` | West lane | 西の列 |

## Catalogue tags

| Tag | English | Japanese (reading) | Search terms (Japanese) |
| --- | --- | --- | --- |
| `peg-solitaire` | Peg solitaire | ペグ・ソリティア (ぺぐそりてぃあ) | ペグソリティア, pegu soritia |
| `square-lattice` | Square lattice | 四角いマス目 (しかくいますめ) | 正方格子, せいほうこうし |
| `triangular-lattice` | Triangular lattice | 三角のマス目 (さんかくのますめ) | 三角格子, さんかくこうし |
| `shaped-board` | Shaped board | 変わった形の盤 (かわったかたちのばん) | 変形盤, へんけいばん |
| `triangular-board` | Triangular board | 三角形の盤 (さんかくけいのばん) | 三角盤, さんかくばん, sankakuban |
| `cross-board` | Cross board | 十字形の盤 (じゅうじがたのばん) | 十字盤, じゅうじばん |
| `wide-board` | Wide board | 横長の盤 (よこながのばん) | 横長盤, よこながばん |
| `tall-board` | Tall board | 縦長の盤 (たてながのばん) | 縦長盤, たてながばん |
| `centre-goal` | Centre goal | 中央がゴール (ちゅうおうがごーる) | 中央ゴール, ちゅうおうごーる, chuuou gooru |
| `off-centre-goal` | Off-centre goal | 中央以外がゴール (ちゅうおういがいがごーる) | 中央以外のゴール |
| `short-solve` | Short solve | 少ない手数 (すくないてすう) | 短手数, たんてすう, tantesuu |
| `easy` | Easy | やさしい (やさしい) | 3手, さんて |
| `medium` | Medium | ふつう (ふつう) | 6手, ろくて |
| `hard` | Hard | むずかしい (むずかしい) | 9手, きゅうて |
