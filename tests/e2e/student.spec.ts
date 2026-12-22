import { expect, test } from "@playwright/test";
import { hasAccount, stateFile } from "./accounts";
import { checkPage, linksUnder, watchErrors } from "./helpers";

// Logged-in student (test account). Writes only the test student's own progress and exam results.
test.skip(!hasAccount("student"), "brak danych konta testowego kursanta");
test.use({ storageState: stateFile("student") });

test("strony panelu kursanta działają", async ({ page }) => {
  for (const path of [
    "/panel",
    "/panel/egzamin",
    "/panel/postepy",
    "/panel/nauka",
    "/panel/nauka/dzialy",
    "/panel/nauka/lekcje",
    "/panel/nauka/znaki",
    "/panel/nauka/mandaty",
    "/panel/nauka/punkty",
    "/panel/nauka/przepisy",
  ]) {
    await checkPage(page, path);
  }
  await expect(page.getByRole("button", { name: "Wyloguj" })).toBeVisible();
});

test("każdy dział testów się otwiera", async ({ page }) => {
  await page.goto("/panel/nauka/dzialy", { waitUntil: "networkidle" });
  const sections = await linksUnder(page, "/panel/nauka/dzialy/");
  expect(sections.length).toBeGreaterThanOrEqual(10);
  for (const path of sections) {
    await checkPage(page, path);
    await expect(page.getByText(/pytanie 1 z \d+/), path).toBeVisible();
  }
});

test("każda lekcja kursu teorii się otwiera", async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto("/panel/nauka/lekcje", { waitUntil: "networkidle" });
  const lessons = await linksUnder(page, "/panel/nauka/lekcje/");
  expect(lessons.length).toBeGreaterThanOrEqual(20);
  for (const path of lessons) await checkPage(page, path);
});

test("znaki i przepisy: strony szczegółów", async ({ page }) => {
  for (const index of ["/panel/nauka/znaki", "/panel/nauka/przepisy"]) {
    await page.goto(index, { waitUntil: "networkidle" });
    const details = await linksUnder(page, `${index}/`);
    expect(details.length, index).toBeGreaterThan(0);
    for (const path of details.slice(0, 3)) await checkPage(page, path);
  }
});

test("test z działu: odpowiedź pokazuje wynik i przechodzi dalej", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/panel/nauka/dzialy/kierowca", { waitUntil: "networkidle" });
  await expect(page.getByText(/pytanie 1 z \d+/)).toBeVisible();
  const answers = page.locator("article button:not([disabled])");
  await answers.first().click();
  // After an answer the correct one is marked green and the next question is offered.
  await expect(page.locator("article button.ring-emerald-600")).toHaveCount(1);
  await page.getByRole("button", { name: "Następne pytanie" }).click();
  await expect(page.getByText(/pytanie 2 z \d+/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("test z działu: zerwany internet nie gubi odpowiedzi", async ({ page, context }) => {
  await page.goto("/panel/nauka/dzialy/kierowca", { waitUntil: "networkidle" });
  await context.setOffline(true);
  await page.locator("article button:not([disabled])").first().click();
  await expect(page.getByText("Zapisze się sama, gdy wróci internet.")).toBeVisible();
  await context.setOffline(false);
  await expect(page.locator("article button.ring-emerald-600")).toHaveCount(1, { timeout: 20_000 });
  await expect(page.getByText(/pytanie 1 z \d+/)).toBeVisible();
});

test("lekcja: przykład z egzaminu pokazuje odpowiedź", async ({ page }) => {
  await page.goto("/panel/nauka/lekcje", { waitUntil: "networkidle" });
  const [first] = await linksUnder(page, "/panel/nauka/lekcje/");
  await page.goto(first, { waitUntil: "networkidle" });
  const reveal = page.getByRole("button", { name: "Pokaż odpowiedź i omówienie" }).first();
  await reveal.scrollIntoViewIfNeeded();
  await reveal.click();
  await expect(page.getByText(/^Odpowiedź: /).first()).toBeVisible();
});

test("egzamin próbny: 32 pytania do końca i wynik", async ({ page }) => {
  test.setTimeout(300_000);
  const errors = watchErrors(page);
  await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Rozpocznij egzamin" }).click();
  await expect(page).toHaveURL(/\/egzamin\/[0-9a-f-]{36}$/, { timeout: 20_000 });
  await expect(page.getByText("Czas do końca")).toBeVisible();
  // Next keeps the previous page hidden in the DOM after client navigation, so look at visible ones.
  const heading = page.locator("h1:visible");
  await expect(heading).toHaveCount(1);

  for (let i = 0; i < 32; i++) {
    const question = await heading.innerText();
    await page.locator("main button[aria-pressed]").first().click();
    const next = page.getByRole("button", { name: i === 31 ? "Zakończ egzamin" : "Następne pytanie" });
    await next.click();
    if (i < 31) await expect(heading).not.toHaveText(question, { timeout: 20_000 });
  }

  await expect(page).toHaveURL(/\/panel\/egzamin\/[0-9a-f-]{36}\/wynik$/, { timeout: 30_000 });
  await expect(page.getByText(/Wynik (pozytywny|negatywny)/)).toBeVisible();
  // Every question has its explanation (or a note that it is being prepared) and a link to learn from.
  await expect(page.getByRole("heading", { name: "Wyjaśnienie" })).toBeVisible();
  await expect(page.locator('article a[href^="/panel/nauka/"]').first()).toBeVisible();
  expect(errors).toEqual([]);

  // The result is listed in the student's progress.
  await page.goto("/panel/postepy", { waitUntil: "networkidle" });
  await expect(page.getByText("Brak ukończonych egzaminów próbnych.")).toHaveCount(0);
});

test("kursant nie wejdzie do panelu administratora", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/panel$/);
});
