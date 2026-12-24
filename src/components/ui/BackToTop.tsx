"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <a
      href="#top"
      className="mt-entries inline-flex min-h-11 items-center gap-2 text-action text-quiet transition-colors duration-(--motion-nav) hover:text-title focus-visible:text-title"
    >
      Back to top
      <ArrowUp aria-hidden="true" size={16} />
    </a>
  );
}
