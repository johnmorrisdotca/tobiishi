import type { Board } from "./board.js";
import { pointOf } from "./draw.js";
import type { Game } from "./game.js";
import { contourOf, type Point2 } from "./outline3d.js";

/** Where the 3D board is seen from.
 *
 * @example
 * ```ts
 * import type { View3d } from "@johnmorrisdotca/tobiishi/3d";
 *
 * const view: View3d = { yaw: 30, tilt: 40, zoom: 1, panX: 0, panY: 0 };
 * console.log(view.tilt);
 * ```
 */
export type View3d = Readonly<{
  /** Degrees the board is turned about its own upright; a larger number carries its near edge to the right. */
  yaw: number;
  /** Degrees the eye is tipped from straight above: 0 looks down on the board, 60 is the lowest. */
  tilt: number;
  /** Size, where 1 fits the board in its box. */
  zoom: number;
  /** How far the picture is moved across and down, in the drawing's own units. */
  panX: number;
  panY: number;
}>;

/** The view a 3D board opens at.
 *
 * @example
 * ```ts
 * import { DEFAULT_VIEW3D } from "@johnmorrisdotca/tobiishi/3d";
 *
 * console.log(DEFAULT_VIEW3D);
 * ```
 */
export const DEFAULT_VIEW3D: View3d = Object.freeze({ yaw: 0, tilt: 35, zoom: 1, panX: 0, panY: 0 });

/** The furthest a view may tip or zoom.
 *
 * @example
 * ```ts
 * import { VIEW3D_LIMITS } from "@johnmorrisdotca/tobiishi/3d";
 *
 * console.log(VIEW3D_LIMITS.tiltMax);
 * ```
 */
export const VIEW3D_LIMITS = Object.freeze({ tiltMin: 0, tiltMax: 60, zoomMin: 0.6, zoomMax: 2 });

/** A view with every number present and inside its limits.
 *
 * @param view - Any part of a view; a number that is missing or not finite takes the default.
 * @returns A complete view, turned into -180 to 180 and held inside the limits.
 * @example
 * ```ts
 * import { viewOf } from "@johnmorrisdotca/tobiishi/3d";
 *
 * console.log(viewOf({ yaw: 200, tilt: 90 }));
 * ```
 */
export function viewOf(view: Partial<View3d> = {}): View3d {
  const number = (value: number | undefined, usual: number) => (Number.isFinite(value) ? value! : usual);
  const { tiltMin, tiltMax, zoomMin, zoomMax } = VIEW3D_LIMITS;
  const yaw = number(view.yaw, DEFAULT_VIEW3D.yaw);
  return {
    yaw: ((((yaw + 180) % 360) + 360) % 360) - 180,
    tilt: Math.min(tiltMax, Math.max(tiltMin, number(view.tilt, DEFAULT_VIEW3D.tilt))),
    zoom: Math.min(zoomMax, Math.max(zoomMin, number(view.zoom, DEFAULT_VIEW3D.zoom))),
    panX: Math.min(2000, Math.max(-2000, number(view.panX, 0))),
    panY: Math.min(2000, Math.max(-2000, number(view.panY, 0))),
  };
}

export type { Point2 };
export type Seen = { x: number; y: number; depth: number; scale: number };

export const BALL = 20;
/** How far a resting ball sits down into its dimple. */
export const SINK = 8;
export const THICK = 34;
const MARGIN = 40;

type Shape3 = {
  cells: Point2[];
  centre: Point2;
  radius: number;
  round: boolean;
  notched: boolean;
  rims: Map<number, Point2[][]>;
};

