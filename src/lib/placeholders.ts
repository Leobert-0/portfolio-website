import { PLACEHOLDER_PREFIX } from "./constants.ts";

export function findPlaceholders(source: string) {
  const matches: { line: number; text: string }[] = [];
  for (const [index, line] of source.split(/\r?\n/).entries()) {
    for (const part of line.split(PLACEHOLDER_PREFIX).slice(1)) {
      const end = part.indexOf("]");
      const text = end < 0 ? part : part.slice(0, end + 1);
      matches.push({ line: index + 1, text: PLACEHOLDER_PREFIX + text });
    }
  }
  return matches;
}
