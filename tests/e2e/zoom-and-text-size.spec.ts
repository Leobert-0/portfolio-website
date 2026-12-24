import { expect, type Page, test } from "@playwright/test";
import { settled } from "./settled";

async function expectUsable(page: Page, label: string): Promise<void> {
  const layout = await page.evaluate(() => {
    const grid = document.querySelector("[data-scroll-surface]");
    const contacts = document.querySelector('nav[aria-label="Contact"]');
    const scene = document.querySelector(".scene");
    if (!grid || !contacts || !scene) throw new Error("Missing page structure");
    const text = document.querySelectorAll(
      "h1, h2, h3, p, dt, dd, nav a, header a, main a, button",
    );
    return {
      split: getComputedStyle(grid).overflowY === "auto",
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      clipped: Array.from(text)
        .filter((el) => el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.textContent),
      contactsBottom: contacts.getBoundingClientRect().bottom,
      windowHeight: innerHeight,
      sceneHeight: scene.getBoundingClientRect().height,
    };
  });
  expect(layout.overflow, label).toBe(0);
  expect(layout.clipped, label).toEqual([]);
  // The pinned profile cannot scroll, so all of it has to fit.
  if (layout.split) expect(layout.contactsBottom, label).toBeLessThan(layout.windowHeight);
  expect(layout.sceneHeight, label).toBeGreaterThanOrEqual(80);

  // Long details scroll inside the dialog, and Close stays in reach.
  await page.getByRole("region", { name: "Projects" }).getByRole("button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth), label).toBe(0);
  await dialog.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(dialog.getByRole("link").last()).toBeInViewport({ ratio: 1 });
  const close = dialog.getByRole("button", { name: "Close project details" });
  await expect(close).toBeInViewport({ ratio: 1 });
  await close.click();
  await expect(dialog).toBeHidden();

  const sun = page.locator(".sun-toggle");
  for (const theme of ["light", "dark"]) {
    await sun.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  }
}

test.describe("page zoom", () => {
  test.use({ deviceScaleFactor: 2, reducedMotion: "reduce" });

  // 1440 × 900, 1366 × 650 and 2560 × 1440 at 200%, then 1280 × 1024 at 400%.
  for (const [width, height] of [
    [720, 450],
    [683, 325],
    [1280, 720],
    [320, 256],
  ] as const) {
    test(`AC-14 the page works in the space left at ${width} × ${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await settled(page);
      await expectUsable(page, `${width} × ${height}`);
    });
  }
});

for (const size of [20, 24, 32]) {
  for (const [width, height] of [
    [1440, 900],
    [1366, 650],
    [1024, 768],
    [699, 768],
    [390, 844],
    [320, 640],
  ] as const) {
    test(`AC-14 the page works with ${size}px browser text at ${width} × ${height}`, async ({
      playwright,
      browserName,
      baseURL,
    }) => {
      test.skip(browserName === "webkit", "WebKit has no text size setting that a test can reach.");
      // Use the browser setting itself. Media queries ignore a font size set by the page.
      const browser = await playwright[browserName].launch({
        firefoxUserPrefs: { "font.size.variable.x-western": size },
      });
      const page = await browser.newPage({
        baseURL,
        reducedMotion: "reduce",
        viewport: { width, height },
      });
      if (browserName === "chromium") {
        const client = await page.context().newCDPSession(page);
        await client.send("Page.setFontSizes", { fontSizes: { standard: size, fixed: size } });
      }
      await page.goto("/");
      await settled(page);
      await expect(page.locator("html")).toHaveCSS("font-size", `${size}px`);
      await expectUsable(page, `${width} × ${height}`);
      await browser.close();
    });
  }
}
