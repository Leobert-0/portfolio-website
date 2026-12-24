import { expect, type Page, test } from "@playwright/test";
import type { SectionId } from "@/content/types";

test.use({ reducedMotion: "reduce" });

async function expectCurrent(page: Page, id: SectionId): Promise<void> {
  const nav = page.getByRole("navigation", { name: "Sections" });
  const current = nav.locator('[aria-current="location"]');
  await expect(current).toHaveCount(1);
  await expect(current).toHaveAttribute("href", `#${id}`);
}

async function scrollToEnd(page: Page, remaining: number): Promise<void> {
  await page.locator("[data-scroll-surface]").evaluate((grid, offset) => {
    const area = getComputedStyle(grid).overflowY === "auto" ? grid : document.scrollingElement;
    if (!area) throw new Error("Missing scroll surface");
    area.scrollTop = area.scrollHeight - area.clientHeight - offset;
  }, remaining);
}

for (const width of [390, 1440]) {
  test(`AC-03 scrolling in both directions selects one visible section at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expectCurrent(page, "about");

    const nav = page.getByRole("navigation", { name: "Sections" });
    const inset = await nav.evaluate((el) =>
      getComputedStyle(el).position === "sticky" ? el.getBoundingClientRect().height : 0,
    );
    const line = inset + (844 - inset) * 0.29;
    const order: SectionId[] = ["experience", "projects", "experience", "about"];
    for (const id of order) {
      const section = page.locator(`#${id}`);
      await section.evaluate((el, y) => {
        const grid = document.querySelector("[data-scroll-surface]");
        const area =
          grid && getComputedStyle(grid).overflowY === "auto" ? grid : document.scrollingElement;
        if (!area) throw new Error("Missing scroll surface");
        area.scrollTop += el.getBoundingClientRect().top - y;
      }, line - 2);
      await expectCurrent(page, id);
    }
    await page.getByRole("link", { name: "View my work" }).click();
    await expectCurrent(page, "projects");
    await page.getByRole("link", { name: "Back to top" }).click();
    await expectCurrent(page, "about");
  });

  test(`AC-04 and AC-13 a short final section responds to expansion at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    // Simulate a portfolio with only one project without changing the content files.
    await page.addStyleTag({ content: "#projects > ul > li:not(:first-child) { display: none }" });
    await scrollToEnd(page, 3);
    await expectCurrent(page, "experience");
    await scrollToEnd(page, 2);
    await expectCurrent(page, "projects");
    const project = page.getByRole("region", { name: "Projects" }).getByRole("button");
    await project.click();
    await expectCurrent(page, "experience");
    await project.click();
    await expectCurrent(page, "projects");
  });
}

test("the initial fragment and a resize across 700px use the visible scroll surface", async ({
  page,
}) => {
  await page.setViewportSize({ width: 699, height: 768 });
  await page.goto("/#projects");
  await expectCurrent(page, "projects");
  await page.setViewportSize({ width: 700, height: 768 });
  await expectCurrent(page, "about");
  const nav = page.getByRole("navigation", { name: "Sections" });
  await nav.getByRole("link", { name: "Experience" }).click();
  await expectCurrent(page, "experience");
  await page.setViewportSize({ width: 699, height: 768 });
  await expectCurrent(page, "about");
  await scrollToEnd(page, 0);
  await expectCurrent(page, "projects");
});
