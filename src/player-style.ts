import type { Shape } from "./board.js";

export const SHAPE_NOTES: Record<Shape, [string, string]> = {
  english: [
    "The classic cross: jump horizontally or vertically and finish at the centre.",
    "昔ながらの十字盤。縦横に飛び越え、中央に石を1つ残します。",
  ],
  triangle: [
    "The classic triangle: six jump directions, and the last stone may be anywhere.",
    "三角盤では6方向に飛び越えます。最後の石はどの穴でもかまいません。",
  ],
  european: [
    "A generated European-board challenge. Jump horizontally or vertically; finish at the marked hole.",
    "ヨーロッパ盤の問題。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
  diamond: [
    "A generated diamond challenge. Jump horizontally or vertically; finish at the marked hole.",
    "ひし形盤の問題。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
  heart: [
    "A heart-shaped challenge. Jump horizontally or vertically; finish at the marked hole.",
    "ハート形の問題。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
  star: [
    "A star-shaped challenge. Jump horizontally or vertically; finish at the marked hole.",
    "星形の問題。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
  hexagon: [
    "A hexagonal outline with six jump directions. Finish at the marked hole.",
    "六角形の盤では6方向に飛び越えます。目印の穴に石を1つ残します。",
  ],
  wide: [
    "A wide 9 × 5 challenge. Jump horizontally or vertically; finish at the marked hole.",
    "9 × 5の横長盤。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
  tall: [
    "A tall 5 × 9 challenge. Jump horizontally or vertically; finish at the marked hole.",
    "5 × 9の縦長盤。縦横に飛び越え、目印の穴に石を1つ残します。",
  ],
};
export const PLAYER_STYLE = [
  ".tobiishi{font:16px/1.5 var(--font,system-ui,sans-serif);color:inherit;max-width:600px;margin:auto}",
  ".tobiishi *{box-sizing:border-box}",
  ":where(.tobiishi) :where(button,select,summary,label,input[type=range],input[type=checkbox],input[type=radio],[role=button],[role=tab]){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}",
  ".tobiishi button,.tobiishi select{font:inherit;border:1px solid var(--rule,#ddd6c6);border-radius:12px;background:var(--surface,#fbf8f1);color:var(--ink,#1f2320);padding:8px 12px;min-height:44px}",
  ".tobiishi button:focus-visible,.tobiishi select:focus-visible{outline:3px solid var(--accent,#b5452c);outline-offset:3px}",
  ".tobiishi .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}",
  ".tobiishi .board{position:relative;width:100%;touch-action:manipulation}",
  ".tobiishi svg{display:block;width:100%;height:auto}",
  ".tobiishi .cell{position:absolute;border:0;background:transparent;padding:0;border-radius:50%;min-height:0;aspect-ratio:1}",
  ".tobiishi .cell.legal{box-shadow:inset 0 0 0 3px var(--accent,#b5452c)}",
  ".tobiishi h2{font-weight:500;margin:0}",
  ".tobiishi .status{min-height:48px;margin:4px 0}",
  ".tobiishi .status[data-won]{font-size:1.25em}",
  ".tobiishi .unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}",
  ".tobiishi [disabled]{opacity:.45}",
  ".tobiishi .board[data-view='3d']{touch-action:pan-y;cursor:grab}",
  ".tobiishi .board[data-view='3d'][data-zoomed]{overflow:hidden}",
  ".tobiishi .board[data-view='3d'][data-zoomed] svg{overflow:hidden}",
  ".tobiishi .board[data-view='3d'][data-dragging]{cursor:grabbing}",
  ".tobiishi .board[data-view='3d'] .cell{transform:translate(-50%,-50%);cursor:pointer;box-shadow:none}",
  "@media (pointer:coarse){.tobiishi .board[data-view='3d'] .cell{min-width:44px}}",
  ".tobiishi .tray{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}",
  ".tobiishi .tray p{margin:0}",
  ".tobiishi .tray-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px}",
  ".tobiishi .tray .controls{margin:0}",
  ".tobiishi .tray button{padding:8px 10px}",
  ".tobiishi .tray [aria-pressed='true']{box-shadow:inset 0 0 0 3px var(--accent,#b5452c)}",
  ".tobiishi .finish-ring{position:absolute;aspect-ratio:1;border-radius:50%;pointer-events:none;box-shadow:0 0 0 3px #ffd36b,0 0 18px 6px rgba(255,211,107,.75)}",
  "@keyframes tobiishi-ring{from{transform:scale(2);opacity:0}to{transform:scale(1);opacity:1}}",
  "@keyframes tobiishi-lift{45%{transform:translateY(-9px)}}",
  "@media (prefers-reduced-motion:no-preference){.tobiishi .fresh .finish-ring{animation:tobiishi-ring .9s ease-out}.tobiishi .fresh g[data-cell] circle:is([r='19'],[r='5']){animation:tobiishi-lift 1s ease-in-out}}",
].join("");
