import "@johnmorrisdotca/tobiishi/element/define";
import { createElement } from "react";

export function Board() {
  return createElement("tobiishi-game", {
    shape: "english",
    material: "stone",
    size: "medium",
  });
}
