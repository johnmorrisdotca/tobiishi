import type { Jump } from "./board.js";
import type { Game } from "./game.js";
import type { Solution } from "./solve.js";

/** The same depth-first search as `solve`, held in a stack so that a page can run it a slice at a time. */
export function createSearch(game: Game, maxNodes: number): (slice: number) => Solution | null {
  const pegs = game.pegs.map(Boolean);
  const all = game.board.jumps;
  const dead = new Set<string>();
  const path: Jump[] = [];
  const next: number[] = [];
  const keys: string[] = [];
  let left = pegs.filter(Boolean).length;
  let visited = 0;
  let done: Solution | null = null;
  const solved = () => left === 1 && (game.target === null || pegs[game.target] === true);
  const move = (jump: Jump, back: boolean) => {
    pegs[jump.from] = back;
    pegs[jump.over] = back;
    pegs[jump.to] = !back;
    left += back ? 1 : -1;
  };
  const finish = (status: Solution["status"]): Solution => {
    done = { status, jumps: status === "solved" ? [...path] : [], visited };
    return done;
  };
  function enter(): boolean {
    const key = pegs.map((peg) => (peg ? "1" : "0")).join("");
    if (dead.has(key)) return false;
    visited += 1;
    keys.push(key);
    next.push(0);
    return true;
  }
  if (!solved()) enter();
  return (slice) => {
    if (done) return done;
    if (solved()) return finish("solved");
    for (let spent = 0; spent < slice; ) {
      const depth = next.length - 1;
      if (depth < 0) return finish("impossible");
      let at = next[depth]!;
      while (at < all.length && !(pegs[all[at]!.from] && pegs[all[at]!.over] && !pegs[all[at]!.to])) at += 1;
      if (at >= all.length) {
        dead.add(keys.pop()!);
        next.pop();
        const last = path.pop();
        if (last) move(last, true);
        continue;
      }
      next[depth] = at + 1;
      const jump = all[at]!;
      move(jump, false);
      path.push(jump);
      if (solved()) return finish("solved");
      if (visited >= maxNodes) return finish("limit");
      spent += 1;
      if (!enter()) {
        move(jump, true);
        path.pop();
      }
    }
    return null;
  };
}
