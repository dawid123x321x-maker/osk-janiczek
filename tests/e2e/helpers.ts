import { expect, type Page } from "@playwright/test";

/** Collects page errors and console errors from the moment it is called. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    // Video and image requests cancelled by navigation are not errors of the page.
    if (m.type() === "error" && !/net::ERR_ABORTED/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

/** Opens a page and checks: 200, one h1, no horizontal scroll, no errors. */
export async function checkPage(page: Page, path: string) {
  const errors = watchErrors(page);
  const res = await page.goto(path, { waitUntil: "networkidle" });
  expect(res?.status(), path).toBe(200);
  expect(page.url(), `${path} nie przekierowało`).toContain(path.split("?")[0]);
  await expect(page.locator("h1"), path).toHaveCount(1);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, `${path}: poziome przewijanie`).toBeLessThanOrEqual(0);
  expect(errors, path).toEqual([]);
}

/** Internal links on the current page that start with `prefix`, without duplicates. */
export async function linksUnder(page: Page, prefix: string) {
  const hrefs = await page
    .locator(`main a[href^="${prefix}"]`)
    .evaluateAll((as) => as.map((a) => a.getAttribute("href")!.split("#")[0]));
  return [...new Set(hrefs)].filter((h) => h !== prefix);
}
