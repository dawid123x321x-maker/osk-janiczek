import { test, type BrowserContext, type Page } from "@playwright/test";
import fs from "node:fs";
import { hasAccount, stateFile } from "./accounts";

/*
 * Temporary audit probes (audit of 22.12.2026, part A). Lives only on the audit branch.
 * Test accounts only. Prints findings as "AUDYT|" lines; never prints cookies, tokens or
 * page content of the admin panel (numbers and fixed labels only).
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
  await page.screenshot({ path: `${SHOTS}/${name}.jpg`, type: "jpeg", quality: 60, fullPage }).catch(() => {});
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

// ---------- exam helpers
const header = (page: Page) => page.locator("header").first().innerText().then((t) => t.replace(/\n+/g, " | ")).catch(() => "");
const pos = (h: string) => {
  const m = /Podstawowe \| (\d+) z 20 \| Specjalistyczne \| (\d+) z 12/.exec(h);
  return m ? (+m[2] > 0 ? 20 + +m[2] : +m[1]) : 0;
};
const clockOf = (h: string) => /(\d\d:\d\d)/.exec(h)?.[1] ?? "?";
const nextBtn = (page: Page) => page.getByRole("button", { name: /Następne pytanie|Zakończ egzamin/ });
async function pick(page: Page) {
  const tak = page.getByRole("button", { name: "Tak", exact: true });
  if (await tak.count()) await tak.click();
  else await page.locator("main button[aria-pressed]").first().click();
}
async function answerAndNext(page: Page) {
  const before = pos(await header(page));
  await pick(page);
  await nextBtn(page).click();
  await page.waitForFunction(
    (b) => {
      const t = document.querySelector("header")?.innerText ?? "";
      const m = /Podstawowe\s+(\d+) z 20\s+Specjalistyczne\s+(\d+) z 12/.exec(t.replace(/\n+/g, " "));
      const p = m ? (+m[2] > 0 ? 20 + +m[2] : +m[1]) : 0;
      return p !== b || !/Czas do końca/.test(t);
    },
    before,
    { timeout: 20_000 },
  ).catch(() => {});
}

// =====================================================================================
test.describe("kursant", () => {
  test.skip(!hasAccount("student"), "brak konta testowego kursanta");
  test.use({ storageState: stateFile("student") });

  test("A1 sesja, ciasteczka, nagłówki, klucze w przeglądarce", async ({ page, context }) => {
    test.setTimeout(180_000);
    await step("cookies", async () => {
      await page.goto("/panel", { waitUntil: "networkidle" });
      const now = Date.now() / 1000;
      for (const c of await context.cookies()) {
        say("cookie", { name: c.name.replace(/sb-[a-z0-9]+-/, "sb-<ref>-"), httpOnly: c.httpOnly, secure: c.secure, sameSite: c.sameSite, days: c.expires > 0 ? +((c.expires - now) / 86400).toFixed(1) : "sesyjne", len: c.value.length });
      }
      say("localStorage keys", await page.evaluate(() => Object.keys(localStorage)), "sessionStorage keys", await page.evaluate(() => Object.keys(sessionStorage)));
    });
    await step("panel headers", async () => {
      for (const p of ["/panel", "/panel/nauka/znaki", "/panel/nauka/lekcje/rondo", "/panel/postepy"]) {
        const r = await page.request.get(p, { maxRedirects: 0 });
        const h = r.headers();
        say("GET", p, r.status(), { cache: h["cache-control"], xcache: h["x-vercel-cache"], prerender: h["x-nextjs-prerender"], robots: h["x-robots-tag"] });
      }
    });
    await step("logowanie when signed in", async () => {
      await page.goto("/logowanie", { waitUntil: "networkidle" });
      say("/logowanie jako zalogowany -> url:", new URL(page.url()).pathname, "| formularz logowania widoczny:", await page.getByLabel("Hasło").count());
      await page.goto("/logowanie/nowe-haslo", { waitUntil: "networkidle" });
      say("/logowanie/nowe-haslo jako zalogowany -> url:", new URL(page.url()).pathname, "| pola hasła:", await page.locator('input[type="password"]').count(), "| pyta o obecne hasło:", await page.getByLabel(/obecne|aktualne|stare/i).count());
    });
    await step("admin as student", async () => {
      for (const p of ["/admin", "/admin/kursanci", "/admin/zgloszenia", "/admin/wyjasnienia"]) {
        const r = await page.request.get(p, { maxRedirects: 0 });
        say("kursant GET", p, "->", r.status(), r.headers()["location"] ?? "");
      }
      await page.goto("/admin/kursanci", { waitUntil: "networkidle" });
      say("kursant w /admin/kursanci ląduje na:", new URL(page.url()).pathname);
    });
    await step("foreign attempts", async () => {
      for (const p of ["/egzamin/00000000-0000-4000-8000-000000000000", "/panel/egzamin/00000000-0000-4000-8000-000000000000/wynik", "/egzamin/nie-uuid", "/panel/egzamin/nie-uuid/wynik", "/panel/nauka/dzialy/nie-ma", "/panel/nauka/lekcje/nie-ma", "/panel/nauka/znaki/ZZ-99", "/panel/nauka/przepisy/9999"]) {
        const r = await page.goto(p, { waitUntil: "domcontentloaded" });
        await page.waitForTimeout(1200);
        say("GET", p, "-> status", r?.status(), "url", new URL(page.url()).pathname, "| h1:", (await page.locator("h1").first().innerText().catch(() => "")).slice(0, 50));
      }
    });
    await step("keys in bundles", async () => {
      const urls = new Set<string>();
      for (const p of ["/panel", "/panel/nauka/dzialy/kierowca", "/panel/nauka/lekcje/rondo", "/panel/nauka/znaki/nauka", "/panel/postepy", "/panel/egzamin"]) {
        await page.goto(p, { waitUntil: "networkidle" });
        for (const s of await page.locator("script[src]").evaluateAll((xs) => xs.map((x) => (x as HTMLScriptElement).src))) urls.add(s);
      }
      let bytes = 0;
      const hits: Record<string, number> = {};
      for (const u of urls) {
        const t = await (await page.request.get(u)).text();
        bytes += t.length;
        for (const [k, re] of Object.entries({ supabaseUrl: /[a-z0-9]{20}\.supabase\.co/, publishable: /sb_publishable_/, jwt: /eyJhbGciOi/, secret: /sb_secret_/, r2: /r2\.cloudflarestorage/ })) if (re.test(t)) hits[k] = (hits[k] ?? 0) + 1;
      }
      say("skrypty panelu:", urls.size, "plików,", Math.round(bytes / 1024), "kB; trafienia kluczy/adresów:", hits);
      const html = await (await page.request.get("/panel")).text();
      say("HTML /panel zawiera adres supabase:", /supabase\.co/.test(html), "| klucz publishable:", /sb_publishable_/.test(html), "| JWT:", /eyJhbGciOi/.test(html));
    });
    await step("panel pages sweep", async () => {
      for (const p of ["/panel", "/panel/egzamin", "/panel/postepy", "/panel/nauka", "/panel/nauka/dzialy", "/panel/nauka/dzialy/kierowca", "/panel/nauka/lekcje", "/panel/nauka/lekcje/rondo", "/panel/nauka/znaki", "/panel/nauka/znaki/nauka", "/panel/nauka/mandaty", "/panel/nauka/punkty", "/panel/nauka/przepisy"]) {
        await page.goto(p, { waitUntil: "networkidle" });
        const info = await page.evaluate(() => {
          const vis = (el: Element) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
          };
          const small = [...document.querySelectorAll("main a, main button, header a, header button")].filter(vis).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.height < 24 || r.width < 24;
          }).length;
          return { h1: document.querySelector("h1")?.textContent?.slice(0, 50), title: document.title, small24: small, words: (document.querySelector("main")?.textContent ?? "").split(/\s+/).length };
        });
        say("STRONA", p, { ...info, overflow: await overflow(page) });
        await shot(page, "m_" + p.replace(/\//g, "_"), true);
        if (["/panel", "/panel/postepy", "/panel/nauka/dzialy/kierowca", "/panel/nauka/lekcje/rondo", "/panel/nauka/znaki/nauka", "/panel/egzamin"].includes(p)) await axe(page, p);
      }
    });
    await step("panel home text", async () => {
      await page.goto("/panel", { waitUntil: "networkidle" });
      say("PANEL tekst:", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 1800));
      say("PANEL nagłówek:", (await page.locator("header").first().innerText()).replace(/\n+/g, " | ").slice(0, 300));
      say("PANEL linki nagłówka:", await page.locator("header a").evaluateAll((xs) => xs.map((x) => x.textContent?.trim() + "=>" + x.getAttribute("href"))));
    });
  });

  test("A2 egzamin próbny: start, odświeżenie, podwójne kliknięcie, wstecz, offline, dwie karty, zegar", async ({ page, context, browser }) => {
    test.setTimeout(600_000);
    const unfinished = async () => {
      await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
      return { rows: await page.locator("section li").count(), unfinished: await page.getByText("Dokończ", { exact: true }).count() };
    };
    const before = await unfinished();
    say("EGZ lista przed:", before);

    // Double click on "Rozpocznij egzamin".
    await step("double start", async () => {
      const b = page.getByRole("button", { name: "Rozpocznij egzamin" });
      await b.dblclick({ delay: 60 });
      await page.waitForURL(/\/egzamin\/[0-9a-f-]{36}$/, { timeout: 30_000 });
    });
    const examUrl = page.url();
    const id = examUrl.split("/").pop()!;
    await page.waitForSelector("main h1", { timeout: 30_000 });
    let h = await header(page);
    say("EGZ start:", { pos: pos(h), clock: clockOf(h), label: h.slice(0, 60) });
    await step("payload", async () => {
      const html = await (await page.request.get(examUrl)).text();
      say("EGZ HTML zawiera klucz poprawnej odpowiedzi:", /correct/.test(html), "| wyjaśnienia:", /explanation/.test(html), "| podpisane linki:", (html.match(/X-Amz-Signature/g) ?? []).length, "| czas życia linku s:", /X-Amz-Expires=(\d+)/.exec(html)?.[1]);
    });
    await shot(page, "exam_q1");

    await step("answer 1", async () => {
      const t0 = Date.now();
      await answerAndNext(page);
      say("EGZ pierwsza odpowiedź zapisana w ms:", Date.now() - t0, "| pozycja:", pos(await header(page)));
    });

    await step("refresh", async () => {
      await page.waitForTimeout(6000);
      const h1 = await header(page);
      const phase1 = await page.locator("main").innerText();
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("main h1");
      const h2 = await header(page);
      const phase2 = await page.locator("main").innerText();
      say("EGZ odświeżenie: przed", { pos: pos(h1), clock: clockOf(h1), sek: /(\d+) s/.exec(phase1)?.[1] }, "po", { pos: pos(h2), clock: clockOf(h2), sek: /(\d+) s/.exec(phase2)?.[1] });
    });

    for (const gap of [40, 350, 800]) {
      await step("double tap " + gap, async () => {
        const p0 = pos(await header(page));
        await pick(page);
        await nextBtn(page).click();
        await page.waitForTimeout(gap);
        const second = await nextBtn(page).click({ timeout: 1500 }).then(() => "kliknięto").catch(() => "przycisk zablokowany");
        await page.waitForTimeout(1500);
        const p1 = pos(await header(page));
        say(`EGZ podwójne kliknięcie (${gap} ms): z pytania ${p0} na ${p1}; drugie kliknięcie: ${second}` + (p1 > p0 + 1 ? " => POMINIĘTO pytanie bez odpowiedzi" : ""));
      });
    }

    await step("back button", async () => {
      const p0 = pos(await header(page));
      let dialogs = 0;
      page.on("dialog", (d) => {
        dialogs++;
        void d.accept();
      });
      await page.goBack({ waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1500);
      const where = new URL(page.url()).pathname;
      await page.goto(examUrl, { waitUntil: "networkidle" });
      await page.waitForSelector("main h1");
      say("EGZ przycisk Wstecz: z pytania", p0, "trafiam na", where.replace(id, "<id>"), "| ostrzeżenie przeglądarki:", dialogs, "| po powrocie pozycja:", pos(await header(page)));
    });

    await step("offline", async () => {
      const p0 = pos(await header(page));
      await context.setOffline(true);
      await pick(page);
      await nextBtn(page).click();
      await page.waitForTimeout(4000);
      const banner = await page.getByText(/Brak połączenia z internetem/).count();
      const still = pos(await header(page));
      await shot(page, "exam_offline");
      await context.setOffline(false);
      const t0 = Date.now();
      await page.waitForFunction(() => !/Brak połączenia/.test(document.body.innerText), null, { timeout: 30_000 }).catch(() => {});
      await page.waitForTimeout(800);
      say("EGZ offline: pytanie", p0, "| baner:", banner, "| pozycja w trakcie:", still, "| po powrocie sieci:", pos(await header(page)), "po ms:", Date.now() - t0);
    });

    await step("two tabs", async () => {
      const p0 = pos(await header(page));
      const tab = await context.newPage();
      await tab.goto(examUrl, { waitUntil: "networkidle" });
      await tab.waitForSelector("main h1");
      await answerAndNext(tab);
      await answerAndNext(tab);
      const tabPos = pos(await header(tab));
      // The first tab is now two questions behind.
      await pick(page);
      await nextBtn(page).click();
      await page.waitForTimeout(3500);
      const banner = await page.getByText(/Brak połączenia z internetem/).count();
      say("EGZ dwie karty: karta A była na", p0, "| karta B doszła do", tabPos, "| karta A po odpowiedzi jest na", pos(await header(page)), "| baner braku sieci:", banner);
      await tab.close();
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("main h1");
      say("EGZ dwie karty: po odświeżeniu karta A na", pos(await header(page)));
    });

    await step("device clock", async () => {
      for (const [label, shiftMin] of [["zegar telefonu 10 min do tyłu", -10], ["zegar telefonu 3 min do przodu", 3]] as const) {
        const ctx2 = await browser.newContext({ storageState: stateFile("student"), viewport: { width: 390, height: 844 } });
        await ctx2.addInitScript((ms) => {
          const real = Date.now.bind(Date);
          Date.now = () => real() + ms;
        }, shiftMin * 60_000);
        const p2 = await ctx2.newPage();
        await p2.goto(examUrl, { waitUntil: "networkidle" });
        await p2.waitForSelector("main h1", { timeout: 15_000 }).catch(() => {});
        const hh = await header(p2);
        say(`EGZ ${label}: licznik pokazuje`, clockOf(hh), "| url:", new URL(p2.url()).pathname.replace(id, "<id>"));
        await ctx2.close();
      }
      h = await header(page);
      say("EGZ zegar prawdziwy w tej chwili:", clockOf(h));
    });

    await step("finish", async () => {
      await page.goto(examUrl, { waitUntil: "networkidle" });
      await page.waitForSelector("main h1");
      let guard = 0;
      while (/\/egzamin\/[0-9a-f-]{36}$/.test(page.url()) && guard++ < 40) {
        if (!(await page.getByText("Czas do końca").count())) break;
        await answerAndNext(page);
      }
      await page.waitForURL(/\/wynik$/, { timeout: 30_000 });
      await page.waitForSelector("main h1, main p", { timeout: 20_000 });
      const txt = await page.locator("main").innerText();
      say("WYNIK tekst:", txt.replace(/\n+/g, " | ").slice(0, 900));
      say("WYNIK: wyjaśnienia w przeglądzie:", /Podstawa:|Wyjaśnienie/.test(txt), "| odnośniki do lekcji/przepisów:", await page.locator('main a[href^="/panel/nauka"]').count(), "| film/zdjęcie:", await page.locator("main video, main img").count(), "| overflow:", await overflow(page));
      await shot(page, "exam_result", true);
      await axe(page, "wynik");
      // Walk the review: any explanation on any of the 32 questions?
      let withExpl = 0;
      for (let i = 0; i < 32; i++) {
        await page.getByRole("button", { name: new RegExp(`^Pytanie ${i + 1}:`) }).click();
        const a = await page.locator("main article").innerText();
        if (/Podstawa:|Wyjaśnienie|Dlaczego/.test(a)) withExpl++;
      }
      say("WYNIK: pytania z wyjaśnieniem w przeglądzie:", withExpl, "z 32");
      const r = await page.goto(examUrl, { waitUntil: "networkidle" });
      say("EGZ zakończony egzamin otwarty ponownie ->", new URL(page.url()).pathname.replace(id, "<id>"), r?.status());
    });

    const after = await unfinished();
    say("EGZ lista po:", after, "| nowe wiersze:", after.rows - before.rows, "| nowe niedokończone:", after.unfinished - before.unfinished, "(podwójne kliknięcie Start utworzyło", after.rows - before.rows, "egzamin/y; lista pokazuje maks. 10)");
    say("EGZ lista tekst:", (await page.locator("section").last().innerText()).replace(/\n+/g, " | ").slice(0, 700));

    await step("abandoned attempt", async () => {
      // Open the oldest unfinished attempt, if any: what does an abandoned exam turn into?
      const links = await page.locator('section a[href^="/egzamin/"]').evaluateAll((xs) => xs.map((x) => x.getAttribute("href")!));
      say("EGZ niedokończone na liście:", links.length);
      if (!links.length) return;
      const target = links[links.length - 1];
      await page.goto(target, { waitUntil: "networkidle" });
      await page.waitForTimeout(1500);
      const path = new URL(page.url()).pathname;
      const txt = await page.locator("main").innerText().catch(() => "");
      say("EGZ porzucony egzamin po otwarciu ->", /wynik$/.test(path) ? "od razu wynik" : "nadal trwa", "|", txt.replace(/\n+/g, " | ").slice(0, 260), "| Czas:", /Czas: ([^.]*)\./.exec(txt)?.[1]);
    });

    await step("progress after exam", async () => {
      await page.goto("/panel/postepy", { waitUntil: "networkidle" });
      say("POSTĘPY tekst:", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 2200));
      await shot(page, "postepy", true);
    });
  });

  test("A3 testy z działów, lekcje, fiszki", async ({ page, context }) => {
    test.setTimeout(420_000);
    await step("sections list", async () => {
      await page.goto("/panel/nauka/dzialy", { waitUntil: "networkidle" });
      say("DZIAŁY tekst:", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 1600));
    });
    let explained = 0;
    let answeredN = 0;
    await step("practice series", async () => {
      await page.goto("/panel/nauka/dzialy/pierwszenstwo", { waitUntil: "networkidle" });
      const top = await page.locator("main").innerText();
      say("DZIAŁ nagłówek:", top.replace(/\n+/g, " | ").slice(0, 500));
      const total = +(/pytanie\s+1\s+z\s+(\d+)/.exec(top.replace(/\n/g, " "))?.[1] ?? 0);
      say("DZIAŁ pytań w serii:", total);
      for (let i = 0; i < total; i++) {
        const btns = page.locator("article button:not([disabled])");
        if (i === 0) {
          // Double click on an answer: one save only?
          let posts = 0;
          const onReq = (r: { method: () => string }) => {
            if (r.method() === "POST") posts++;
          };
          page.on("request", onReq);
          await btns.first().dblclick({ delay: 40 });
          await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).waitFor({ timeout: 15_000 });
          page.off("request", onReq);
          say("DZIAŁ podwójne kliknięcie odpowiedzi: żądań zapisu:", posts);
        } else if (i === 1) {
          await context.setOffline(true);
          await btns.first().click();
          await page.waitForTimeout(3500);
          const msg = await page.getByText(/Nie udało się zapisać odpowiedzi/).count();
          const hung = await page.locator("article button[disabled]").count();
          await context.setOffline(false);
          await page.waitForTimeout(500);
          say("DZIAŁ offline: komunikat o błędzie:", msg, "| przyciski zablokowane w trakcie:", hung);
          await page.locator("article button:not([disabled])").first().click({ timeout: 10_000 }).catch(() => say("DZIAŁ offline: po powrocie sieci nie da się kliknąć odpowiedzi"));
          await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).waitFor({ timeout: 15_000 });
        } else {
          await btns.first().click();
          await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).waitFor({ timeout: 15_000 });
        }
        const art = await page.locator("article").innerText();
        answeredN++;
        if (/Podstawa:/.test(art) || art.split("\n").some((l) => l.length > 120)) explained++;
        if (i === 2) {
          say("DZIAŁ przykład informacji zwrotnej:", art.replace(/\n+/g, " | ").slice(0, 700));
          await shot(page, "practice_feedback", true);
        }
        if (i === 3) {
          // Refresh in the middle of a series.
          const beforeTxt = (await page.locator("main").innerText()).replace(/\n/g, " ");
          await page.reload({ waitUntil: "networkidle" });
          const afterTxt = (await page.locator("main").innerText()).replace(/\n/g, " ");
          say("DZIAŁ odświeżenie w trakcie serii: przed", /pytanie\s+\d+\s+z\s+\d+/.exec(beforeTxt)?.[0], "| po", /pytanie\s+\d+\s+z\s+\d+/.exec(afterTxt)?.[0]);
          break;
        }
        await page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ }).click();
      }
      say("DZIAŁ odpowiedzi z wyjaśnieniem:", explained, "z", answeredN);
    });
    await step("whole short series + summary", async () => {
      await page.goto("/panel/nauka/dzialy/kierowca", { waitUntil: "networkidle" });
      const total = +(/pytanie\s+1\s+z\s+(\d+)/.exec((await page.locator("main").innerText()).replace(/\n/g, " "))?.[1] ?? 0);
      let expl = 0;
      for (let i = 0; i < total; i++) {
        await page.locator("article button:not([disabled])").nth(i % 2).click();
        const nb = page.getByRole("button", { name: /Następne pytanie|Zobacz wynik serii/ });
        await nb.waitFor({ timeout: 15_000 });
        if (/Podstawa:/.test(await page.locator("article").innerText())) expl++;
        await nb.click();
      }
      await page.waitForTimeout(600);
      say("DZIAŁ kierowca: pytań", total, "| z wyjaśnieniem i podstawą:", expl, "| podsumowanie:", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 600));
      await shot(page, "practice_summary", true);
      const wrong = page.getByRole("button", { name: /błędn/i });
      if (await wrong.count()) {
        await wrong.first().click();
        await page.waitForLoadState("networkidle");
        await page.waitForTimeout(800);
        say("DZIAŁ tryb błędnych: url", page.url().split(".app")[1], "|", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 300));
      }
    });
    await step("lesson", async () => {
      await page.goto("/panel/nauka/lekcje/rondo", { waitUntil: "networkidle" });
      const info = await page.evaluate(() => ({
        h1: document.querySelector("h1")?.textContent,
        diagrams: document.querySelectorAll('svg[role="img"]').length,
        videos: document.querySelectorAll("video").length,
        imgs: document.querySelectorAll("main img").length,
        brokenImgs: [...document.querySelectorAll("main img")].filter((i) => (i as HTMLImageElement).complete && !(i as HTMLImageElement).naturalWidth).length,
        buttons: [...document.querySelectorAll("main button")].map((b) => b.textContent?.trim().slice(0, 30)).slice(0, 30),
        links: [...document.querySelectorAll("main a")].map((a) => a.getAttribute("href")).filter((x) => x && !x.startsWith("/panel/nauka/znaki")).slice(0, 20),
      }));
      say("LEKCJA rondo:", info);
      const play = page.getByRole("button", { name: /Odtwórz ruch na schemacie/ }).first();
      if (await play.count()) {
        await play.scrollIntoViewIfNeeded();
        await play.click();
        await page.waitForTimeout(700);
        const label1 = await play.locator("xpath=../../span").innerText().catch(() => "");
        await page.waitForTimeout(9000);
        const label2 = await play.locator("xpath=../../span").innerText().catch(() => "");
        say("LEKCJA animacja schematu: etykieta w trakcie:", label1, "| po 9 s:", label2);
      }
      await shot(page, "lesson_rondo", true);
      const tail = (await page.locator("main").innerText()).split("\n").filter(Boolean).slice(-14).join(" | ");
      say("LEKCJA koniec strony:", tail.slice(0, 700));
      await page.goto("/panel/nauka/lekcje", { waitUntil: "networkidle" });
      say("LEKCJE lista (początek):", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 900));
    });
    await step("flashcards", async () => {
      await page.goto("/panel/nauka/znaki/nauka", { waitUntil: "networkidle" });
      say("FISZKI start:", (await page.locator("main").innerText()).replace(/\n+/g, " | ").slice(0, 600));
      const btns = await page.locator("main button").evaluateAll((xs) => xs.map((x) => x.textContent?.trim().slice(0, 40)));
      say("FISZKI przyciski:", btns.slice(0, 20));
      await shot(page, "fiszki", true);
      say("FISZKI localStorage przed:", await page.evaluate(() => Object.keys(localStorage)));
    });
  });

  test("A4 wylogowanie i powrót", async ({ browser }) => {
    test.setTimeout(120_000);
    // Own login, so the shared saved session of the other tests stays valid.
    const { accounts } = await import("./accounts");
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto("/logowanie", { waitUntil: "networkidle" });
    await page.getByLabel("E-mail").fill(accounts.student.email!);
    await page.getByLabel("Hasło").fill(accounts.student.password!);
    await page.getByRole("button", { name: "Zaloguj się" }).click();
    await page.waitForURL(/\/panel$/, { timeout: 20_000 });
    await page.goto("/panel/postepy", { waitUntil: "networkidle" });
    await step("logout", async () => {
      await page.getByRole("button", { name: "Wyloguj" }).click();
      await page.waitForURL((u) => !u.pathname.startsWith("/panel"), { timeout: 20_000 });
      say("WYLOGOWANIE -> url:", new URL(page.url()).pathname, "| ciasteczka sesji po wylogowaniu:", (await ctx.cookies()).filter((c) => /auth-token/.test(c.name)).length);
      await page.goBack({ waitUntil: "domcontentloaded" }).catch(() => {});
      await page.waitForTimeout(1500);
      const txt = await page.locator("main").innerText().catch(() => "");
      say("WYLOGOWANIE: po Wstecz url:", new URL(page.url()).pathname, "| widać postępy z pamięci przeglądarki:", /Moje postępy|Egzaminy próbne/.test(txt));
      const r = await page.goto("/panel", { waitUntil: "networkidle" });
      say("WYLOGOWANIE: /panel po wylogowaniu ->", new URL(page.url()).pathname, r?.status());
    });
    await ctx.close();
  });
});

// =====================================================================================
test.describe("administrator (tylko odczyt, tylko liczby)", () => {
  test.skip(!hasAccount("admin"), "brak konta testowego administratora");
  test.use({ storageState: stateFile("admin") });

  test("B1 liczniki i panel kursanta oczami admina", async ({ page }) => {
    test.setTimeout(180_000);
    const numbers = (t: string) => (t.match(/\d+/g) ?? []).slice(0, 12);
    const tabs = async (re: RegExp) =>
      (await page.locator("main a, main button").evaluateAll((xs) => xs.map((x) => (x.textContent ?? "").replace(/\s+/g, " ").trim()))).filter((t) => re.test(t));
    await step("explanations", async () => {
      await page.goto("/admin/wyjasnienia", { waitUntil: "networkidle" });
      say("ADMIN wyjaśnienia zakładki:", await tabs(/^(Do sprawdzenia|Czeka na zatwierdzenie|Zatwierdzone|Wszystkie)\s*\d+$/));
      say("ADMIN wyjaśnienia overflow:", await overflow(page));
    });
    await step("bank", async () => {
      await page.goto("/admin/baza-pytan", { waitUntil: "networkidle" });
      const tiles = await page.locator("main dl, main ul").first().innerText().catch(() => "");
      say("ADMIN baza pytań kafle:", tiles.replace(/\n+/g, " | ").slice(0, 300));
    });
    await step("students and enrollments", async () => {
      await page.goto("/admin/kursanci?dostep=wszyscy", { waitUntil: "networkidle" });
      say("ADMIN kursanci zakładki:", await tabs(/^(Aktywni|Wyłączeni|Wszyscy)\s*\d+$/), "| overflow:", await overflow(page));
      await page.goto("/admin/zgloszenia", { waitUntil: "networkidle" });
      say("ADMIN zgłoszenia zakładki:", await tabs(/^[A-ZŁŚŻ][a-ząęółśżźćń ]{2,24}\s*\d+$/), "| overflow:", await overflow(page));
      for (const p of ["/admin", "/admin/oferta", "/admin/ogloszenia", "/admin/kursanci/nowy"]) {
        await page.goto(p, { waitUntil: "networkidle" });
        say("ADMIN strona", p, "overflow:", await overflow(page), "| pola formularza:", await page.locator("main input, main textarea, main select").count(), "| przyciski:", await page.locator("main button").evaluateAll((xs) => xs.map((x) => (x.textContent ?? "").trim().slice(0, 24)).filter((t) => /^(Zapisz|Dodaj|Usuń|Opublikuj|Utwórz|Wczytaj|Załóż)/.test(t))));
      }
    });
    await step("admin inside the student panel", async () => {
      await page.goto("/panel/egzamin", { waitUntil: "networkidle" });
      say("ADMIN w panelu kursanta: /panel/egzamin -> url", new URL(page.url()).pathname, "| wierszy w „Twoje egzaminy”:", await page.locator("section li").count(), "| niedokończonych:", await page.getByText("Dokończ", { exact: true }).count());
      await page.goto("/panel/postepy", { waitUntil: "networkidle" });
      const t = await page.locator("main").innerText().catch(() => "");
      say("ADMIN w panelu kursanta: /panel/postepy -> url", new URL(page.url()).pathname, "| pierwsze liczby na stronie:", numbers(t));
      await page.goto("/panel", { waitUntil: "networkidle" });
      const t2 = await page.locator("main").innerText().catch(() => "");
      say("ADMIN w panelu kursanta: /panel -> url", new URL(page.url()).pathname, "| pierwsze liczby:", numbers(t2));
    });
    await step("admin headers", async () => {
      const r = await page.request.get("/admin/kursanci", { maxRedirects: 0 });
      say("ADMIN GET /admin/kursanci", r.status(), { cache: r.headers()["cache-control"], xcache: r.headers()["x-vercel-cache"] });
    });
  });
});

// =====================================================================================
test.describe("niezalogowany", () => {
  test("C1 limit prób logowania", async ({ browser }) => {
    test.setTimeout(180_000);
    const ctx: BrowserContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto("/logowanie", { waitUntil: "networkidle" });
    const msgs: string[] = [];
    for (let i = 1; i <= 12; i++) {
      await page.getByLabel("E-mail").fill("audyt-nie-istnieje@osk-janiczek.test");
      await page.getByLabel("Hasło").fill("zle-haslo-" + i);
      await page.getByRole("button", { name: /Zaloguj się|Logowanie/ }).click();
      await page.waitForTimeout(1300);
      const m = await page.locator('[role="alert"], form .text-red-700, form .text-red-800').first().innerText().catch(() => "(brak komunikatu)");
      msgs.push(`${i}: ${m.slice(0, 90)}`);
    }
    say("LOGOWANIE 12 błędnych prób:", [msgs[0], msgs[8], msgs[9], msgs[10], msgs[11]]);
    await ctx.close();
  });
});
