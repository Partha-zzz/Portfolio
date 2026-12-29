"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="p-2 border-2 border-line bg-sun dark:bg-grape text-ink dark:text-white rounded-lg brutal-shadow-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-transform"
      aria-label="Switch between light and dark theme"
    >
      <Moon className="w-5 h-5 stroke-[2.5] dark:hidden" />
      <Sun className="w-5 h-5 stroke-[2.5] hidden dark:block" />
    </button>
  );
}
