import { type RefObject, useEffect } from "react";
import type { SectionDefinition } from "@/content/types";
import type { ActiveSectionInput } from "@/lib/activeSection";

export function useScrollSurface(
  navRef: RefObject<HTMLElement | null>,
  sections: SectionDefinition[],
  onMeasure: (input: ActiveSectionInput) => void,
): void {
  useEffect(() => {
    const nav = navRef.current;
    const grid = nav?.closest<HTMLElement>("[data-scroll-surface]");
    const main = document.getElementById("content");
    if (!nav || !grid || !main) return;

    const targets = sections.map(({ id }) => ({
      id,
      section: document.getElementById(id),
      heading: document.getElementById(`${id}-heading`),
    }));
    let frame = 0;
    let lastHeight = 0;

    const measure = () => {
      frame = 0;
      const split = getComputedStyle(grid).overflowY === "auto";
      const surface = split ? grid : document.scrollingElement;
      if (!surface) return;

      const { scrollTop, scrollHeight, clientHeight } = surface;
      const top = split ? grid.getBoundingClientRect().top : 0;
      const navHeight = nav.offsetHeight;
      const topInset = split ? 0 : navHeight;
      const headingTops = { about: Infinity, experience: Infinity, projects: Infinity };
      for (const { id, heading } of targets) {
        if (!heading) return;
        headingTops[id] = heading.getBoundingClientRect().top - top;
      }

      if (navHeight !== lastHeight) {
        grid.style.setProperty("--space-nav-height", `${navHeight}px`);
        lastHeight = navHeight;
      }
      onMeasure({
        headingTops,
        topInset,
        visibleHeight: clientHeight - topInset,
        scrollTop,
        scrollHeight,
        clientHeight,
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(nav);
    observer.observe(main);
    for (const { section } of targets) {
      if (section) observer.observe(section);
    }
    document.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      grid.style.removeProperty("--space-nav-height");
    };
  }, [navRef, sections, onMeasure]);
}
