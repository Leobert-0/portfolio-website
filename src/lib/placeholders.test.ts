import { expect, test } from "vitest";
import { findPlaceholders } from "./placeholders";

test("reports every placeholder and its line without printing surrounding content", () => {
  const source = 'Ready\r\n"[PLACEHOLDER: title]", "[PLACEHOLDER: alt]"\n[PLACEHOLDER: unfinished';
  expect(findPlaceholders(source)).toEqual([
    { line: 2, text: "[PLACEHOLDER: title]" },
    { line: 2, text: "[PLACEHOLDER: alt]" },
    { line: 3, text: "[PLACEHOLDER: unfinished" },
  ]);
  expect(findPlaceholders("Approved text")).toEqual([]);
});
