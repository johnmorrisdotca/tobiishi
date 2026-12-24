import "@johnmorrisdotca/tobiishi/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("tobiishi-game", {
    shape: "english",
    material: "stone",
    size: "medium",
  }),
}).mount("#board");
