import type { Jump } from "./board.js";
import { boundsOf, type Material, type Theme } from "./draw.js";
import { draw3d, movingPieces, type Piece, spotsOf3d } from "./draw3d.js";
import { type Game, isGameSolved, legalJumps } from "./game.js";
import { type View3d, viewOf } from "./scene3d.js";

export { viewOf };

export type Look3d = {
  game: Game;
  material: Material;
  theme?: Partial<Theme>;
  selected: number | null;
  title: string;
};

export type Board3d = {
  show: (look: Look3d, buttons: HTMLButtonElement[]) => void;
  setView: (view: Partial<View3d>) => void;
  /** Where each hole is on the screen now, for moving the focus with the arrow keys. */
  spots: () => ReadonlyArray<{ x: number; y: number }>;
  destroy: () => void;
};

const JUMP_MS = 460;
const FINISH_MS = 1100;
/** How far a press may wander and still be a tap. */
const SLOP = 6;

type Moving = { from: Game; jump: Jump; back: boolean; began: number };

const sameStart = (a: Game, b: Game, moves: number) =>
  a.board.name === b.board.name &&
  a.board.cells.length === b.board.cells.length &&
  a.start.every((peg, i) => peg === b.start[i]) &&
  a.history.slice(0, moves).every((j, i) => j.from === b.history[i]?.from && j.to === b.history[i]?.to);

