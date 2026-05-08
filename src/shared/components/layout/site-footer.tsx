"use client";

import Link from "next/link";
import { useLanguage } from "@/shared/i18n/language-provider";
import { siteConfig } from "@/shared/config/site";

export function SiteFooter() {
  const { language } = useLanguage();

  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>
          {siteConfig.name[language]}. {siteConfig.footerNote[language]}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label[language]}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
