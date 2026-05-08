"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { DifficultyBadge } from "@/entities/question/ui/difficulty-badge";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent } from "@/shared/components/ui/card";
import { topicMeta } from "@/shared/content/topics";
import { useLanguage } from "@/shared/i18n/language-provider";
import type { Difficulty, TopicCategory } from "@/shared/types/content";

type SearchRecord = {
  slug: string;
  category: TopicCategory;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  url: string;
  questionText: string;
  answer: string;
  relatedTopics: string[];
};

export function SearchPanel({ items }: { items: SearchRecord[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const { language } = useLanguage();

  const results = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();

    if (!normalized) {
      return items;
    }

    return items.filter((item) =>
      [
        item.title,
        item.questionText,
        item.answer,
        item.tags.join(" "),
        item.relatedTopics.join(" "),
        topicMeta[item.category].title,
        topicMeta[item.category].titleRu,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [deferredQuery, items]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            language === "ru"
              ? "Искать event loop, Suspense, optimistic updates..."
              : "Search event loop, Suspense, optimistic updates..."
          }
          className="pl-11"
        />
      </div>
      <div className="grid gap-4">
        {results.map((item) => (
          <Card key={item.url}>
            <CardContent className="flex flex-col gap-4 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{language === "ru" ? topicMeta[item.category].titleRu : topicMeta[item.category].title}</Badge>
                <DifficultyBadge difficulty={item.difficulty} />
              </div>
              <div className="space-y-2">
                <Link href={item.url} className="text-lg font-semibold tracking-tight transition-colors hover:text-primary">
                  {item.title}
                </Link>
                <p className="text-sm leading-6 text-muted-foreground">{item.questionText}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
