import { latticeForShape, tagsForBoard } from "./board-tags.js";
import type { TobiishiTagId } from "./tags.data.js";

/** A hole's stable coordinate within a board shape, independent of its drawing.
 *
 * @example
 * ```ts
 * import type { Cell } from "@johnmorrisdotca/tobiishi";
 *
 * const value: Cell = {x:0,y:0};
 * console.log(value);
 * ```
 */
export type Cell = Readonly<{ x: number; y: number }>;
/** A legal solitaire jump from an occupied hole over a peg to an empty hole.
 *
 * @example
 * ```ts
 * import type { Jump } from "@johnmorrisdotca/tobiishi";
 *
 * const value: Jump = {from:0,over:1,to:2};
 * console.log(value);
 * ```
 */
export type Jump = Readonly<{ from: number; over: number; to: number }>;
/** Immutable hole lattice and all legal jump triples for a board.
 *
 * @example
 * ```ts
 * import { makeBoard } from "@johnmorrisdotca/tobiishi";
 * import type { Board } from "@johnmorrisdotca/tobiishi";
 *
 * const board = makeBoard("Three holes",[{x:0,y:0},{x:1,y:0},{x:2,y:0}]);
 * const value: Board = board;
 * console.log(value);
 * ```
 */
export type Board = Readonly<{
  name: string;
  lattice: "square" | "triangle";
  cells: readonly Cell[];
  jumps: readonly Jump[];
}>;
/** Built-in board outlines supported by the player and challenge packs.
 *
 * @example
 * ```ts
 * import type { Shape } from "@johnmorrisdotca/tobiishi";
 *
 * const value: Shape = "triangle";
 * console.log(value);
 * ```
 */
export type Shape = "english" | "european" | "triangle" | "diamond" | "heart" | "star" | "hexagon" | "wide" | "tall";
/** Built-in shape names in player-menu order.
 *
 * @example
 * ```ts
 * import { SHAPES } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(SHAPES);
 * ```
 */
export const SHAPES: readonly Shape[] = [
  "english",
  "triangle",
  "european",
  "diamond",
  "heart",
  "star",
  "hexagon",
  "wide",
  "tall",
];
/** Orthogonal direction steps used by square-lattice boards.
 *
 * @example
 * ```ts
 * import { SQUARE_STEPS } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(SQUARE_STEPS);
 * ```
 */
export const SQUARE_STEPS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
/** Six jump directions used by the triangular lattice.
 *
 * @example
 * ```ts
 * import { TRIANGLE_STEPS } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(TRIANGLE_STEPS);
 * ```
 */
export const TRIANGLE_STEPS = [...SQUARE_STEPS, [1, 1], [-1, -1]] as const;

/** Make a board from holes and a lattice; absent holes cannot be crossed.
 *
 * @param name - A nonempty native board name of at most 100 characters.
 * @param cells - Distinct valid integer-coordinate holes, in stable index order; at most 128.
 * @param lattice - The native square or triangular jump lattice.
 * @returns Make a board from holes and a lattice; absent holes cannot be crossed.
 * @example
 * ```ts
 * import { makeBoard } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(makeBoard("Three holes",[{x:0,y:0},{x:1,y:0},{x:2,y:0}]).jumps.length);
 * ```
 */
export function makeBoard(name: string, cells: readonly Cell[], lattice: Board["lattice"] = "square"): Board {
  if (
    typeof name !== "string" ||
    !name ||
    name.length > 100 ||
    !Array.isArray(cells) ||
    cells.length < 1 ||
    cells.length > 128 ||
    !["square", "triangle"].includes(lattice)
  )
    throw new RangeError("Invalid board");
  const keys = new Map<string, number>();
  cells.forEach((cell, i) => {
    const key = `${cell.x},${cell.y}`;
    if (
      !Number.isSafeInteger(cell.x) ||
      !Number.isSafeInteger(cell.y) ||
      Math.abs(cell.x) > 100 ||
      Math.abs(cell.y) > 100 ||
      keys.has(key)
    )
      throw new RangeError("Invalid hole");
    keys.set(key, i);
  });
  const jumps: Jump[] = [];
  cells.forEach(({ x, y }, from) => {
    for (const [dx, dy] of lattice === "triangle" ? TRIANGLE_STEPS : SQUARE_STEPS) {
      const over = keys.get(`${x + dx},${y + dy}`);
      const to = keys.get(`${x + dx * 2},${y + dy * 2}`);
      if (over !== undefined && to !== undefined) jumps.push(Object.freeze({ from, over, to }));
    }
  });
  return Object.freeze({
    name,
    lattice,
    cells: Object.freeze(cells.map((cell) => Object.freeze({ ...cell }))),
    jumps: Object.freeze(jumps),
  });
}

