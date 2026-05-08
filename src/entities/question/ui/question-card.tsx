"use client";

import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { DifficultyBadge } from "@/entities/question/ui/difficulty-badge";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { topicMeta } from "@/shared/content/topics";
import { useLanguage } from "@/shared/i18n/language-provider";
import type { InterviewQuestion } from "@/shared/types/content";

export function QuestionCard({ question }: { question: InterviewQuestion }) {
  const { language } = useLanguage();

  return (
    <Card className="group flex h-full flex-col transition-colors hover:border-primary/40">
      <CardHeader className="gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{language === "ru" ? topicMeta[question.category].titleRu : topicMeta[question.category].title}</Badge>
          <DifficultyBadge difficulty={question.difficulty} />
          <Badge variant="outline" className="gap-1">
            <Clock3 className="size-3.5" />
            {language === "ru" ? `${question.readingTimeMinutes} мин чтения` : question.readingTimeText}
          </Badge>
        </div>
        <div className="space-y-2">
          <CardTitle className="text-lg">
            <Link href={question.url} className="inline-flex items-center gap-1">
              {question.title}
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">{question.question}</p>
        </div>
      </CardHeader>
      <CardContent className="mt-auto space-y-4">
        <div className="flex flex-wrap gap-2">
          {question.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <Button asChild variant="outline" size="sm" className="w-full sm:w-fit">
          <Link href={question.url}>
            {language === "ru" ? "Открыть материал" : "Open material"}
            <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
