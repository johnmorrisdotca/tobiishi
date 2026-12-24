---
title: Development workflow
section: how-to
order: 22
description: Install dependencies, check the package and preview the demo.
---

## Development

```sh
pnpm install --frozen-lockfile
pnpm check            # Biome, types, build, Vitest coverage, packed package and presentation
pnpm test:coverage    # run Vitest and write the coverage report to coverage/
pnpm test:package     # build, pack as npm does, install and import every entry
pnpm test:readme      # run the README's and the guides' examples against the built package
pnpm docs:check       # typecheck and run public API and guide examples
pnpm docs:site        # build the documentation and its local search
TEST_PORT=8926 pnpm test:demo   # Playwright flows, screenshots and axe checks
pnpm screenshots:readme   # build the demo and retake the README's pictures in docs/images
PORT=8925 pnpm demo   # build and serve the demo and docs
```

Biome checks code style against the published Kazoku UI settings. The Vitest floors for lines,
branches, functions and statements are in `vitest.config.js` and may only rise.
Check that the requested port is free with `lsof -iTCP:<port> -sTCP:LISTEN` and use the assigned
port in a worktree. The browser CI job uses the matching Playwright Linux image for desktop
Chromium screenshot baselines. To refresh them there, pass `--update-snapshots=all --project chromium-desk`
to the browser command.

[Public demo](https://johnmorrisdotca.github.io/tobiishi/). The demo takes the family's header, footer, stylesheet,
language picker, cloth swatches and Help switch from Kazoku UI, and it links the repository, the npm package and the source-derived API reference.
Keyboard: Tab into the board, arrow keys move focus through holes in reading order, Enter and Space select, Escape
clears the selection. Empty destinations for the selected peg are outlined. Mouse
and touch share the same controls; the interface has no drag requirement.

The README pictures are in `docs/images`, taken from the built demo by `scripts/readme-pictures.mjs` on one machine, and retaken only when the look changes. They are shown by address, are not in the tarball, and `pnpm test:package` fails if one is.
