"use client";

import { useLanguage } from "@/shared/i18n/language-provider";

export function LocalizedText({
  en,
  ru,
}: {
  en: string;
  ru: string;
}) {
  const { language } = useLanguage();

  return <>{language === "ru" ? ru : en}</>;
}
