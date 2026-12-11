import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{js,ts}", "test/**/*.test.{js,mjs,ts}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.d.ts"],
      reporter: ["text", "html", "json-summary"],
      thresholds: { lines: 38, branches: 48, functions: 51, statements: 41 },
    },
  },
});
