import { test, type Page } from "@playwright/test";
import fs from "node:fs";
import { hasAccount, stateFile } from "./accounts";

/*
 * Temporary audit probes (audit of 22.12.2026, part A), third pass: the exam result page and
 * abandoned attempts. Lives only on the audit branch. Test accounts only. Prints findings as
 * "AUDYT|" lines; never prints cookies, tokens or page content of the admin panel.
 * Screenshots are taken only in the student panel of the test account.
 */

const say = (...a: unknown[]) => console.log("AUDYT|" + a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" "));
const step = async (name: string, fn: () => Promise<void>) => {
  try {
    await fn();
  } catch (e) {
    say(`BŁĄD KROKU [${name}]:`, String(e).split("\n")[0].slice(0, 300));
  }
};
const SHOTS = "audit-shots";
const shot = async (page: Page, name: string, fullPage = false) => {
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.screenshot({ path: `${SHOTS}/${name}.jpg`, type: "jpeg", quality: 55, fullPage }).catch(() => {});
};
const axeSrc = (() => {
  try {
    return fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
  } catch {
    return "";
  }
})();
async function axe(page: Page, label: string) {
  if (!axeSrc) return say("axe niedostępny");
  await page.addScriptTag({ content: axeSrc });
  const v = await page.evaluate(async () => {
    // @ts-expect-error injected
    const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] });
    return r.violations.map((x: { id: string; impact: string; nodes: { html: string }[] }) => ({
      id: x.id,
      impact: x.impact,
      n: x.nodes.length,
      first: x.nodes[0]?.html.slice(0, 120),
    }));
  });
  say(`AXE ${label}:`, v.length ? v : "brak naruszeń");
}
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const mainText = (page: Page) => page.locator("main:visible").last().innerText().catch(() => "");
const flat = (t: string, n: number) => t.replace(/\n+/g, " | ").slice(0, n);
const maskId = (s: string) => s.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, "<id>");

const header = (page: Page) => page.locator("header:visible").first().innerText().then((t) => t.replace(/\n+/g, " | ")).catch(() => "");
const pos = (h: string) => {
  const m = /Podstawowe \| (\d+) z 20 \| Specjalistyczne \| (\d+) z 12/.exec(h);
  return m ? (+m[2] > 0 ? 20 + +m[2] : +m[1]) : 0;
};
const nextBtn = (page: Page) => page.getByRole("button", { name: /Następne pytanie|Zakończ egzamin/ });
async function pick(page: Page) {
  const tak = page.getByRole("button", { name: "Tak", exact: true });
  if (await tak.count()) await tak.click();
  else await page.locator("main:visible button[aria-pressed]").first().click();
}
async function answerAndNext(page: Page) {
  const before = pos(await header(page));
  await pick(page);
  await nextBtn(page).click();
  const t0 = Date.now();
  while (Date.now() - t0 < 20_000) {
    const h = await header(page);
    if (pos(h) !== before || !/Czas do końca/.test(h)) break;
    await page.waitForTimeout(150);
  }
}
const unfinishedLinks = async (page: Page) => {
  await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
  return page.locator('main:visible a[href^="/egzamin/"]').evaluateAll((xs) => xs.map((x) => x.getAttribute("href")!));
};

// =====================================================================================
test.describe("administrator, przed kursantem", () => {
  test.skip(!hasAccount("admin"), "brak konta testowego administratora");
  test.use({ storageState: stateFile("admin") });

  test("B0 cudzy przeterminowany egzamin oczami admina", async ({ page }) => {
    test.setTimeout(480_000);
    // The oldest abandoned test attempt passes its 25 minutes at about 09:55 UTC.
    const until = Date.parse("2026-12-22T09:56:30Z");
    if (Date.now() < until) await page.waitForTimeout(Math.min(until - Date.now(), 360_000));
    await step("foreign expired attempt", async () => {
      const links = await unfinishedLinks(page);
      say("ADMIN widzi niedokończone egzaminy (cudze):", links.length);
      if (!links.length) return;
      const hops: string[] = [];
      page.on("framenavigated", (f) => {
        if (f === page.mainFrame()) hops.push(maskId(new URL(f.url()).pathname));
      });
      let requests = 0;
      page.on("request", (r) => {
        if (r.isNavigationRequest()) requests++;
      });
      const err = await page.goto(links[links.length - 1], { waitUntil: "networkidle", timeout: 30_000 }).then(() => "").catch((e) => String(e).split("\n")[0].slice(0, 160));
      await page.waitForTimeout(5000);
      const h = await header(page);
      say("ADMIN otwiera cudzy przeterminowany egzamin -> błąd:", err || "brak", "| końcowy adres:", maskId(new URL(page.url()).pathname), "| żądań nawigacji:", requests, "| ostatnie adresy:", hops.slice(-6), "| widać pytanie egzaminu:", /Czas do końca/.test(h), "| tekst:", flat(await page.evaluate(() => document.body.innerText).catch(() => ""), 160));
    });
  });
});

