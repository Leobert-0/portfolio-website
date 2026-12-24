import { expect, test } from "vitest";
import { formatExperienceDates } from "./formatExperienceDates";

test("year-only dates stay at year precision and matching years appear once", () => {
  expect(formatExperienceDates("2024", "2024")).toBe("2024");
  expect(formatExperienceDates("2024", "2025")).toBe("2024 – 2025");
  expect(formatExperienceDates("2024", "present")).toBe("2024 – Present");
});

test("month dates keep their supplied precision across time zones", () => {
  expect(formatExperienceDates("2024-03", "present")).toBe("Mar 2024 to Present");
  expect(formatExperienceDates("2024", "2025-01")).toBe("2024 to Jan 2025");
  expect(formatExperienceDates("2024-01", "2024-03")).toBe("Jan 2024 to Mar 2024");
});
