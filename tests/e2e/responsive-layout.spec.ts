import { expect, test } from "@playwright/test";

const widths = [320, 390, 535, 536, 699, 700, 875, 876, 1024, 1440, 1920];

test("AC-02 the scroll surface changes at the width and height boundaries", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const surface = page.locator("[data-scroll-surface]");
  for (const height of [639, 640, 768]) {
    for (const width of widths) {
      await test.step(`${width} × ${height}`, async () => {
        await page.setViewportSize({ width, height });
        const split = width >= 700 && height >= 640;
        const sizes = await surface.evaluate((grid) => {
          const root = document.documentElement;
          const rect = grid.getBoundingClientRect();
          return {
            documentOverflow: root.scrollWidth - root.clientWidth,
            gridOverflow: grid.scrollWidth - grid.clientWidth,
            documentScrolls: root.scrollHeight > root.clientHeight,
            gridScrolls: grid.scrollHeight > grid.clientHeight,
            fullWindow: rect.left === 0 && rect.width === innerWidth && rect.height === innerHeight,
          };
        });

        expect(sizes.documentOverflow).toBe(0);
        expect(sizes.gridOverflow).toBe(0);
        expect(sizes.gridScrolls).toBe(split);
        expect(sizes.documentScrolls).toBe(!split);
        if (split) expect(sizes.fullWindow).toBe(true);
        const profile = await page.getByRole("heading", { level: 1 }).boundingBox();
        const main = await page.getByRole("main").boundingBox();
        if (!profile || !main) throw new Error("Missing profile or reading column");
        if (split) expect(profile.x + profile.width).toBeLessThanOrEqual(main.x);
        else expect(profile.y + profile.height).toBeLessThan(main.y);
      });
    }
  }
});

test("AC-02 the landscape has room below the laptop profile", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const landscape = await page.locator("[data-landscape-slot]").boundingBox();
  if (!landscape) throw new Error("Missing landscape slot");
  expect(landscape.height).toBeGreaterThanOrEqual(140);
  expect(landscape.y + landscape.height).toBeCloseTo(650);
});

test("the first Tab exposes the skip link and Enter focuses the reading column", async ({
  page,
  browserName,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const skip = page.getByRole("link", { name: "Skip to content" });
    // Safari leaves links out of the plain Tab order by default.
    if (browserName === "webkit") await skip.focus();
    else await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await expect(skip).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
    await expect(page.getByRole("heading", { name: "About", exact: true })).toBeInViewport();
  }
});
