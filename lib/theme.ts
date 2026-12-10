"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/**
 * Runs inline in <head>, before first paint: applies the theme the visitor
 * chose before, so the page never flashes the wrong one. Dark is the site's
 * default; light only applies once someone picks it with the toggle.
 * Kept as a plain string because it's injected via dangerouslySetInnerHTML.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}")==="light"?"light":"dark";document.documentElement.classList.toggle("dark",t==="dark");document.documentElement.style.colorScheme=t}catch(e){}})()`;

const readTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

// The <html> class is the source of truth: watch it so every consumer
// (toggle button, toaster…) re-renders when it changes.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): the theme
    // still applies for this visit, it just won't be remembered.
  }
}

export function useTheme() {
  // Server snapshot matches the server-rendered default ("dark" class).
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "dark");
  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
  };
}
