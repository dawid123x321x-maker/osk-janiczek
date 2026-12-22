import { test, type BrowserContext, type Page } from "@playwright/test";
import fs from "node:fs";
import { accounts, hasAccount, stateFile } from "./accounts";

/*
 * Temporary audit probes (audit of 22.12.2026, part A), second pass. Lives only on the audit
 * branch. Test accounts only. Prints findings as "AUDYT|" lines; never prints cookies, tokens
 * or page content of the admin panel (numbers and fixed labels only). Screenshots are taken
 * only in the student panel of the test account.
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
    const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] });
    return r.violations.map((x: { id: string; impact: string; nodes: { html: string; any: { message: string }[] }[] }) => ({
      id: x.id,
      impact: x.impact,
      n: x.nodes.length,
      first: x.nodes[0]?.html.slice(0, 140),
      msg: x.nodes[0]?.any[0]?.message?.slice(0, 160),
    }));
  });
  say(`AXE ${label}:`, v.length ? v : "brak naruszeń");
}
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
// Next keeps the previous route in the DOM (hidden), so always read the visible <main>.
const mainText = (page: Page) => page.locator("main:visible").last().innerText().catch(() => "");
const flat = (t: string, n: number) => t.replace(/\n+/g, " | ").slice(0, n);
const maskId = (s: string) => s.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, "<id>");

// ---------- exam helpers
const header = (page: Page) => page.locator("header:visible").first().innerText().then((t) => t.replace(/\n+/g, " | ")).catch(() => "");
const pos = (h: string) => {
  const m = /Podstawowe \| (\d+) z 20 \| Specjalistyczne \| (\d+) z 12/.exec(h);
  return m ? (+m[2] > 0 ? 20 + +m[2] : +m[1]) : 0;
};
const clockOf = (h: string) => /(\d\d:\d\d)/.exec(h)?.[1] ?? "?";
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
const unfinishedCount = async (page: Page) => {
  await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
  return page.getByText("Dokończ", { exact: true }).count();
};

// =====================================================================================
test.describe("administrator, przed kursantem", () => {
  test.skip(!hasAccount("admin"), "brak konta testowego administratora");
  test.use({ storageState: stateFile("admin") });

  test("B0 cudzy niedokończony egzamin oczami admina", async ({ page }) => {
    test.setTimeout(90_000);
    await step("foreign expired attempt", async () => {
      await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
      const links = await page.locator('main:visible a[href^="/egzamin/"]').evaluateAll((xs) => xs.map((x) => x.getAttribute("href")!));
      say("ADMIN widzi niedokończone egzaminy (cudze):", links.length);
      if (!links.length) return;
      const hops: string[] = [];
      page.on("framenavigated", (f) => {
        if (f === page.mainFrame()) hops.push(maskId(new URL(f.url()).pathname));
      });
      const err = await page.goto(links[links.length - 1], { waitUntil: "networkidle", timeout: 30_000 }).then(() => "").catch((e) => String(e).split("\n")[0].slice(0, 160));
      await page.waitForTimeout(4000);
      const h = await header(page);
      say("ADMIN otwiera cudzy niedokończony egzamin -> błąd:", err || "brak", "| końcowy adres:", maskId(new URL(page.url()).pathname), "| liczba przekierowań:", hops.length, "| ostatnie:", hops.slice(-6), "| widać pytanie egzaminu:", /Czas do końca/.test(h));
    });
  });
});

// =====================================================================================
test.describe("kursant", () => {
  test.skip(!hasAccount("student"), "brak konta testowego kursanta");
  test.use({ storageState: stateFile("student") });

  test("A1 kursant na stronach admina, zmiana hasła, wyszukiwarki", async ({ page }) => {
    test.setTimeout(180_000);
    await step("admin as student", async () => {
      for (const p of ["/admin", "/admin/kursanci", "/admin/zgloszenia", "/admin/wyjasnienia", "/admin/baza-pytan", "/admin/kursanci/nowy"]) {
        const r = await page.request.get(p, { maxRedirects: 0 });
        const body = await r.text();
        const mails = new Set(body.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) ?? []);
        const own = accounts.student.email!.toLowerCase();
        const foreign = [...mails].filter((m) => m.toLowerCase() !== own).length;
        say("kursant GET", p, "->", r.status(), "| bajtów:", body.length, "| obce adresy e-mail w odpowiedzi:", foreign, "| numery telefonów (poza biurem):", (body.replace(/606[\s-]?231[\s-]?180/g, "").match(/\b\d{3}[\s-]?\d{3}[\s-]?\d{3}\b/g) ?? []).length, "| przekierowanie w treści na /panel:", /NEXT_REDIRECT[^"]*\/panel|url=\/panel|"\/panel"/.test(body), "| nagłówki tabel admina:", /Kursanci|Zgłoszenia/.test(body));
      }
    });
    await step("search boxes", async () => {
      for (const [p, q] of [["/panel/nauka/znaki", "A-7"], ["/panel/nauka/mandaty", "telefon"], ["/panel/nauka/punkty", "alkohol"], ["/panel/nauka/przepisy", "rondo"]] as const) {
        await page.goto(p, { waitUntil: "networkidle" });
        const inputs = page.locator("main:visible input");
        const n = await inputs.count();
        const labels = await inputs.evaluateAll((xs) => xs.map((x) => (x as HTMLInputElement).type + ":" + ((x as HTMLInputElement).placeholder || x.getAttribute("aria-label") || "")));
        let after = "";
        if (n) {
          const before = (await mainText(page)).length;
          await inputs.first().fill(q);
          await page.waitForTimeout(900);
          const t = await mainText(page);
          after = `po wpisaniu „${q}”: znaków ${before} -> ${t.length}`;
          await inputs.first().fill("zzzzqqq");
          await page.waitForTimeout(900);
          after += " | brak wyników: " + flat((await mainText(page)).slice(-220), 220);
        }
        say("SZUKAJ", p, "| pól:", n, labels.slice(0, 3), after);
      }
    });
  });

  test("A2 egzamin próbny", async ({ page, context, browser }) => {
    test.setTimeout(600_000);

    await step("old abandoned attempt", async () => {
      const n = await unfinishedCount(page);
      const links = await page.locator('main:visible a[href^="/egzamin/"]').evaluateAll((xs) => xs.map((x) => x.getAttribute("href")!));
      say("EGZ niedokończone przed startem:", n);
      if (!links.length) return;
      await page.goto(links[links.length - 1], { waitUntil: "networkidle" });
      await page.waitForTimeout(2500);
      const path = new URL(page.url()).pathname;
      say("EGZ stary porzucony egzamin (ponad 27 min) po otwarciu ->", /wynik$/.test(path) ? "od razu wynik" : "nadal trwa", "|", flat(await mainText(page), 420));
      await shot(page, "m_abandoned_result", true);
    });

    const before = await unfinishedCount(page);
    await step("double start", async () => {
      const b = page.getByRole("button", { name: "Rozpocznij egzamin" });
      await b.dblclick({ delay: 60 });
      await page.waitForURL(/\/egzamin\/[0-9a-f-]{36}$/, { timeout: 30_000 });
    });
    const examUrl = page.url();
    await page.waitForSelector("main:visible h1", { timeout: 30_000 });
    await step("double start count", async () => {
      const other = await context.newPage();
      const now = await unfinishedCount(other);
      say("EGZ podwójne kliknięcie „Rozpocznij egzamin”: niedokończonych przed", before, "| po", now, "| utworzono egzaminów:", now - before);
      await other.close();
    });
    const h = await header(page);
    say("EGZ start:", { pos: pos(h), clock: clockOf(h) });
    await shot(page, "m_exam_q1");
    await axe(page, "egzamin (pytanie 1)");
    say("EGZ pytanie 1 tekst:", flat(await mainText(page), 500));

    await step("refresh", async () => {
      await page.waitForTimeout(7000);
      const h1 = await header(page);
      const t1 = await mainText(page);
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("main:visible h1");
      const h2 = await header(page);
      const t2 = await mainText(page);
      say("EGZ odświeżenie: przed", { pos: pos(h1), clock: clockOf(h1), sek: /(\d+) s/.exec(t1)?.[1] }, "po", { pos: pos(h2), clock: clockOf(h2), sek: /(\d+) s/.exec(t2)?.[1] }, "(czas na pytanie liczony od nowa, jeśli „sek” wróciło do ok. 20 lub 50)");
    });

    await step("skip without answer", async () => {
      let dialogs = 0;
      page.on("dialog", (d) => {
        dialogs++;
        void d.accept();
      });
      const p0 = pos(await header(page));
      await nextBtn(page).click();
      await page.waitForTimeout(2000);
      say("EGZ „Następne pytanie” bez odpowiedzi: z", p0, "na", pos(await header(page)), "| pytanie o potwierdzenie:", dialogs, "| okno w stronie:", await page.locator('[role="dialog"]:visible, [role="alertdialog"]:visible').count());
    });

    await step("film phase", async () => {
      // Find a film question and watch the phases.
      for (let i = 0; i < 8; i++) {
        const startFilm = page.getByRole("button", { name: /Start filmu/ });
        if (await startFilm.count()) {
          const p0 = pos(await header(page));
          await startFilm.click();
          await page.waitForTimeout(1500);
          const playing = await page.locator("main:visible video").evaluate((v: HTMLVideoElement) => ({ paused: v.paused, t: +v.currentTime.toFixed(1), dur: +v.duration.toFixed(1), controls: v.controls, loop: v.loop })).catch(() => null);
          const t1 = flat(await mainText(page), 200);
          const dur = playing?.dur ?? 15;
          await page.waitForTimeout(Math.min(dur, 30) * 1000 + 1500);
          const t2 = flat(await mainText(page), 260);
          say("EGZ film: pytanie", p0, "| odtwarzanie:", playing, "| w trakcie:", t1, "| po filmie:", t2);
          await shot(page, "m_exam_after_film");
          break;
        }
        await answerAndNext(page);
      }
    });

    await step("finish", async () => {
      let guard = 0;
      while (/\/egzamin\/[0-9a-f-]{36}$/.test(page.url()) && guard++ < 40) {
        if (!/Czas do końca/.test(await header(page))) break;
        if (pos(await header(page)) === 21) await shot(page, "m_exam_q21");
        await answerAndNext(page);
      }
      await page.waitForURL(/\/wynik$/, { timeout: 30_000 });
      await page.waitForSelector("main:visible h1", { timeout: 20_000 });
      await page.waitForTimeout(1500);
      const txt = await mainText(page);
      say("WYNIK tekst:", flat(txt, 1100));
      say("WYNIK: wyjaśnienia w przeglądzie:", /Podstawa:|Wyjaśnienie/.test(txt), "| odnośniki do nauki:", await page.locator('main:visible a[href^="/panel/nauka"]').count(), "| film/zdjęcie:", await page.locator("main:visible video, main:visible img").count(), "| overflow:", await overflow(page));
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
        if (i === 0) say("WYNIK przegląd pytania 1:", flat(a, 420));
      }
      say("WYNIK: pytania z wyjaśnieniem w przeglądzie:", withExpl, "z", seen);
      await page.goto(examUrl, { waitUntil: "networkidle" });
      say("EGZ zakończony egzamin otwarty ponownie ->", maskId(new URL(page.url()).pathname));
    });

    await step("desktop views", async () => {
      const ctx2 = await browser.newContext({ storageState: stateFile("student"), viewport: { width: 1440, height: 900 } });
      const d = await ctx2.newPage();
      for (const p of ["/panel", "/panel/postepy", "/panel/egzamin", "/panel/nauka", "/panel/nauka/dzialy", "/panel/nauka/lekcje", "/panel/nauka/lekcje/rondo", "/panel/nauka/znaki", "/panel/nauka/znaki/nauka", "/panel/nauka/mandaty", "/panel/nauka/punkty", "/panel/nauka/przepisy", "/panel/nauka/dzialy/kierowca"]) {
        await d.goto(p, { waitUntil: "networkidle" });
        say("KOMPUTER", p, "overflow:", await overflow(d));
        await shot(d, "d" + p.replace(/\//g, "_"));
      }
      // The exam runner on a wide screen: the attempt left by the double click, if any.
      await d.goto("/panel/egzamin", { waitUntil: "networkidle" });
      const link = await d.locator('main:visible a[href^="/egzamin/"]').first().getAttribute("href").catch(() => null);
      if (link) {
        await d.goto(link, { waitUntil: "networkidle" });
        await d.waitForTimeout(1500);
        await shot(d, "d_exam_runner");
        say("KOMPUTER egzamin overflow:", await overflow(d));
      }
      await ctx2.close();
    });

    await step("phone views", async () => {
      for (const p of ["/panel", "/panel/postepy", "/panel/egzamin", "/panel/nauka", "/panel/nauka/dzialy", "/panel/nauka/lekcje", "/panel/nauka/znaki", "/panel/nauka/znaki/nauka", "/panel/nauka/mandaty", "/panel/nauka/punkty", "/panel/nauka/przepisy"]) {
        await page.goto(p, { waitUntil: "networkidle" });
        await shot(page, "m" + p.replace(/\//g, "_"), ["/panel", "/panel/postepy", "/panel/egzamin", "/panel/nauka", "/panel/nauka/dzialy"].includes(p));
      }
      await page.goto("/panel/nauka/lekcje/rondo", { waitUntil: "networkidle" });
      await shot(page, "m_lesson_rondo_top");
      const diagram = page.locator('main:visible svg[role="img"]').first();
      if (await diagram.count()) {
        await diagram.scrollIntoViewIfNeeded();
        await shot(page, "m_lesson_rondo_diagram");
      }
      const video = page.locator("main:visible video").first();
      if (await video.count()) {
        await video.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await shot(page, "m_lesson_rondo_film");
      }
    });
  });

  test("A3 testy z działów, lekcje, fiszki", async ({ page, context }) => {
    test.setTimeout(420_000);
    await step("practice offline", async () => {
      await page.goto("/panel/nauka/dzialy/pierwszenstwo", { waitUntil: "networkidle" });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
      const btns = page.locator("main:visible article button:not([disabled])");
      await btns.first().click();
      await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).waitFor({ timeout: 15_000 });
      say("DZIAŁ informacja zwrotna (pytanie 1):", flat(await page.locator("main:visible article").innerText(), 600));
      await shot(page, "m_practice_feedback", true);
      await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).click();
      await page.waitForTimeout(500);
      await context.setOffline(true);
      await btns.first().click();
      await page.waitForTimeout(4000);
      const during = await page.evaluate(() => document.body.innerText);
      say("DZIAŁ offline, po kliknięciu odpowiedzi: komunikat „Nie udało się zapisać”:", /Nie udało się zapisać/.test(during), "| strona błędu aplikacji:", /Application error|client-side exception|Coś poszło nie tak/.test(during), "| widać pytanie:", /pytanie\s+\d+\s+z\s+\d+/.test(during.replace(/\n/g, " ")), "| błędy JS:", errors.slice(0, 2), "| początek strony:", flat(during, 200));
      await shot(page, "m_practice_offline");
      await context.setOffline(false);
      await page.waitForTimeout(1500);
      const afterTxt = await page.evaluate(() => document.body.innerText);
      const clickable = await page.locator("main:visible article button:not([disabled])").count();
      say("DZIAŁ offline, po powrocie sieci: przyciski odpowiedzi do kliknięcia:", clickable, "| strona błędu aplikacji:", /Application error|client-side exception/.test(afterTxt), "| początek strony:", flat(afterTxt, 160));
      if (clickable) {
        await page.locator("main:visible article button:not([disabled])").first().click();
        const ok = await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).waitFor({ timeout: 10_000 }).then(() => true).catch(() => false);
        say("DZIAŁ offline: ponowna odpowiedź po powrocie sieci zapisana:", ok);
      }
    });
    await step("practice refresh", async () => {
      await page.goto("/panel/nauka/dzialy/pierwszenstwo", { waitUntil: "networkidle" });
      for (let i = 0; i < 3; i++) {
        await page.locator("main:visible article button:not([disabled])").first().click();
        const nb = page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ });
        await nb.waitFor({ timeout: 15_000 });
        await nb.click();
        await page.waitForTimeout(300);
      }
      const b = (await mainText(page)).replace(/\n/g, " ");
      await page.reload({ waitUntil: "networkidle" });
      const a = (await mainText(page)).replace(/\n/g, " ");
      say("DZIAŁ odświeżenie w trakcie serii: przed", /pytanie\s+\d+\s+z\s+\d+/.exec(b)?.[0], "| po", /pytanie\s+\d+\s+z\s+\d+/.exec(a)?.[0], "| nagłówek po:", /\d+ pyta\S+, przerobione \d+, opanowane \d+/.exec(a)?.[0]);
    });
    await step("lesson cards", async () => {
      await page.goto("/panel/nauka/lekcje/rondo", { waitUntil: "networkidle" });
      const show = page.getByRole("button", { name: "Pokaż odpowiedź i omówienie" }).first();
      await show.scrollIntoViewIfNeeded();
      const card = show.locator("xpath=ancestor::*[self::article or self::li or self::section][1]");
      const before = (await card.innerText()).length;
      await show.click();
      await page.waitForTimeout(2500);
      const t = await card.innerText();
      say("LEKCJA karta z filmem: po „Pokaż odpowiedź i omówienie” znaków", before, "->", t.length, "| treść:", flat(t, 500));
      await shot(page, "m_lesson_card_revealed");
      // The short test at the end of the lesson.
      const yes = page.locator("main:visible").getByRole("button", { name: "Tak", exact: true }).last();
      await yes.scrollIntoViewIfNeeded();
      const quiz = yes.locator("xpath=ancestor::*[self::article or self::li or self::section][1]");
      await yes.click();
      await page.waitForTimeout(2500);
      say("LEKCJA test na końcu: po odpowiedzi:", flat(await quiz.innerText(), 420));
    });
    await step("flashcards", async () => {
      await page.goto("/panel/nauka/znaki/nauka", { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Pokaż odpowiedź" }).click();
      await page.waitForTimeout(500);
      const btns = await page.locator("main:visible button").evaluateAll((xs) => xs.map((x) => x.textContent?.trim().slice(0, 30)));
      say("FISZKI po odsłonięciu przyciski:", btns.slice(-4), "| tekst karty:", flat((await mainText(page)).slice(-420), 420));
      await shot(page, "m_fiszki_revealed");
      const grade = page.locator("main:visible button").last();
      await grade.click();
      await page.waitForTimeout(500);
      say("FISZKI pamięć przeglądarki po ocenie:", await page.evaluate(() => Object.keys(localStorage).map((k) => k + ":" + (localStorage.getItem(k) ?? "").length + " zn.")));
    });
  });
});

// =====================================================================================
test.describe("niezalogowany", () => {
  test("C1 limit prób logowania (pewny pomiar)", async ({ browser }) => {
    test.setTimeout(240_000);
    const ctx: BrowserContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto("/logowanie", { waitUntil: "networkidle" });
    const mail = `audyt-limit-${Date.now()}@osk-janiczek.test`;
    const msgs: string[] = [];
    for (let i = 1; i <= 13; i++) {
      await page.getByLabel("E-mail").fill(mail);
      await page.getByLabel("Hasło").fill("zle-haslo-" + i);
      const resp = page.waitForResponse((r) => r.request().method() === "POST" && r.url().includes("/logowanie"), { timeout: 30_000 }).catch(() => null);
      await page.getByRole("button", { name: /Zaloguj się/ }).click();
      const r = await resp;
      await page.waitForTimeout(700);
      const body = await page.evaluate(() => document.body.innerText);
      const m = /Za dużo nieudanych prób/.test(body) ? "BLOKADA" : /Nieprawidłowy e-mail lub hasło/.test(body) ? "zwykły błąd" : "inny: " + flat(body, 80);
      msgs.push(`${i}:${r?.status() ?? "brak odp."}:${m}`);
    }
    say("LOGOWANIE 13 błędnych prób na nieistniejący adres:", msgs);
    await ctx.close();
  });

  test("C2 limit darmowego egzaminu z jednego adresu", async ({ request }) => {
    test.setTimeout(240_000);
    const out: string[] = [];
    for (let i = 1; i <= 18; i++) {
      const r = await request.get("/demo-egzaminu");
      const t = await r.text();
      out.push(`${i}:${r.status()}:${/Limit egzaminów próbnych na tę godzinę/.test(t) ? "LIMIT" : /X-Amz-Signature/.test(t) ? "egzamin" : "inne"}`);
    }
    say("DEMO 18 wejść z jednego adresu:", out);
  });
});
