"use client";

import * as React from "react";
import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/shared/components/ui/button";
import { useLanguage } from "@/shared/i18n/language-provider";
import { cn } from "@/shared/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language } = useLanguage();
  const timeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function handleToggleTheme() {
    const root = document.documentElement;

    root.classList.add("theme-transition");

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    setTheme(resolvedTheme === "dark" ? "light" : "dark");

    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
      timeoutRef.current = null;
    }, 320);
  }

  return (
    <Button
      aria-label={language === "ru" ? "Переключить тему" : "Toggle color theme"}
      size="icon"
      variant="ghost"
      onClick={handleToggleTheme}
    >
      <span className="relative size-4.5">
        <SunMedium
          className={cn(
            "absolute inset-0 transition-all duration-300 ease-out",
            resolvedTheme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-60 opacity-0",
          )}
        />
        <MoonStar
          className={cn(
            "absolute inset-0 transition-all duration-300 ease-out",
            resolvedTheme === "dark" ? "-rotate-90 scale-60 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
        />
      </span>
    </Button>
  );
}
