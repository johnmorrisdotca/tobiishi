import { expect, test } from "vitest";
import { boundsOf } from "./draw.js";
import { DEFAULT_VIEW3D, draw3d, spotsOf3d, VIEW3D_LIMITS, viewOf } from "./draw3d-entry.js";
import { boardOf, challengeOf, classicTriangle, jumpAt, makeBoard, newGame, SHAPES } from "./index.js";

const views = [{}, { yaw: 90, tilt: 0 }, { yaw: -137, tilt: 60 }, { yaw: 180, tilt: 20, zoom: 2 }];
const custom = [
  makeBoard("one", [{ x: 0, y: 0 }]),
  makeBoard("line", [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
  ]),
  makeBoard("islands", [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 8, y: 6 },
  ]),
];

test("every shape and custom board draws finite numbers at several angles, in every material", () => {
  for (const board of [...SHAPES.map((shape) => boardOf(shape)), ...custom]) {
    const game = newGame(
      board,
      board.cells.map((_, i) => i === 0 || i % 3 !== 0),
      0,
    );
    const { width, height } = boundsOf(game);
    for (const view of views) {
      for (const material of ["stone", "wood", "glass"] as const) {
        const svg = draw3d(game, { view, material });
        expect(svg).toContain(`viewBox="0 0 ${width} ${height}"`);
        expect(svg).not.toMatch(/NaN|Infinity|undefined/);
        expect(svg.match(/data-stone=/g)).toHaveLength(game.pegs.filter(Boolean).length);
      }
      // At its usual size the whole board is inside the box.
      for (const spot of spotsOf3d(game, { ...view, zoom: 1 })) {
        expect(spot.x).toBeGreaterThan(0);
        expect(spot.x).toBeLessThan(width);
        expect(spot.y).toBeGreaterThan(0);
        expect(spot.y).toBeLessThan(height);
      }
    }
  }
});

test("stones are drawn from the furthest to the nearest, whichever way the board is turned", () => {
  const { game } = challengeOf("heart", "order", 6);
  for (const view of views) {
    const spots = spotsOf3d(game, view);
    const order = [...draw3d(game, { view }).matchAll(/data-stone="(\d+)"/g)].map((m) => Number(m[1]));
    const depths = order.map((cell) => spots[cell]!.depth);
    expect(depths).toEqual([...depths].sort((a, b) => a - b));
  }
});

test("a stone in the air is drawn over the one it jumps, which fades", () => {
  const { game, answer } = challengeOf("triangle", "air", 4);
  const jump = answer[0]!;
  const half = draw3d(game, { motion: { ...jump, at: 0.7 } });
  const order = [...half.matchAll(/data-stone="(\d+)"/g)].map((m) => Number(m[1]));
  expect(order.indexOf(jump.from)).toBeGreaterThan(order.indexOf(jump.over));
  expect(half).toMatch(new RegExp(`data-stone="${jump.over}" data-depth="[^"]*" opacity="0\\.`));
  expect(draw3d(game, { motion: { ...jump, at: 1 } })).not.toContain(`data-stone="${jump.over}"`);
  expect(jumpAt(game, jump.from, jump.to)).not.toBe(game);
});

test("the goal ring, lit places, the winning glow and safe titles are drawn only where asked", () => {
  const board = boardOf("english");
  const game = newGame(
    board,
    board.cells.map((_, i) => i === 16),
    16,
  );
  const svg = draw3d(game, { legal: [1, 2], selected: 16, glow: { cell: 16, lift: 9 }, title: "<a & b>" });
  expect(svg.match(/data-legal=/g)).toHaveLength(2);
  expect(svg).toContain("data-target");
  expect(svg).toContain("data-glow");
  expect(svg).toContain("&lt;a &amp; b&gt;");
  const plain = draw3d(newGame(board, game.pegs));
  expect(plain).not.toMatch(/data-legal|data-target|data-glow/);
});

test("wood grain is clipped by an outline of its own", () => {
  const clip = (shape: "english" | "star") =>
    /clipPath id="([^"]+)"/.exec(draw3d(challengeOf(shape).game, { material: "wood" }))![1];
  expect(clip("english")).not.toBe(clip("star"));
});

test("a view is completed, turned into half turns and held inside its limits", () => {
  expect(viewOf()).toEqual(DEFAULT_VIEW3D);
  expect(viewOf({ yaw: 200, tilt: 90, zoom: 9 })).toEqual({
    yaw: -160,
    tilt: VIEW3D_LIMITS.tiltMax,
    zoom: VIEW3D_LIMITS.zoomMax,
    panX: 0,
    panY: 0,
  });
  expect(viewOf({ yaw: Number.NaN, tilt: -5 })).toEqual({ ...DEFAULT_VIEW3D, tilt: 0 });
  const [at, moved] = [{}, { panX: 10, panY: -4 }].map((view) => spotsOf3d(classicTriangle().game, view)[0]!);
  expect([moved!.x - at!.x, moved!.y - at!.y]).toEqual([10, -4]);
});
