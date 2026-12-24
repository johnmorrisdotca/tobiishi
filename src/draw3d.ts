import { boundsOf, escapeXml, type Material, THEMES, type Theme } from "./draw.js";
import type { Game } from "./game.js";
import { BALL, type Camera, cameraOf, type Point2, rimOf, SINK, shapeOf, THICK, type View3d } from "./scene3d.js";

/** A jump part way through: `at` runs from 0 (not left) to 1 (landed).
 *
 * @example
 * ```ts
 * import type { Motion3d } from "@johnmorrisdotca/tobiishi/3d";
 *
 * const motion: Motion3d = { from: 0, over: 1, to: 2, at: 0.5 };
 * console.log(motion.at);
 * ```
 */
export type Motion3d = Readonly<{ from: number; over: number; to: number; at: number }>;

/** What `draw3d` can be told beyond the game.
 *
 * @example
 * ```ts
 * import type { Draw3dOptions } from "@johnmorrisdotca/tobiishi/3d";
 *
 * const options: Draw3dOptions = { view: { yaw: 20 }, material: "wood" };
 * console.log(options.material);
 * ```
 */
export type Draw3dOptions = {
  view?: Partial<View3d>;
  material?: Material;
  theme?: Partial<Theme>;
  selected?: number | null;
  /** Holes to light as places the selected stone may land. */
  legal?: readonly number[];
  title?: string;
  /** A jump from this position, part way through. */
  motion?: Motion3d | null;
  /** A stone held up and ringed, as the last one is when the game is won. */
  glow?: Readonly<{ cell: number; lift: number }> | null;
  /** Begins the ids of the drawing's gradients; give each drawing on a page its own if their colours differ. */
  idPrefix?: string;
};

/** Where one hole and its stone are in a 3D drawing.
 *
 * @example
 * ```ts
 * import type { Spot3d } from "@johnmorrisdotca/tobiishi/3d";
 *
 * const spot: Spot3d = { x: 10, y: 10, depth: 0, size: 60 };
 * console.log(spot.size);
 * ```
 */
export type Spot3d = Readonly<{ x: number; y: number; depth: number; size: number }>;

const RIM = "#a98954";
const HOLE = 22;
const LIFT_SELECTED = 9;
const JUMP_HEIGHT = 72;

const n = (value: number) => Math.round(value * 100) / 100;

/** The middle of each hole's stone, or of the hole when empty, in the drawing's own units.
 *
 * @param game - The position to measure.
 * @param view - Where the board is seen from.
 * @returns One spot for each hole, in hole order: `size` is the distance to a neighbouring hole, `depth` is larger nearer the eye.
 * @example
 * ```ts
 * import { boardOf, newGame } from "@johnmorrisdotca/tobiishi";
 * import { spotsOf3d } from "@johnmorrisdotca/tobiishi/3d";
 *
 * const board = boardOf("triangle");
 * console.log(spotsOf3d(newGame(board, board.cells.map((_, i) => i > 0)), { yaw: 45 })[0]);
 * ```
 */
export function spotsOf3d(game: Game, view: Partial<View3d> = {}): Spot3d[] {
  const { width, height } = boundsOf(game);
  const camera = cameraOf(game, view, width, height);
  return shapeOf(game).cells.map((cell, i) => {
    const p = camera.see(cell.x, cell.y, game.pegs[i] ? BALL - SINK : 0);
    return { x: p.x, y: p.y, depth: p.depth, size: 60 * p.scale };
  });
}

/** A circle lying on the board, which the camera always sees as a level ellipse. */
function disc(camera: Camera, at: Point2, radius: number, style: string, z = 0): string {
  const p = camera.see(at.x, at.y, z);
  return `<ellipse cx="${n(p.x)}" cy="${n(p.y)}" rx="${n(radius * p.scale)}" ry="${n(radius * p.scale * camera.cos)}" ${style}/>`;
}

