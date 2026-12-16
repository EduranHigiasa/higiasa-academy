import { defineConfig, devices } from "@playwright/test";

// E2E contra la app local. Requiere el stack local (`npm run stack:start`).
// Por defecto usa el build de producción (`npm run build`); si ya hay un servidor en el puerto 3000, lo reutiliza.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  globalSetup: "./tests/e2e/global-setup.ts",
  use: { baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000", locale: "es-EC", timezoneId: "America/Guayaquil", trace: "off", screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: true, timeout: 120_000 },
});
