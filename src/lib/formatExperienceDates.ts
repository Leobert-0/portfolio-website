import type { ExperienceItem } from "@/content/types";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date: ExperienceItem["end"]): string {
  if (date === "present") return "Present";
  if (!date.includes("-")) return date;
  return monthYear.format(new Date(`${date}-01T00:00:00Z`));
}

export function formatExperienceDates(
  start: ExperienceItem["start"],
  end: ExperienceItem["end"],
): string {
  if (start === end) return formatDate(start);
  const separator = start.includes("-") || end.includes("-") ? " to " : " – ";
  return `${formatDate(start)}${separator}${formatDate(end)}`;
}