function defs(id: string, peg: string): string {
  const stop = (offset: number, colour: string, opacity: number) =>
    `<stop offset="${offset}" stop-color="${colour}" stop-opacity="${opacity}"/>`;
  const radial = (name: string, at: string, stops: string) =>
    `<radialGradient id="${id}-${name}" ${at}>${stops}</radialGradient>`;
  const linear = (name: string, to: string, stops: string) =>
    `<linearGradient id="${id}-${name}" ${to}>${stops}</linearGradient>`;
  return `<defs>${radial(
    "ball",
    `cx=".36" cy=".3" r=".78" fx=".34" fy=".27"`,
    stop(0, "#fff", 0.62) +
      stop(0.3, "#fff", 0.16) +
      stop(0.55, "#000", 0) +
      stop(0.85, "#000", 0.34) +
      stop(1, "#000", 0.6),
  )}${radial(
    "glass",
    `cx=".5" cy=".5" r=".5"`,
    stop(0, peg, 0.16) + stop(0.6, peg, 0.34) + stop(0.88, peg, 0.78) + stop(1, peg, 0.95),
  )}${radial("shadow", "", stop(0, "#000", 0.55) + stop(0.55, "#000", 0.32) + stop(1, "#000", 0))}${radial(
    "tint",
    "",
    stop(0, peg, 0.6) + stop(0.6, peg, 0.28) + stop(1, peg, 0),
  )}${radial("glow", "", stop(0, "#ffd36b", 0.95) + stop(0.55, "#ffd36b", 0.55) + stop(1, "#ffd36b", 0))}${radial(
    "dimple",
    `cx=".54" cy=".74" r=".74" fx=".56" fy=".86"`,
    stop(0, "#fff", 0.52) + stop(0.45, "#fff", 0.08) + stop(0.7, "#000", 0.2) + stop(1, "#000", 0.52),
  )}${linear(
    "side",
    `x1="0" y1="0" x2="1" y2="0"`,
    stop(0, "#fff", 0.2) + stop(0.4, "#fff", 0) + stop(1, "#000", 0.38),
  )}${linear("top", `x1="0" y1="0" x2="1" y2="1"`, stop(0, "#fff", 0.3) + stop(0.5, "#fff", 0) + stop(1, "#000", 0.12))}</defs>`;
}

/** The rounded edge: the profile from the underside to the top, as [height, inset, shade]. */
const PROFILE: readonly (readonly [number, number, number])[] = [
  [-34, 9, 0.5],
  [-32.5, 5, 0.46],
  [-29, 1, 0.4],
  [-22, 0, 0.35],
  [-14, 0, 0.3],
  [-7, 0, 0.2],
  [-4.5, 1, 0.1],
  [-2.5, 2.5, 0],
  [-1, 4.5, -0.16],
  [0, 7, -0.3],
];

function hash(text: string): string {
  let code = 0;
  for (let i = 0; i < text.length; i += 1) code = (Math.imul(code, 31) + text.charCodeAt(i)) | 0;
  return (code >>> 0).toString(36);
}

function boardSvg(game: Game, camera: Camera, id: string, material: Material, theme: Theme): string {
  const shape = shapeOf(game);
  const path = (loops: Point2[][], z: number, dx = 0, dy = 0) =>
    loops
      .map(
        (points) =>
          `M${points
            .map((point) => {
              const p = camera.see(point.x + dx, point.y + dy, z);
              return `${n(p.x)} ${n(p.y)}`;
            })
            .join("L")}Z`,
      )
      .join("");
  let svg = `<path d="${path(rimOf(shape, -5), -THICK - 2, 7, 9)}" fill="#000" opacity=".16"/><path d="${path(rimOf(shape, 0), -THICK - 1, 3, 4)}" fill="#000" opacity=".2"/>`;
  // A glass set stands on pale glass the colour of its top; the others on a board with a wooden edge.
  const glass = material === "glass";
  const body = glass ? escapeXml(theme.board) : RIM;
  for (const [z, inset, shade] of PROFILE) {
    const d = path(rimOf(shape, inset), z);
    const over = shade < 0 ? "#fff" : glass ? "#3d7f8d" : "#000";
    svg += `<path d="${d}" fill="${body}"/><path d="${d}" fill="${over}" opacity="${n(Math.abs(shade) * (glass && shade > 0 ? 0.7 : 1))}"/><path d="${d}" fill="url(#${id}-side)" opacity="${glass ? 0.35 : 0.7}"/>`;
  }
  const top = path(rimOf(shape, 9), 0);
  svg += `<path d="${top}" fill="${escapeXml(theme.board)}"/>`;
  if (material === "wood") {
    let grain = "";
    const reach = shape.radius;
    for (let line = -reach, k = 0; line < reach; line += 13 + ((k * 7) % 11), k += 1) {
      const points = Array.from({ length: 25 }, (_, i) => {
        const x = -reach + (i * reach) / 12;
        const y = line + 5 * Math.sin(x / 47 + k * 1.7) + 2.5 * Math.sin(x / 17 + k);
        const p = camera.see(shape.centre.x + x, shape.centre.y + y, 0);
        return `${n(p.x)} ${n(p.y)}`;
      });
      grain += `<path d="M${points.join("L")}" stroke-width="${1 + (k % 3) * 0.8}" opacity="${0.1 + (k % 4) * 0.035}"/>`;
    }
    // Named for its own outline, so that two drawings on one page never cut each other's grain.
    const clip = `${id}-clip${hash(top)}`;
    svg += `<clipPath id="${clip}"><path d="${top}"/></clipPath><g clip-path="url(#${clip})" fill="none" stroke="#6b3d17">${grain}</g>`;
  }
  return `${svg}<path d="${top}" fill="url(#${id}-top)"/><path d="${top}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>`;
}

