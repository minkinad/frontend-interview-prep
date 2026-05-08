"use client";

import { Button } from "@/shared/components/ui/button";
import { useLanguage } from "@/shared/i18n/language-provider";
import { cn } from "@/shared/lib/utils";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      aria-label="Language switcher"
      className="inline-flex shrink-0 items-center rounded-xl border border-border bg-card/80 p-1"
      role="group"
    >
      <Button
        aria-pressed={language === "ru"}
        className={cn("h-8 rounded-lg px-2.5 text-[11px] sm:px-3 sm:text-xs", language === "ru" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "")}
        size="sm"
        variant={language === "ru" ? "default" : "ghost"}
        onClick={() => setLanguage("ru")}
      >
        Русский
      </Button>
      <Button
        aria-pressed={language === "en"}
        className={cn("h-8 rounded-lg px-2.5 text-[11px] sm:px-3 sm:text-xs", language === "en" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "")}
        size="sm"
        variant={language === "en" ? "default" : "ghost"}
        onClick={() => setLanguage("en")}
      >
        English
      </Button>
    </div>
  );
}