/** The living 3D board: it draws frames while something moves, and turns under a drag. */
export function createBoard3d(
  board: HTMLElement,
  scene: HTMLElement,
  first: Partial<View3d>,
  onView: (view: View3d) => void,
): Board3d {
  const page = board.ownerDocument;
  const window_ = page.defaultView!;
  let view = viewOf(first);
  let look: Look3d | null = null;
  let buttons: HTMLButtonElement[] = [];
  let moving: Moving | null = null;
  let finishing: number | null = null;
  let frame = 0;
  let press: { id: number; x: number; y: number; view: View3d; dragging: boolean; touch: boolean } | null = null;
  let swallow = false;
  /** What the standing drawing shows, while only its moving stones need drawing again. */
  let standing: Moving | null = null;
  let standingView: View3d | null = null;
  const still = () => window_.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

  function paint(now: number): void {
    frame = 0;
    if (!look) return;
    const { game, selected } = look;
    let drawn = game;
    let motion: (Jump & { at: number }) | null = null;
    if (moving) {
      const t = Math.min(1, (now - moving.began) / JUMP_MS);
      const eased = t * t * (3 - 2 * t);
      if (t >= 1) {
        moving = null;
        if (finishing !== null) finishing = now;
      } else {
        drawn = moving.from;
        motion = { ...moving.jump, at: moving.back ? 1 - eased : eased };
      }
    }
    let glow: { cell: number; lift: number } | null = null;
    if (!motion && isGameSolved(game)) {
      let lift = 7;
      if (finishing !== null) {
        const t = Math.min(1, (now - finishing) / FINISH_MS);
        lift = 7 * t + 20 * Math.sin(Math.PI * t);
        if (t >= 1) finishing = null;
      }
      glow = { cell: game.pegs.indexOf(true), lift };
    }
    board.toggleAttribute("data-zoomed", view.zoom > 1.001);
    if (motion && standing === moving && standingView === view && redraw(drawn, motion)) {
      request();
      return;
    }
    standing = motion ? moving : null;
    standingView = view;
    scene.innerHTML = draw3d(drawn, {
      view,
      material: look.material,
      theme: look.theme,
      selected: motion ? null : selected,
      legal: selected === null || motion ? [] : legalJumps(game).flatMap((j) => (j.from === selected ? [j.to] : [])),
      title: look.title,
      motion,
      glow,
    });
    scene.querySelector("svg")?.setAttribute("aria-hidden", "true");
    place();
    if (moving || finishing !== null) request();
  }
  /** Put the two stones a jump touches where they are now, leaving the board and the resting stones alone. */
  function redraw(game: Game, motion: Jump & { at: number }): boolean {
    const svg = scene.querySelector("svg");
    if (!svg || !look) return false;
    const pieces = movingPieces(game, { view, material: look.material, theme: look.theme, motion });
    const read = (markup: string) => {
      const holder = page.createElementNS("http://www.w3.org/2000/svg", "g");
      holder.innerHTML = markup;
      return holder.firstElementChild;
    };
    for (const cell of [motion.from, motion.over]) {
      const piece: Piece | undefined = pieces.find((p) => p.cell === cell);
      const shadow = svg.querySelector(`[data-shadow="${cell}"]`);
      if (shadow) shadow.innerHTML = piece?.shadow ?? "";
      svg.querySelector(`[data-stone="${cell}"]`)?.remove();
      const stone = piece && read(piece.stone);
      if (!stone) continue;
      const nearer = Array.from(svg.querySelectorAll("[data-stone]")).find(
        (other) => Number(other.getAttribute("data-depth")) > piece.depth,
      );
      svg.insertBefore(stone, nearer ?? null);
    }
    return true;
  }
  function place(): void {
    if (!look) return;
    const { width, height } = boundsOf(look.game);
    const spots = spotsOf3d(look.game, view);
    const order = spots.map((_, i) => i).sort((a, b) => spots[a]!.depth - spots[b]!.depth);
    order.forEach((cell, rank) => {
      const spot = spots[cell]!;
      const button = buttons[cell];
      if (!button) return;
      Object.assign(button.style, {
        left: `${(spot.x / width) * 100}%`,
        top: `${(spot.y / height) * 100}%`,
        width: `${(spot.size / width) * 100}%`,
        zIndex: String(rank + 1),
      });
    });
  }
  function request(): void {
    if (!frame) frame = window_.requestAnimationFrame(paint);
  }
  function now(): void {
    if (frame) window_.cancelAnimationFrame(frame);
    paint(window_.performance.now());
  }
  function turn(next: Partial<View3d>): void {
    view = viewOf(next);
    onView(view);
    request();
  }
  const down = (event: PointerEvent) => {
    swallow = false;
    if (event.button !== 0 || press) return;
    press = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      view,
      dragging: false,
      touch: event.pointerType === "touch",
    };
  };
  const move = (event: PointerEvent) => {
    if (!press || event.pointerId !== press.id) return;
    const dx = event.clientX - press.x;
    const dy = event.clientY - press.y;
    if (!press.dragging) {
      // A finger moving up or down the page is scrolling it, not turning the board.
      if (Math.hypot(dx, dy) < SLOP || (press.touch && Math.abs(dy) > Math.abs(dx))) return;
      press.dragging = true;
      board.dataset.dragging = "true";
      try {
        board.setPointerCapture(press.id);
      } catch {
        /* A pointer that has already left needs no capture. */
      }
    }
    turn({
      ...view,
      yaw: press.view.yaw + dx * 0.45,
      tilt: press.touch ? view.tilt : press.view.tilt - dy * 0.3,
    });
  };
  const up = (event: PointerEvent) => {
    if (!press || event.pointerId !== press.id) return;
    swallow = press.dragging;
    press = null;
    delete board.dataset.dragging;
  };
  const click = (event: Event) => {
    if (!swallow) return;
    swallow = false;
    event.stopPropagation();
    event.preventDefault();
  };
  const key = (event: KeyboardEvent) => {
    if (!event.shiftKey) return;
    const step = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[event.key];
    if (!step) return;
    event.preventDefault();
    event.stopPropagation();
    turn({ ...view, yaw: view.yaw + step[0]!, tilt: view.tilt + step[1]! });
  };
  const hidden = () => {
    if (page.visibilityState !== "hidden") return;
    moving = null;
    finishing = null;
    now();
  };
  board.addEventListener("pointerdown", down);
  board.addEventListener("pointermove", move);
  board.addEventListener("pointerup", up);
  board.addEventListener("pointercancel", up);
  board.addEventListener("click", click, true);
  board.addEventListener("keydown", key, true);
  page.addEventListener("visibilitychange", hidden);
  return {
    show(next, cells) {
      const before = look?.game;
      look = next;
      buttons = cells;
      const game = next.game;
      if (before && before.pegs !== game.pegs) {
        moving = null;
        finishing = null;
        const longer = game.history.length - before.history.length;
        if (Math.abs(longer) === 1 && sameStart(game, before, Math.min(game.history.length, before.history.length))) {
          const forward = longer === 1;
          if (!still() && page.visibilityState !== "hidden") {
            moving = {
              from: forward ? before : game,
              jump: (forward ? game : before).history.at(-1)!,
              back: !forward,
              began: window_.performance.now(),
            };
            if (forward && isGameSolved(game)) finishing = 0;
          }
        }
      }
      now();
    },
    setView(next) {
      view = viewOf({ ...view, ...next });
      request();
    },
    spots: () => (look ? spotsOf3d(look.game, view) : []),
    destroy() {
      if (frame) window_.cancelAnimationFrame(frame);
      board.removeEventListener("pointerdown", down);
      board.removeEventListener("pointermove", move);
      board.removeEventListener("pointerup", up);
      board.removeEventListener("pointercancel", up);
      board.removeEventListener("click", click, true);
      board.removeEventListener("keydown", key, true);
      page.removeEventListener("visibilitychange", hidden);
      delete board.dataset.dragging;
    },
  };
}