/** A missing hole with board on most sides of it is a notch in the outline, as at the top of the heart. */
function isNotched({ cells, lattice }: Board): boolean {
  const holes = new Set(cells.map((c) => `${c.x},${c.y}`));
  const steps =
    lattice === "triangle"
      ? [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [1, 1],
          [-1, -1],
        ]
      : [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
  return cells.some((c) =>
    steps.some(([dx, dy]) => {
      const x = c.x + dx!;
      const y = c.y + dy!;
      return (
        !holes.has(`${x},${y}`) && steps.filter(([u, v]) => holes.has(`${x + u!},${y + v!}`)).length > steps.length / 2
      );
    }),
  );
}

const shapes = new WeakMap<Board, Shape3>();

function hull(points: Point2[]): Point2[] {
  if (points.length < 2) return points;
  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const turn = (o: Point2, a: Point2, b: Point2) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (list: Point2[]) => {
    const out: Point2[] = [];
    for (const point of list) {
      while (out.length > 1 && turn(out.at(-2)!, out.at(-1)!, point) <= 1e-7) out.pop();
      out.push(point);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

/** The board's outline, the margin less `inset` out from the holes: their swollen hull, or a line that follows a notch. */
export function rimOf(shape: Shape3, inset: number): Point2[][] {
  let rim = shape.rims.get(inset);
  if (!rim) {
    const radius = MARGIN - inset;
    rim = shape.notched
      ? contourOf(shape.cells, radius)
      : [
          hull(
            hull(shape.cells).flatMap((cell) =>
              Array.from({ length: 40 }, (_, i) => ({
                x: cell.x + radius * Math.cos((i * Math.PI) / 20),
                y: cell.y + radius * Math.sin((i * Math.PI) / 20),
              })),
            ),
          ),
        ];
    shape.rims.set(inset, rim);
  }
  return rim;
}

export function shapeOf(game: Game): Shape3 {
  let shape = shapes.get(game.board);
  if (shape) return shape;
  const cells = game.board.cells.map((_, i) => pointOf(game, i));
  const middle = (values: number[]) => (Math.min(...values) + Math.max(...values)) / 2;
  const centre = { x: middle(cells.map((p) => p.x)), y: middle(cells.map((p) => p.y)) };
  // Walking towards the furthest hole in ever smaller steps finds the middle of the smallest circle round them.
  for (let step = 2; step < 200; step += 1) {
    let far = cells[0]!;
    for (const p of cells)
      if (Math.hypot(p.x - centre.x, p.y - centre.y) > Math.hypot(far.x - centre.x, far.y - centre.y)) far = p;
    centre.x += (far.x - centre.x) / step;
    centre.y += (far.y - centre.y) / step;
  }
  shape = { cells, centre, radius: 0, round: false, notched: isNotched(game.board), rims: new Map() };
  const rim = rimOf(shape, 0).flat();
  shape.radius = Math.max(...rim.map((p) => Math.hypot(p.x - centre.x, p.y - centre.y)));
  // The narrowest half-width of the outline, over every direction, against its widest reach.
  const inner = Math.min(
    ...Array.from({ length: 36 }, (_, i) => {
      const a = (i * Math.PI) / 18;
      return Math.max(...rim.map((p) => (p.x - centre.x) * Math.cos(a) + (p.y - centre.y) * Math.sin(a)));
    }),
  );
  shape.round = inner / shape.radius > 0.72;
  shapes.set(game.board, shape);
  return shape;
}

export type Camera = {
  /** A point over the board, `z` above its top, as it lands in the drawing. */
  see: (x: number, y: number, z?: number) => Seen;
  view: View3d;
  cos: number;
  sin: number;
};

/** The camera that fits this board, at this view, into the flat drawing's own box. */
export function cameraOf(game: Game, given: Partial<View3d>, width: number, height: number): Camera {
  const view = viewOf(given);
  const shape = shapeOf(game);
  const tilt = (view.tilt * Math.PI) / 180;
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  const distance = shape.radius * 4.5;
  const project = (yaw: number) => {
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    return (x: number, y: number, z: number) => {
      const dx = x - shape.centre.x;
      const dy = y - shape.centre.y;
      const across = dx * c + dy * s;
      const along = dy * c - dx * s;
      const depth = along * sin + z * cos;
      const near = distance / (distance - depth);
      return { x: across * near, y: (along * cos - z * sin) * near, depth, scale: near };
    };
  };
  const extent = (yaw: number) => {
    const at = project(yaw);
    let side = 0;
    let top = 0;
    let bottom = 0;
    const take = (p: Seen, r: number) => {
      side = Math.max(side, Math.abs(p.x) + r);
      top = Math.min(top, p.y - r);
      bottom = Math.max(bottom, p.y + r);
    };
    for (const p of rimOf(shape, 0).flat()) {
      take(at(p.x, p.y, 0), 0);
      take(at(p.x, p.y, -THICK), 0);
    }
    for (const p of shape.cells) take(at(p.x, p.y, BALL - SINK), BALL);
    return { side, top, bottom };
  };
  const yaw = (view.yaw * Math.PI) / 180;
  let box = extent(yaw);
  // A nearly round board keeps one size while it turns; a long one grows and shrinks to fill its box.
  if (shape.round) {
    for (let i = 0; i < 24; i += 1) {
      const other = extent((i * Math.PI) / 12);
      box = {
        side: Math.max(box.side, other.side),
        top: Math.min(box.top, other.top),
        bottom: Math.max(box.bottom, other.bottom),
      };
    }
  }
  const scale = Math.min((width - 8) / (2 * box.side), (height - 8) / (box.bottom - box.top)) * view.zoom;
  const middle = (box.top + box.bottom) / 2;
  const at = project(yaw);
  return {
    view,
    cos,
    sin,
    see: (x, y, z = 0) => {
      const p = at(x, y, z);
      return {
        x: width / 2 + p.x * scale + view.panX,
        y: height / 2 + (p.y - middle) * scale + view.panY,
        depth: p.depth,
        scale: p.scale * scale,
      };
    },
  };
}
