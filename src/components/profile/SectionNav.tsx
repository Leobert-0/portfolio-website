"use client";

import { type MouseEvent, useEffect, useRef } from "react";
import type { SectionDefinition } from "@/content/types";

type Props = { sections: SectionDefinition[] };

function keepKeyboardFocus(event: MouseEvent<HTMLAnchorElement>): void {
  if (event.detail !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
    return;
  const link = event.currentTarget;
  // Fragment navigation can move keyboard focus to the body after Enter.
  requestAnimationFrame(() => {
    if (document.activeElement === document.body) link.focus({ preventScroll: true });
  });
}

export function SectionNav({ sections }: Props) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const grid = nav?.closest<HTMLElement>("[data-scroll-surface]");
    if (!nav || !grid) return;

    const observer = new ResizeObserver(() => {
      grid.style.setProperty("--space-nav-height", `${nav.offsetHeight}px`);
    });
    observer.observe(nav);
    return () => {
      observer.disconnect();
      grid.style.removeProperty("--space-nav-height");
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      className="section-nav sticky top-0 z-10 mt-actions-nav flex flex-wrap gap-x-heading-content bg-paper px-gutter py-1.5 split:static split:flex-col split:flex-nowrap split:items-start split:bg-transparent split:py-0"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={keepKeyboardFocus}
          aria-current={id === "about" ? "location" : undefined}
          className="relative flex min-h-11 items-center gap-[13px] text-nav uppercase split:min-h-[39px]"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
