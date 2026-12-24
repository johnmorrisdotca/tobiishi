import { type Game, isGameSolved, isGameStuck, pegCount } from "./game.js";
import { PLAY_WORDS } from "./play-words.js";
import { type Playout, SPEEDS } from "./playout.js";
import { type Language, STRINGS } from "./strings.js";

export type TrayActions = { again: () => void; fresh: () => void; undo: () => void; restart: () => void };

/** Fill the space under the board: the play-out button, its bar, or how the game ended. */
export function fillTray(
  tray: HTMLElement,
  game: Game,
  language: Language,
  playout: Playout,
  actions: TrayActions,
): void {
  const text = { ...STRINGS[language], ...PLAY_WORDS[language] };
  tray.replaceChildren();
  const line = (words: string, kind = "tray-line") => {
    const p = document.createElement("p");
    p.className = kind;
    p.textContent = words;
    tray.append(p);
  };
  const row = document.createElement("div");
  row.className = "tray-row";
  const button = (name: string, label: string, action: () => void, disabled = false) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fam-button";
    b.dataset.action = name;
    b.textContent = label;
    b.disabled = disabled;
    b.addEventListener("click", action);
    row.append(b);
    return b;
  };
  const state = playout.state();
  const solved = isGameSolved(game);
  const playing = state === "playing" || state === "paused";
  if (solved) {
    const jumps = game.history.length;
    line(text.solvedTitle, "tray-title");
    line(
      `${jumps === 1 ? text.oneJump : text.jumps.replace("{n}", String(jumps))} · ${game.helped ? text.withHelp : text.withoutHelp}`,
    );
    button("again", text.playAgain, actions.again);
    button("result-new", text.newChallenge, actions.fresh);
  } else if (state === "searching") {
    line(text.searching);
    button("cancel", text.cancelSearch, () => playout.stop());
  } else if (playing) {
    button("step-back", text.stepBack, () => playout.back(), !game.history.length);
    if (state === "playing") button("pause", text.pause, () => playout.pause());
    else button("resume", text.resume, () => playout.resume());
    button("step", text.stepForward, () => playout.forward());
    const second = document.createElement("div");
    second.className = "tray-row";
    const speeds = document.createElement("div");
    speeds.className = "tray-row speeds";
    speeds.setAttribute("role", "group");
    speeds.setAttribute("aria-label", text.speed);
    for (const speed of SPEEDS) {
      const b = button(`speed-${speed}`, `${speed}×`, () => playout.setSpeed(speed));
      b.setAttribute("aria-pressed", String(playout.speed() === speed));
      speeds.append(b);
    }
    second.append(
      speeds,
      button("stop", text.stop, () => playout.stop()),
    );
    tray.append(row, second);
    return;
  } else if (state === "cannot" || state === "ran-out" || state === "no-way-back") {
    line(state === "cannot" ? text.cannot : state === "ran-out" ? text.ranOut : text.noWayBack);
    if (state === "cannot" && game.history.length) button("go-back", text.goBack, () => playout.goBack());
    else if (game.history.length) button("result-undo", text.undo, actions.undo);
    button("result-restart", text.restart, actions.restart);
  } else if (isGameStuck(game)) {
    const left = pegCount(game);
    line((left === 1 ? text.oneLeft : text.left).replace("{n}", String(left)));
    button("result-undo", text.undo, actions.undo, !game.history.length);
    button("result-restart", text.restart, actions.restart);
  } else button("playout", text.playOut, () => playout.start());
  tray.append(row);
}
