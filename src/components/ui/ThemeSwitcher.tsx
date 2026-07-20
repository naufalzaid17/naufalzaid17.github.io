"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const ThemeSwitcher = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={cn(
        "pixel-font fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center",
        "cursor-pointer rounded-none bg-primary text-primary-foreground",
        "shadow-[var(--pixel-box-shadow)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5"
      )}
    >
      {mounted && theme === "dark" ? (
        <Sun className="h-5 w-5" strokeWidth={2.5} />
      ) : (
        <Moon className="h-5 w-5" strokeWidth={2.5} />
      )}
    </button>
  );
};