function holeSvg(camera: Camera, at: Point2, id: string, material: Material, theme: Theme): string {
  const p = camera.see(at.x, at.y, 0);
  const rx = HOLE * p.scale;
  const ry = rx * camera.cos;
  const colour = escapeXml(theme.hole);
  return (
    disc(camera, at, HOLE, `fill="${colour}" opacity="${material === "glass" ? 0.55 : 0.36}"`) +
    disc(camera, at, HOLE, `fill="url(#${id}-dimple)"`) +
    `<path d="M${n(p.x - rx)} ${n(p.y)}A${n(rx)} ${n(ry)} 0 0 0 ${n(p.x + rx)} ${n(p.y)}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="${n(1.6 * p.scale)}"/>`
  );
}

/** A point on a stone's surface, fixed to the board so that it goes round as the board turns. */
function onBall(camera: Camera, x: number, y: number, z: number): { x: number; y: number; front: boolean } {
  const yaw = (camera.view.yaw * Math.PI) / 180;
  const across = x * Math.cos(yaw) + y * Math.sin(yaw);
  const along = y * Math.cos(yaw) - x * Math.sin(yaw);
  return { x: across, y: along * camera.cos - z * camera.sin, front: along * camera.sin + z * camera.cos > 0.08 };
}

function marks(camera: Camera, cell: number, cx: number, cy: number, r: number, material: Material): string {
  if (material === "stone") {
    let specks = "";
    for (let i = 0; i < 14; i += 1) {
      const turn = i * 2.39996 + cell * 1.3;
      const z = 1 - (2 * (i + 0.5)) / 14;
      const flat = Math.sqrt(1 - z * z);
      const p = onBall(camera, flat * Math.cos(turn), flat * Math.sin(turn), z);
      if (p.front)
        specks += `<circle cx="${n(cx + p.x * r * 0.9)}" cy="${n(cy + p.y * r * 0.9)}" r="${n(r * (0.035 + (i % 3) * 0.022))}" fill="${i % 2 ? "#fff" : "#8f9a8c"}" opacity=".22"/>`;
    }
    return specks;
  }
  let rings = "";
  const lean = 0.35 * Math.sin(cell * 2.1);
  for (const [k, offset] of [-0.6, -0.2, 0.2, 0.6].entries()) {
    const size = Math.sqrt(1 - offset * offset);
    let open = false;
    let d = "";
    for (let i = 0; i <= 24; i += 1) {
      const a = (i * Math.PI) / 12;
      const wob = offset + 0.04 * Math.sin(3 * a + cell + k);
      const p = onBall(camera, size * Math.cos(a), wob + lean * size * Math.sin(a), size * Math.sin(a));
      const inside = p.front && Math.hypot(p.x, p.y) < 0.97;
      if (inside) d += `${open ? "L" : "M"}${n(cx + p.x * r)} ${n(cy + p.y * r)}`;
      open = inside;
    }
    if (d) rings += `<path d="${d}" stroke-width="${n(r * (0.05 + (k % 2) * 0.05))}"/>`;
  }
  return `<g fill="none" stroke="#4a220c" stroke-opacity=".42" stroke-linecap="round">${rings}</g>`;
}

