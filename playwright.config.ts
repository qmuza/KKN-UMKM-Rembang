import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.E2E_PORT || 3100);
const baseURL = process.env.E2E_BASE_URL || `http://localhost:${port}`;
const isCI = Boolean(process.env.CI);
const hasRealAuth = Boolean(process.env.E2E_ADMIN_EMAIL && process.env.E2E_ADMIN_PASSWORD);
const authFile = "e2e/.auth/admin.json";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "setup",
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: "public-desktop",
      testDir: "./e2e/public",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "public-mobile",
      testDir: "./e2e/public",
      use: { ...devices["iPhone 13"] },
    },
    {
      name: "admin-desktop",
      testDir: "./e2e/admin",
      dependencies: ["setup"],
      use: { ...devices["Desktop Chrome"], storageState: authFile },
    },
    {
      name: "admin-mobile",
      testDir: "./e2e/admin",
      dependencies: ["setup"],
      use: { ...devices["iPhone 13"], storageState: authFile },
    },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: hasRealAuth
          ? `bunx next dev --port ${port}`
          : `DEV_SKIP_ADMIN_CHECK=true bunx next dev --port ${port}`,
        url: baseURL,
        reuseExistingServer: !isCI,
        timeout: 60_000,
      },
});
