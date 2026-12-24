import { expect, test } from "@playwright/test";
import { settled } from "./settled";

test.use({ reducedMotion: "reduce" });

// The last two sizes are 1440 × 900 and 1366 × 650 at 200% zoom.
for (const [width, height] of [
  [1440, 900],
  [1366, 650],
  [390, 844],
  [320, 640],
  [720, 450],
  [683, 325],
] as const) {
  test(`AC-14 every Tab stop is visible and clear of the sticky row at ${width} × ${height}`, async ({
    page,
    browserName,
  }) => {
    test.skip(browserName === "webkit", "Safari leaves links out of the plain Tab order.");
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await settled(page);
    const expected = await page
      .locator("a[href], button")
      .evaluateAll((els) =>
        els
          .filter((el) => el.checkVisibility())
          .map((el) => el.getAttribute("aria-label") ?? el.textContent),
      );

    for (const key of ["Tab", "Shift+Tab"]) {
      const names: (string | null)[] = [];
      const problems: unknown[] = [];
      // Firefox adds the scroll area, and going back starts from the last control.
      for (let step = 0; step < expected.length + 3; step++) {
        if (step > 0 || key === "Tab") await page.keyboard.press(key);
        const stop = await page.evaluate((strict) => {
          const el = document.activeElement;
          if (!el || el === document.body || el === document.documentElement) return null;
          const style = getComputedStyle(el);
          const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
          const box = el.getBoundingClientRect();
          const nav = document.querySelector(".section-nav");
          const row = nav?.getBoundingClientRect();
          const sticky =
            nav && getComputedStyle(nav).position === "sticky" && !nav.contains(el) && row;
          const belowRow = !!sticky && !el.matches(".skip-link") && sticky.top < box.bottom;
          const top = belowRow ? Math.max(0, sticky.bottom) : 0;
          // Firefox does not scroll to a control that is already partly in view.
          const isScrollArea = el.matches("[data-scroll-surface]");
          const inset = strict || isScrollArea ? -ring : box.height / 2;
          return {
            name: el.getAttribute("aria-label") ?? el.textContent,
            isScrollArea,
            hasRing: style.outlineStyle === "solid" && parseFloat(style.outlineWidth) === 2,
            isVisible: box.top + inset >= top - 0.5 && box.bottom - inset <= innerHeight + 0.5,
          };
        }, browserName === "chromium");
        if (!stop) break;
        if (!stop.hasRing || !stop.isVisible) problems.push(stop);
        if (!stop.isScrollArea) names.push(stop.name);
      }
      expect(problems).toEqual([]);
      expect(names).toEqual(key === "Tab" ? expected : expected.toReversed());
      await page.getByRole("link", { name: "Back to top" }).focus();
    }
  });
}
