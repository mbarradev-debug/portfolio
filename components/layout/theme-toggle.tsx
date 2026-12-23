"use client";

import { THEME_KEY } from "@/lib/theme-script";

/** Both labels are rendered and CSS shows the right one (styles/header.css). */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, root.dataset.theme);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-light">{toLight}</span>
      <span className="to-dark">{toDark}</span>
    </button>
  );
}
