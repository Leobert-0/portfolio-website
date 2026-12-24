import { type RefObject, useCallback, useRef, useState } from "react";
import type { SectionDefinition, SectionId } from "@/content/types";
import { type ActiveSectionInput, getActiveSection } from "@/lib/activeSection";
import { useScrollSurface } from "./useScrollSurface";

export function useActiveSection(
  navRef: RefObject<HTMLElement | null>,
  sections: SectionDefinition[],
): SectionId {
  const [active, setActive] = useState<SectionId>("about");
  const current = useRef<SectionId>("about");
  const update = useCallback((input: ActiveSectionInput) => {
    const next = getActiveSection(input);
    if (current.current === next) return;
    current.current = next;
    setActive(next);
  }, []);

  useScrollSurface(navRef, sections, update);
  return active;
}
