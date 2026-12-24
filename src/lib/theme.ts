import { THEME_STORAGE_KEY } from "./constants";

export type Theme = "dark" | "light";

export function parseTheme(value: string | null | undefined): Theme {
  return value === "light" ? "light" : "dark";
}

export function getTheme(): Theme {
  return parseTheme(document.documentElement.dataset.theme);
}

export function toggleTheme(): void {
  const next = getTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // The current page still works when browser storage is unavailable.
  }
}

// Only the fixed storage key is included in the script. Invalid or inaccessible settings keep dark mode.
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;
