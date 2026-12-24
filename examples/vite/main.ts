import "@johnmorrisdotca/tobiishi/element/define";

const game = document.createElement("tobiishi-game");
for (const [name, value] of Object.entries({
  shape: "english",
  material: "stone",
  size: "medium",
}))
  game.setAttribute(name, value);
document.querySelector("#board")!.append(game);
