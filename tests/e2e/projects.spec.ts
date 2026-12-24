import { expect, test } from "@playwright/test";
import { projects } from "@/content/projects";

test("projects reserve thumbnails and expose only the supplied links outside the disclosure", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Projects" });
  const entries = section.locator("ul > li.entry");
  await expect(entries).toHaveCount(projects.length);
  for (const [index, project] of projects.entries()) {
    const entry = entries.nth(index);
    const button = entry.getByRole("button", { name: project.title, exact: true });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button.locator("a")).toHaveCount(0);
    await expect(entry.getByText(project.problem)).toBeVisible();
    await expect(entry.getByRole("listitem")).toHaveText(project.technologies);

    const links = entry.getByRole("link");
    await expect(links).toHaveCount(Object.keys(project.links).length);
    for (const [kind, href] of Object.entries(project.links)) {
      const prefix = kind === "demo" ? "Live demo of" : "Repository for";
      const link = entry.getByRole("link", { name: `${prefix} ${project.title}`, exact: true });
      await expect(link).toHaveAttribute("href", href);
    }
    const isPrivate = project.thumbnail === "private";
    const image = entry.getByRole("img", {
      name:
        project.thumbnail === "private" ? "Private project, no screenshot" : project.thumbnail.alt,
      exact: true,
    });
    await expect(image).toHaveCount(1);
    if (!isPrivate) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => el instanceof HTMLImageElement && el.naturalWidth))
        .toBeGreaterThan(0);
    }
    const thumbnail = await entry.locator(":scope > :first-child").boundingBox();
    const row = await entry.boundingBox();
    if (!thumbnail || !row) throw new Error("Missing reserved project space");
    expect(thumbnail.width / row.width).toBeCloseTo(0.24);
    expect(thumbnail.width / thumbnail.height).toBeCloseTo(330 / 204);
    if (!Object.keys(project.links).length) {
      const tags = await entry.getByRole("list").boundingBox();
      if (!tags) throw new Error("Missing technology list");
      expect(row.y + row.height).toBeCloseTo(tags.y + tags.height);
    }
  }
});

test.describe("AC-13 independent project details", () => {
  test.use({ reducedMotion: "reduce", hasTouch: true });

  for (const width of [320, 1440]) {
    test(`click, tap, Enter and Space toggle every project at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 768 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const section = page.getByRole("region", { name: "Projects" });
      for (const project of projects) {
        const button = section.getByRole("button", { name: project.title, exact: true });
        const details = section.locator(`#${project.id}-details`);
        await expect(button).toHaveAttribute("aria-controls", `${project.id}-details`);
        await expect(details).toBeHidden();
        await button.evaluate((el) => el.scrollIntoView({ block: "center" }));
        const before = await button.boundingBox();
        await button.click();
        await expect(button).toHaveAttribute("aria-expanded", "true");
        expect(await button.boundingBox()).toEqual(before);
        await expect(details.getByText(project.contribution)).toBeVisible();
        await expect(details.getByText(project.result)).toBeVisible();
        await button.press("Space");
        await expect(button).toHaveAttribute("aria-expanded", "false");
        await expect(details).toBeHidden();
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-expanded", "true");
        await expect(button).toBeFocused();
        await button.tap();
        await expect(button).toHaveAttribute("aria-expanded", "false");
        await expect(details).toBeHidden();
      }

      const buttons = section.getByRole("button");
      await buttons.nth(0).click();
      await buttons.nth(1).click();
      await expect(section.getByRole("button", { expanded: true })).toHaveCount(2);
    });
  }
});
