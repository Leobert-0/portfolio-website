import { expect, test } from "vitest";
import { type ActiveSectionInput, getActiveSection } from "./activeSection";

const reading = {
  headingTops: { about: -100, experience: 290, projects: 800 },
  topInset: 0,
  visibleHeight: 1000,
  scrollTop: 300,
  scrollHeight: 2000,
  clientHeight: 1000,
} satisfies ActiveSectionInput;

test("the top and a surface with no overflow always select About", () => {
  expect(getActiveSection({ ...reading, scrollTop: 0 })).toBe("about");
  expect(getActiveSection({ ...reading, scrollHeight: 1000, scrollTop: 0 })).toBe("about");
});

test("the last heading at or above the reading line wins in either direction", () => {
  for (const experience of [291, 290, 289, 291]) {
    const headingTops = { ...reading.headingTops, experience };
    expect(getActiveSection({ ...reading, headingTops })).toBe(
      experience > 290 ? "about" : "experience",
    );
  }
  const headingTops = { about: -500, experience: -200, projects: 240 };
  expect(getActiveSection({ ...reading, headingTops })).toBe("projects");
});

test("stacked mode starts the reading area below the sticky navigation", () => {
  const stacked = { ...reading, topInset: 100, visibleHeight: 900 };
  const headingTops = { ...reading.headingTops, experience: 361 };
  expect(getActiveSection({ ...stacked, headingTops })).toBe("experience");
  expect(getActiveSection({ ...stacked, headingTops: { ...headingTops, experience: 362 } })).toBe(
    "about",
  );
});

test("Projects wins within two pixels of the end even if its heading is low", () => {
  expect(getActiveSection({ ...reading, scrollTop: 997.9 })).toBe("experience");
  expect(getActiveSection({ ...reading, scrollTop: 998 })).toBe("projects");
  expect(getActiveSection({ ...reading, scrollTop: 1000 })).toBe("projects");
  expect(getActiveSection({ ...reading, scrollHeight: 1001, scrollTop: 1 })).toBe("projects");
});
