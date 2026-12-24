/** The outline of a board that has a notch in it, which a hull would fill in: a line a fixed way out from the holes. */
export type Point2 = { x: number; y: number };

/** Holes this close belong to one solid piece of board: a square's diagonal, or a triangle's side. */
const NEAR = 86;
const STEP = 5;

type Segment = readonly [Point2, Point2];
type Triangle = readonly [Point2, Point2, Point2];

function toSegment(p: Point2, [a, b]: Segment): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}

function inside(p: Point2, [a, b, c]: Triangle): boolean {
  const side = (u: Point2, v: Point2) => Math.sign((v.x - u.x) * (p.y - u.y) - (v.y - u.y) * (p.x - u.x));
  const turns = [side(a, b), side(b, c), side(c, a)];
  return !(turns.includes(1) && turns.includes(-1));
}

/** Drop the points a straight run of the outline does not need. */
function thin(points: Point2[]): Point2[] {
  const keep = (from: number, to: number): Point2[] => {
    let far = from;
    let most = 0.7;
    for (let i = from + 1; i < to; i += 1) {
      const d = toSegment(points[i]!, [points[from]!, points[to]!]);
      if (d > most) {
        most = d;
        far = i;
      }
    }
    return far === from ? [points[from]!] : [...keep(from, far), ...keep(far, to)];
  };
  const half = points.length >> 1;
  return [...keep(0, half), ...keep(half, points.length - 1), points.at(-1)!];
}

/** Closed loops a distance `radius` out from the holes and the board between neighbouring holes. */
export function contourOf(cells: readonly Point2[], radius: number): Point2[][] {
  const close = (a: Point2, b: Point2) => Math.hypot(a.x - b.x, a.y - b.y) <= NEAR;
  const segments: Segment[] = cells.map((c) => [c, c]);
  const triangles: Triangle[] = [];
  cells.forEach((a, i) => {
    cells.forEach((b, j) => {
      if (j <= i || !close(a, b)) return;
      segments.push([a, b]);
      for (let k = j + 1; k < cells.length; k += 1)
        if (close(a, cells[k]!) && close(b, cells[k]!)) triangles.push([a, b, cells[k]!]);
    });
  });
  const left = Math.min(...cells.map((c) => c.x)) - radius - 2 * STEP;
  const top = Math.min(...cells.map((c) => c.y)) - radius - 2 * STEP;
  const across = Math.ceil((Math.max(...cells.map((c) => c.x)) + radius + 2 * STEP - left) / STEP) + 1;
  const down = Math.ceil((Math.max(...cells.map((c) => c.y)) + radius + 2 * STEP - top) / STEP) + 1;
  const field = new Float64Array(across * down).fill(radius + 2 * STEP);
  // Each piece only touches the samples within its own reach.
  const paint = (piece: readonly Point2[], value: (p: Point2) => number) => {
    const reach = radius + STEP;
    const x0 = Math.max(0, Math.floor((Math.min(...piece.map((p) => p.x)) - reach - left) / STEP));
    const x1 = Math.min(across - 1, Math.ceil((Math.max(...piece.map((p) => p.x)) + reach - left) / STEP));
    const y0 = Math.max(0, Math.floor((Math.min(...piece.map((p) => p.y)) - reach - top) / STEP));
    const y1 = Math.min(down - 1, Math.ceil((Math.max(...piece.map((p) => p.y)) + reach - top) / STEP));
    for (let y = y0; y <= y1; y += 1)
      for (let x = x0; x <= x1; x += 1) {
        const at = y * across + x;
        field[at] = Math.min(field[at]!, value({ x: left + x * STEP, y: top + y * STEP }));
      }
  };
  for (const segment of segments) paint(segment, (p) => toSegment(p, segment));
  for (const triangle of triangles) paint(triangle, (p) => (inside(p, triangle) ? 0 : radius + 2 * STEP));
  // Marching squares: each square of samples gives at most two pieces of the line, entered on one edge and left on another.
  const points = new Map<string, Point2>();
  const next = new Map<string, string>();
  const crossing = (x0: number, y0: number, x1: number, y1: number): string => {
    const key = x0 < x1 || y0 < y1 ? `${x0},${y0},${x1},${y1}` : `${x1},${y1},${x0},${y0}`;
    if (!points.has(key)) {
      const a = field[y0 * across + x0]! - radius;
      const b = field[y1 * across + x1]! - radius;
      const t = a / (a - b);
      points.set(key, { x: left + (x0 + (x1 - x0) * t) * STEP, y: top + (y0 + (y1 - y0) * t) * STEP });
    }
    return key;
  };
  for (let y = 0; y + 1 < down; y += 1)
    for (let x = 0; x + 1 < across; x += 1) {
      const corners = [
        [x, y],
        [x + 1, y],
        [x + 1, y + 1],
        [x, y + 1],
      ] as const;
      const solid = corners.map(([cx, cy]) => field[cy * across + cx]! <= radius);
      const enters: string[] = [];
      const leaves: string[] = [];
      corners.forEach(([ax, ay], i) => {
        const [bx, by] = corners[(i + 1) % 4]!;
        if (solid[i] !== solid[(i + 1) % 4]) (solid[i] ? leaves : enters).push(crossing(ax, ay, bx, by));
      });
      leaves.forEach((from, i) => {
        next.set(from, enters[i]!);
      });
    }
  const loops: Point2[][] = [];
  for (const start of [...next.keys()]) {
    const loop: Point2[] = [];
    for (let key: string | undefined = start; key !== undefined && next.has(key); ) {
      loop.push(points.get(key)!);
      const to: string = next.get(key)!;
      next.delete(key);
      key = to;
    }
    if (loop.length > 2) loops.push(thin(loop));
  }
  return loops;
}