function shadowSvg(camera: Camera, at: Point2, z: number, opacity: number, id: string, material: Material): string {
  const height = Math.max(0, z - (BALL - SINK));
  const at2 = { x: at.x + 3 + height * 0.34, y: at.y + 2 + height * 0.28 };
  const size = BALL * (1.14 - Math.min(0.3, height / 220));
  const fade = opacity * (1 - Math.min(0.55, height / 130));
  if (material !== "glass") return disc(camera, at2, size, `fill="url(#${id}-shadow)" opacity="${n(fade)}"`);
  return (
    disc(camera, at2, size, `fill="url(#${id}-shadow)" opacity="${n(fade * 0.45)}"`) +
    disc(camera, { x: at2.x + 3, y: at2.y + 2 }, size * 0.72, `fill="url(#${id}-tint)" opacity="${n(fade)}"`)
  );
}

function ballSvg(
  camera: Camera,
  cell: number,
  at: Point2,
  z: number,
  opacity: number,
  id: string,
  material: Material,
  theme: Theme,
): string {
  const p = camera.see(at.x, at.y, z);
  const r = BALL * p.scale;
  const circle = (fill: string, extra = "") =>
    `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="${n(r)}" fill="${fill}"${extra}/>`;
  const shine = (dx: number, dy: number, rx: number, ry: number, alpha: number) =>
    `<ellipse cx="${n(p.x + dx * r)}" cy="${n(p.y + dy * r)}" rx="${n(rx * r)}" ry="${n(ry * r)}" transform="rotate(-38 ${n(p.x + dx * r)} ${n(p.y + dy * r)})" fill="#fff" opacity="${alpha}"/>`;
  const edge = escapeXml(theme.edge);
  const body =
    material === "glass"
      ? circle(`url(#${id}-glass)`) +
        circle("none", ` stroke="${edge}" stroke-width="${n(r * 0.07)}" stroke-opacity=".8"`) +
        `<path d="M${n(p.x - r * 0.62)} ${n(p.y + r * 0.36)}Q${n(p.x + r * 0.1)} ${n(p.y + r * 1.02)} ${n(p.x + r * 0.72)} ${n(p.y + r * 0.2)}Q${n(p.x + r * 0.1)} ${n(p.y + r * 0.68)} ${n(p.x - r * 0.62)} ${n(p.y + r * 0.36)}Z" fill="#fff" opacity=".55"/>` +
        shine(-0.36, -0.42, 0.27, 0.16, 0.95) +
        `<circle cx="${n(p.x + r * 0.34)}" cy="${n(p.y + r * 0.4)}" r="${n(r * 0.08)}" fill="#fff" opacity=".8"/>`
      : circle(escapeXml(theme.peg)) +
        marks(camera, cell, p.x, p.y, r, material) +
        circle(`url(#${id}-ball)`) +
        shine(-0.34, -0.42, 0.24, 0.14, material === "wood" ? 0.5 : 0.34) +
        circle("none", ` stroke="#000" stroke-opacity=".28" stroke-width="${n(r * 0.05)}"`);
  return `<g data-stone="${cell}" data-depth="${n(p.depth)}"${opacity < 1 ? ` opacity="${n(opacity)}"` : ""}>${body}</g>`;
}

/** One stone and its shadow, ready to be put in a drawing: `depth` is larger nearer the eye. */
export type Piece = { cell: number; depth: number; shadow: string; stone: string };

const shadowGroup = (piece: Piece) => `<g data-shadow="${piece.cell}">${piece.shadow}</g>`;

