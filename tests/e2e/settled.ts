import type { Page } from "@playwright/test";

/** Waits for the font and the entrance animation, so positions can be measured. */
export async function settled(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const entrance = document.getAnimations().filter((item) => item instanceof CSSAnimation);
    await Promise.allSettled(entrance.map((item) => item.finished));
  });
}
