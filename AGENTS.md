# Agents: tobiishi

- **Ports.** Only 8925 to 8949 (this repo's block): 8925 demo server (`pnpm demo`, `node scripts/serve.mjs`), 8926 browser tests (`playwright.config.mjs`, which starts the server on it), 8927 pictures, 8928 and up for anything else and for worktrees. Every server and Playwright run names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
- **Gate.** Run `pnpm check` for Biome, strict TypeScript, the build, Vitest coverage, the packed-package smoke test and the presentation and size checks. The Vitest floors for lines, branches, functions and statements are in `vitest.config.js` and may only rise.
- **Browser checks.** Run `TEST_PORT=8926 pnpm test:demo` in the main checkout or use the assigned worktree port. Playwright runs the browser flows and axe scans, and desktop Chromium on Linux compares the committed screenshots. Use `PORT=8925 pnpm demo` to serve the main checkout.
