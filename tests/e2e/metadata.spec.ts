import { expect, test } from "@playwright/test";
import { site } from "@/content/site";
import { PLACEHOLDER_PREFIX, THEME_STORAGE_KEY } from "@/lib/constants";

test.describe("static metadata", () => {
  test.use({ javaScriptEnabled: false });

  test("the portfolio source and crawler files reflect the configured site", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(site.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      site.description,
    );
    for (const [field, value] of Object.entries({
      title: site.title,
      description: site.description,
      locale: site.locale,
      type: "website",
    })) {
      await expect(page.locator(`meta[property="og:${field}"]`)).toHaveAttribute("content", value);
    }
    const robots = await request.get("/robots.txt");
    const sitemap = await request.get("/sitemap.xml");
    expect(robots.ok() && sitemap.ok()).toBe(true);
    const rules = await robots.text();
    const xml = await sitemap.text();
    expect(rules).toContain("Allow: /");
    expect(xml).toContain("<urlset");
    const canonical = page.locator('link[rel="canonical"]');
    const url = page.locator('meta[property="og:url"]');
    const image = page.locator('meta[property="og:image"]');
    if (site.url.startsWith(PLACEHOLDER_PREFIX)) {
      await expect(canonical).toHaveCount(0);
      await expect(url).toHaveCount(0);
      await expect(image).toHaveCount(0);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(0);
      expect(rules).not.toContain("Sitemap:");
      expect(xml).not.toContain("<loc>");
    } else {
      const base = new URL(site.url);
      expect(new URL((await canonical.getAttribute("href")) ?? "").href).toBe(base.href);
      expect(new URL((await url.getAttribute("content")) ?? "").href).toBe(base.href);
      expect(await image.getAttribute("content")).toContain(
        new URL("/opengraph-image.png", base).href,
      );
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /\S/);
      expect(rules).toContain(`Sitemap: ${new URL("/sitemap.xml", base).href}`);
      expect(xml.match(/<loc>.*?<\/loc>/g)).toEqual([`<loc>${base.href}</loc>`]);
    }
  });
});

test("the tab icon and 1200 by 630 social preview load", async ({ page }) => {
  await page.goto("/");
  const icon = page.locator('link[rel="icon"]');
  await expect(icon).toHaveAttribute("type", "image/svg+xml");
  const dimensions = await icon.evaluate(async (link) => {
    if (!(link instanceof HTMLLinkElement)) throw new Error("Missing tab icon");
    const image = new Image();
    image.src = link.href;
    await image.decode();
    const preview = new Image();
    preview.src = "/opengraph-image.png";
    await preview.decode();
    return [preview.naturalWidth, preview.naturalHeight];
  });
  expect(dimensions).toEqual([1200, 630]);
});

test("P-02 keeps the saved theme and offers a keyboard route home", async ({
  page,
  browserName,
}) => {
  await page.addInitScript((key) => localStorage.setItem(key, "light"), THEME_STORAGE_KEY);
  const response = await page.goto("/unknown/page");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page not found");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
  await expect(page.locator(".mountains")).toHaveCount(0);
  await expect(page.getByRole("link")).toHaveCount(1);
  const back = page.getByRole("link", { name: "Go to the portfolio" });
  // Safari leaves links out of the plain Tab order by default.
  if (browserName === "webkit") await back.focus();
  else await page.keyboard.press("Tab");
  await expect(back).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/");
  await expect(page).toHaveTitle(site.title);
});
