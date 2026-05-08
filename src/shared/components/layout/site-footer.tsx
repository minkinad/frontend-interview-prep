import Link from "next/link";
import { siteConfig } from "@/shared/config/site";
import { LocalizedText } from "@/shared/i18n/localized-text";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>
          <LocalizedText en={siteConfig.name.en} ru={siteConfig.name.ru} />.{" "}
          <LocalizedText en={siteConfig.footerNote.en} ru={siteConfig.footerNote.ru} />
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              <LocalizedText en={item.label.en} ru={item.label.ru} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
