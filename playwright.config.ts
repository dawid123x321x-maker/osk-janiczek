import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests, safe to run against production: BASE_URL=https://osk-janiczek.vercel.app npm run test:e2e
 * Public pages are only read and the enrollment form is never sent. With E2E_STUDENT_* and E2E_ADMIN_*
 * set (see tests/e2e/accounts.ts) the student and admin panels are tested on the test accounts too.
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  retries: 1,
  use: { baseURL: process.env.BASE_URL ?? "https://osk-janiczek.vercel.app", trace: "off" },
  projects: [
    { name: "logowanie", testMatch: /auth\.setup\.ts/ },
    {
      name: "telefon",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
      dependencies: ["logowanie"],
    },
    { name: "komputer", use: { viewport: { width: 1440, height: 900 } }, dependencies: ["logowanie"] },
  ],
});
