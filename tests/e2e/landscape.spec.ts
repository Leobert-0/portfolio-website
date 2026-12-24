import { expect, test } from "@playwright/test";
import { settled } from "./settled";

test("AC-02 and AC-10 the landscape clears the profile and frames the sun in both layouts", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await settled(page);
  const scene = page.locator(".scene");
  for (const theme of ["dark", "light"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    for (const height of [639, 640, 768, 844, 900]) {
      for (const width of [320, 390, 535, 536, 699, 700, 875, 876, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height });
        const geometry = await scene.evaluate((element) => {
          const box = element.getBoundingClientRect();
          const sun = element.querySelector(".sun-position")?.getBoundingClientRect();
          const disc = element.querySelector(".sun-disc")?.getBoundingClientRect();
          const ridge = element.querySelector<SVGPathElement>("svg path");
          const matrix = ridge?.getScreenCTM()?.inverse();
          if (!sun || !disc || !matrix || !ridge) throw new Error("Missing artwork");
          const covered = (y: number) => {
            const point = new DOMPoint(disc.left + disc.width / 2, disc.top + y * disc.height);
            return ridge.isPointInFill(point.matrixTransform(matrix));
          };
          const overlaps = (rect: DOMRect) =>
            rect.left < box.right &&
            rect.right > box.left &&
            rect.top < box.bottom &&
            rect.bottom > box.top;
          const content = document.querySelectorAll("header h1, header p, header a, nav a");
          const collisions = Array.from(content).filter((node) => {
            if (node.matches("a")) return overlaps(node.getBoundingClientRect());
            const range = new Range();
            range.selectNodeContents(node);
            return Array.from(range.getClientRects()).some(overlaps);
          });
          return {
            collisions: collisions.map((node) => node.tagName),
            width: box.width,
            height: box.height,
            x: (sun.left + sun.width / 2 - box.left) / box.width,
            y: (sun.top + sun.height / 2 - box.top) / box.height,
            target: sun.width,
            topHidden: covered(0.2),
            bottomHidden: covered(0.9),
          };
        });
        const split = width >= 700 && height >= 640;
        const night = theme === "dark";
        const position: [number, number] = split
          ? night
            ? [0.34, 0.48]
            : [0.37, 0.19]
          : night
            ? [0.66, 0.46]
            : [0.63, 0.23];
        expect(geometry.collisions, `${width} × ${height}`).toEqual([]);
        expect(geometry.x).toBeCloseTo(position[0]);
        expect(geometry.y).toBeCloseTo(position[1]);
        expect(geometry.target).toBeCloseTo(split ? Math.max(54, geometry.width * 0.17) : 48, 1);
        expect(geometry.height).toBeCloseTo(split ? geometry.width / 2 : 115, 1);
        expect(geometry.topHidden).toBe(false);
        expect(geometry.bottomHidden).toBe(night);
      }
    }
  }
});
