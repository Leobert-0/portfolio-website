import { expect, type Page, test } from "@playwright/test";
import { THEME_STORAGE_KEY } from "@/lib/constants";

async function expectTheme(page: Page, theme: "dark" | "light"): Promise<void> {
  const next = theme === "dark" ? "light" : "dark";
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await expect(page.getByRole("button", { name: `Switch to ${next} mode` })).toHaveCount(1);
}

test("AC-06 hover and focus lift the disc without moving the button or changing theme", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const button = page.getByRole("button", { name: "Switch to light mode" });
  const disc = page.locator(".sun-disc");
  const initial = await button.boundingBox();
  await button.hover();
  await expect(disc).toHaveCSS("transform", "matrix(1.06, 0, 0, 1.06, 0, -4)");
  await expect(disc).not.toHaveCSS("box-shadow", "none");
  expect(await button.boundingBox()).toEqual(initial);
  await page.mouse.move(0, 0);
  await button.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-style", "solid");
  await expectTheme(page, "dark");
});

test("AC-06 reversing sunrise keeps the button aligned and returns to the night position", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const sun = page.locator(".sun-toggle");
  const start = await sun.boundingBox();
  if (!start) throw new Error("Missing sun");
  await sun.click();
  await expectTheme(page, "light");
  const result = await page.evaluate(async () => {
    const button = document.querySelector("button.sun-toggle");
    const scene = document.querySelector(".scene");
    const disc = document.querySelector(".sun-position");
    if (!(button instanceof HTMLButtonElement) || !scene || !disc) throw new Error("Missing sun");
    const travel = scene
      .getAnimations()
      .find(
        (animation) =>
          animation instanceof CSSTransition && animation.transitionProperty === "--sun-rise",
      );
    if (!travel?.effect) throw new Error("Missing sunrise");
    const duration = travel.effect.getTiming().duration;
    while (travel.playState === "running" && Number(travel.currentTime) < 300) {
      await new Promise(requestAnimationFrame);
    }
    const before = button.getBoundingClientRect().top;
    const artwork = disc.getBoundingClientRect().top;
    button.click();
    const after = button.getBoundingClientRect().top;
    return { duration, before, artwork, after };
  });
  expect(result.duration).toBe(1250);
  expect(result.before).toBeLessThan(start.y);
  expect(result.artwork).toBeCloseTo(result.before);
  // Firefox reverses from the current moment, not from the last painted frame. A jump would be
  // far larger than the distance covered in one frame.
  expect(Math.abs(result.after - result.before)).toBeLessThan(3);
  await expectTheme(page, "dark");
  await expect.poll(() => sun.boundingBox()).toEqual(start);
});

test.describe("immediate theme changes", () => {
  test.use({ reducedMotion: "reduce", hasTouch: true });

  test("AC-06 and AC-11 click, tap, Enter and Space toggle without motion", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    const sun = page.locator(".sun-toggle");
    await sun.tap();
    await expectTheme(page, "light");
    await expect(sun).toBeInViewport({ ratio: 1 });
    await sun.click();
    await expectTheme(page, "dark");
    await sun.press("Enter");
    await expectTheme(page, "light");
    await sun.press("Space");
    await expectTheme(page, "dark");
    await expect(page.locator(".sun-disc")).toHaveCSS("transform", "none");
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });

  for (const width of [390, 1366]) {
    test(`AC-07 theme changes preserve reading state at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 768 });
      await page.goto("/");
      await page.getByRole("link", { name: "View my work" }).click();
      const project = page.getByRole("region", { name: "Projects" }).getByRole("button").first();
      await project.click();
      await project.focus();
      const active = page.locator('[aria-current="location"]');
      await expect(active).toHaveAttribute("href", "#projects");
      const offsets = () =>
        page.locator("[data-scroll-surface]").evaluate((el) => [window.scrollY, el.scrollTop]);
      const before = await offsets();
      expect(Math.max(...before)).toBeGreaterThan(0);
      // Activate in place so Playwright does not scroll an offscreen mobile sun into view.
      await page.locator(".sun-toggle").dispatchEvent("click");
      await expectTheme(page, "light");
      await expect(project).toBeFocused();
      await expect(project).toHaveAttribute("aria-expanded", "true");
      await expect(active).toHaveAttribute("href", "#projects");
      expect(await offsets()).toEqual(before);
    });
  }
});

test("AC-08 starts dark and restores light before the body renders without a sunrise", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (!document.body) return;
      performance.mark(`initial-${document.documentElement.dataset.theme}`);
      observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
    // Nothing may animate on load, including values that a browser resolves in a second pass.
    document.addEventListener("transitionrun", () => performance.mark("load-transition"));
  });
  await page.goto("/");
  await expectTheme(page, "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expectTheme(page, "light");
  expect(await page.evaluate((key) => localStorage.getItem(key), THEME_STORAGE_KEY)).toBe("light");
  await page.mouse.move(0, 0);
  await page.reload();
  await expectTheme(page, "light");
  expect(await page.evaluate(() => performance.getEntriesByName("initial-light").length)).toBe(1);
  expect(await page.evaluate(() => performance.getEntriesByName("load-transition").length)).toBe(0);
  await page.evaluate((key) => localStorage.setItem(key, "invalid"), THEME_STORAGE_KEY);
  await page.reload();
  await expectTheme(page, "dark");
});

test("AC-08 unavailable storage does not block the switch", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage unavailable", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await expectTheme(page, "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expectTheme(page, "light");
  await page.reload();
  await expectTheme(page, "dark");
  expect(errors).toEqual([]);
});
