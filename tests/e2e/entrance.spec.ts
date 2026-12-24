import { expect, type Page, test } from "@playwright/test";

function entranceNames(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const names = document
      .getAnimations()
      .map((animation) => (animation instanceof CSSAnimation ? animation.animationName : ""));
    return [...new Set(names)].filter(Boolean).sort();
  });
}

test("the content enters once on load and ends fully visible", async ({ page }) => {
  await page.addInitScript(() => {
    const seen = new Set<string>();
    Object.assign(window, { seen });
    document.addEventListener("animationend", (event) => seen.add(event.animationName));
  });
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => [...((window as { seen?: Set<string> }).seen ?? [])].sort()))
    .toEqual(["appear", "dawn", "draw", "enter", "rise"]);
  await expect.poll(() => entranceNames(page)).toEqual([]);
  const hidden = await page.evaluate(() =>
    Array.from(document.querySelectorAll("header > *, nav, main h2, main p, main li, .mountains g"))
      .filter((el) => getComputedStyle(el).opacity !== "1")
      .map((el) => el.textContent),
  );
  expect(hidden).toEqual([]);
});

test("the entrance does not run with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await entranceNames(page)).toEqual([]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("opacity", "1");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the content still becomes visible", async ({ page }) => {
    await page.goto("/");
    for (const selector of ["h1", "#about p >> nth=0", "nav >> nth=1"]) {
      await expect(page.locator(selector)).toHaveCSS("opacity", "1");
    }
  });
});
