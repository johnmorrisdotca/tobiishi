import { type Game, isGameSolved, isGameStuck, pegCount } from "./game.js";
import { PLAY_WORDS } from "./play-words.js";
import { type Playout, SPEEDS } from "./playout.js";
import { type Language, STRINGS } from "./strings.js";

export type TrayActions = { fresh: () => void; undo: () => void; restart: () => void; hint: () => void };

/** Fill the one space under the status line with the buttons for where the game is, so that no button is there twice. */
export function fillTray(
  tray: HTMLElement,
  game: Game,
  language: Language,
  playout: Playout,
  actions: TrayActions,
): string {
  const text = { ...STRINGS[language], ...PLAY_WORDS[language] };
  tray.replaceChildren();
  // The words go under the buttons, so that the buttons stand in one place whatever is said.
  let said = "";
  const line = (words: string) => {
    said = words;
  };
  const row = () => {
    const div = document.createElement("div");
    div.className = "tray-row controls fam-row";
    tray.append(div);
    return div;
  };
  let into: HTMLElement;
  const button = (name: string, label: string, action: () => void, disabled = false) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fam-button";
    b.dataset.action = name;
    b.textContent = label;
    b.disabled = disabled;
    b.addEventListener("click", action);
    into.append(b);
    return b;
  };
  const undo = () => button("undo", text.undo, actions.undo, !game.history.length);
  const restart = () => button("restart", text.restart, actions.restart);
  const fresh = () => button("new", text.newChallenge, actions.fresh, !game.board.jumps.length);
  const state = playout.state();
  if (isGameSolved(game)) {
    const jumps = game.history.length;
    line(
      `${jumps === 1 ? text.oneJump : text.jumps.replace("{n}", String(jumps))} · ${game.helped ? text.withHelp : text.withoutHelp}`,
    );
    into = row();
    button("again", text.playAgain, actions.restart);
    fresh();
    undo();
  } else if (state === "searching") {
    line(text.searching);
    into = row();
    button("cancel", text.cancelSearch, () => playout.stop());
    undo();
  } else if (state === "playing" || state === "paused") {
    into = row();
    button("step-back", text.stepBack, () => playout.back(), !game.history.length);
    if (state === "playing") button("pause", text.pause, () => playout.pause());
    else button("resume", text.resume, () => playout.resume());
    button("step", text.stepForward, () => playout.forward());
    const controls = into;
    const speeds = document.createElement("div");
    speeds.className = "tray-row";
    speeds.setAttribute("role", "group");
    speeds.setAttribute("aria-label", text.speed);
    controls.append(speeds);
    into = speeds;
    for (const speed of SPEEDS) {
      const b = button(`speed-${speed}`, `${speed.toLocaleString(language)}×`, () => playout.setSpeed(speed));
      b.setAttribute("aria-pressed", String(playout.speed() === speed));
    }
    into = controls;
    button("stop", text.stop, () => playout.stop());
    undo();
  } else if (state === "cannot" || state === "ran-out" || state === "no-way-back") {
    line(state === "cannot" ? text.cannot : state === "ran-out" ? text.ranOut : text.noWayBack);
    into = row();
    if (state === "cannot" && game.history.length) button("go-back", text.goBack, () => playout.goBack());
    undo();
    restart();
    fresh();
  } else if (isGameStuck(game)) {
    const left = pegCount(game);
    line((left === 1 ? text.oneLeft : text.left).replace("{n}", String(left)));
    into = row();
    undo();
    restart();
    fresh();
  } else {
    const rest = row();
    rest.dataset.helpEn =
      "Undo a jump, restart, grow a new solvable challenge, ask for a proved hint, or watch the game play out. Hints and watching mark the run as helped.";
    rest.dataset.helpJa =
      "戻す、やり直す、新しい問題、ヒント、「自動で最後まで」を選べます。ヒントや自動再生を使うと、手助けありになります。";
    into = rest;
    button("playout", text.playOut, () => playout.start());
    undo();
    restart();
    fresh();
    button("hint", text.hint, actions.hint);
  }
  if (said) {
    const p = document.createElement("p");
    p.textContent = said;
    // The status line says these words to a screen reader, so they are not there twice.
    p.setAttribute("aria-hidden", "true");
    tray.append(p);
  }
  return said;
}
