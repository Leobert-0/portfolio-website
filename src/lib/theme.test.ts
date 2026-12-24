import { expect, test } from "vitest";
import { parseTheme } from "./theme";

test("only an explicit light preference selects light mode", () => {
  expect(parseTheme("light")).toBe("light");
  for (const value of ["dark", "LIGHT", "system", "", null, undefined]) {
    expect(parseTheme(value)).toBe("dark");
  }
});
