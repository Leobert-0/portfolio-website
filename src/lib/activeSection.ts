import type { SectionId } from "@/content/types";
import { END_TOLERANCE_PX, READING_LINE_RATIO } from "./constants";

export type ActiveSectionInput = {
  headingTops: Record<SectionId, number>;
  topInset: number;
  visibleHeight: number;
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
};

export function getActiveSection(input: ActiveSectionInput): SectionId {
  const { headingTops, topInset, visibleHeight, scrollTop, scrollHeight, clientHeight } = input;
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0 || scrollTop <= 0) return "about";
  if (maxScroll - scrollTop <= END_TOLERANCE_PX) return "projects";

  const line = topInset + visibleHeight * READING_LINE_RATIO;
  if (headingTops.projects <= line) return "projects";
  if (headingTops.experience <= line) return "experience";
  return "about";
}