/** Creates a square-lattice rectangle, including supported wide and tall boards.
 *
 * @param width - The validated rectangle width in holes.
 * @param height - The validated rectangle height in holes.
 * @returns Creates a square-lattice rectangle, including supported wide and tall boards.
 * @example
 * ```ts
 * import { rectangleBoard } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(rectangleBoard(3,3).cells.length);
 * ```
 */
export function rectangleBoard(width: number, height: number): Board {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 3 ||
    height < 3 ||
    width > 32 ||
    height > 32 ||
    width * height > 128
  )
    throw new RangeError("Invalid rectangle dimensions");
  return makeBoard(
    `rectangle-${width}x${height}`,
    Array.from({ length: width * height }, (_, i) => ({ x: i % width, y: Math.floor(i / width) })),
  );
}
/** A familiar lattice or a shaped outline. Shapes describe holes, never a different capture rule.
 *
 * @param shape - One of the built-in SHAPES.
 * @returns The built-in board geometry and its tags.
 * @example
 * ```ts
 * import { boardOf } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(boardOf("triangle").cells.length);
 * ```
 */
export function boardOf(shape: Shape = "english"): Board & Readonly<{ tags: readonly TobiishiTagId[] }> {
  if (!SHAPES.includes(shape)) throw new RangeError("Unknown shape");
  return Object.freeze({ ...buildBoard(shape), tags: tagsForBoard(shape) });
}

function buildBoard(shape: Shape): Board {
  if (shape === "wide" || shape === "tall") {
    const board = rectangleBoard(shape === "wide" ? 9 : 5, shape === "wide" ? 5 : 9);
    return makeBoard(shape, board.cells);
  }
  const cells: Cell[] = [];
  if (shape === "heart" || shape === "star") {
    const rows =
      shape === "heart"
        ? [".###.###.", "#########", "#########", ".#######.", "..#####..", "...###...", "....#...."]
        : [
            ".....#.....",
            "....###....",
            "....###....",
            ".#########.",
            "..#######..",
            "...#####...",
            "...#####...",
            "..###.###..",
            "..##...##..",
            ".###...###.",
          ];
    rows.forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === "#") cells.push({ x, y });
      });
    });
    return makeBoard(shape, cells);
  }
  if (shape === "hexagon") {
    for (let y = -3; y <= 3; y += 1)
      for (let x = -3; x <= 3; x += 1)
        if (Math.max(Math.abs(x), Math.abs(y), Math.abs(x - y)) <= 3) cells.push({ x: x + 3, y: y + 3 });
    return makeBoard(shape, cells, latticeForShape(shape));
  }
  for (let y = 0; y < (shape === "triangle" ? 5 : 7); y += 1)
    for (let x = 0; x < (shape === "triangle" ? 5 : 7); x += 1) {
      const cross = (x >= 2 && x <= 4) || (y >= 2 && y <= 4);
      if (
        (shape === "triangle" && x <= y) ||
        (shape === "english" && cross) ||
        (shape === "european" && (cross || ([1, 5].includes(x) && [1, 5].includes(y)))) ||
        (shape === "diamond" && Math.abs(x - 3) + Math.abs(y - 3) <= 3)
      )
        cells.push({ x, y });
    }
  return makeBoard(shape, cells, latticeForShape(shape));
}
