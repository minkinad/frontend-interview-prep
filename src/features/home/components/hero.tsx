"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, Terminal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useLanguage } from "@/shared/i18n/language-provider";
import { siteConfig } from "@/shared/config/site";

export function Hero() {
  const { language } = useLanguage();

  return (
    <section className="surface-grid overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/60 px-4 py-10 shadow-[0_24px_80px_rgba(2,8,23,0.18)] sm:px-6 sm:py-14 lg:rounded-[2rem] lg:px-10 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-primary sm:mb-6 sm:text-xs sm:tracking-[0.22em]">
          <Terminal className="size-3.5" />
          <span className="truncate">{siteConfig.name[language]}</span>
        </div>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {siteConfig.name[language]}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:mt-5 sm:text-lg sm:leading-8">
          {siteConfig.description[language]}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/interview" className="w-full">
              {language === "ru" ? "Запустить режим интервью" : "Start interview mode"}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link href="/search" className="w-full">
              <Search className="size-4" />
              {language === "ru" ? "Открыть банк вопросов" : "Explore question bank"}
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
