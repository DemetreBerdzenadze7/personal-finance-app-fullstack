import { defineConfig, devices } from "@playwright/test";

process.loadEnvFile(".env.test");

export default defineConfig({
  testDir: "./__tests__/e2e",
  workers: 2,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "setup", testMatch: "login.setup.ts" },
    {
      name: "chromium",
      testMatch: "*.spec.ts",
      dependencies: ["setup"],
      use: { storageState: "__tests__/e2e/.auth/user.json" },
    },
  ],
  webServer: [
    {
      command: "npm run start:dev",
      cwd: "../back",
      url: "http://localhost:8000/api/pots",
      reuseExistingServer: true,
    },
    {
      command: "npm run dev",
      url: "http://localhost:3000/sign-in",
      reuseExistingServer: true,
    },
  ],
});
