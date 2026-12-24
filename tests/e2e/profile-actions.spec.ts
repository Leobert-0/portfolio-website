import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { profile } from "@/content/profile";

for (const input of ["mouse", "keyboard", "touch"]) {
  test.describe(input, () => {
    test.use({
      hasTouch: input === "touch",
      javaScriptEnabled: input !== "touch",
      viewport: input === "touch" ? { width: 320, height: 640 } : { width: 1366, height: 650 },
    });

    test("AC-09 one activation saves the original résumé and leaves the page open", async ({
      page,
    }) => {
      await page.goto("/");
      const link = page.getByRole("link", { name: "Download résumé" });
      const pending = page.waitForEvent("download");
      if (input === "touch") await link.tap();
      else if (input === "keyboard") await link.press("Enter");
      else await link.click();

      const download = await pending;
      expect(download.suggestedFilename()).toBe(profile.resume.downloadName);
      const file = await readFile(await download.path());
      expect(file.equals(await readFile("public/resume.pdf"))).toBe(true);
      await expect(page).toHaveURL("/");
      expect(page.context().pages()).toHaveLength(1);
    });
  });
}

test("AC-09 the résumé response carries the chosen file name", async ({ request }) => {
  const response = await request.head(profile.resume.href);
  expect(response.headers()["content-disposition"]).toBe(
    `inline; filename="${profile.resume.downloadName}"`,
  );
});

test("the profile links keep their labels, targets and keyboard focus at 320px", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const work = page.getByRole("link", { name: "View my work" });
  const resume = page.getByRole("link", { name: "Download résumé" });
  await expect(work).toHaveText("View my work");
  await expect(resume).toHaveText("Download résumé");
  const contacts = page.getByRole("navigation", { name: "Contact" });
  await expect(contacts.getByRole("link")).toHaveCount(profile.contactLinks.length);
  const sections = page.getByRole("navigation", { name: "Sections" });
  const links = [work, resume, ...(await sections.getByRole("link").all())];
  for (const { label, href } of profile.contactLinks) {
    const link = contacts.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", href);
    links.push(link);
  }

  await page.getByRole("link", { name: "Skip to content" }).focus();
  for (const link of links) {
    // Safari leaves links out of the plain Tab order by default.
    if (browserName === "webkit") await link.focus();
    else await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport({ ratio: 1 });
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveCSS("outline-width", "2px");
    await expect(link).toHaveCSS("outline-offset", "3px");
    const size = await link.boundingBox();
    if (!size) throw new Error("Missing profile link");
    expect(size.width).toBeGreaterThanOrEqual(44);
    expect(size.height).toBeGreaterThanOrEqual(44);
    expect(await link.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test("View my work reaches Projects without JavaScript in both layouts", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: "reduce" });
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 640 });
    await page.goto("/");
    await page.getByRole("link", { name: "View my work" }).click();
    await expect(page).toHaveURL("/#projects");
    await expect(page.getByRole("heading", { name: "Projects" })).toBeInViewport();
  }
  await page.close();
});
