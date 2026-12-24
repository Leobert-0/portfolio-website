import { expect, type Page, test } from "@playwright/test";
import { settled } from "./settled";

const desktopSizes = [
  { width: 1440, height: 900 },
  { width: 1366, height: 650 },
  { width: 1024, height: 768 },
];

async function checkScroll(page: Page, gesture: (x: number, y: number) => Promise<void>) {
  const surface = page.locator("[data-scroll-surface]");
  const name = page.getByRole("heading", { level: 1 });
  const reading = page.getByRole("main");
  const scrollOffset = () => surface.evaluate((element) => element.scrollTop);

  for (const viewport of desktopSizes) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await settled(page);
    const { width, height } = viewport;
    const pinnedPosition = await name.boundingBox();
    expect(pinnedPosition).not.toBeNull();

    // Both outside edges and the interiors of the two columns must work.
    for (const x of [12, width / 4, (3 * width) / 4, width - 20]) {
      await test.step(`scroll at x=${x} in ${width} × ${height}`, async () => {
        const before = await scrollOffset();
        await gesture(x, height / 2);
        await expect.poll(scrollOffset).toBeGreaterThan(before);
        expect(await name.boundingBox()).toEqual(pinnedPosition);
        expect(await reading.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(
          -before,
        );
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
      });
    }

    await surface.evaluate((grid) =>
      grid.scrollTo({ top: grid.scrollHeight, behavior: "instant" }),
    );
    expect(await name.boundingBox()).toEqual(pinnedPosition);
  }
}

test("AC-01 wheel input moves only the reading column anywhere in the window", async ({ page }) => {
  await checkScroll(page, async (x, y) => {
    await page.mouse.move(x, y);
    await page.mouse.wheel(0, 100);
  });
});

test.describe("touch input", () => {
  test.use({ hasTouch: true });

  test("AC-01 touch drags scroll from either column and the margins", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName !== "chromium",
      "Native touch drags use the Chromium debugging protocol.",
    );
    const client = await page.context().newCDPSession(page);
    await checkScroll(page, async (x, y) => {
      await client.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      for (const distance of [42, 80, 100]) {
        await client.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x, y: y - distance }],
        });
      }
      await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    });
  });
});
