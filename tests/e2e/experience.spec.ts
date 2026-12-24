import { expect, test } from "@playwright/test";
import { about } from "@/content/about";
import { experience } from "@/content/experience";
import type { ExperienceItem } from "@/content/types";
import { settled } from "./settled";

test("About and Experience follow the content order without empty outcomes", async ({ page }) => {
  await page.goto("/");
  await settled(page);
  const introduction = page.getByRole("region", { name: "About" });
  await expect(introduction.locator("p")).toHaveText(about.paragraphs);
  const roles = page.getByRole("region", { name: "Experience" }).locator("ol > li");
  await expect(roles).toHaveCount(experience.length);
  for (const [index, role] of experience.entries()) {
    const entry = roles.nth(index);
    const { contribution, outcome, technologies }: ExperienceItem = role;
    const title = entry.getByRole("heading", { level: 3 });
    await expect(title).toContainText(role.role);
    await expect(title).toContainText(role.organization);
    await expect(entry.locator("div > p")).toHaveText(
      outcome ? [contribution, outcome] : [contribution],
    );
    await expect(entry.getByRole("listitem")).toHaveText(technologies);
    if (!outcome && technologies.length) {
      const text = await entry.getByText(contribution).boundingBox();
      const tags = await entry.getByRole("list").boundingBox();
      if (!text || !tags) throw new Error("Missing contribution or tags");
      expect(tags.y - text.y - text.height).toBeCloseTo(12);
    }
  }
});

test("experience dates move above titles at 535px", async ({ page }) => {
  await page.goto("/");
  await settled(page);
  const entries = page.getByRole("region", { name: "Experience" }).locator("ol > li");
  for (const width of [536, 535]) {
    await page.setViewportSize({ width, height: 768 });
    for (const entry of await entries.all()) {
      const date = await entry.locator("p").first().boundingBox();
      const title = await entry.getByRole("heading").boundingBox();
      if (!date || !title) throw new Error("Missing date or role title");
      if (width === 535) {
        expect(title.x).toBe(date.x);
        expect(title.y - date.y - date.height).toBeCloseTo(5);
      } else {
        expect(title.y).toBe(date.y);
        expect(title.x).toBeGreaterThan(date.x + date.width);
      }
    }
  }
});
