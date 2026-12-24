"use client";

import { useTheme } from "@/hooks/useTheme";
import { toggleTheme } from "@/lib/theme";

export function SunToggle() {
  const theme = useTheme();

  return (
    <button
      type="button"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="sun-toggle z-[3] cursor-pointer rounded-full bg-transparent"
      onClick={toggleTheme}
    />
  );
}
