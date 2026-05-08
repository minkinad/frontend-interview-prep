"use client";

import { Badge } from "@/shared/components/ui/badge";
import { useLanguage } from "@/shared/i18n/language-provider";
import type { Difficulty } from "@/shared/types/content";

const variantMap: Record<Difficulty, "outline" | "default" | "accent"> = {
  junior: "outline",
  "junior-plus": "default",
  middle: "default",
  senior: "accent",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { language } = useLanguage();

  const labelMap: Record<Difficulty, { en: string; ru: string }> = {
    junior: { en: "junior", ru: "junior" },
    "junior-plus": { en: "junior+", ru: "junior+" },
    middle: { en: "middle", ru: "middle" },
    senior: { en: "senior", ru: "senior" },
  };

  return <Badge variant={variantMap[difficulty]}>{labelMap[difficulty][language]}</Badge>;
}
