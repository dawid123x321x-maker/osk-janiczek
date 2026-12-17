import { expect, test } from "@playwright/test";

const pages = ["/", "/zapisy", "/demo-egzaminu", "/polityka-prywatnosci", "/regulamin", "/logowanie"];

for (const path of pages) {
  test(`${path} działa bez błędów i bez poziomego przewijania`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("panel i admin wymagają logowania", async ({ page }) => {
  for (const path of ["/panel", "/admin", "/egzamin/x"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/logowanie$/);
  }
});

test("nagłówki bezpieczeństwa", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
});

test("formularz zapisów przechodzi kroki bez wysyłania", async ({ page }) => {
  await page.goto("/zapisy");
  await page.getByRole("button", { name: /Dalej/ }).click();
  await page.fill("input[name=firstName]", "Test");
  await page.fill("input[name=lastName]", "Automatyczny");
  await page.fill("input[name=phone]", "600100200");
  await page.fill("input[name=email]", "test@example.com");
  await page.fill("input[name=birthDate]", "2008-01-01");
  await page.getByRole("button", { name: /Dalej/ }).click();
  await expect(page.getByRole("button", { name: /Wyślij zgłoszenie/ })).toBeVisible();
  // No error before the user tries to send.
  await expect(page.locator("text=abyśmy mogli się z Tobą skontaktować")).toHaveCount(0);
});

test("demo egzaminu: start, pytanie, licznik", async ({ page }) => {
  await page.goto("/demo-egzaminu");
  await page.getByRole("button", { name: "Rozpocznij egzamin" }).click();
  await expect(page.getByText("Czas do końca")).toBeVisible();
  await expect(page.getByText(/Podstawowe/)).toBeVisible();
  await page.getByRole("button", { name: /Następne pytanie/ }).click();
  await expect(page.getByText("2 z 20")).toBeVisible();
});
