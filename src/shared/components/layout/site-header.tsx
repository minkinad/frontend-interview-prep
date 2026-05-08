import Link from "next/link";
import { Search } from "lucide-react";
import { LanguageToggle } from "@/features/navigation/components/language-toggle";
import { ThemeToggle } from "@/features/navigation/components/theme-toggle";
import { Button } from "@/shared/components/ui/button";
import { siteConfig } from "@/shared/config/site";
import { LocalizedText } from "@/shared/i18n/localized-text";
import { cn } from "@/shared/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8 lg:py-4">
        <div className="flex items-center justify-between gap-3 lg:gap-8">
          <Link href="/" className="min-w-0 flex items-center gap-3">
            <div className="surface-grid flex size-10 items-center justify-center rounded-2xl border border-border/80 bg-card">
              <span className="font-mono text-sm font-semibold tracking-[0.2em] text-primary">FP</span>
            </div>
            <div className="hidden min-[480px]:block min-w-0">
              <p className="text-sm font-semibold tracking-tight">
                <LocalizedText en={siteConfig.shortName.en} ru={siteConfig.shortName.ru} />
              </p>
              <p className="truncate text-xs text-muted-foreground">
                <LocalizedText en={siteConfig.subtitle.en} ru={siteConfig.subtitle.ru} />
              </p>
            </div>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                )}
              >
                <LocalizedText en={item.label.en} ru={item.label.ru} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
        <nav aria-label="Mobile" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:hidden">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-lg border border-border/80 bg-card/70 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <LocalizedText en={item.label.en} ru={item.label.ru} />
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <Link href="/search">
              <Search className="size-4" />
              <LocalizedText en="Search" ru="Поиск" />
            </Link>
          </Button>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
