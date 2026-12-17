import { expect, test } from "@playwright/test";
import { hasAccount, stateFile } from "./accounts";
import { checkPage } from "./helpers";

// Logged-in admin (test account). Read only: these tests never save, delete or import anything.
test.skip(!hasAccount("admin"), "brak danych konta testowego administratora");
test.use({ storageState: stateFile("admin") });

test("strony panelu administratora działają", async ({ page }) => {
  for (const path of [
    "/admin",
    "/admin/kursanci",
    "/admin/kursanci?dostep=wszyscy",
    "/admin/kursanci/nowy",
    "/admin/zgloszenia",
    "/admin/baza-pytan",
    "/admin/wyjasnienia",
    "/admin/oferta",
    "/admin/ogloszenia",
  ]) {
    await checkPage(page, path);
  }
});

test("karta kursanta otwiera się z listy", async ({ page }) => {
  await page.goto("/admin/kursanci", { waitUntil: "networkidle" });
  const student = page.locator('main a[href^="/admin/kursanci/"]:not([href$="/nowy"])').first();
  const href = await student.getAttribute("href");
  expect(href).toBeTruthy();
  await checkPage(page, href!);
});

test("baza pytań pokazuje pełny katalog", async ({ page }) => {
  await page.goto("/admin/baza-pytan", { waitUntil: "networkidle" });
  const total = Number((await page.getByText("Pytań w bazie").locator("xpath=preceding-sibling::*[1]").innerText()).replace(/\D/g, ""));
  expect(total).toBeGreaterThan(2000);
});