// =====================================================================================
test.describe("kursant", () => {
  test.skip(!hasAccount("student"), "brak konta testowego kursanta");
  test.use({ storageState: stateFile("student") });

  test("A2 wynik egzaminu i porzucone egzaminy", async ({ page, browser }) => {
    test.setTimeout(600_000);

    await step("expired abandoned attempt", async () => {
      const links = await unfinishedLinks(page);
      say("EGZ niedokończone na liście:", links.length);
      if (!links.length) return;
      await page.goto(links[links.length - 1], { waitUntil: "networkidle" });
      await page.waitForTimeout(3000);
      const path = new URL(page.url()).pathname;
      const txt = await mainText(page);
      say("EGZ porzucony egzamin sprzed ponad 27 min po otwarciu ->", /wynik$/.test(path) ? "od razu wynik" : "nadal trwa", "|", flat(txt, 520));
      await shot(page, "m_abandoned_result", true);
    });

    await step("single start and full exam", async () => {
      await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Rozpocznij egzamin" }).click();
      await page.waitForURL(/\/egzamin\/[0-9a-f-]{36}$/, { timeout: 30_000 });
      const examUrl = page.url();
      await page.waitForSelector("main:visible h1", { timeout: 30_000 });
      let guard = 0;
      while (/\/egzamin\/[0-9a-f-]{36}$/.test(page.url()) && guard++ < 40) {
        const h = await header(page);
        if (!/Czas do końca/.test(h)) break;
        if (pos(h) === 21) {
          // Specialist question on a phone: are all three answers and the button on screen?
          const box = await page.evaluate(() => {
            const vh = window.innerHeight;
            const btns = [...document.querySelectorAll("main button[aria-pressed]")].filter((b) => (b as HTMLElement).offsetParent !== null);
            return { vh, answers: btns.map((b) => Math.round(b.getBoundingClientRect().bottom)), pageHeight: document.documentElement.scrollHeight };
          });
          say("EGZ pytanie specjalistyczne na telefonie: wysokość ekranu", box.vh, "| dolne krawędzie odpowiedzi A/B/C:", box.answers, "| wysokość strony:", box.pageHeight, "| odpowiedzi poniżej ekranu:", box.answers.filter((b) => b > box.vh).length);
        }
        await answerAndNext(page);
      }
      await page.waitForURL(/\/wynik$/, { timeout: 30_000 });
      await page.waitForTimeout(3000);
      const txt = await mainText(page);
      say("WYNIK tekst:", flat(txt, 1300));
      say("WYNIK: nagłówki h1:", await page.locator("main:visible h1").count(), "| tytuł karty:", await page.title(), "| wyjaśnienia w przeglądzie:", /Podstawa:|Wyjaśnienie/.test(txt), "| odnośniki do nauki:", await page.locator('main:visible a[href^="/panel/nauka"]').count(), "| film/zdjęcie:", await page.locator("main:visible video, main:visible img").count(), "| overflow:", await overflow(page));
      await shot(page, "m_exam_result", true);
      await axe(page, "wynik egzaminu");
      let withExpl = 0;
      let seen = 0;
      for (let i = 0; i < 32; i++) {
        const b = page.getByRole("button", { name: new RegExp(`^Pytanie ${i + 1}:`) });
        if (!(await b.count())) continue;
        await b.click();
        seen++;
        const a = await page.locator("main:visible article").innerText().catch(() => "");
        if (/Podstawa:|Wyjaśnienie|Dlaczego/.test(a)) withExpl++;
        if (i === 0) {
          say("WYNIK przegląd pytania 1:", flat(a, 420));
          await shot(page, "m_exam_review_q1");
        }
      }
      say("WYNIK: przyciski pytań w przeglądzie:", seen, "| pytania z wyjaśnieniem:", withExpl);
      await page.goBack({ waitUntil: "domcontentloaded" }).catch(() => {});
      await page.waitForTimeout(2500);
      say("WYNIK: przycisk Wstecz prowadzi na:", maskId(new URL(page.url()).pathname));
      await page.goto(examUrl, { waitUntil: "networkidle" });
      say("EGZ zakończony egzamin otwarty ponownie ->", maskId(new URL(page.url()).pathname));
      const ctx2 = await browser.newContext({ storageState: stateFile("student"), viewport: { width: 1440, height: 900 } });
      const d = await ctx2.newPage();
      await d.goto(examUrl.replace(/\/egzamin\/([0-9a-f-]{36})$/, "/panel/egzamin/$1/wynik"), { waitUntil: "networkidle" });
      await shot(d, "d_exam_result", true);
      say("KOMPUTER wynik overflow:", await overflow(d));
      await ctx2.close();
    });

    await step("list after", async () => {
      const links = await unfinishedLinks(page);
      say("EGZ niedokończone po teście:", links.length, "|", flat((await mainText(page)).split("Twoje egzaminy")[1] ?? "", 400));
    });
  });
});
