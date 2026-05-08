import Link from "next/link";
import { Search } from "lucide-react";
import { ThemeToggle } from "@/features/navigation/components/theme-toggle";
import { Button } from "@/shared/components/ui/button";
import { siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="surface-grid flex size-10 items-center justify-center rounded-2xl border border-border/80 bg-card">
              <span className="font-mono text-sm font-semibold tracking-[0.2em] text-primary">FP</span>
            </div>
            <div className="hidden min-[480px]:block">
              <p className="text-sm font-semibold tracking-tight">{siteConfig.shortName}</p>
              <p className="text-xs text-muted-foreground">Modern frontend interviews</p>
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
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <Link href="/search">
              <Search className="size-4" />
              Search
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
