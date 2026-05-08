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
    <section className="surface-grid overflow-hidden rounded-[2rem] border border-border/70 bg-card/60 px-6 py-16 shadow-[0_24px_80px_rgba(2,8,23,0.18)] lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-primary">
          <Terminal className="size-3.5" />
          {siteConfig.name[language]}
        </div>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {siteConfig.name[language]}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          {siteConfig.description[language]}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/interview">
              {language === "ru" ? "Запустить режим интервью" : "Start interview mode"}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/search">
              <Search className="size-4" />
              {language === "ru" ? "Открыть банк вопросов" : "Explore question bank"}
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
