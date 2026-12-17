import { defineConfig, devices } from "@playwright/test";

/**
 * Smoke tests of the public site. They only read pages and never submit the enrollment form,
 * so they are safe to run against production: BASE_URL=https://osk-janiczek.vercel.app npm run test:e2e
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  retries: 1,
  use: { baseURL: process.env.BASE_URL ?? "https://osk-janiczek.vercel.app", trace: "off" },
  projects: [
    { name: "telefon", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
    { name: "komputer", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
