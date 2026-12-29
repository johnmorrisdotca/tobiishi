import type { Jump } from "./board.js";
import { type Game, gameCode, isGameSolved, jumpAt, markHelped, restart, undo } from "./game.js";
import type { Challenge } from "./generate.js";
import { createSearch } from "./search.js";

export const SPEEDS = [0.5, 1, 2] as const;
export type Speed = (typeof SPEEDS)[number];
export type PlayoutState = "idle" | "searching" | "playing" | "paused" | "cannot" | "ran-out" | "no-way-back";

const SLICE = 400;
const BUDGET = 1_500_000;
const PACE = 900;

/** The rest of the challenge's own answer, while the player is still following it; null once they have left it. */
export function provedRest(game: Game, challenge: Challenge): Jump[] | null {
  const along =
    gameCode(restart(game)) === gameCode(restart(challenge.game)) &&
    game.history.every((j, i) => j.from === challenge.answer[i]?.from && j.to === challenge.answer[i]?.to);
  if (!along) return null;
  const rest = challenge.answer.slice(game.history.length);
  const end = rest.reduce((state, jump) => jumpAt(state, jump.from, jump.to), game);
  return isGameSolved(end) && end.history.length === challenge.answer.length ? rest : null;
}

export type Playout = {
  state: () => PlayoutState;
  speed: () => Speed;
  start: () => void;
  pause: () => void;
  resume: () => void;
  forward: () => void;
  back: () => void;
  setSpeed: (speed: Speed) => void;
  /** Return to the latest earlier position that can still be won. */
  goBack: () => void;
  /** Give the game back to the player. */
  stop: () => void;
};

export function createPlayout(host: {
  game: () => Game;
  challenge: () => Challenge;
  apply: (next: Game) => void;
  changed: () => void;
  hidden: () => boolean;
}): Playout {
  let state: PlayoutState = "idle";
  let speed: Speed = 1;
  let queue: Jump[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;
  function halt(): void {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  }
  function become(next: PlayoutState): void {
    state = next;
    host.changed();
  }
  function step(): void {
    const jump = queue.shift();
    if (jump) host.apply(jumpAt(host.game(), jump.from, jump.to));
  }
  function schedule(wait: number): void {
    halt();
    timer = setTimeout(() => {
      timer = undefined;
      if (state !== "playing") return;
      if (host.hidden()) {
        become("paused");
        return;
      }
      if (queue.length === 1) state = "idle";
      step();
      if (state === "playing" && queue.length) schedule(PACE / speed);
    }, wait);
  }
  function play(jumps: Jump[]): void {
    queue = [...jumps];
    state = queue.length ? "playing" : "idle";
    host.apply(markHelped(host.game()));
    if (state === "playing" && queue.length) schedule(PACE / speed / 3);
  }
  /** Search without holding the page: one slice, then let it draw and listen. */
  function search(position: Game, done: (status: "solved" | "impossible" | "limit", jumps: Jump[]) => void): void {
    const run = createSearch(position, BUDGET);
    const slice = () => {
      const began = Date.now();
      let found = run(SLICE);
      while (!found && Date.now() - began < 12) found = run(SLICE);
      if (found) done(found.status, found.jumps);
      else timer = setTimeout(slice, 0);
    };
    timer = setTimeout(slice, 0);
  }
  return {
    state: () => state,
    speed: () => speed,
    start() {
      halt();
      const known = provedRest(host.game(), host.challenge());
      if (known) {
        play(known);
        return;
      }
      become("searching");
      search(host.game(), (status, jumps) => {
        timer = undefined;
        if (status === "solved") play(jumps);
        else become(status === "limit" ? "ran-out" : "cannot");
      });
    },
    pause() {
      if (state !== "playing") return;
      halt();
      become("paused");
    },
    resume() {
      if (state !== "paused" || !queue.length) return;
      become("playing");
      schedule(PACE / speed / 3);
    },
    forward() {
      if (state !== "paused" && state !== "playing") return;
      halt();
      state = queue.length > 1 ? "paused" : "idle";
      step();
    },
    back() {
      if (state !== "paused" && state !== "playing") return;
      const jump = host.game().history.at(-1);
      if (!jump) return;
      halt();
      state = "paused";
      queue.unshift(jump);
      host.apply(undo(host.game()));
    },
    setSpeed(next) {
      speed = next;
      if (state === "playing") schedule(PACE / speed);
      host.changed();
    },
    goBack() {
      halt();
      const from = host.game();
      become("searching");
      let position = from;
      const earlier = () => {
        if (!position.history.length) {
          become("no-way-back");
          return;
        }
        position = undo(position);
        const finish = () => {
          timer = undefined;
          state = "idle";
          host.apply(markHelped(position));
        };
        if (provedRest(position, host.challenge())) finish();
        else
          search(position, (status) => {
            if (status === "solved") finish();
            else if (status === "limit") become("ran-out");
            else earlier();
          });
      };
      timer = setTimeout(earlier, 0);
    },
    stop() {
      halt();
      queue = [];
      if (state !== "idle") become("idle");
    },
  };
}
