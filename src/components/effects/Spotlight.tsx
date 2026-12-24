"use client";

import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    const canFollow = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const { style } = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;

    function paint() {
      frame = 0;
      style.setProperty("--spot-x", `${x}px`);
      style.setProperty("--spot-y", `${y}px`);
    }

    function follow(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function rest() {
      window.removeEventListener("pointermove", follow);
      cancelAnimationFrame(frame);
      frame = 0;
      style.removeProperty("--spot-x");
      style.removeProperty("--spot-y");
    }

    function syncTracking() {
      if (canFollow.matches) window.addEventListener("pointermove", follow);
      else rest();
    }

    syncTracking();
    canFollow.addEventListener("change", syncTracking);
    return () => {
      canFollow.removeEventListener("change", syncTracking);
      rest();
    };
  }, []);

  return <div aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 z-0" />;
}
