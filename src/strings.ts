/** Localized English, Japanese and French labels used by the player.
 *
 * @example
 * ```ts
 * import { STRINGS } from "@johnmorrisdotca/tobiishi/play";
 *
 * console.log(STRINGS.ja.title);
 * ```
 */
export const STRINGS = {
  en: {
    title: "Peg Solitaire",
    instructions:
      "Choose a peg, then an empty hole two spaces away. Jump over one peg to remove it. Leave one peg; if a hole is marked, finish there.",
    newChallenge: "New challenge",
    undo: "Undo",
    restart: "Restart",
    hint: "Hint",
    remaining: "pegs left.",
    won: "Solved — one peg remains!",
    stuck: "No jumps remain. Undo a move to try another path.",
    selected: "Selected",
    peg: "Peg",
    hole: "Empty hole",
    target: "goal",
    limit: "No hint found within the search budget.",
    impossible: "This position cannot reach the goal.",
    move: "Jump made.",
    change: "Board",
    material: "Pieces",
    help: "Hints use a bounded search; they can take a moment on a full board.",
    shape_english: "English cross",
    shape_triangle: "Triangle",
    shape_european: "European challenge",
    shape_diamond: "Diamond challenge",
    shape_heart: "Heart challenge",
    shape_star: "Star challenge",
    shape_hexagon: "Hexagon challenge",
    shape_wide: "Wide challenge · 9 × 5",
    shape_tall: "Tall challenge · 5 × 9",
    customBoard: "Custom board",
    material_stone: "stone",
    material_wood: "wood",
    material_glass: "glass",
  },
  ja: {
    title: "ペグ・ソリティア",
    instructions:
      "石を選び、2つ先の空いた穴を選びます。間の石を飛び越えると、その石が取り除かれます。石を1つ残しましょう。目印がある場合は、その穴で終えます。",
    newChallenge: "新しい問題",
    undo: "戻す",
    restart: "やり直す",
    hint: "ヒント",
    remaining: "個の石が残っています。",
    won: "完成！石が1つ残りました。",
    stuck: "動かせる石がありません。戻して別の道を試しましょう。",
    selected: "選択中",
    peg: "石",
    hole: "空いた穴",
    target: "ゴール",
    limit: "探索回数の上限までにヒントが見つかりませんでした。",
    impossible: "この配置からはゴールに到達できません。",
    move: "石を動かしました。",
    change: "盤",
    material: "石の素材",
    help: "ヒントには探索回数の上限があります。石が多い盤では少し時間がかかります。",
    shape_english: "イギリス盤",
    shape_triangle: "三角盤",
    shape_european: "ヨーロッパ盤チャレンジ",
    shape_diamond: "ひし形盤チャレンジ",
    shape_heart: "ハート盤チャレンジ",
    shape_star: "星形盤チャレンジ",
    shape_hexagon: "六角盤チャレンジ",
    shape_wide: "横長盤 · 9 × 5",
    shape_tall: "縦長盤 · 5 × 9",
    customBoard: "自分の盤",
    material_stone: "石",
    material_wood: "木",
    material_glass: "ガラス",
  },
  fr: {
    title: "Solitaire à billes",
    instructions:
      "Choisissez une bille, puis un trou vide situé deux cases plus loin. Sautez par-dessus une bille pour la retirer. Terminez avec une seule bille; si un trou est marqué, elle doit s'y trouver.",
    newChallenge: "Nouveau défi",
    undo: "Annuler",
    restart: "Recommencer",
    hint: "Indice",
    remaining: "billes restantes.",
    won: "Résolu — il ne reste qu'une bille!",
    stuck: "Plus aucun saut possible. Annulez un coup pour essayer un autre chemin.",
    selected: "Sélectionnée",
    peg: "Bille",
    hole: "Trou vide",
    target: "arrivée",
    limit: "Aucun indice trouvé dans les limites de la recherche.",
    impossible: "Cette position ne permet pas d'atteindre le trou d'arrivée.",
    move: "Saut effectué.",
    change: "Plateau",
    material: "Matériau des billes",
    help: "Les indices reposent sur une recherche limitée; ils peuvent prendre un moment sur un plateau plein.",
    shape_english: "Plateau anglais",
    shape_triangle: "Triangle",
    shape_european: "Défi européen",
    shape_diamond: "Défi en losange",
    shape_heart: "Défi en cœur",
    shape_star: "Défi en étoile",
    shape_hexagon: "Défi hexagonal",
    shape_wide: "Défi en largeur · 9 × 5",
    shape_tall: "Défi en hauteur · 5 × 9",
    customBoard: "Plateau personnalisé",
    material_stone: "pierre",
    material_wood: "bois",
    material_glass: "verre",
  },
} as const;
/** Supported player interface languages.
 *
 * @example
 * ```ts
 * import type { Language } from "@johnmorrisdotca/tobiishi/play";
 *
 * const value: Language = "ja";
 * console.log(value);
 * ```
 */
export type Language = keyof typeof STRINGS;
