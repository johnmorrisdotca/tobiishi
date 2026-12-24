import { SHAPES, type Shape } from "./board.js";
import type { Board3d } from "./board3d.js";
import { boundsOf, draw, MATERIALS, type Material, pointOf, type Theme } from "./draw.js";
import {
  type Game,
  gameCode,
  isGameSolved,
  isGameStuck,
  jumpAt,
  legalJumps,
  markHelped,
  pegCount,
  restart,
  undo,
} from "./game.js";
import { type Challenge, challengeOf, classicEnglish, classicTriangle, generate } from "./generate.js";
import { PLAYER_STYLE, SHAPE_NOTES } from "./player-style.js";
import { createPlayout, provedRest } from "./playout.js";
import type { View3d } from "./scene3d.js";
import { solve } from "./solve.js";
import { type Language, STRINGS } from "./strings.js";
import { fillTray } from "./tray.js";
/** Initial puzzle, display choices, optional settings host, and persistence callback.
 *
 * @example
 * ```ts
 * import { makeBoard, newGame } from "@johnmorrisdotca/tobiishi";
 * import type { MountOptions } from "@johnmorrisdotca/tobiishi/play";
 *
 * const board = makeBoard("Three holes",[{x:0,y:0},{x:1,y:0},{x:2,y:0}]);
 * const game = newGame(board,[true,true,false],2);
 * const value: MountOptions = {game,language:"ja",material:"glass"};
 * console.log(value);
 * ```
 */
export type MountOptions = {
  game?: Game;
  challenge?: Challenge;
  shape?: Shape;
  seed?: string;
  challengeJumps?: number;
  language?: Language;
  material?: Material;
  theme?: Partial<Theme>;
  justBoard?: boolean;
  /** The flat drawing, or the solid board that turns. Flat unless asked. */
  view?: "flat" | "3d";
  /** Where the 3D board is seen from. */
  camera?: Partial<View3d>;
  /** Told when a drag or a key turns the 3D board. */
  onView?: (camera: View3d) => void;
  settingsHost?: HTMLElement;
  onChange?: (game: Game, code: string) => void;
};
/**
 * Controls for reading, replacing, updating presentation or unmounting one player instance.
 * @example
 * ```ts
 * import type { Player } from "@johnmorrisdotca/tobiishi/play";
 * const setJapanese = (player: Player): void => player.set({ language: "ja" });
 * console.log(typeof setJapanese);
 * ```
 */
export type Player = {
  getGame: () => Game;
  /** Where the 3D board is seen from now. */
  getCamera: () => View3d;
  setGame: (game: Game) => void;
  set: (changes: Pick<MountOptions, "language" | "material" | "theme" | "justBoard" | "view" | "camera">) => void;
  destroy: () => void;
};
/**
 * Mount one independent player. The host owns persistence through onChange and setGame.
 * @param host - The element that owns this player and its controls.
 * @param options - Initial puzzle, presentation and persistence callback.
 * @returns A player with game access, replacement, presentation updates and cleanup.
 * @example
 * ```ts
 * import { mount } from "@johnmorrisdotca/tobiishi/play";
 * if (typeof document !== "undefined") {
 *   const player = mount(document.createElement("div"));
 *   player.set({ material: "wood", language: "ja" });
 *   player.destroy();
 * }
 * console.log(typeof mount);
 * ```
 */
