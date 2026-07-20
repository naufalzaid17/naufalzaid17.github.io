"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b-4 border-foreground bg-background/95 backdrop-blur-sm dark:border-ring">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#hero"
          className="pixel-font text-sm text-primary transition-colors hover:text-accent"
        >
          NZ<span className="text-foreground">.dev</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {NAVIGATION_ITEMS.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="pixel-font text-xs text-foreground transition-colors hover:text-primary"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="pixel-font flex h-9 w-9 items-center justify-center rounded-none border-2 border-foreground text-foreground md:hidden dark:border-ring"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <ul
        className={cn(
          "flex-col gap-1 border-t-4 border-foreground bg-background px-4 py-3 md:hidden dark:border-ring",
          open ? "flex" : "hidden"
        )}
      >
        {NAVIGATION_ITEMS.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              onClick={() => setOpen(false)}
              className="pixel-font block py-2 text-xs text-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
