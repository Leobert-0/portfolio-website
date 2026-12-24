import { expect, test } from "vitest";
import { experience } from "./experience";

test("current roles come first, then roles by most recent start date", () => {
  const ordered = [...experience].sort((a, b) => {
    const currentFirst = Number(b.end === "present") - Number(a.end === "present");
    return currentFirst || b.start.localeCompare(a.start);
  });
  expect(experience).toEqual(ordered);
});
