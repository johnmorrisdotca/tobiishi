# Agents: tobiishi

- **Ports.** Only 8925 to 8949 (this repo's block): 8925 demo server (`pnpm demo`, `node scripts/serve.mjs`), 8926 browser tests (`playwright.config.mjs`, which starts the server on it), 8927 pictures, 8928 and up for anything else and for worktrees. Every server and Playwright run names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
