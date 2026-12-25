"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export default function ThemeToggle() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;

    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex size-10 items-center justify-center rounded-full border border-[#E5E2D8] bg-[#F0EEE6] text-[#73766D] shadow-sm transition-colors hover:bg-[#EEECE3] hover:text-[#252820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7656] dark:border-gray-700 dark:bg-[#1F2937] dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
    >
      <Sun aria-hidden="true" size={18} className="hidden dark:block" />
      <Moon aria-hidden="true" size={18} className="block dark:hidden" />
    </button>
  );
}
