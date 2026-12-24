// The demo's "Put it in your page": Kazoku UI's embed panel, filled with this game's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedAddress, HEIGHTS, snippet, USUAL, WIDTHS } from "./snippets.js";

export function mountPanel() {
  const panel = document.getElementById("embed-panel");
  const rows = {
    shape: document.getElementById("embed-shape"),
    material: document.getElementById("embed-material"),
    view: document.getElementById("embed-view"),
    size: document.getElementById("embed-size"),
  };
  const choices = { ...USUAL };
  const now = () => ({ ...choices, lang: document.documentElement.lang === "ja" ? "ja" : "en" });

  const refresh = () => {
    panel.setAttribute("lang", now().lang);
    for (const [key, row] of Object.entries(rows))
      for (const button of row.children)
        button.setAttribute("aria-pressed", String(button.dataset.value === choices[key]));
    panel.openHref = embedAddress(now(), "");
    panel.update();
  };

  for (const [key, row] of Object.entries(rows))
    for (const button of row.children)
      button.addEventListener("click", () => {
        choices[key] = button.dataset.value;
        refresh();
      });

  panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
  /** The picture the code makes: the embed page itself, at the size chosen. */
  panel.preview = () => {
    const frame = document.createElement("iframe");
    frame.src = embedAddress(now(), "");
    frame.title = "Tobiishi";
    frame.width = String(WIDTHS[choices.size]);
    frame.height = String(HEIGHTS[choices.shape][choices.size]);
    frame.dataset.testid = "embed-preview";
    return frame;
  };
  panel.credits = () =>
    now().lang === "ja"
      ? "Tobiishi は MIT ライセンスのオープンソースです。"
      : "Tobiishi is open source under the MIT licence.";
  new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
  refresh();
}
