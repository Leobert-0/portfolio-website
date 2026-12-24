import { expect, type Page, test } from "@playwright/test";

async function moveUntilFollowed(page: Page, x: number, y: number): Promise<void> {
  await expect(async () => {
    await page.mouse.move(x - 10, y - 10);
    await page.mouse.move(x, y);
    await expect(page.locator(".spotlight")).toHaveCSS(
      "background-image",
      new RegExp(`at ${x}px ${y}px`),
      { timeout: 250 },
    );
  }).toPass({ timeout: 5000 });
}

test("AC-12 the spotlight paints the last mouse position once per frame and ignores touch", async ({
  page,
}) => {
  await page.goto("/");
  const glow = page.locator(".spotlight");
  await expect(glow).toHaveCSS("background-image", /385px at 18% 16%/);
  await expect(glow).toHaveCSS("pointer-events", "none");
  // Tracking starts after hydration.
  await moveUntilFollowed(page, 100, 120);

  const updates = await page.evaluate(async () => {
    const root = document.documentElement;
    let writes = 0;
    const observer = new MutationObserver((records) => {
      writes += records.length;
    });
    observer.observe(root, { attributeFilter: ["style"] });
    for (let x = 200; x <= 250; x++) {
      window.dispatchEvent(
        new PointerEvent("pointermove", { pointerType: "mouse", clientX: x, clientY: 300 }),
      );
    }
    window.dispatchEvent(new PointerEvent("pointermove", { pointerType: "touch", clientX: 10 }));
    const immediate = observer.takeRecords().length;
    await new Promise(requestAnimationFrame);
    observer.disconnect();
    return { immediate, writes };
  });
  expect(updates).toEqual({ immediate: 0, writes: 2 });
  await expect(glow).toHaveCSS("background-image", /at 250px 300px/);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(glow).toHaveCSS("background-image", /at 18% 16%/);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // Browsers deliver the media query change during a later rendering update.
  await moveUntilFollowed(page, 80, 90);
});

test("AC-12 selection, scrolling and clicks pass through the fixed glow", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const text = page.locator("#about p").first();
  const box = await text.boundingBox();
  if (!box) throw new Error("Missing About paragraph");
  await page.mouse.move(box.x + 2, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(box.x + 110, box.y + 10);
  await page.mouse.up();
  expect(await page.evaluate(() => window.getSelection()?.toString().length)).toBeGreaterThan(1);
  const glow = page.locator(".spotlight");
  await page.mouse.move(80, 90);
  await expect(glow).toHaveCSS("background-image", /at 80px 90px/);
  await page.mouse.wheel(0, 350);
  await expect
    .poll(() => page.locator("[data-scroll-surface]").evaluate((el) => el.scrollTop))
    .toBeGreaterThan(0);
  await expect(glow).toHaveCSS("background-image", /at 80px 90px/);
  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page).toHaveURL("/#projects");
});

test.describe("coarse pointer", () => {
  test.use({ hasTouch: true });
  test("AC-12 the spotlight rests on a touch device", async ({ page }) => {
    await page.goto("/");
    await page.mouse.move(300, 250);
    await page.touchscreen.tap(100, 100);
    await page.evaluate(() => new Promise(requestAnimationFrame));
    await expect(page.locator(".spotlight")).toHaveCSS("background-image", /at 18% 16%/);
  });
});

for (const width of [390, 1440]) {
  test(`AC-11 controls and selection update without animation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(290, 240);
    await page.getByRole("button", { name: "Switch to light mode" }).click();
    await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
    const projects = page.getByRole("navigation").getByRole("link", { name: "Projects" });
    await projects.click();
    await expect(projects).toHaveAttribute("aria-current", "location");
    await expect(projects).toBeInViewport();
    const project = page.getByRole("region", { name: "Projects" }).getByRole("button").first();
    await project.click();
    await expect(project).toHaveAttribute("aria-expanded", "true");
    await expect(project.locator("svg")).toHaveCSS("rotate", "180deg");
    await expect(page.locator(".spotlight")).toHaveCSS("background-image", /at 18% 16%/);
    const moving = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("*"))
        .filter((el) =>
          [null, "::before", "::after"].some((pseudo) => {
            const style = getComputedStyle(el, pseudo);
            return (
              style.scrollBehavior === "smooth" ||
              parseFloat(style.transitionDuration) > 0 ||
              parseFloat(style.animationDuration) > 0
            );
          }),
        )
        .map((el) => el.tagName);
    });
    expect(moving).toEqual([]);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
}
