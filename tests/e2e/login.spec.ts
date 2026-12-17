import { expect, test } from "@playwright/test";

test("logowanie: złe hasło pokazuje komunikat", async ({ page }) => {
  await page.goto("/logowanie", { waitUntil: "networkidle" });
  await page.getByLabel("E-mail").fill("nie-ma-takiego@osk-janiczek.test");
  await page.getByLabel("Hasło").fill("zle-haslo-123");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByText("Nieprawidłowy e-mail lub hasło.")).toBeVisible({ timeout: 20_000 });
  await expect(page).toHaveURL(/\/logowanie$/);
});
