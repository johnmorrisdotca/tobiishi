import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.TEST_PORT);
if (!Number.isInteger(port) || port < 8925 || port > 8949) {
  throw new Error("Set TEST_PORT to a free port in the range 8925 to 8949. Use 8926 for the main checkout.");
}
const url = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: ".",
  testMatch: ["test/browser/**/*.spec.mjs", "e2e/*.demo.mjs"],
  use: { baseURL: url, headless: true },
  updateSnapshots: "none",
  projects: [
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"] } },
    {
      name: "chromium-phone",
      use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    },
    {
      name: "webkit-phone",
      use: { ...devices["Desktop Safari"], viewport: { width: 390, height: 844 }, hasTouch: true },
    },
  ],
  webServer: {
    command: "node scripts/serve.mjs",
    url,
    reuseExistingServer: false,
    env: { PORT: String(port) },
  },
});
