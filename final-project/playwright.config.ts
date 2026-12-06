import { defineConfig, devices } from "@playwright/test";

const PORT = 3003;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["html", { open: "never" }]],

  use: {
    baseURL,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },

  webServer: {
    command: "node app/server.mjs",
    url: `${baseURL}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },

  projects: [
    {
      name: "chrome",
      testDir: "./tests-ui",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    {
      name: "firefox",
      testDir: "./tests-ui",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "api",
      testDir: "./tests-api",
    },
  ],
});
