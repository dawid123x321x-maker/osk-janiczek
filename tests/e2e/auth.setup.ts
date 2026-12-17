import { expect, test as setup } from "@playwright/test";
import { accounts, hasAccount, stateFile, type Role } from "./accounts";

const landing: Record<Role, RegExp> = { student: /\/panel$/, admin: /\/admin$/ };

for (const role of ["student", "admin"] as const) {
  setup(`logowanie: ${role}`, async ({ page }) => {
    setup.skip(!hasAccount(role), "brak danych konta testowego");
    await page.goto("/logowanie", { waitUntil: "networkidle" });
    await page.getByLabel("E-mail").fill(accounts[role].email!);
    await page.getByLabel("Hasło").fill(accounts[role].password!);
    await page.getByRole("button", { name: "Zaloguj się" }).click();
    await expect(page).toHaveURL(landing[role], { timeout: 20_000 });
    await page.context().storageState({ path: stateFile(role) });
  });
}
