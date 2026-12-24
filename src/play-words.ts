/** The words of the play-out and the result, in English, Japanese and French. Kept beside `STRINGS` rather than in it, so
 * that the main entry carries none of them.
 *
 * @example
 * ```ts
 * import { PLAY_WORDS } from "@johnmorrisdotca/tobiishi/play";
 *
 * console.log(PLAY_WORDS.ja.playOut);
 * ```
 */
export const PLAY_WORDS = {
  en: {
    playOut: "Play it out",
    pause: "Pause",
    resume: "Play",
    stepForward: "Step forward",
    stepBack: "Step back",
    stop: "Stop",
    speed: "Speed",
    searching: "Looking for a way to finish…",
    cancelSearch: "Stop searching",
    cannot: "The goal cannot be reached from here.",
    goBack: "Go back to where it can still be won",
    ranOut: "The search ran out before it found a way. There may still be one.",
    noWayBack: "No earlier position can be won.",
    oneJump: "1 jump",
    jumps: "{n} jumps",
    withHelp: "with help",
    withoutHelp: "without help",
    playAgain: "Play again",
    oneLeft: "{n} peg left.",
    left: "{n} pegs left.",
  },
  ja: {
    playOut: "自動で最後まで",
    pause: "一時停止",
    resume: "再生",
    stepForward: "1手進む",
    stepBack: "1手戻る",
    stop: "やめる",
    speed: "速さ",
    searching: "最後までの手順を探しています…",
    cancelSearch: "探すのをやめる",
    cannot: "ここからはゴールできません。",
    goBack: "まだ解けるところまで戻る",
    ranOut: "手順を探しきれませんでした。まだ解けるかもしれません。",
    noWayBack: "どこまで戻っても解けません。",
    oneJump: "1手",
    jumps: "{n}手",
    withHelp: "手助けあり",
    withoutHelp: "手助けなし",
    playAgain: "もう一度",
    oneLeft: "石が{n}個残りました。",
    left: "石が{n}個残りました。",
  },
  fr: {
    playOut: "Voir la solution",
    pause: "Pause",
    resume: "Reprendre",
    stepForward: "Coup suivant",
    stepBack: "Coup précédent",
    stop: "Arrêter",
    speed: "Vitesse",
    searching: "Recherche d'une solution…",
    cancelSearch: "Arrêter la recherche",
    cannot: "Impossible d'atteindre le trou d'arrivée à partir d'ici.",
    goBack: "Revenir là où on peut encore gagner",
    ranOut: "La recherche s'est arrêtée avant de trouver une solution. Il en existe peut-être une.",
    noWayBack: "Aucune position précédente ne permet de gagner.",
    oneJump: "1 saut",
    jumps: "{n} sauts",
    withHelp: "avec aide",
    withoutHelp: "sans aide",
    playAgain: "Rejouer",
    oneLeft: "Il reste {n} bille.",
    left: "Il reste {n} billes.",
  },
} as const;