export function mount(host: HTMLElement, options: MountOptions = {}): Player {
  let current = options;
  let shape =
    current.shape ??
    (SHAPES.includes(current.game?.board.name as Shape) ? (current.game!.board.name as Shape) : "english");
  let material = current.material ?? "stone";
  let lang = current.language ?? "en";
  let text = STRINGS[lang];
  let challenge =
    current.challenge ??
    (shape === "english"
      ? classicEnglish()
      : shape === "triangle"
        ? classicTriangle()
        : challengeOf(shape, current.seed));
  let game = current.game ?? challenge.game;
  let selected: number | null = null;
  let focusCell = 0;
  let message = "";
  let destroyed = false;
  let challengeNumber = 0;
  const root = document.createElement("div");
  root.className = "tobiishi";
  const part = (name: string): HTMLDivElement => {
    const node = document.createElement("div");
    node.className = name;
    return node;
  };
  const style = document.createElement("style");
  style.textContent = PLAYER_STYLE;
  const head = part("head");
  const board = part("board");
  board.setAttribute("role", "group");
  const scene = part("scene");
  board.append(scene);
  const status = document.createElement("p");
  status.className = "status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const tray = part("tray");
  const foot = part("foot");
  root.append(style, head, board, status, tray, foot);
  host.append(root);
  let cells: HTMLButtonElement[] = [];
  let cellsBoard: Game["board"] | null = null;
  let camera: Partial<View3d> = { ...current.camera };
  let solid: Board3d | null = null;
  let solidCode: typeof import("./board3d.js") | null = null;
  let shown: Game | null = null;
  const playout = createPlayout({
    game: () => game,
    challenge: () => challenge,
    apply: (next) => {
      selected = null;
      message = next.history.length === game.history.length ? message : text.move;
      announce(next);
      render();
    },
    changed: () => render(),
    hidden: () => document.visibilityState === "hidden",
  });
  /** The player takes the game back: any play-out ends here. */
  function takeBack(): void {
    playout.stop();
  }
  function loadSolid(): void {
    void import("./board3d.js").then(
      (code) => {
        solidCode = code;
        if (!destroyed) render();
      },
      () => undefined,
    );
  }
  function announce(next: Game): void {
    game = next;
    current.onChange?.(game, gameCode(game));
  }
  function choose(cell: number): void {
    takeBack();
    if (selected !== null) {
      const next = jumpAt(game, selected, cell);
      if (next !== game) {
        announce(next);
        selected = null;
        message = text.move;
        render();
        return;
      }
    }
    selected = game.pegs[cell] ? cell : null;
    message = "";
    render();
  }
  function button(label: string, action: () => void): HTMLButtonElement {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fam-button";
    b.textContent = label;
    b.addEventListener("click", action);
    return b;
  }
  function render(): void {
    if (destroyed) return;
    const hadFocus = root.contains(document.activeElement) || !!current.settingsHost?.contains(document.activeElement);
    const focusedAction = (document.activeElement as HTMLElement | null)?.dataset.action;
    head.replaceChildren();
    foot.replaceChildren();
    current.settingsHost?.replaceChildren();
    if (!current.justBoard) {
      const heading = document.createElement("h2");
      heading.textContent = text.title;
      head.append(heading);
      const description = document.createElement("p");
      description.className = "instructions";
      description.textContent = text.instructions;
      head.append(description);
      const controls = document.createElement("div");
      controls.className = "controls fam-row";
      const custom = !SHAPES.includes(game.board.name as Shape);
      controls.dataset.helpEn = custom
        ? "A custom outline. Follow its rows of holes and finish at the marked goal."
        : SHAPE_NOTES[shape][0];
      controls.dataset.helpJa = custom
        ? "自分の盤。穴の並びに沿って飛び越え、目印のゴールに石を1つ残します。"
        : SHAPE_NOTES[shape][1];
      const selector = document.createElement("select");
      selector.setAttribute("aria-label", text.change);
      selector.dataset.action = "shape";
      for (const s of SHAPES) {
        const o = document.createElement("option");
        o.value = s;
        o.textContent = text[`shape_${s}`];
        o.selected = s === shape;
        selector.append(o);
      }
      if (custom) {
        const o = document.createElement("option");
        o.value = "custom";
        o.textContent = text.customBoard;
        o.selected = true;
        selector.append(o);
      }
      selector.addEventListener("change", () => {
        if (selector.value === "custom") return;
        shape = selector.value as Shape;
        challenge =
          shape === "english"
            ? classicEnglish()
            : shape === "triangle"
              ? classicTriangle()
              : challengeOf(shape, current.seed);
        takeBack();
        selected = null;
        message = "";
        focusCell = 0;
        announce(challenge.game);
        render();
      });
      controls.append(selector);
      const materials = document.createElement("select");
      materials.setAttribute("aria-label", text.material);
      materials.dataset.action = "material";
      for (const m of MATERIALS) {
        const o = document.createElement("option");
        o.value = m;
        o.textContent = text[`material_${m}`];
        o.selected = material === m;
        materials.append(o);
      }
      materials.addEventListener("change", () => {
        material = materials.value as Material;
        render();
      });
      controls.append(materials);
      if (current.settingsHost) {
        for (const [field, name] of [
          [selector, text.change],
          [materials, text.material],
        ] as const) {
          const label = document.createElement("label");
          const caption = document.createElement("span");
          caption.textContent = name;
          field.classList.add("fam-field");
          label.append(caption, field);
          controls.append(label);
        }
        current.settingsHost.append(controls);
      } else head.append(controls);
    }
    drawBoard();
    status.textContent = isGameSolved(game)
      ? text.won
      : isGameStuck(game)
        ? text.stuck
        : `${pegCount(game)} ${text.remaining} ${message}`;
    if (current.justBoard) tray.remove();
    else {
      status.after(tray);
      fillTray(tray, game, lang, playout, {
        again: () => act(() => restart(game)),
        fresh: freshChallenge,
        undo: () => act(() => undo(game)),
        restart: () => act(() => restart(game)),
      });
    }
    if (!current.justBoard) {
      const actions = document.createElement("div");
      actions.className = "controls fam-row";
      actions.dataset.helpEn =
        "Undo a jump, restart, grow a new solvable challenge, or ask for a proved hint. Hints mark the run as assisted.";
      actions.dataset.helpJa = "戻す、やり直す、新しい問題、ヒントを選べます。ヒントを使うと記録に残ります。";
      const back = button(text.undo, () => act(() => undo(game)));
      back.disabled = game.history.length === 0;
      back.dataset.action = "undo";
      actions.append(back);
      const reset = button(text.restart, () => act(() => restart(game)));
      reset.dataset.action = "restart";
      actions.append(reset);
      const fresh = button(text.newChallenge, freshChallenge);
      fresh.disabled = game.board.jumps.length === 0;
      fresh.dataset.action = "new";
      actions.append(fresh);
      const hint = button(text.hint, () => {
        takeBack();
        const known = provedRest(game, challenge)?.[0];
        const result = known ? { status: "solved", jumps: [known] } : solve(game, 20000);
        if (result.status === "solved" && result.jumps[0]) {
          announce(markHelped(game));
          selected = result.jumps[0].from;
          focusCell = selected;
          message = `${text.hint}: ${game.board.cells[result.jumps[0].to]!.x + 1}, ${game.board.cells[result.jumps[0].to]!.y + 1}`;
        } else message = result.status === "impossible" ? text.impossible : text.limit;
        render();
      });
      hint.disabled = isGameSolved(game);
      hint.dataset.action = "hint";
      actions.append(hint);
      foot.append(actions);
    }
    if (hadFocus) {
      const node = focusedAction
        ? (current.settingsHost?.querySelector<HTMLElement>(`[data-action="${focusedAction}"]`) ??
          root.querySelector<HTMLElement>(`[data-action="${focusedAction}"]`) ??
          tray.querySelector<HTMLElement>("button"))
        : board.querySelector<HTMLButtonElement>(`button[data-cell="${focusCell}"]`);
      node?.focus();
    }
  }
  function act(next: () => Game): void {
    takeBack();
    selected = null;
    message = "";
    announce(next());
    render();
  }
  function freshChallenge(): void {
    takeBack();
    challengeNumber += 1;
    challenge = generate(
      game.board,
      `${current.seed ?? "tobiishi"}:${challengeNumber}`,
      Math.min(current.challengeJumps ?? 12, game.board.cells.length - 1),
    );
    selected = null;
    message = "";
    focusCell = 0;
    announce(challenge.game);
    render();
  }
  function moveFocus(cell: number): void {
    focusCell = cell;
    cells.forEach((node, j) => {
      node.tabIndex = j === cell ? 0 : -1;
    });
    cells[cell]?.focus();
  }
  /** The nearest hole that way on the screen as the board is turned now. */
  function neighbour(cell: number, dx: number, dy: number): number {
    const spots = solid!.spots();
    const at = spots[cell]!;
    let best = cell;
    let cost = Number.POSITIVE_INFINITY;
    spots.forEach((spot, i) => {
      const along = (spot.x - at.x) * dx + (spot.y - at.y) * dy;
      const across = Math.abs((spot.x - at.x) * dy - (spot.y - at.y) * dx);
      if (i === cell || along < 1 || along < across * 0.5) return;
      if (along + across * 2 < cost) {
        cost = along + across * 2;
        best = i;
      }
    });
    return best;
  }
  function cellButton(i: number): HTMLButtonElement {
    const b = button("", () => {
      focusCell = i;
      choose(i);
    });
    b.dataset.cell = String(i);
    b.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        selected = null;
        render();
      }
      const way = { ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowUp: [0, -1] }[event.key];
      if (!way) return;
      event.preventDefault();
      if (solid) moveFocus(neighbour(i, way[0]!, way[1]!));
      else moveFocus((i + way[0]! + way[1]! + game.pegs.length) % game.pegs.length);
    });
    return b;
  }
  function drawBoard(): void {
    board.setAttribute("aria-label", text.title);
    if (cellsBoard !== game.board) {
      for (const node of cells) node.remove();
      cells = game.board.cells.map((_, i) => cellButton(i));
      cellsBoard = game.board;
      board.append(...cells);
      focusCell = Math.min(focusCell, cells.length - 1);
    }
    const wanted = current.view === "3d";
    if (wanted && !solidCode) loadSolid();
    const three = wanted && solidCode !== null;
    if (three && !solid)
      solid = solidCode!.createBoard3d(board, scene, camera, (next) => {
        camera = next;
        current.onView?.(next);
      });
    else if (!three && solid) {
      solid.destroy();
      solid = null;
      for (const node of cells) node.removeAttribute("style");
    }
    board.dataset.view = three ? "3d" : "flat";
    const destinations =
      selected === null
        ? []
        : legalJumps(game)
            .filter((j) => j.from === selected)
            .map((j) => j.to);
    const bounds = boundsOf(game);
    game.board.cells.forEach((cell, i) => {
      const b = cells[i]!;
      b.className = `cell${destinations.includes(i) ? " legal" : ""}`;
      b.tabIndex = i === focusCell ? 0 : -1;
      b.setAttribute(
        "aria-label",
        `${game.pegs[i] ? text.peg : text.hole} ${cell.x + 1}, ${cell.y + 1}${i === game.target ? `, ${text.target}` : ""}`,
      );
      b.setAttribute("aria-pressed", String(i === selected));
      if (three) return;
      const p = pointOf(game, i);
      Object.assign(b.style, {
        left: `${((p.x - 24) / bounds.width) * 100}%`,
        top: `${((p.y - 24) / bounds.height) * 100}%`,
        width: `${(48 / bounds.width) * 100}%`,
      });
    });
    const won = isGameSolved(game);
    board.classList.toggle("fresh", won && shown !== game && shown !== null);
    shown = game;
    board.querySelector(".finish-ring")?.remove();
    if (three) {
      solid!.show({ game, material, theme: current.theme, selected, title: text.title }, cells);
      return;
    }
    scene.innerHTML = draw(game, { material, theme: current.theme, selected, title: text.title });
    scene.querySelector("svg")?.setAttribute("aria-hidden", "true");
    if (won) {
      const p = pointOf(game, game.pegs.indexOf(true));
      const ring = part("finish-ring");
      Object.assign(ring.style, {
        left: `${((p.x - 22) / bounds.width) * 100}%`,
        top: `${((p.y - 22) / bounds.height) * 100}%`,
        width: `${(44 / bounds.width) * 100}%`,
      });
      scene.after(ring);
    }
  }
  render();
  return {
    getGame: () => game,
    getCamera: () => ({ yaw: 0, tilt: 35, zoom: 1, ...camera }),
    setGame: (next) => {
      takeBack();
      selected = null;
      message = "";
      announce(next);
      render();
    },
    set: (changes) => {
      current = { ...current, ...changes };
      material = changes.material ?? material;
      lang = changes.language ?? lang;
      text = STRINGS[lang];
      if (changes.camera) {
        camera = { ...camera, ...changes.camera };
        if (solidCode) camera = solidCode.viewOf(camera);
        solid?.setView(changes.camera);
        if (Object.keys(changes).length === 1) return;
      }
      render();
    },
    destroy: () => {
      destroyed = true;
      playout.stop();
      solid?.destroy();
      current.settingsHost?.replaceChildren();
      root.remove();
    },
  };
}
