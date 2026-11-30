"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { iconButton } from "@/lib/styles";

export default function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Toggle light and dark theme" className={iconButton}>
      <FiSun size={16} aria-hidden className="hidden dark:block" />
      <FiMoon size={16} aria-hidden className="dark:hidden" />
    </button>
  );
}
