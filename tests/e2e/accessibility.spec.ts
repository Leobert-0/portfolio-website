import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { THEME_STORAGE_KEY } from "@/lib/constants";

test.use({ reducedMotion: "reduce" });

const layouts = [
  { layout: "split", width: 1440, height: 900 },
  { layout: "stacked", width: 390, height: 844 },
];

async function openInTheme(page: Page, path: string, theme: string): Promise<void> {
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    THEME_STORAGE_KEY,
    theme,
  ] as const);
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await page.evaluate(() => document.fonts.ready);
}

async function expandProjects(page: Page): Promise<void> {
  const buttons = page.getByRole("region", { name: "Projects" }).getByRole("button");
  for (const button of await buttons.all()) {
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
  }
}

for (const theme of ["dark", "light"]) {
  for (const { layout, width, height } of layouts) {
    test(`AC-14 no axe violations or console errors, ${theme} and ${layout}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });

      await page.setViewportSize({ width, height });
      await openInTheme(page, "/", theme);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(/\S/);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await expandProjects(page);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(errors).toEqual([]);
    });

    test(`AC-14 text contrast under the spotlight, ${theme} and ${layout}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await openInTheme(page, "/", theme);
      await expandProjects(page);

      // The browser blends every layer behind each text, with the center of the glow on top of
      // the page color. Axe cannot measure text over a gradient.
      const results = await page.evaluate(() => {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("Missing canvas");
        const luminance = (layers: string[]) => {
          for (const color of layers) {
            context.fillStyle = color;
            context.fillRect(0, 0, 1, 1);
          }
          const [r = 0, g = 0, b = 0] = Array.from(context.getImageData(0, 0, 1, 1).data, (v) => {
            const channel = v / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };

        const root = getComputedStyle(document.documentElement);
        const base = [root.backgroundColor, root.getPropertyValue("--spot-core")];
        const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const measured: { text: string; ratio: number }[] = [];
        while (texts.nextNode()) {
          const parent = texts.currentNode.parentElement;
          const text = texts.currentNode.textContent?.trim();
          if (!parent || !text || parent.closest("script") || !parent.checkVisibility()) continue;
          const layers: string[] = [];
          for (let el: Element | null = parent; el && el !== document.body; el = el.parentElement) {
            layers.unshift(getComputedStyle(el).backgroundColor);
            if (el.matches(".entry"))
              layers.unshift(getComputedStyle(el, "::before").backgroundColor);
          }
          const behind = [...base, ...layers];
          const back = luminance(behind);
          const front = luminance([...behind, getComputedStyle(parent).color]);
          const ratio = (Math.max(back, front) + 0.05) / (Math.min(back, front) + 0.05);
          measured.push({ text: text.slice(0, 40), ratio });
        }
        return measured;
      });
      expect(results.length).toBeGreaterThan(50);
      expect(results.filter(({ ratio }) => ratio < 4.5)).toEqual([]);
    });
  }

  test(`AC-14 the not found page has no axe violations, ${theme}`, async ({ page }) => {
    await openInTheme(page, "/unknown", theme);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
