"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="تبديل المظهر"
      className="p-2.5 rounded-xl border border-navy-200 dark:border-navy-600 hover:bg-navy-50 dark:hover:bg-navy-800 transition"
    >
      {theme === "light" ? <Moon className="w-5 h-5 text-navy-700" /> : <Sun className="w-5 h-5 text-gold-400" />}
    </button>
  );
}
