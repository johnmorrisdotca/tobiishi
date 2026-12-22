export const TAG_DEFINITIONS = [
  {
    id: "peg-solitaire",
    en: "Peg solitaire",
    ja: "ペグ・ソリティア",
    fr: "Solitaire à billes",
    reading: "ぺぐそりてぃあ",
    search: { en: ["peg puzzle"], ja: ["ペグソリティア", "pegu soritia"], fr: ["jeu du solitaire"] },
  },
  {
    id: "square-lattice",
    en: "Square lattice",
    ja: "四角いマス目",
    fr: "Grille carrée",
    reading: "しかくいますめ",
    parent: "peg-solitaire",
    search: { en: ["square grid", "orthogonal grid"], ja: ["正方格子", "せいほうこうし"], fr: ["quadrillage carré"] },
  },
  {
    id: "triangular-lattice",
    en: "Triangular lattice",
    ja: "三角のマス目",
    fr: "Grille triangulaire",
    reading: "さんかくのますめ",
    parent: "peg-solitaire",
    search: {
      en: ["triangular grid", "six jump directions"],
      ja: ["三角格子", "さんかくこうし"],
      fr: ["réseau triangulaire", "six directions"],
    },
  },
  {
    id: "shaped-board",
    en: "Shaped board",
    ja: "変わった形の盤",
    fr: "Plateau de forme découpée",
    reading: "かわったかたちのばん",
    parent: "peg-solitaire",
    search: { en: ["shaped boards", "non-rectangular board"], ja: ["変形盤", "へんけいばん"], fr: ["plateau découpé"] },
  },
  {
    id: "triangular-board",
    en: "Triangular board",
    ja: "三角形の盤",
    fr: "Plateau triangulaire",
    reading: "さんかくけいのばん",
    parent: "shaped-board",
    search: { en: ["triangle board"], ja: ["三角盤", "さんかくばん", "sankakuban"], fr: ["plateau en triangle"] },
  },
  {
    id: "cross-board",
    en: "Cross board",
    ja: "十字形の盤",
    fr: "Plateau en croix",
    reading: "じゅうじがたのばん",
    parent: "shaped-board",
    search: { en: ["cross-shaped board"], ja: ["十字盤", "じゅうじばん"], fr: ["plateaux en croix"] },
  },
  {
    id: "wide-board",
    en: "Wide board",
    ja: "横長の盤",
    fr: "Plateau large",
    reading: "よこながのばん",
    parent: "peg-solitaire",
    search: { en: ["wide rectangle"], ja: ["横長盤", "よこながばん"], fr: ["rectangle horizontal"] },
  },
  {
    id: "tall-board",
    en: "Tall board",
    ja: "縦長の盤",
    fr: "Plateau haut",
    reading: "たてながのばん",
    parent: "peg-solitaire",
    search: { en: ["tall rectangle"], ja: ["縦長盤", "たてながばん"], fr: ["rectangle vertical"] },
  },
  {
    id: "centre-goal",
    en: "Centre goal",
    ja: "中央がゴール",
    fr: "Arrivée au centre",
    reading: "ちゅうおうがごーる",
    search: {
      en: ["centre finish", "center finish", "center goal"],
      ja: ["中央ゴール", "ちゅうおうごーる", "chuuou gooru"],
      fr: ["objectif central", "finir au centre"],
    },
  },
  {
    id: "off-centre-goal",
    en: "Off-centre goal",
    ja: "中央以外がゴール",
    fr: "Arrivée décentrée",
    reading: "ちゅうおういがいがごーる",
    search: { en: ["off-centre finish", "off-center goal"], ja: ["中央以外のゴール"], fr: ["objectif décentré"] },
  },
  {
    id: "short-solve",
    en: "Short solve",
    ja: "少ない手数",
    fr: "Solution courte",
    reading: "すくないてすう",
    search: { en: ["few jumps", "short solution"], ja: ["短手数", "たんてすう", "tantesuu"], fr: ["peu de sauts"] },
  },
  {
    id: "easy",
    en: "Easy",
    ja: "やさしい",
    fr: "Facile",
    reading: "やさしい",
    parent: "short-solve",
    search: { en: ["3 jumps", "three jumps"], ja: ["3手", "さんて"], fr: ["3 sauts", "trois sauts"] },
  },
  {
    id: "medium",
    en: "Medium",
    ja: "ふつう",
    fr: "Intermédiaire",
    reading: "ふつう",
    search: { en: ["6 jumps", "six jumps"], ja: ["6手", "ろくて"], fr: ["6 sauts", "six sauts"] },
  },
  {
    id: "hard",
    en: "Hard",
    ja: "むずかしい",
    fr: "Difficile",
    reading: "むずかしい",
    search: { en: ["9 jumps", "nine jumps"], ja: ["9手", "きゅうて"], fr: ["9 sauts", "neuf sauts"] },
  },
] as const;

/** A stable ID in the board and challenge tag vocabulary.
 *
 * @example
 * ```ts
 * import type { TobiishiTagId } from "@johnmorrisdotca/tobiishi";
 *
 * const id: TobiishiTagId = "centre-goal";
 * console.log(id);
 * ```
 */
export type TobiishiTagId = (typeof TAG_DEFINITIONS)[number]["id"];

/** A board or challenge kind with its localized name and optional parent.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/tobiishi";
 * import type { TobiishiTag } from "@johnmorrisdotca/tobiishi";
 *
 * const tag: TobiishiTag = TAGS[0]!;
 * console.log(tag.en);
 * ```
 */
export type TobiishiTag = Readonly<{
  id: TobiishiTagId;
  en: string;
  ja: string;
  fr: string;
  reading: string;
  parent?: TobiishiTagId;
}>;

/** The English, Japanese and French vocabulary for board and challenge tags.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(TAGS.find((tag) => tag.id === "short-solve")?.en);
 * ```
 */
export const TAGS: readonly TobiishiTag[] = Object.freeze(
  TAG_DEFINITIONS.map(({ search: _search, ...tag }) => Object.freeze(tag)),
);

export const TAG_SEARCH_TERMS = TAG_DEFINITIONS.map(
  ({ id, en, ja, fr, reading, search }) =>
    [id, [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr]] as readonly [
      TobiishiTagId,
      readonly string[],
    ],
);

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

export function expandTags(tags: readonly TobiishiTagId[]): readonly TobiishiTagId[] {
  const expanded = new Set<TobiishiTagId>();
  for (const tag of tags) {
    for (let id: TobiishiTagId | undefined = tag; id !== undefined && !expanded.has(id); id = parents.get(id)) {
      expanded.add(id);
    }
  }
  return Object.freeze([...expanded].sort());
}
