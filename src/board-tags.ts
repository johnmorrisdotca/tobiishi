import type { Board, Shape } from "./board.js";
import { expandTags, type TobiishiTagId } from "./tags.data.js";

// The outline follows the built-in hole masks: both crosses have arms,
// and the wide and tall masks are full rectangles.
const OUTLINE_TAGS = {
  english: "cross-board",
  triangle: "triangular-board",
  european: "cross-board",
  diamond: "shaped-board",
  heart: "shaped-board",
  star: "shaped-board",
  hexagon: "shaped-board",
  wide: "wide-board",
  tall: "tall-board",
} as const satisfies Record<Shape, TobiishiTagId>;

export function latticeForShape(shape: Shape): Board["lattice"] {
  return shape === "triangle" || shape === "hexagon" ? "triangle" : "square";
}

export function tagsForBoard(shape: Shape): readonly TobiishiTagId[] {
  const lattice = latticeForShape(shape) === "triangle" ? "triangular-lattice" : "square-lattice";
  return expandTags([OUTLINE_TAGS[shape], lattice]);
}