/** The stones of a position in hole order, or only those in `only`. */
function piecesOf(
  game: Game,
  camera: Camera,
  id: string,
  material: Material,
  theme: Theme,
  { motion, glow, selected }: Draw3dOptions,
  only?: readonly number[],
): Piece[] {
  const cells = shapeOf(game).cells;
  const rest = BALL - SINK;
  const along = motion ? Math.min(1, Math.max(0, motion.at)) : 0;
  return cells.flatMap((home, cell) => {
    if (!game.pegs[cell] || (only && !only.includes(cell))) return [];
    let at = home;
    let z = rest;
    let opacity = 1;
    if (motion && cell === motion.from) {
      const to = cells[motion.to]!;
      at = { x: home.x + (to.x - home.x) * along, y: home.y + (to.y - home.y) * along };
      z = rest + JUMP_HEIGHT * 4 * along * (1 - along);
    } else if (motion && cell === motion.over) {
      const gone = Math.max(0, (along - 0.5) / 0.5);
      opacity = 1 - gone;
      z = rest + 12 * gone;
    } else if (cell === selected) z = rest + LIFT_SELECTED;
    if (glow && cell === glow.cell) z = rest + glow.lift;
    if (opacity <= 0) return [];
    return [
      {
        cell,
        depth: camera.see(at.x, at.y, z).depth,
        shadow: shadowSvg(camera, at, z, opacity, id, material),
        stone: ballSvg(camera, cell, at, z, opacity, id, material, theme),
      },
    ];
  });
}

/** Everything `draw3d` works out before drawing. */
function sceneOf(game: Game, options: Draw3dOptions) {
  const material = options.material ?? "stone";
  const theme = { ...THEMES[material], ...options.theme };
  const { width, height } = boundsOf(game);
  const camera = cameraOf(game, options.view ?? {}, width, height);
  const id = escapeXml(options.idPrefix ?? `tb3${hash(material + theme.peg)}`);
  return { material, theme, width, height, camera, id };
}

/** Only the two stones a jump touches, so a player can leave the rest of the drawing as it is while one is in the air. */
export function movingPieces(game: Game, options: Draw3dOptions & { motion: Motion3d }): Piece[] {
  const { camera, id, material, theme } = sceneOf(game, options);
  return piecesOf(game, camera, id, material, theme, options, [options.motion.from, options.motion.over]);
}

/** A solid board with round stones, seen from the given view; no browser globals.
 *
 * @param game - The position to draw.
 * @param options - The view, material, colours, the selected and legal holes, a jump part way through and the winning stone.
 * @returns An SVG with the same viewBox as the flat drawing of this board.
 * @example
 * ```ts
 * import { classicEnglish } from "@johnmorrisdotca/tobiishi";
 * import { draw3d } from "@johnmorrisdotca/tobiishi/3d";
 *
 * console.log(draw3d(classicEnglish().game, { view: { yaw: 30, tilt: 45 }, material: "glass" }).startsWith("<svg"));
 * ```
 */
export function draw3d(game: Game, options: Draw3dOptions = {}): string {
  const { material, theme, width, height, camera, id } = sceneOf(game, options);
  const cells = shapeOf(game).cells;
  const { glow } = options;
  const accent = escapeXml(theme.accent);
  const ring = (at: Point2, radius: number, wide: number, extra = "") =>
    disc(
      camera,
      at,
      radius,
      `fill="none" stroke="${accent}" stroke-width="${n(wide * camera.see(at.x, at.y).scale)}"${extra}`,
    );

  let plane = cells.map((at) => holeSvg(camera, at, id, material, theme)).join("");
  if (game.target !== null) {
    const at = cells[game.target]!;
    const scale = camera.see(at.x, at.y).scale;
    plane += ring(at, 28, 2.4, ` stroke-dasharray="${n(3 * scale)} ${n(4 * scale)}" data-target=""`);
  }
  for (const cell of options.legal ?? [])
    plane +=
      disc(camera, cells[cell]!, 17, `fill="${accent}" opacity=".38" data-legal="${cell}"`) +
      ring(cells[cell]!, 23, 3.5);
  if (options.selected != null && cells[options.selected]) plane += ring(cells[options.selected]!, 27, 4);
  if (glow && cells[glow.cell])
    plane +=
      disc(camera, cells[glow.cell]!, 52, `fill="url(#${id}-glow)" data-glow=""`) + ring(cells[glow.cell]!, 31, 2.5);

  const stones = piecesOf(game, camera, id, material, theme, options);
  const shadows = stones.map((s) => shadowGroup(s)).join("");
  const balls = [...stones]
    .sort((a, b) => a.depth - b.depth)
    .map((s) => s.stone)
    .join("");
  const title = escapeXml(options.title ?? "Peg solitaire");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}" overflow="visible" data-view="3d">${defs(id, escapeXml(theme.peg))}${boardSvg(game, camera, id, material, theme)}${plane}${shadows}${balls}</svg>`;
}
