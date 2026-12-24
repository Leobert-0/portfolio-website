import { expect, type Page, test } from "@playwright/test";
import { sections } from "@/content/sections";

async function expectAtTop(page: Page): Promise<void> {
  await expect
    .poll(() =>
      page.locator("[data-scroll-surface]").evaluate((grid) => grid.scrollTop + window.scrollY),
    )
    .toBe(0);
}

for (const javaScriptEnabled of [true, false]) {
  test.describe(javaScriptEnabled ? "interactive" : "without JavaScript", () => {
    test.use({ javaScriptEnabled, reducedMotion: "reduce" });

    test("AC-05 native links keep section headings clear and preserve document order", async ({
      page,
    }) => {
      for (const width of [320, 699, 700, 1440]) {
        await page.setViewportSize({ width, height: 768 });
        await page.goto("/");
        // Firefox never settles a promise while JavaScript is off.
        await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");
        const nav = page.getByRole("navigation", { name: "Sections" });
        const main = page.getByRole("main");
        const content = await main.innerText();
        const work = page.getByRole("link", { name: "View my work" });
        await work.click();
        await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeInViewport();

        for (const { id, label } of sections) {
          const link = nav.getByRole("link", { name: label });
          await link.click();
          await expect(page).toHaveURL(`/#${id}`);
          const heading = main.getByRole("heading", { name: label, exact: true });
          await expect(heading).toBeInViewport({ ratio: 1 });
          if (width < 700) {
            const bottom = await nav.evaluate((el) => el.getBoundingClientRect().bottom);
            expect(
              await heading.evaluate((el) => el.getBoundingClientRect().top),
            ).toBeGreaterThanOrEqual(bottom);
          }
          expect(await main.innerText()).toBe(content);
        }
        await page.getByRole("link", { name: "Back to top" }).click();
        await expectAtTop(page);
      }
    });
  });
}

test("keyboard navigation retains focus and clears a wrapped sticky row", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 768 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "24px";
  });
  const nav = page.getByRole("navigation", { name: "Sections" });
  await expect
    .poll(() =>
      nav.evaluate((el) => {
        const clearance = el.closest<HTMLElement>("[data-scroll-surface]")?.style;
        return (
          clearance?.getPropertyValue("--space-nav-height") ===
          `${el.getBoundingClientRect().height}px`
        );
      }),
    )
    .toBe(true);
  const link = nav.getByRole("link", { name: "Experience" });
  await link.focus();
  await link.press("Enter");
  await expect(page).toHaveURL("/#experience");
  await expect(link).toBeFocused();
  const heading = page.getByRole("heading", { name: "Experience" });
  const bottom = await nav.evaluate((el) => el.getBoundingClientRect().bottom);
  expect(await heading.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(
    bottom,
  );
});

test.describe("touch navigation", () => {
  test.use({ hasTouch: true });
  test("smooth navigation and Back to top work around a project dialog", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Sections" });
    await nav.getByRole("link", { name: "Projects" }).tap();
    const heading = page.getByRole("heading", { name: "Projects", exact: true });
    await expect
      .poll(() =>
        heading.evaluate((el) =>
          Math.abs(
            el.getBoundingClientRect().top -
              parseFloat(getComputedStyle(el.parentElement ?? el).scrollMarginTop),
          ),
        ),
      )
      .toBeLessThan(1);
    const project = page.getByRole("region", { name: "Projects" }).getByRole("button").first();
    await project.tap();
    await page.getByRole("button", { name: "Close project details" }).tap();
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.getByRole("link", { name: "Back to top" }).tap();
    await expectAtTop(page);
  });
});
