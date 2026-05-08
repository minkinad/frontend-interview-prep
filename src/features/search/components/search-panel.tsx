"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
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

const searchIndexUrl = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/generated/search-index.json`;

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const { language } = useLanguage();

  useEffect(() => {
    let cancelled = false;

    async function loadSearchIndex() {
      try {
        setIsLoading(true);
        setHasError(false);

        const response = await fetch(searchIndexUrl);

        if (!response.ok) {
          throw new Error(`Failed to load search index: ${response.status}`);
        }

        const payload = (await response.json()) as SearchRecord[];

        if (!cancelled) {
          setItems(payload);
        }
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadSearchIndex();

    return () => {
      cancelled = true;
    };
  }, []);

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
      {isLoading ? (
        <Card>
          <CardContent className="p-5 text-sm text-muted-foreground">
            {language === "ru" ? "Загружаем индекс поиска..." : "Loading search index..."}
          </CardContent>
        </Card>
      ) : null}
      {hasError ? (
        <Card>
          <CardContent className="p-5 text-sm text-destructive">
            {language === "ru"
              ? "Не удалось загрузить индекс поиска."
              : "Failed to load the search index."}
          </CardContent>
        </Card>
      ) : null}
      <div className="grid gap-4">
        {!isLoading && !hasError && results.map((item) => (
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
        {!isLoading && !hasError && results.length === 0 ? (
          <Card>
            <CardContent className="p-5 text-sm text-muted-foreground">
              {language === "ru" ? "По вашему запросу ничего не найдено." : "No results matched your query."}
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
