import { expect, test } from "@playwright/test";
import { projects } from "@/content/projects";
import { settled } from "./settled";

test("projects reserve thumbnails and expose only the supplied links outside the button", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Projects" });
  const entries = section.locator("ul > li.entry");
  await expect(entries).toHaveCount(projects.length);
  for (const [index, project] of projects.entries()) {
    const entry = entries.nth(index);
    const button = entry.getByRole("button", { name: project.title, exact: true });
    await expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await expect(button.locator("a")).toHaveCount(0);
    await expect(entry.getByRole("paragraph").filter({ hasText: project.problem })).toBeVisible();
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

for (const width of [320, 1440]) {
  test.describe(`AC-13 project dialogs at ${width}px`, () => {
    test.use({ reducedMotion: "reduce", hasTouch: true, viewport: { width, height: 768 } });

    test("click, tap, Enter and Space open the details, and closing restores focus", async ({
      page,
    }) => {
      await page.goto("/");
      await settled(page);
      const section = page.getByRole("region", { name: "Projects" });
      const offsets = () =>
        page.locator("[data-scroll-surface]").evaluate((el) => [window.scrollY, el.scrollTop]);
      for (const [index, project] of projects.entries()) {
        const button = section.getByRole("button", { name: project.title, exact: true });
        const dialog = page.getByRole("dialog", { name: project.title, exact: true });
        await button.evaluate((el) => el.scrollIntoView({ block: "center" }));
        const before = await offsets();

        if (index % 4 === 0) await button.click();
        else if (index % 4 === 1) await button.tap();
        else await button.press(index % 4 === 2 ? "Enter" : "Space");
        await expect(dialog).toBeVisible();
        await expect(page.getByRole("dialog")).toHaveCount(1);
        await expect(dialog.getByText(project.contribution)).toBeVisible();
        await expect(dialog.getByText(project.result)).toBeVisible();
        await expect(dialog.getByRole("listitem")).toHaveText(project.technologies);
        await expect(dialog.getByRole("link")).toHaveCount(Object.keys(project.links).length);
        const close = dialog.getByRole("button", { name: "Close project details" });
        await expect(close).toBeFocused();

        if (index % 3 === 0) await close.click();
        else if (index % 3 === 1) await page.keyboard.press("Escape");
        else await page.mouse.click(4, 400);
        await expect(dialog).toBeHidden();
        await expect(button).toBeFocused();
        expect(await offsets()).toEqual(before);
      }
    });

    test("the page behind an open dialog does not scroll", async ({ page }) => {
      await page.goto("/");
      await settled(page);
      const button = page.getByRole("region", { name: "Projects" }).getByRole("button").nth(1);
      await button.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      const offsets = () =>
        page.locator("[data-scroll-surface]").evaluate((el) => [window.scrollY, el.scrollTop]);
      const before = await offsets();
      for (const [x, y] of [
        [4, 400],
        [width / 2, 384],
      ] as const) {
        await page.mouse.move(x, y);
        await page.mouse.wheel(0, 400);
        await page.waitForTimeout(300);
      }
      expect(await offsets()).toEqual(before);
    });
  });
}

test("the whole row opens a project, while its link stays separate", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await settled(page);
  const entry = page.locator("#projects li.entry").first();
  const hits = await entry.evaluate((el) => {
    el.scrollIntoView({ block: "center" });
    const hit = (target: Element | null) => {
      const box = target?.getBoundingClientRect();
      if (!box) throw new Error("Missing target");
      const found = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return found?.closest("a, button")?.tagName;
    };
    return [
      hit(el.querySelector(":scope > img")),
      hit(el.querySelector("p")),
      hit(el.querySelector("a")),
    ];
  });
  expect(hits).toEqual(["BUTTON", "BUTTON", "A"]);
});

test("pointing at one project softens only the others", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await settled(page);
  const entries = page.locator("#projects li.entry");
  await entries.nth(1).scrollIntoViewIfNeeded();
  await entries.nth(1).hover();
  await expect(entries.nth(1)).toHaveCSS("opacity", "1");
  await expect(entries.nth(1)).toHaveCSS("filter", "none");
  await expect(entries.nth(0)).toHaveCSS("opacity", "0.4");
  await expect(entries.nth(2)).toHaveCSS("filter", "blur(1.5px)");
  await page.mouse.move(4, 4);
  await expect(entries.nth(0)).toHaveCSS("opacity", "1");
});
